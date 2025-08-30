-- Create pg-boss schema and types first
CREATE SCHEMA IF NOT EXISTS pgboss;

CREATE TYPE IF NOT EXISTS pgboss.job_state AS ENUM (
  'created',
  'retry',
  'active', 
  'completed',
  'expired',
  'cancelled',
  'failed'
);

-- Create pg-boss tables
CREATE TABLE IF NOT EXISTS pgboss.version (
  version int primary key
);

CREATE TABLE IF NOT EXISTS pgboss.job (
  id uuid primary key not null default gen_random_uuid(),
  name text not null,
  priority integer not null default 0,
  data jsonb,
  state pgboss.job_state not null default 'created',
  retryLimit integer not null default 0,
  retryCount integer not null default 0,
  retryDelay integer not null default 0,
  retryBackoff boolean not null default false,
  startAfter timestamp with time zone not null default now(),
  startedOn timestamp with time zone,
  singletonKey text,
  singletonOn timestamp without time zone,
  expireIn interval not null default interval '15 minutes',
  createdOn timestamp with time zone not null default now(),
  completedOn timestamp with time zone,
  keepUntil timestamp with time zone not null default (now() + interval '14 days'),
  on_complete boolean not null default false,
  output jsonb
);

CREATE TABLE IF NOT EXISTS pgboss.archive (
  LIKE pgboss.job
);

CREATE TABLE IF NOT EXISTS pgboss.subscription (
  event text not null,
  name text not null,
  created_on timestamp with time zone not null default now(),
  updated_on timestamp with time zone not null default now(),
  primary key(event, name)
);

CREATE TABLE IF NOT EXISTS pgboss.schedule (
  name text primary key,
  cron text not null,
  timezone text,
  data jsonb,
  options jsonb,
  created_on timestamp with time zone not null default now(),
  updated_on timestamp with time zone not null default now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS job_fetch ON pgboss.job (name text_pattern_ops, startAfter) WHERE state < 'active';
CREATE INDEX IF NOT EXISTS job_name ON pgboss.job (name text_pattern_ops);
CREATE INDEX IF NOT EXISTS job_fetch_singleton ON pgboss.job (name text_pattern_ops, singletonOn) WHERE state < 'active';