-- ============ TENANCY & IDENTITY ============
create table orgs (
  id            text primary key,
  name          text not null,
  slug          text unique not null,
  plan          text not null default 'free',
  region        text not null default 'eu',
  settings      jsonb not null default '{}',
  created_at    timestamptz not null default now()
);

create table users (
  id            uuid primary key references auth.users(id),
  email         citext unique not null,
  full_name     text,
  avatar_url    text,
  locale        text default 'en',
  created_at    timestamptz not null default now()
);

create type org_role as enum
  ('owner','admin','head_coach','analyst','scout','medical','fitness','player','viewer');

create table memberships (
  org_id        text references orgs(id) on delete cascade,
  user_id       uuid references users(id) on delete cascade,
  role          org_role not null,
  scopes        text[] not null default '{}',
  primary key (org_id, user_id)
);

-- ============ FOOTBALL STRUCTURE ============
create table clubs (
  id         text primary key,
  org_id     text not null references orgs(id),
  name       text not null,
  country    text,
  crest_url  text,
  external   jsonb not null default '{}'
);

create table teams (
  id         text primary key,
  org_id     text not null references orgs(id),
  club_id    text references clubs(id),
  name       text not null,
  age_group  text,
  gender     text,
  kit_home   jsonb,
  kit_away   jsonb
);

create table competitions (
  id         text primary key,
  org_id     text references orgs(id),
  name       text not null,
  country    text,
  tier       int,
  season     text
);

create table seasons (
  id             text primary key,
  competition_id text references competitions(id),
  label          text not null,
  starts_on      date,
  ends_on        date
);

create table players (
  id                        text primary key,
  org_id                    text references orgs(id),
  full_name                 text not null,
  display_name              text,
  dob                       date,
  nationality               text[],
  height_cm                 int,
  weight_kg                 int,
  foot                      text,
  primary_pos               text,
  secondary_pos             text[],
  photo_url                 text,
  external_ids              jsonb not null default '{}',
  guardian_consent_verified boolean not null default false,
  created_at                timestamptz default now()
);

create table contracts (
  id           text primary key,
  org_id       text not null,
  player_id    text references players(id),
  club_id      text references clubs(id),
  starts_on    date,
  ends_on      date,
  option_years int,
  salary_band  text,
  created_at   timestamptz default now()
);

-- ============ MATCHES ============
create type match_status as enum
  ('created','uploading','ingesting','perceiving','eventing','ready_for_review',
   'analysing','ready','failed','archived');

