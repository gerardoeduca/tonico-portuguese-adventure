# Tonico Portuguese Adventure

Necesito crear esta app. Implementa todas las fases de una vez, o la mayor cantidad posible, en este orden de prioridad: primero el Bloque 1 (base + aula + curso de adultos), después el Bloque 2 (portal infantil), y luego todo lo que puedas de las fases siguientes de plan.md y plan_v1_1.md (adjuntos). Lo indispensable es que todo funcione para el inicio de clases, el 4 de enero de 2027. Adjunto: curso_adultos.md, curso_ninos.md, temario.md, plan.md, plan_v1_1.md, el logo horizontal oscuro, la paleta de marca (propuesta_marca.png, con los colores exactos para adultos y niños) y las imágenes de la mascota Tonico (hoja de 6 poses y Tonico en Carnaval, para la semana 6). Como guía de estructura y estilo, toma la app English Guide by Gerardo Leyton: https://grammar-groove-exam-prep.lovable.app (menú lateral por módulos, teoría, práctica calificada, examen final y avance guardado).

## Bloque 1: base + aula + curso de adultos

Construye la plataforma educativa de mi empresa **"Gerardo Leyton – Educación para el Futuro"**, mi escuela de formación virtual. Enseño IA, Desarrollo de Software, Excel e idiomas (inglés, portugués, francés e italiano). Por ahora solo se activa **Portugués**, pero la arquitectura debe permitir agregar después las demás áreas sin rehacer nada. Si este proyecto ya tiene una base de login y roles, consérvala y continúa sobre ella; no la rehagas.

Construye una app real que funcione de punta a punta, no un prototipo clicable. Usa Lovable Cloud (base de datos, autenticación, almacenamiento) con controles de acceso (RLS) por rol. Toda la interfaz va en español; el contenido de estudio, en portugués de Brasil.

### Marca (obligatorio)
- Nombre: "Gerardo Leyton – Educación para el Futuro". Usa el logo adjunto en versión horizontal: imagotipo a la izquierda, nombre y lema a la derecha.
- Paleta para adultos, profesores y administración: oscura y muy profesional. Fondo azul noche, acentos dorados, detalles plateados y texto claro con buen contraste.
- Paleta infantil: alterna con acentos alegres (verde, amarillo, turquesa, naranja suave) sin perder la identidad de marca.

### Estructura escalable
Escuela → Área (Idiomas, IA, Software, Excel) → Programa (Portugués) → Nivel (Introductorio + 8 a 10 niveles después) → Curso/Grupo → Semana/Clase → Actividades.
Por ahora existen dos cursos introductorios de 8 semanas, 2 horas semanales, del **4 de enero al 26 de febrero de 2027**:
- Adultos: **"Primeiro contato"**
- Niños (6 a 11 años): **"Olá, Brasil!"**

### Roles y cuentas
- **Administrador**, **profesor**, **estudiante** y **acudiente** (padre, madre o responsable de un niño). Cada rol entra por el mismo login y solo ve su propio panel.
- Estudiantes y profesores se marcan como **niño** o **adulto**.
- **No hay registro público: el administrador crea todas las cuentas** e invita por correo. También vincula cada niño con su acudiente y matricula manualmente a estudiantes en grupos y asigna profesores.
- Administrador principal: gerardoleytoneduca@gmail.com. Respaldo: geraleyt@gmail.com.

### Aula del estudiante adulto (inspirada en la estructura de una app de estudio)
- Barra lateral con las 8 semanas y una barra de progreso; contenido de cada semana en pestañas: **Teoría · Vocabulario · Diálogo · Práctica · Tarea · Mini-evaluación**.
- Usa **exactamente** el contenido del archivo adjunto `curso_adultos.md`: textos, vocabulario, diálogos, ejercicios con sus respuestas, rúbricas y evaluación final. No inventes contenido distinto.
- Pronunciación de referencia: **Río de Janeiro** (incluye las notas de "dj/tch" del archivo).
- Interactividad sin servicios de pago: botón de audio en cada palabra/frase con la voz pt-BR del navegador; tarjetas de vocabulario que se voltean; ejercicios autocorregibles con corrección inmediata (opción múltiple, completar, ordenar frases, arrastrar y soltar, emparejar); las actividades especiales que describe el archivo (por ejemplo reloj y simulador de restaurante).
- **El avance se guarda** por estudiante: puede salir y continuar donde iba.
- **Tareas**: el estudiante entrega texto, archivo o grabación de voz desde el navegador. El profesor la califica de 0 a 10 con la rúbrica y deja comentario.
- Mini-evaluaciones autocorregibles con nota 0–10.

### Notas (escala 0 a 10)
Pesos configurables por el administrador. Valores iniciales para adultos: tareas 30 %, mini-evaluaciones 20 %, asistencia 10 %, examen final 15 %, presentación oral 25 %. Certificado si la nota es ≥ 6 y la asistencia ≥ 75 % (6 de 8 clases).

### Panel del profesor
Ve sus grupos, el avance de cada estudiante por semana, califica tareas y la presentación oral, toma asistencia por clase y ve la nota final calculada.

### Panel del administrador
Crear e invitar usuarios, asignar roles y categoría niño/adulto, vincular niño–acudiente, crear grupos, matricular, asignar profesores, ajustar pesos de notas y ver resumen de notas y asistencia.

### Calidad
Diseña los estados que los flujos necesitan (cargando, vacío, error, primera entrada). Debe verse bien en celular y computador. Nada de "próximamente" en los flujos de este bloque.

## Bloque 2: portal infantil "Olá, Brasil!"

Ahora construye el portal infantil del curso "Olá, Brasil!" (niños de 6 a 11 años), usando la misma base de roles, notas y asistencia.

- Usa **exactamente** el contenido del archivo adjunto `curso_ninos.md`: historias, vocabulario con imágenes, canciones, juegos, tareas familiares y evaluaciones.
- Mascota: **Tonico, o lobo-guará** (macho), con sus amigos **Lia** (niña carioca) y **Davi** (niño colombiano que visita Brasil). Usa las imágenes adjuntas de Tonico tal cual; no cambies su diseño.
- Interfaz infantil: paleta alegre, botones grandes, mucho audio pt-BR (voz del navegador), poca lectura, juegos autocorregibles (emparejar, arrastrar, memoria, escuchar y elegir) y el avance guardado.
- El niño ve **estrellas y medallas**, no números. El profesor y el acudiente ven la nota numérica 0–10.
- Pesos iniciales (configurables): tareas familiares 30 %, desafíos 20 %, asistencia/participación 20 %, juego final 10 %, presentación final 20 %.
- **Panel del acudiente**: ve el avance, las estrellas, las notas y la asistencia de su(s) hijo(s) y sube las tareas familiares (foto, audio o video corto).
- El profesor califica las tareas familiares y la presentación final.

## Fases siguientes
Después de los dos bloques, implementa la mayor cantidad posible de las fases siguientes descritas en plan.md y plan_v1_1.md.

Quiero subir el proyecto a GitHub (cuenta gerardleython-coder).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tonico-portuguese-adventure.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9828f5eb-a4c9-46b2-bb08-95277ce3d785).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
