ALTER POLICY "public read" ON public.courses TO anon USING (
  level_id IN (
    SELECT l.id FROM public.levels l
    JOIN public.programs p ON p.id = l.program_id
    JOIN public.areas a ON a.id = p.area_id
    WHERE p.active AND a.active
  )
);
ALTER POLICY "auth read" ON public.courses TO authenticated USING (
  (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
  OR level_id IN (
    SELECT l.id FROM public.levels l
    JOIN public.programs p ON p.id = l.program_id
    JOIN public.areas a ON a.id = p.area_id
    WHERE p.active AND a.active
  )
  OR id IN (
    SELECT g.course_id FROM public.groups g
    WHERE g.id IN (SELECT public.my_group_ids())
  )
);