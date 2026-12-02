ALTER POLICY "Signed-in users browse suppliers" ON public.suppliers USING ((select auth.uid()) = owner_id);
ALTER POLICY "Signed-in users read price history" ON public.price_history USING (supplier_id IN (SELECT id FROM public.suppliers WHERE owner_id = (select auth.uid())));

CREATE FUNCTION public.supplier_directory()
RETURNS TABLE (
  id uuid,
  owner_id uuid,
  business_name text,
  description text,
  country text,
  state text,
  city text,
  payout_wallet text,
  verification_status text,
  created_at timestamptz,
  updated_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Sign in to browse suppliers' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
    SELECT s.id, s.owner_id, s.business_name, s.description, s.country,
      s.state, s.city, s.payout_wallet, s.verification_status, s.created_at, s.updated_at
    FROM public.suppliers s
    ORDER BY s.created_at DESC, s.id
    LIMIT 500;
END;
$$;
REVOKE ALL ON FUNCTION public.supplier_directory() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.supplier_directory() TO authenticated, service_role;
COMMENT ON FUNCTION public.supplier_directory() IS 'Signed-in marketplace directory with an explicit safe-field projection; contact and registration details remain owner-only.';