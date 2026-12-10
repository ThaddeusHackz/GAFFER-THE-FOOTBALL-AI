BEGIN;
SET LOCAL app.current_org_id = 'org_rls_alpha';
INSERT INTO orgs (id, name, slug) VALUES ('org_rls_alpha', 'RLS Alpha FC', 'rls-alpha-fc') ON CONFLICT DO NOTHING;
INSERT INTO matches (id, org_id, status) VALUES ('mtc_rls_alpha', 'org_rls_alpha', 'ready') ON CONFLICT DO NOTHING;

SET LOCAL app.current_org_id = 'org_rls_beta';
INSERT INTO orgs (id, name, slug) VALUES ('org_rls_beta', 'RLS Beta FC', 'rls-beta-fc') ON CONFLICT DO NOTHING;
INSERT INTO matches (id, org_id, status) VALUES ('mtc_rls_beta', 'org_rls_beta', 'ready') ON CONFLICT DO NOTHING;

SET LOCAL ROLE authenticated;

DO $$
DECLARE
  cnt_alpha int;
  cnt_beta int;
  cnt_blank int;
  blocked_insert boolean := false;
BEGIN
  PERFORM set_config('app.current_org_id', 'org_rls_alpha', true);
  SELECT count(*) INTO cnt_alpha FROM matches WHERE id IN ('mtc_rls_alpha', 'mtc_rls_beta');
  IF cnt_alpha <> 1 THEN
    RAISE EXCEPTION 'RLS FAILURE: org_rls_alpha expected 1 row, saw %', cnt_alpha;
  END IF;

  PERFORM set_config('app.current_org_id', 'org_rls_beta', true);
  SELECT count(*) INTO cnt_beta FROM matches WHERE id IN ('mtc_rls_alpha', 'mtc_rls_beta');
  IF cnt_beta <> 1 THEN
    RAISE EXCEPTION 'RLS FAILURE: org_rls_beta expected 1 row, saw %', cnt_beta;
  END IF;

  PERFORM set_config('app.current_org_id', '', true);
  SELECT count(*) INTO cnt_blank FROM matches WHERE id IN ('mtc_rls_alpha', 'mtc_rls_beta');
  IF cnt_blank <> 0 THEN
    RAISE EXCEPTION 'RLS FAILURE: blank org_id leaked % rows', cnt_blank;
  END IF;

  PERFORM set_config('app.current_org_id', 'org_rls_alpha', true);
  BEGIN
    INSERT INTO matches (id, org_id, status) VALUES ('mtc_rls_forged', 'org_rls_beta', 'created');
  EXCEPTION WHEN insufficient_privilege THEN
    blocked_insert := true;
  END;
  IF NOT blocked_insert THEN
    RAISE EXCEPTION 'RLS FAILURE: cross-tenant INSERT was not blocked!';
  END IF;
END $$;

ROLLBACK;
