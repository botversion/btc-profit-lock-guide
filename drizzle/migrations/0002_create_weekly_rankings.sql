CREATE TABLE public.weekly_rankings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  week_start date NOT NULL,
  username text NOT NULL,
  normalized_username text NOT NULL,
  profit_pct numeric(10,2) NOT NULL,
  win_rate numeric(5,2) NOT NULL,
  trades integer NOT NULL,
  max_drawdown numeric(5,2) NOT NULL,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT weekly_rankings_username_format CHECK (username ~ '^[A-Za-z0-9][A-Za-z0-9_.-]{0,31}$'),
  CONSTRAINT weekly_rankings_normalized_username_match CHECK (normalized_username = lower(username)),
  CONSTRAINT weekly_rankings_profit_range CHECK (profit_pct BETWEEN -1000000 AND 1000000),
  CONSTRAINT weekly_rankings_win_rate_range CHECK (win_rate BETWEEN 0 AND 100),
  CONSTRAINT weekly_rankings_trades_range CHECK (trades BETWEEN 0 AND 1000000),
  CONSTRAINT weekly_rankings_drawdown_range CHECK (max_drawdown BETWEEN 0 AND 100),
  CONSTRAINT weekly_rankings_week_username_unique UNIQUE (week_start, normalized_username)
);
REVOKE ALL ON public.weekly_rankings FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.weekly_rankings TO anon, authenticated;
GRANT ALL ON public.weekly_rankings TO service_role;
ALTER TABLE public.weekly_rankings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read weekly rankings"
ON public.weekly_rankings FOR SELECT
TO anon, authenticated
USING (true);
CREATE INDEX weekly_rankings_week_profit_idx ON public.weekly_rankings (week_start, profit_pct DESC, normalized_username ASC);