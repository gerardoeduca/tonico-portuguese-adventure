CREATE TABLE public.course_launch_offer (
 id text PRIMARY KEY CHECK (id = 'portugues'),
 early_cop integer NOT NULL DEFAULT 99000 CHECK (early_cop > 0),
 early_crc integer NOT NULL DEFAULT 15000 CHECK (early_crc > 0),
 regular_cop integer NOT NULL DEFAULT 119000 CHECK (regular_cop > 0),
 regular_crc integer NOT NULL DEFAULT 18000 CHECK (regular_crc > 0),
 early_start date NOT NULL DEFAULT '2026-12-16',
 early_end date NOT NULL DEFAULT '2026-12-20',
 regular_start date NOT NULL DEFAULT '2026-12-21',
 google_forms_url text NOT NULL DEFAULT '' CHECK (length(google_forms_url) <= 2000),
 CHECK (early_start <= early_end AND regular_start > early_end)
);
GRANT SELECT ON public.course_launch_offer TO anon, authenticated;
GRANT UPDATE ON public.course_launch_offer TO authenticated;
GRANT ALL ON public.course_launch_offer TO service_role;
ALTER TABLE public.course_launch_offer ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public launch offer" ON public.course_launch_offer FOR SELECT TO anon, authenticated USING (id = 'portugues');
CREATE POLICY "Administrators edit launch offer" ON public.course_launch_offer FOR UPDATE TO authenticated USING (public.has_role((select auth.uid()), 'admin')) WITH CHECK (public.has_role((select auth.uid()), 'admin'));
INSERT INTO public.course_launch_offer (id) VALUES ('portugues');
CREATE TABLE public.course_interest_responses (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 country text NOT NULL CHECK (country IN ('CO','CR')),
 audience text NOT NULL CHECK (audience IN ('adults','kids')),
 days text[] NOT NULL CHECK (cardinality(days) BETWEEN 1 AND 3 AND days <@ ARRAY['weekdays','saturday','sunday']::text[]),
 time_windows text[] NOT NULL CHECK (cardinality(time_windows) BETWEEN 1 AND 4 AND time_windows <@ ARRAY['morning','afternoon','evening','flexible']::text[]),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX course_interest_responses_created_idx ON public.course_interest_responses (created_at DESC);
GRANT SELECT ON public.course_interest_responses TO authenticated;
GRANT ALL ON public.course_interest_responses TO service_role;
ALTER TABLE public.course_interest_responses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrators read interest" ON public.course_interest_responses FOR SELECT TO authenticated USING (public.has_role((select auth.uid()), 'admin'));