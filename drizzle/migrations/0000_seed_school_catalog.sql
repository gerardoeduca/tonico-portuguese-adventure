do $$
declare
  v_area_id uuid;
  v_program_id uuid;
  v_level_id uuid;
begin
  select id into v_area_id from public.areas where slug = 'idiomas';
  if v_area_id is null then
    insert into public.areas (name, slug, description, active, sort)
    values ('Idiomas', 'idiomas', 'Programas de idiomas de Gerardo Leyton.', true, 1)
    returning id into v_area_id;
  end if;

  select id into v_program_id from public.programs where slug = 'portugues-de-brasil';
  if v_program_id is null then
    insert into public.programs (area_id, name, slug, active, sort)
    values (v_area_id, 'Portugués de Brasil', 'portugues-de-brasil', true, 1)
    returning id into v_program_id;
  end if;

  select id into v_level_id from public.levels where program_id = v_program_id and name = 'Inicio';
  if v_level_id is null then
    insert into public.levels (program_id, name, sort)
    values (v_program_id, 'Inicio', 1)
    returning id into v_level_id;
  end if;

  insert into public.courses (level_id, title, audience, content_key, weeks, start_date, end_date, weights, pass_grade, min_attendance)
  select v_level_id, c.title, c.audience, c.content_key, 8, date '2027-01-04', date '2027-02-26', c.weights, c.pass_grade, c.min_attendance
  from (values
    (
      'Primeiro contato',
      'adults'::audience,
      'adultos',
      '{"homework": 30, "quizzes": 20, "attendance": 10, "final_exam": 15, "oral": 25}'::jsonb,
      6,
      75
    ),
    (
      'Olá, Brasil!',
      'kids'::audience,
      'ninos',
      '{"practice": 25, "quizzes": 25, "homework": 20, "attendance": 10, "final_exam": 10, "oral": 10}'::jsonb,
      6,
      75
    )
  ) as c(title, audience, content_key, weights, pass_grade, min_attendance)
  where not exists (
    select 1 from public.courses existing where existing.content_key = c.content_key
  );
end $$;