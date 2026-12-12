/*
# Mu'een (معين) — smart household water management schema

1. New Tables
- `profiles`
  - `id` (uuid, primary key, matches auth.users id)
  - `full_name` (text)
  - `household_name` (text, friendly name for the home, e.g. "بيت العائلة")
  - `governorate` (text, Jordanian governorate)
  - `household_size` (integer, number of people in the home)
  - `tank_capacity_liters` (numeric, main tank capacity)
  - `daily_goal_liters` (numeric, daily water saving goal)
  - `onboarding_completed` (boolean, whether setup wizard finished)
  - `created_at`, `updated_at` (timestamps)
- `water_logs`
  - `id` (uuid, primary key)
  - `user_id` (uuid, owner, defaults to authenticated user)
  - `activity` (text, water activity e.g. shower, dishes)
  - `liters` (numeric, liters used)
  - `logged_at` (timestamp)
- `water_levels`
  - `id` (uuid, primary key)
  - `user_id` (uuid, owner)
  - `tank_level_percent` (numeric, current tank fill 0-100)
  - `reading_source` (text, "manual" or "sensor")
  - `recorded_at` (timestamp)
- `chat_messages`
  - `id` (uuid, primary key)
  - `user_id` (uuid, owner)
  - `role` (text, "user" or "assistant")
  - `content` (text, message body)
  - `created_at` (timestamp)

2. Security
- RLS enabled on all four tables.
- All policies scoped `TO authenticated` with `auth.uid() = user_id` ownership checks.
- `profiles.id` defaults to `auth.uid()` so a profile row can be created with no explicit id.
- Grants: SELECT/INSERT/UPDATE/DELETE for `authenticated` on all tables.

3. Notes
- Uses Supabase built-in auth (auth.users); `profiles` is the app-facing profile row.
- Indexes on `user_id` and time columns for fast dashboard queries.
*/

-- profiles: app-facing user profile
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  household_name text,
  governorate text,
  household_size integer,
  tank_capacity_liters numeric,
  daily_goal_liters numeric DEFAULT 150,
  onboarding_completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- water_logs: per-activity water usage entries
CREATE TABLE IF NOT EXISTS water_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  activity text NOT NULL,
  liters numeric NOT NULL,
  logged_at timestamptz NOT NULL DEFAULT now()
);

-- water_levels: tank level readings over time
CREATE TABLE IF NOT EXISTS water_levels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  tank_level_percent numeric NOT NULL CHECK (tank_level_percent >= 0 AND tank_level_percent <= 100),
  reading_source text NOT NULL DEFAULT 'manual',
  recorded_at timestamptz NOT NULL DEFAULT now()
);

-- chat_messages: AI assistant conversation history
CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_water_logs_user_time ON water_logs (user_id, logged_at DESC);
CREATE INDEX IF NOT EXISTS idx_water_levels_user_time ON water_levels (user_id, recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_time ON chat_messages (user_id, created_at);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON profiles, water_logs, water_levels, chat_messages TO authenticated;

-- profiles: the id IS the owner
DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_profile" ON profiles;
CREATE POLICY "delete_own_profile" ON profiles FOR DELETE
TO authenticated USING (auth.uid() = id);

-- water_logs
DROP POLICY IF EXISTS "select_own_water_logs" ON water_logs;
CREATE POLICY "select_own_water_logs" ON water_logs FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_water_logs" ON water_logs;
CREATE POLICY "insert_own_water_logs" ON water_logs FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_water_logs" ON water_logs;
CREATE POLICY "update_own_water_logs" ON water_logs FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_water_logs" ON water_logs;
CREATE POLICY "delete_own_water_logs" ON water_logs FOR DELETE
TO authenticated USING (auth.uid() = user_id);

-- water_levels
DROP POLICY IF EXISTS "select_own_water_levels" ON water_levels;
CREATE POLICY "select_own_water_levels" ON water_levels FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_water_levels" ON water_levels;
CREATE POLICY "insert_own_water_levels" ON water_levels FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_water_levels" ON water_levels;
CREATE POLICY "update_own_water_levels" ON water_levels FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_water_levels" ON water_levels;
CREATE POLICY "delete_own_water_levels" ON water_levels FOR DELETE
TO authenticated USING (auth.uid() = user_id);

-- chat_messages
DROP POLICY IF EXISTS "select_own_chat_messages" ON chat_messages;
CREATE POLICY "select_own_chat_messages" ON chat_messages FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_chat_messages" ON chat_messages;
CREATE POLICY "insert_own_chat_messages" ON chat_messages FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_chat_messages" ON chat_messages;
CREATE POLICY "update_own_chat_messages" ON chat_messages FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_chat_messages" ON chat_messages;
CREATE POLICY "delete_own_chat_messages" ON chat_messages FOR DELETE
TO authenticated USING (auth.uid() = user_id);
