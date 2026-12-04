CREATE TABLE public.account_types (
  user_id uuid PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('buyer','supplier')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.account_types TO authenticated;
GRANT ALL ON public.account_types TO service_role;
ALTER TABLE public.account_types ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own account type" ON public.account_types FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.choose_account_type(_kind text)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); existing text;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
  IF _kind NOT IN ('buyer','supplier') THEN RAISE EXCEPTION 'Invalid account type'; END IF;
  SELECT kind INTO existing FROM public.account_types WHERE user_id = uid;
  IF existing IS NOT NULL THEN RETURN existing; END IF;
  INSERT INTO public.account_types (user_id, kind) VALUES (uid, _kind);
  RETURN _kind;
END $$;
REVOKE EXECUTE ON FUNCTION public.choose_account_type(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.choose_account_type(text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, business_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'business_name')
  ON CONFLICT (id) DO NOTHING;
  INSERT INTO public.spending_policies (owner_id) VALUES (NEW.id) ON CONFLICT (owner_id) DO NOTHING;
  IF NEW.raw_user_meta_data->>'account_type' IN ('buyer','supplier') THEN
    INSERT INTO public.account_types (user_id, kind) VALUES (NEW.id, NEW.raw_user_meta_data->>'account_type') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END $$;

-- Existing supplier business owners become supplier accounts
INSERT INTO public.account_types (user_id, kind)
SELECT DISTINCT owner_id, 'supplier' FROM public.suppliers ON CONFLICT DO NOTHING;

ALTER POLICY "Owner creates supplier" ON public.suppliers
  WITH CHECK (owner_id = (select auth.uid()) AND EXISTS (SELECT 1 FROM public.account_types t WHERE t.user_id = (select auth.uid()) AND t.kind = 'supplier'));