create table matches (
  id             text primary key,
  org_id         text not null references orgs(id),
  home_team_id   text references teams(id),
  away_team_id   text references teams(id),
  competition_id text references competitions(id),
  season_id      text references seasons(id),
  kickoff_at     timestamptz,
  venue          text,
  status         match_status not null default 'created',
  status_detail  jsonb not null default '{}',
  video_asset_id text,
  duration_ms    bigint,
  home_score     int,
  away_score     int,
  source         text not null default 'cv',
  created_by     uuid references users(id),
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

create table assets (
  id            text primary key,
  org_id        text not null,
  match_id      text references matches(id),
  kind          text not null,
  storage_key   text not null,
  sha256        text,
  bytes         bigint,
  mime          text,
  duration_ms   bigint,
  width         int,
  height        int,
  fps           numeric,
  status        text not null default 'pending',
  created_at    timestamptz default now(),
  unique (org_id, sha256)
);

create table rights_attestations (
  id            text primary key,
  org_id        text not null,
  asset_id      text references assets(id),
  asserted_by   uuid references users(id),
  source_type   text not null,
  licence_ref   text,
  notes         text,
  ip_address    inet,
  created_at    timestamptz not null default now()
);

create table lineups (
  id         text primary key,
  match_id   text references matches(id) on delete cascade,
  team_id    text references teams(id),
  formation  text,
  is_home    boolean,
  created_at timestamptz default now()
);

create table lineup_slots (
  id         text primary key,
  lineup_id  text references lineups(id) on delete cascade,
  player_id  text references players(id),
  shirt_no   int,
  position   text,
  is_starter boolean default true,
  minute_on  int,
  minute_off int
);

-- ============ PERCEPTION ============
create table shots (
  id          text primary key,
  match_id    text references matches(id) on delete cascade,
  start_ms    bigint not null,
  end_ms      bigint not null,
  class       text not null,
  confidence  numeric,
  camera_id   text
);

create table camera_calibrations (
  id           text primary key,
  match_id     text references matches(id) on delete cascade,
  shot_id      text references shots(id),
  frame_ms     bigint,
  homography   numeric[] not null,
  reproj_error numeric,
  method       text,
  confidence   numeric
);

create table tracks (
  id              text primary key,
  match_id        text references matches(id) on delete cascade,
  track_ref       int not null,
  class           text not null,
  team_id         text references teams(id),
  player_id       text references players(id),
  identity_conf   numeric,
  identity_method text,
  start_ms        bigint,
  end_ms          bigint,
  reid_embedding  vector(512),
  quality_score   numeric,
  unique (match_id, track_ref)
);

create table track_points (
  match_id   text not null,
  track_id   text not null,
  ts_ms      bigint not null,
  x          numeric,
  y          numeric,
  vx         numeric,
  vy         numeric,
  primary key (match_id, track_id, ts_ms)
) partition by range (ts_ms);
create table track_points_default partition of track_points default;

-- ============ EVENTS ============
create type event_type as enum (
  'pass','carry','shot','dribble','tackle','interception','clearance','block',
  'duel','aerial','recovery','loss','foul','card','offside','corner','free_kick',
  'throw_in','goal_kick','penalty','substitution','injury_stoppage','keeper_save',
  'keeper_distribution','pressure','goal'
);

create table events (
  id             text primary key,
  org_id         text not null,
  match_id       text references matches(id) on delete cascade,
  period         int not null,
  ts_ms          bigint not null,
  video_ms       bigint,
  team_id        text references teams(id),
  player_id      text references players(id),
  type           event_type not null,
  outcome        text,
  start_x        numeric,
  start_y        numeric,
  end_x          numeric,
  end_y          numeric,
  body_part      text,
  under_pressure boolean,
  play_pattern   text,
  related_ids    text[] default '{}',
  attributes     jsonb not null default '{}',
  confidence     numeric not null,
  source         text not null,
  model_version  text,
  review_status  text not null default 'auto',
  supersedes_id  text references events(id),
  created_at     timestamptz default now()
);
create index on events (match_id, ts_ms);
create index on events (match_id, player_id);
create index on events (match_id, type);

create table possessions (
  id         text primary key,
  match_id   text references matches(id) on delete cascade,
  team_id    text references teams(id),
  player_id  text references players(id),
  start_ms   bigint not null,
  end_ms     bigint not null,
  start_x    numeric, start_y numeric,
  end_x      numeric, end_y numeric,
  phase      text,
  ended_by   text
);

-- ============ ANALYTICS ============
create table metrics (
  id            text primary key,
  org_id        text not null,
  match_id      text references matches(id) on delete cascade,
  scope         text not null,
  entity_id     text not null,
  metric_window text not null,
  key           text not null,
  value         numeric,
  value_json    jsonb,
  confidence    numeric,
  model_version text,
  created_at    timestamptz default now(),
  unique (match_id, scope, entity_id, metric_window, key, model_version)
);
create index on metrics (scope, entity_id, key);

-- ============ CLIPS & REPORTS ============
create table clips (
  id                 text primary key,
  org_id             text not null references orgs(id),
  match_id           text references matches(id) on delete cascade,
  event_id           text references events(id),
  start_ms           bigint not null,
  end_ms             bigint not null,
  storage_key        text not null,
  sprite_key         text,
  duration_ms        bigint,
  rights_source_type text not null default 'club_camera',
  tags               text[] default '{}',
  narrative          text,
  embedding          vector(768),
  created_at         timestamptz default now()
);
create index idx_clips_embedding_hnsw on clips using hnsw (embedding vector_cosine_ops);

create table reports (
  id           text primary key,
  org_id       text not null,
  match_id     text references matches(id),
  kind         text not null,
  status       text not null default 'draft',
  title        text,
  summary      text,
  version      int not null default 1,
  published_at timestamptz,
  published_by uuid references users(id),
  pdf_key      text,
  video_key    text,
  audio_key    text,
  created_at   timestamptz default now()
);

create table report_sections (
  id          text primary key,
  report_id   text references reports(id) on delete cascade,
  agent_id    text not null,
  ordinal     int not null,
  heading     text,
  body_md     text,
  data        jsonb,
  confidence  numeric,
  created_at  timestamptz default now()
);

create table findings (
  id           text primary key,
  report_id    text references reports(id) on delete cascade,
  section_id   text references report_sections(id),
  claim        text not null,
  claim_type   text,
  confidence   numeric,
  created_at   timestamptz default now()
);

create table citations (
  id          text primary key,
  finding_id  text references findings(id) on delete cascade,
  kind        text not null,
  ref_id      text,
  url         text,
  timecode_ms bigint,
  quote       text,
  confidence  numeric
);

-- ============ AGENT EXECUTION ============
create table agent_runs (
  id             text primary key,
  org_id         text not null,
  agent_id       text not null,
  match_id       text references matches(id),
  report_id      text references reports(id),
  status         text not null,
  input          jsonb,
  output         jsonb,
  model          text,
  prompt_version text,
  input_tokens   int,
  output_tokens  int,
  cost_usd       numeric,
  latency_ms     int,
  trace_id       text,
  error          text,
  started_at     timestamptz,
  finished_at    timestamptz
);

create table agent_tool_calls (
  id           bigserial primary key,
  agent_run_id text references agent_runs(id) on delete cascade,
  tool         text not null,
  args         jsonb,
  result_meta  jsonb,
  latency_ms   int,
  cost_usd     numeric,
  error        text,
  created_at   timestamptz default now()
);

-- ============ PERFORMANCE / MEDICAL ============
create table load_records (
  id            text primary key,
  org_id        text not null,
  player_id     text references players(id),
  date          date not null,
  source        text not null,
  minutes       int,
  distance_m    numeric,
  hsr_m         numeric,
  sprint_m      numeric,
  sprint_count  int,
  max_speed_kmh numeric,
  player_load   numeric,
  rpe           int,
  wellness      jsonb,
  raw           jsonb,
  unique (player_id, date, source)
);

create table injuries (
  id              text primary key,
  org_id          text not null,
  player_id       text references players(id),
  injury_type     text,
  body_region     text,
  occurred_on     date,
  mechanism       text,
  severity        text,
  status          text,
  expected_return date,
  notes_enc       bytea,
  created_by      uuid,
  created_at      timestamptz default now()
);

create table rehab_plans (
  id           text primary key,
  injury_id    text references injuries(id) on delete cascade,
  phase        int,
  criteria     jsonb,
  sessions     jsonb,
  status       text,
  approved_by  uuid,
  created_at   timestamptz default now()
);

-- ============ RECRUITMENT ============
create table shortlists (
  id           text primary key,
  org_id       text not null,
  name         text not null,
  role_profile jsonb,
  created_by   uuid,
  created_at   timestamptz default now()
);

create table shortlist_entries (
  id            text primary key,
  shortlist_id  text references shortlists(id) on delete cascade,
  player_id     text references players(id),
  score         numeric,
  performance   numeric,
  style_fit     numeric,
  value_score   numeric,
  risk_score    numeric,
  rationale_md  text,
  rank          int,
  created_at    timestamptz default now()
);

create table scout_reports (
  id          text primary key,
  org_id      text not null,
  player_id   text references players(id),
  scout_id    uuid,
  match_id    text references matches(id),
  observed_on date,
  strengths   jsonb,
  weaknesses  jsonb,
  style       jsonb,
  fit         jsonb,
  risk        jsonb,
  body_md     text,
  confidence  numeric,
  created_at  timestamptz default now()
);

create table loans (
  id                text primary key,
  org_id            text not null,
  player_id         text references players(id),
  parent_club_id    text references clubs(id),
  loan_club_id      text references clubs(id),
  starts_on         date,
  ends_on           date,
  option_type       text,
  terms_enc         bytea,
  host_org_id       text,
  clip_share_active boolean not null default false,
  status            text
);

-- ============ OPS ============
create table audit_logs (
  id          bigserial primary key,
  org_id      text,
  actor_id    uuid,
  action      text not null,
  resource    text,
  resource_id text,
  ip          inet,
  user_agent  text,
  meta        jsonb,
  created_at  timestamptz not null default now()
);
create index on audit_logs (org_id, created_at desc);

create table jobs (
  id          text primary key,
  org_id      text,
  match_id    text,
  kind        text not null,
  status      text not null,
  attempts    int default 0,
  payload     jsonb,
  result      jsonb,
  error       text,
  trace_id    text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);
