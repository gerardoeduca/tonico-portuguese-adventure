import type { AdultWeek, Exercise } from "./types";

export const adultWeeks: AdultWeek[] = [
  {
    "n": 1,
    "title": "\"Prazer em conhecê-lo\"",
    "dates": "Curso introductorio \"Primeiro contato\" · 4–8 de enero de 2027 · 2 horas",
    "classNote": "**Curso introductorio \"Primeiro contato\" · 4–8 de enero de 2027 · 2 horas**\nEscuela Gerardo Leyton – Educación para el Futuro · Portugués de Brasil\n\n> **Para el profesor:** todo el contenido de la app es original. En clase se usan el Livro do Aluno (p. 1, cumprimentos y tarjeta de Carlos Henrique) y el Caderno de Exercícios (p. 7, ej. 1). En la app no se copian textos ni imágenes de los libros.\n\n---",
    "objectives": [
      "Saludar y despedirse según el momento del día.",
      "Distinguir un saludo formal de uno informal.",
      "Presentarse: nombre, de dónde es y a qué se dedica.",
      "Responder a una presentación (\"Muito prazer!\" / \"Igualmente!\").",
      "Usar **obrigado** u **obrigada** según quien habla."
    ],
    "theory": "### 1.1 Saludar según la hora\n| Portugués | Cuándo | Pronunciación aproximada* |\n|---|---|---|\n| **Bom dia!** | Hasta el mediodía | *bon DJÍ-a* |\n| **Boa tarde!** | Del mediodía al anochecer | *BÔ-a TÁR-dji* |\n| **Boa noite!** | En la noche (para saludar **y** para despedirse) | *BÔ-a NÔI-tchi* |\n| **Oi!** / **Olá!** | A cualquier hora; *Oi* es más informal | *ói* / *o-LÁ* |\n\n\\*Pronunciación de Río y São Paulo: la **d** y la **t** antes de un sonido *i* suenan como **dj** y **tch**.\n\n### 1.2 Formal e informal\n| Informal (amigos, compañeros) | Formal (clientes, personas mayores, desconocidos) |\n|---|---|\n| Oi, tudo bem? | Bom dia, como vai? |\n| Tudo bem, e você? | Vou bem, obrigado. E o senhor / a senhora? |\n| Tudo ótimo! / Tudo tranquilo! | Muito bem, obrigada. |\n\n💡 En Brasil, **você** sirve para casi todo, como \"tú\" o \"usted\". Con **o senhor / a senhora** se muestra más respeto.\n\n### 1.3 Despedirse\n**Tchau!** (el más común) · **Até logo!** (hasta luego) · **Até amanhã!** (hasta mañana) · **Até mais!** (hasta pronto) · **Boa noite!**\n\n### 1.4 Presentarse\n| Para decir… | Portugués |\n|---|---|\n| Mi nombre | **Meu nome é** Gerardo. / **Eu me chamo** Gerardo. |\n| Mi origen | **Sou da** Colômbia. / **Sou do** Brasil. / **Sou de** Bogotá. |\n| Mi profesión | **Sou** professor. *(sin artículo, como en español)* |\n| Mi trabajo | **Trabalho em** uma escola. / **Trabalho com** tecnologia. |\n| Responder | **Muito prazer!** → **Igualmente!** / **O prazer é meu!** |\n\n💡 **Prazer em conhecê-lo** se dice a un hombre; **Prazer em conhecê-la**, a una mujer. En la conversación diaria basta con **Muito prazer!**\n\n### 1.5 ¡Cuidado, hispanohablante!\n- **Obrigado / Obrigada** depende de **quien habla**, no de quien escucha. Un hombre dice *obrigado* y una mujer dice *obrigada*.\n- La respuesta es **De nada!** o **Por nada!**\n- Brasil, Colombia, Costa Rica y Venezuela llevan artículo: **do** Brasil, **da** Colômbia, **da** Costa Rica, **da** Venezuela. México lleva **do**: *Sou do México*. Para ciudades se usa **de**: *Sou de Medellín*.",
    "vocab": [
      {
        "pt": "Bom dia",
        "es": "Buenos días",
        "pron": "bon DJÍ-a"
      },
      {
        "pt": "Boa tarde",
        "es": "Buenas tardes",
        "pron": "BÔ-a TÁR-dji"
      },
      {
        "pt": "Boa noite",
        "es": "Buenas noches",
        "pron": "BÔ-a NÔI-tchi"
      },
      {
        "pt": "Tudo bem?",
        "es": "¿Todo bien? / ¿Qué tal?"
      },
      {
        "pt": "Como vai?",
        "es": "¿Cómo está?"
      },
      {
        "pt": "Obrigado / Obrigada",
        "es": "Gracias"
      },
      {
        "pt": "De nada",
        "es": "De nada"
      },
      {
        "pt": "Com licença",
        "es": "Con permiso / Disculpe"
      },
      {
        "pt": "Desculpe",
        "es": "Perdón"
      },
      {
        "pt": "Muito prazer",
        "es": "Mucho gusto"
      },
      {
        "pt": "Igualmente",
        "es": "Igualmente"
      },
      {
        "pt": "Tchau",
        "es": "Chao"
      },
      {
        "pt": "Até logo",
        "es": "Hasta luego"
      },
      {
        "pt": "Até amanhã",
        "es": "Hasta mañana"
      },
      {
        "pt": "o senhor / a senhora",
        "es": "el señor / la señora (usted)"
      },
      {
        "pt": "professor / professora",
        "es": "profesor / profesora"
      },
      {
        "pt": "engenheiro / engenheira",
        "es": "ingeniero / ingeniera"
      },
      {
        "pt": "médico / médica",
        "es": "médico / médica"
      },
      {
        "pt": "estudante",
        "es": "estudiante"
      },
      {
        "pt": "empresa",
        "es": "empresa"
      }
    ],
    "dialogues": [
      {
        "title": "Diálogo modelo (original)",
        "context": "**Na recepção de um hotel em São Paulo, às 9 da manhã**",
        "lines": [
          {
            "speaker": "Recepcionista",
            "text": "Bom dia! Como vai?"
          },
          {
            "speaker": "Laura",
            "text": "Bom dia! Vou bem, obrigada. Meu nome é Laura Gómez."
          },
          {
            "speaker": "Recepcionista",
            "text": "Muito prazer, senhora Laura. A senhora é de onde?"
          },
          {
            "speaker": "Laura",
            "text": "Sou da Colômbia, de Cali. Sou engenheira."
          },
          {
            "speaker": "Recepcionista",
            "text": "Que legal! Seja bem-vinda ao Brasil."
          },
          {
            "speaker": "Laura",
            "text": "Obrigada! E o senhor, como se chama?"
          },
          {
            "speaker": "Recepcionista",
            "text": "Eu me chamo Paulo. O prazer é meu."
          },
          {
            "speaker": "Laura",
            "text": "Até logo, Paulo!"
          },
          {
            "speaker": "Recepcionista",
            "text": "Até logo! Tenha um bom dia!"
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "¿A qué hora ocurre el diálogo?",
              "options": [
                "Por la mañana",
                "Por la tarde",
                "En la noche"
              ],
              "answer": 0
            },
            {
              "prompt": "¿De dónde es Laura?",
              "options": [
                "De Cali, Colombia.",
                "De São Paulo",
                "De Río"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Por qué Laura dice obrigada y no obrigado?",
              "options": [
                "Porque es mujer.",
                "Porque habla Pedro",
                "Porque es hombre"
              ],
              "answer": 0
            },
            {
              "prompt": "¿El diálogo es formal o informal?",
              "options": [
                "Formal",
                "Informal"
              ],
              "answer": 0
            }
          ],
          "id": "w1-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "mc",
        "title": "Elige la respuesta correcta",
        "items": [
          {
            "prompt": "Son las 8:00 a. m. Saludas:",
            "options": [
              "Boa noite",
              "Bom dia",
              "Boa tarde"
            ],
            "answer": 1
          },
          {
            "prompt": "Son las 3:00 p. m. Saludas:",
            "options": [
              "Boa tarde",
              "Bom dia",
              "Tchau"
            ],
            "answer": 0
          },
          {
            "prompt": "\"Tudo bem?\" →",
            "options": [
              "De nada",
              "Tudo bem, e você?",
              "Igualmente"
            ],
            "answer": 1
          },
          {
            "prompt": "\"Muito prazer!\" →",
            "options": [
              "Igualmente!",
              "Boa tarde!",
              "Obrigado!"
            ],
            "answer": 0
          },
          {
            "prompt": "\"Obrigada!\" →",
            "options": [
              "Tchau",
              "Prazer",
              "De nada!"
            ],
            "answer": 2
          },
          {
            "prompt": "Te despides hasta el día siguiente:",
            "options": [
              "Até logo",
              "Até amanhã",
              "Bom dia"
            ],
            "answer": 1
          }
        ],
        "instructions": "### Ejercicio 1 · Elige la respuesta correcta *(opción múltiple, 6 ítems)*",
        "id": "w1-p1"
      },
      {
        "type": "classify",
        "title": "¿Formal o informal?",
        "categories": [
          "Informal",
          "Formal"
        ],
        "items": [
          {
            "text": "Oi, tudo bem?",
            "category": "Informal"
          },
          {
            "text": "Como vai o senhor?",
            "category": "Formal"
          },
          {
            "text": "Tudo tranquilo!",
            "category": "Informal"
          },
          {
            "text": "Muito prazer, senhora Ana.",
            "category": "Formal"
          },
          {
            "text": "E aí, beleza?",
            "category": "Informal"
          },
          {
            "text": "Vou bem, obrigado. E a senhora?",
            "category": "Formal"
          }
        ],
        "instructions": "### Ejercicio 2 · ¿Formal o informal? *(clasificar, 6 ítems)*",
        "id": "w1-p2"
      },
      {
        "type": "fill",
        "title": "Completa el diálogo",
        "items": [
          {
            "prompt": "> — Boa ___ ! Meu nome é Marcos.\n> — Muito prazer, Marcos!\n> — Igualmente! Sou do Peru. Trabalho em um banco.",
            "answers": [
              "tarde"
            ]
          },
          {
            "prompt": "> — Boa tarde! Meu ___ é Marcos.\n> — Muito prazer, Marcos!\n> — Igualmente! Sou do Peru. Trabalho em um banco.",
            "answers": [
              "nome"
            ]
          },
          {
            "prompt": "> — Boa tarde! Meu nome é Marcos.\n> — Muito ___ , Marcos!\n> — Igualmente! Sou do Peru. Trabalho em um banco.",
            "answers": [
              "prazer"
            ]
          },
          {
            "prompt": "> — Boa tarde! Meu nome é Marcos.\n> — Muito prazer, Marcos!\n> — ___ Sou do Peru. Trabalho em um banco.",
            "answers": [
              "igualmente!",
              "igualmente"
            ]
          },
          {
            "prompt": "> — Boa tarde! Meu nome é Marcos.\n> — Muito prazer, Marcos!\n> — Igualmente! ___ do Peru. Trabalho em um banco.",
            "answers": [
              "sou"
            ]
          },
          {
            "prompt": "> — Boa tarde! Meu nome é Marcos.\n> — Muito prazer, Marcos!\n> — Igualmente! Sou do Peru. ___ em um banco.",
            "answers": [
              "trabalho"
            ]
          }
        ],
        "bank": [
          "nome",
          "Sou",
          "prazer",
          "Trabalho",
          "Igualmente",
          "tarde"
        ],
        "instructions": "### Ejercicio 3 · Completa el diálogo *(banco de palabras, 6 espacios)*",
        "id": "w1-p3"
      },
      {
        "type": "order",
        "title": "Ordena las palabras",
        "items": [
          {
            "words": [
              "nome",
              "Meu",
              "Ana",
              "é"
            ],
            "answer": "Meu nome é Ana."
          },
          {
            "words": [
              "Colômbia",
              "da",
              "Sou"
            ],
            "answer": "Sou da Colômbia."
          },
          {
            "words": [
              "uma",
              "Trabalho",
              "escola",
              "em"
            ],
            "answer": "Trabalho em uma escola."
          },
          {
            "words": [
              "em",
              "Prazer",
              "conhecê-la"
            ],
            "answer": "Prazer em conhecê-la."
          }
        ],
        "instructions": "### Ejercicio 4 · Ordena las palabras *(arrastrar, 4 frases)*",
        "id": "w1-p4"
      },
      {
        "type": "mc",
        "title": "¿Obrigado u obrigada?",
        "items": [
          {
            "prompt": "Carlos recibe un café",
            "options": [
              "Obrigado",
              "Obrigada"
            ],
            "answer": 0
          },
          {
            "prompt": "María recibe un regalo",
            "options": [
              "Obrigado",
              "Obrigada"
            ],
            "answer": 1
          },
          {
            "prompt": "La profesora Sofía agradece a un alumno",
            "options": [
              "Obrigado",
              "Obrigada"
            ],
            "answer": 1
          },
          {
            "prompt": "Pedro le dice a Lucía:",
            "options": [
              "Obrigado",
              "Obrigada"
            ],
            "answer": 0
          }
        ],
        "instructions": "### Ejercicio 5 · ¿Obrigado u obrigada? *(opción múltiple, 4 ítems)*",
        "id": "w1-p5"
      },
      {
        "type": "fill",
        "title": "¿Do, da o de?",
        "items": [
          {
            "prompt": "Sou ___ Colômbia.",
            "answers": [
              "da"
            ]
          },
          {
            "prompt": "Sou ___ Brasil.",
            "answers": [
              "do"
            ]
          },
          {
            "prompt": "Sou ___ Bogotá.",
            "answers": [
              "de"
            ]
          },
          {
            "prompt": "Sou ___ México.",
            "answers": [
              "do"
            ]
          },
          {
            "prompt": "Sou ___ Costa Rica.\n\nPuntuación de la práctica: se guarda el mejor intento. El alumno puede repetirla sin límite. No cuenta para la nota; sirve para practicar.",
            "answers": [
              "da"
            ]
          }
        ],
        "instructions": "### Ejercicio 6 · ¿Do, da o de? *(completar, 5 ítems)*",
        "id": "w1-p6"
      }
    ],
    "homework": {
      "title": "Minha apresentação",
      "description": "**\"Minha apresentação\"**: grabar un audio de 30 a 60 segundos (o escribir 5 frases) presentándose: saludo, nombre, origen, profesión o trabajo y despedida.\n\n**Rúbrica (10 puntos)**\n| Criterio | Puntos |\n|---|---|\n| Saludo y despedida adecuados | 2 |\n| Dice nombre y origen (con do/da/de correcto) | 3 |\n| Dice profesión o trabajo | 2 |\n| Pronunciación comprensible / ortografía | 2 |\n| Uso correcto de obrigado/obrigada (o fórmula de cortesía) | 1 |\n\n*Alternativa sin app: enviar el audio por WhatsApp; el profesor registra la nota en la plataforma.*",
      "rubric": [
        {
          "criterion": "Saludo y despedida adecuados",
          "points": 2
        },
        {
          "criterion": "Dice nombre y origen (con do/da/de correcto)",
          "points": 3
        },
        {
          "criterion": "Dice profesión o trabajo",
          "points": 2
        },
        {
          "criterion": "Pronunciación comprensible / ortografía",
          "points": 2
        },
        {
          "criterion": "Uso correcto de obrigado/obrigada (o fórmula de cortesía)",
          "points": 1
        }
      ]
    },
    "quiz": [
      {
        "type": "tf",
        "title": "\"Boa noite\" sirve para saludar y para despedirse.",
        "items": [
          {
            "statement": "\"Boa noite\" sirve para saludar y para despedirse.",
            "answer": true
          }
        ],
        "id": "w1-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Saludo correcto a las 2:00 p. m. → ___",
            "answers": [
              "boa tarde"
            ]
          }
        ],
        "id": "w1-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Respuesta a \"Muito prazer\" → ___",
            "answers": [
              "igualmente"
            ]
          }
        ],
        "id": "w1-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Una mujer agradece diciendo → ___",
            "answers": [
              "obrigada"
            ]
          }
        ],
        "id": "w1-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Forma formal de \"você\" para un hombre → ___",
            "answers": [
              "o senhor"
            ]
          }
        ],
        "id": "w1-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Completa: \"Sou ___ Colômbia.\"",
            "answers": [
              "da"
            ]
          }
        ],
        "id": "w1-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Completa: \"Meu ___ é Pedro.\"",
            "answers": [
              "nome"
            ]
          }
        ],
        "id": "w1-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Até amanhã\" significa → ___",
            "answers": [
              "hasta mañana"
            ]
          }
        ],
        "id": "w1-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "¿Cuál es informal? → ___",
            "answers": [
              "oi, tudo bem?"
            ]
          }
        ],
        "id": "w1-q9"
      },
      {
        "type": "order",
        "title": "Ordena",
        "items": [
          {
            "words": [
              "engenheira",
              "Sou"
            ],
            "answer": "Sou engenheira."
          }
        ],
        "id": "w1-q10"
      }
    ],
    "teacherPlan": "| Tiempo | Actividad |\n|---|---|\n| 10′ | Calentamiento: palabras que ya conocen del portugués (música, fútbol, novelas). |\n| 25′ | Saludos en LA p. 1 y lectura guiada de la tarjeta de Carlos Henrique. |\n| 25′ | Vocabulario y pronunciación: dj/tch, obrigado/obrigada, do/da/de. |\n| 10′ | Pausa. |\n| 30′ | Role-play en parejas: hotel, oficina, fiesta (formal vs. informal), con rotación de parejas. |\n| 15′ | CE p. 7, ej. 1. |\n| 5′ | Cierre: explicar la práctica, la tarea y la mini-evaluación de la app. |"
  },
  {
    "n": 2,
    "title": "\"Sons do português\"",
    "dates": "11–15 de enero de 2027 · 2 horas",
    "classNote": "**11–15 de enero de 2027 · 2 horas** · Clase en vivo: LA p. 1 y Apéndice I (alfabeto)",
    "objectives": [
      "Decir el alfabeto y deletrear su nombre.",
      "Reconocer los sonidos que no existen en español: **ão, nh, lh, ç, rr**, vocales nasales.",
      "Contar de 0 a 100.",
      "Dar un número de teléfono y un correo electrónico.",
      "Evitar 8 falsos amigos frecuentes."
    ],
    "theory": "### 1.1 El alfabeto (26 letras)\n| Letra | Nombre | Letra | Nombre | Letra | Nombre |\n|---|---|---|---|---|---|\n| A | á | J | jota | S | esse |\n| B | bê | K | cá | T | tê |\n| C | cê | L | ele | U | u |\n| D | dê | M | eme | V | vê |\n| E | é | N | ene | W | dáblio |\n| F | efe | O | ó | X | xis |\n| G | gê | P | pê | Y | ípsilon |\n| H | agá | Q | quê | Z | zê |\n| I | i | R | erre | | |\n\n**Para deletrear:** *Como se escreve?* → *Gê – e – erre – a – erre – dê – ó.*\n\n### 1.2 Sonidos clave (acento de Río)\n| Escritura | Suena como… | Ejemplos |\n|---|---|---|\n| **ão** | \"aun\" nasal, por la nariz | pão, não, São Paulo |\n| **nh** | ñ | amanhã, vinho, Espanha |\n| **lh** | \"lli\" suave (como *ll* de \"calle\" en algunos países) | trabalho, filho, mulher |\n| **ç** | s | almoço, açaí, licença |\n| **r** inicial y **rr** | j suave aspirada | Rio, rua, carro |\n| **r** entre vocales | r suave como en español | caro, Brasil |\n| **s** entre vocales | z (zumbido) | casa, mesa, empresa |\n| **s** final (Río) | \"sh\" | mais, três, dez |\n| **o** final átona | u | obrigado → *obrigadu* |\n| **e** final átona | i | noite → *nôitchi* |\n| **de / di** · **te / ti** | dji · tchi | cidade, tarde, leite |\n| **l** final | u | Brasil → *Brasiu*, sol |\n| **x** (casi siempre) | sh | xícara, abacaxi |\n| **j** · **g** + e/i | como \"y\" fuerte francesa (*ʒ*) | já, gente, Jorge |\n\n💡 Botón **🔊 Escuchar** en cada palabra (voz portugués de Brasil del navegador).\n\n### 1.3 Números 0–100\n| | | | |\n|---|---|---|---|\n| 0 zero | 6 seis | 12 doze | 18 dezoito |\n| 1 um / uma | 7 sete | 13 treze | 19 dezenove |\n| 2 dois / duas | 8 oito | 14 catorze (quatorze) | 20 vinte |\n| 3 três | 9 nove | 15 quinze | 30 trinta |\n| 4 quatro | 10 dez | 16 dezesseis | 40 quarenta · 50 cinquenta |\n| 5 cinco | 11 onze | 17 dezessete | 60 sessenta · 70 setenta · 80 oitenta · 90 noventa · 100 cem |\n\n- Se unen con **e**: 21 *vinte e um*, 47 *quarenta e sete*, 99 *noventa e nove*.\n- **um/uma** y **dois/duas** cambian con el género: *uma filha, duas irmãs*.\n- Al dictar teléfonos, para el 6 muchos brasileños dicen **meia** (de *meia dúzia*): *três-meia-dois*.\n\n### 1.4 Teléfono y correo\n- *Qual é o seu telefone?* → *É (11) 98765-4321.*\n- *Qual é o seu e-mail?* → *É gerardo.leyton@gmail.com*: **ponto**, **arroba** (@), **ponto com**, **traço** (-), **underline** (_).\n\n### 1.5 Falsos amigos\n| Portugués | Significa | ¡No es…! |\n|---|---|---|\n| esquisito | raro, extraño | exquisito (= *delicioso*) |\n| escritório | oficina | escritorio (= *mesa*) |\n| oficina | taller | oficina |\n| borracha | goma de borrar / caucho | borracha (= *bêbada*) |\n| polvo | pulpo | polvo (= *pó*) |\n| rato | ratón | rato (= *momento*) |\n| pelado | desnudo | calvo (= *careca*) |",
    "vocab": [
      {
        "pt": "arroba",
        "es": "@"
      },
      {
        "pt": "ponto",
        "es": "."
      },
      {
        "pt": "número",
        "es": "número"
      },
      {
        "pt": "telefone",
        "es": "telefone"
      },
      {
        "pt": "celular",
        "es": "celular"
      },
      {
        "pt": "e-mail",
        "es": "e-mail"
      },
      {
        "pt": "letra",
        "es": "letra"
      },
      {
        "pt": "soletrar",
        "es": "soletrar"
      },
      {
        "pt": "Como se escreve?",
        "es": "Como se escreve?"
      },
      {
        "pt": "Pode repetir?",
        "es": "Pode repetir?"
      },
      {
        "pt": "mais devagar",
        "es": "más despacio"
      },
      {
        "pt": "de novo",
        "es": "otra vez"
      }
    ],
    "dialogues": [
      {
        "title": "Diálogo modelo (original)",
        "context": "**Inscripción en una academia de idiomas en Río**",
        "lines": [
          {
            "speaker": "Atendente",
            "text": "Boa tarde! Qual é o seu nome completo?"
          },
          {
            "speaker": "Andrés",
            "text": "Andrés Vargas."
          },
          {
            "speaker": "Atendente",
            "text": "Como se escreve o sobrenome?"
          },
          {
            "speaker": "Andrés",
            "text": "Vê – a – erre – gê – a – esse."
          },
          {
            "speaker": "Atendente",
            "text": "Obrigada. E o seu telefone?"
          },
          {
            "speaker": "Andrés",
            "text": "É três-zero-um, quatro-meia-dois, nove-nove-oito-sete."
          },
          {
            "speaker": "Atendente",
            "text": "Pode repetir mais devagar, por favor?"
          },
          {
            "speaker": "Andrés",
            "text": "Claro! Três-zero-um… quatro-meia-dois… nove-nove-oito-sete."
          },
          {
            "speaker": "Atendente",
            "text": "Perfeito. E o e-mail?"
          },
          {
            "speaker": "Andrés",
            "text": "andres ponto vargas arroba gmail ponto com."
          },
          {
            "speaker": "Atendente",
            "text": "Muito bem. Bem-vindo à academia!"
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "¿Qué letra va después de \"Vê\"?",
              "options": [
                "a",
                "esse",
                "erre"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Qué significa \"meia\" en el teléfono?",
              "options": [
                "seis",
                "três",
                "dois"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Qué pide la atendente cuando no entiende?",
              "options": [
                "Pode repetir mais devagar?",
                "Como se escreve?",
                "Qual é o seu telefone?"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Cómo se dice \"@\"?",
              "options": [
                "arroba",
                "ponto",
                "traço"
              ],
              "answer": 0
            }
          ],
          "id": "w2-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "listen",
        "title": "Escucha y elige",
        "items": [
          {
            "audio": "pão",
            "options": [
              {
                "text": "pão"
              },
              {
                "text": "pau"
              }
            ],
            "answer": 0
          },
          {
            "audio": "vinho",
            "options": [
              {
                "text": "vinho"
              },
              {
                "text": "vino"
              }
            ],
            "answer": 0
          },
          {
            "audio": "filho",
            "options": [
              {
                "text": "filho"
              },
              {
                "text": "filo"
              }
            ],
            "answer": 0
          },
          {
            "audio": "carro",
            "options": [
              {
                "text": "caro"
              },
              {
                "text": "carro"
              }
            ],
            "answer": 1
          },
          {
            "audio": "casa",
            "options": [
              {
                "text": "casa (s=z)"
              },
              {
                "text": "caça (ç=s)"
              }
            ],
            "answer": 0
          },
          {
            "audio": "avó",
            "options": [
              {
                "text": "avô"
              },
              {
                "text": "avó"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "**Ej. 1 · Escucha y elige** *(audio, 6)*",
        "id": "w2-p1"
      },
      {
        "type": "fill",
        "title": "Número en letras",
        "items": [
          {
            "prompt": "15 → ___",
            "answers": [
              "quinze"
            ]
          },
          {
            "prompt": "16 → ___",
            "answers": [
              "dezesseis"
            ]
          },
          {
            "prompt": "22 → ___",
            "answers": [
              "vinte e dois"
            ]
          },
          {
            "prompt": "48 → ___",
            "answers": [
              "quarenta e oito"
            ]
          },
          {
            "prompt": "73 → ___",
            "answers": [
              "setenta e três"
            ]
          },
          {
            "prompt": "100 → ___",
            "answers": [
              "cem"
            ]
          }
        ],
        "instructions": "**Ej. 2 · Número en letras** *(escribir, 6)*",
        "id": "w2-p2"
      },
      {
        "type": "match",
        "title": "Une el número y la palabra",
        "pairs": [
          {
            "left": "14",
            "right": "catorze"
          },
          {
            "left": "19",
            "right": "dezenove"
          },
          {
            "left": "30",
            "right": "trinta"
          },
          {
            "left": "50",
            "right": "cinquenta"
          },
          {
            "left": "60",
            "right": "sessenta"
          },
          {
            "left": "90",
            "right": "noventa"
          }
        ],
        "instructions": "**Ej. 3 · Une el número y la palabra** *(emparejar, 6)*",
        "id": "w2-p3"
      },
      {
        "type": "classify",
        "title": "¿Qué sonido tiene?",
        "categories": [
          "ñ",
          "lli",
          "s",
          "j"
        ],
        "items": [
          {
            "text": "amanhã",
            "category": "ñ"
          },
          {
            "text": "trabalho",
            "category": "lli"
          },
          {
            "text": "almoço",
            "category": "s"
          },
          {
            "text": "Rio",
            "category": "j"
          },
          {
            "text": "Espanha",
            "category": "ñ"
          },
          {
            "text": "mulher",
            "category": "lli"
          },
          {
            "text": "licença",
            "category": "s"
          },
          {
            "text": "carro",
            "category": "j"
          }
        ],
        "instructions": "**Ej. 4 · ¿Qué sonido tiene?** *(clasificar en ñ / lli / s / j suave, 8)*",
        "id": "w2-p4"
      },
      {
        "type": "mc",
        "title": "Falsos amigos",
        "items": [
          {
            "prompt": "\"Trabalho num escritório\"",
            "options": [
              "oficina",
              "rara",
              "goma de borrar"
            ],
            "answer": 0
          },
          {
            "prompt": "\"A comida está esquisita\"",
            "options": [
              "rara",
              "oficina",
              "goma de borrar"
            ],
            "answer": 0
          },
          {
            "prompt": "\"Tem uma borracha?\"",
            "options": [
              "goma de borrar",
              "oficina",
              "rara"
            ],
            "answer": 0
          },
          {
            "prompt": "\"Levo o carro à oficina\"",
            "options": [
              "taller",
              "oficina",
              "rara"
            ],
            "answer": 0
          },
          {
            "prompt": "\"Um rato na cozinha!\"",
            "options": [
              "ratón",
              "oficina",
              "rara"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 5 · Falsos amigos** *(opción múltiple, 5)*",
        "id": "w2-p5"
      },
      {
        "type": "fill",
        "title": "Dictado de correo",
        "items": [
          {
            "prompt": "🔊 \"ana ponto silva arroba gmail ponto com\" → ___",
            "answers": [
              "ana.silva@gmail.com"
            ],
            "audio": "ana ponto silva arroba gmail ponto com"
          },
          {
            "prompt": "🔊 \"contato traço escola arroba uol ponto com ponto br\" → ___",
            "answers": [
              "contato-escola@uol.com.br"
            ],
            "audio": "contato traço escola arroba uol ponto com ponto br"
          }
        ],
        "instructions": "**Ej. 6 · Dictado de correo** *(escribir lo que oyes, 2)*",
        "id": "w2-p6"
      }
    ],
    "homework": {
      "title": "Meu cartão de visita",
      "description": "**\"Meu cartão de visita\"**: audio de 30–60 s: saludo, nombre y **deletreo del apellido**, teléfono (número por número) y correo, despedida.\n| Criterio | Pts |\n|---|---|\n| Deletreo correcto del apellido | 3 |\n| Teléfono dicho correctamente | 2 |\n| Correo con arroba/ponto | 2 |\n| Pronunciación de sonidos clave (ão, nh, lh, r) | 2 |\n| Saludo y despedida | 1 |",
      "rubric": [
        {
          "criterion": "Deletreo correcto del apellido",
          "points": 3
        },
        {
          "criterion": "Teléfono dicho correctamente",
          "points": 2
        },
        {
          "criterion": "Correo con arroba/ponto",
          "points": 2
        },
        {
          "criterion": "Pronunciación de sonidos clave (ão, nh, lh, r)",
          "points": 2
        },
        {
          "criterion": "Saludo y despedida",
          "points": 1
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "La letra H se llama → ___",
            "answers": [
              "agá"
            ]
          }
        ],
        "id": "w2-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"nh\" suena como → ___",
            "answers": [
              "ñ"
            ]
          }
        ],
        "id": "w2-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "17 = → ___",
            "answers": [
              "dezessete"
            ]
          }
        ],
        "id": "w2-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "50 = → ___",
            "answers": [
              "cinquenta"
            ]
          }
        ],
        "id": "w2-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"@\" = → ___",
            "answers": [
              "arroba"
            ]
          }
        ],
        "id": "w2-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Escritório\" = → ___",
            "answers": [
              "oficina"
            ]
          }
        ],
        "id": "w2-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "2 + mujeres: ___ irmãs",
            "answers": [
              "duas"
            ]
          }
        ],
        "id": "w2-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Meia\" en un teléfono = → ___",
            "answers": [
              "6"
            ]
          }
        ],
        "id": "w2-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Pedir que repitan despacio → ___",
            "answers": [
              "pode repetir mais devagar?"
            ]
          }
        ],
        "id": "w2-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Rio\" empieza con sonido de → ___",
            "answers": [
              "j suave"
            ]
          }
        ],
        "id": "w2-q10"
      }
    ],
    "teacherPlan": "10′ canción brasileña corta (identificar ão, nh) · 25′ alfabeto y deletreo en parejas · 25′ sonidos clave con pares mínimos · 10′ pausa · 30′ juego \"bingo de números\" y dictado de teléfonos · 15′ falsos amigos (tarjetas) · 5′ cierre y tarea."
  },
  {
    "n": 3,
    "title": "\"De onde você é?\"",
    "dates": "18–22 de enero de 2027 · 2 horas",
    "classNote": "**18–22 de enero de 2027 · 2 horas** · Clase en vivo: LA pp. 3 y 7",
    "objectives": [
      "Decir y preguntar la nacionalidad y el origen.",
      "Usar los pronombres **eu, você, ele, ela, nós, vocês, eles, elas**.",
      "Usar **ser** para nacionalidad y profesión.",
      "Decir dónde trabaja (**no / na / num / numa**).",
      "Nombrar 20 profesiones."
    ],
    "theory": "### 1.1 Pronombres y verbo SER\n| Pronombre | SER | Ejemplo |\n|---|---|---|\n| eu | **sou** | Eu sou colombiano. |\n| você | **é** | Você é brasileira? |\n| ele / ela | **é** | Ela é médica. |\n| nós | **somos** | Nós somos estudantes. |\n| vocês | **são** | Vocês são peruanos? |\n| eles / elas | **são** | Eles são engenheiros. |\n\n💡 En la conversación, **a gente** (= nosotros) es muy común y va con el verbo como *ele*: *A gente é da Colômbia.*\n💡 **Tu** se usa en el sur y el norte de Brasil, pero en Río y São Paulo lo normal es **você**.\n\n### 1.2 Nacionalidades\n| País | Masculino | Femenino |\n|---|---|---|\n| o Brasil | brasileiro | brasileira |\n| a Colômbia | colombiano | colombiana |\n| a Costa Rica | costarriquenho | costarriquenha |\n| a Venezuela | venezuelano | venezuelana |\n| o México | mexicano | mexicana |\n| a Argentina | argentino | argentina |\n| o Peru | peruano | peruana |\n| o Chile | chileno | chilena |\n| a Espanha | espanhol | espanhola |\n| Portugal | português | portuguesa |\n| os Estados Unidos | americano / estadunidense | americana / estadunidense |\n| a França | francês | francesa |\n| a Itália | italiano | italiana |\n| a Alemanha | alemão | alemã |\n| o Japão | japonês | japonesa |\n\n**Regla rápida:** -o → -a · -ês → -esa · -ão → -ã · -ol → -ola.\n\n### 1.3 Preguntar\n- *De onde você é?* → *Sou da Venezuela, de Caracas.*\n- *Qual é a sua nacionalidade?* → *Sou venezuelano.*\n- *Onde você mora?* → *Moro em Bogotá.* (**morar** = vivir)\n- *O que você faz?* / *Qual é a sua profissão?* → *Sou contadora.*\n\n### 1.4 Dónde trabajo: em + artículo\n| em + o = **no** | em + a = **na** | em + um = **num** | em + uma = **numa** |\n|---|---|---|---|\n| Trabalho **no** hospital. | Trabalho **na** universidade. | Trabalho **num** banco. | Trabalho **numa** loja. |\n\n### 1.5 Profesiones\nprofessor(a) · médico(a) · enfermeiro(a) · engenheiro(a) · advogado(a) · contador(a) · arquiteto(a) · dentista · vendedor(a) · secretário(a) · empresário(a) · cozinheiro(a) · garçom / garçonete · motorista · programador(a) · jornalista · estudante · aposentado(a) (jubilado) · dono(a) de casa · desempregado(a)",
    "vocab": [
      {
        "pt": "professor",
        "es": "a"
      },
      {
        "pt": "médico",
        "es": "a"
      },
      {
        "pt": "enfermeiro",
        "es": "a"
      },
      {
        "pt": "engenheiro",
        "es": "a"
      },
      {
        "pt": "advogado",
        "es": "a"
      },
      {
        "pt": "contador",
        "es": "a"
      },
      {
        "pt": "arquiteto",
        "es": "a"
      },
      {
        "pt": "vendedor",
        "es": "a"
      },
      {
        "pt": "secretário",
        "es": "a"
      },
      {
        "pt": "empresário",
        "es": "a"
      },
      {
        "pt": "cozinheiro",
        "es": "a"
      },
      {
        "pt": "programador",
        "es": "a"
      },
      {
        "pt": "desempregado",
        "es": "a"
      }
    ],
    "dialogues": [
      {
        "title": "Diálogo modelo (original)",
        "context": "**En una feria de negocios en São Paulo**",
        "lines": [
          {
            "speaker": "Beatriz",
            "text": "Oi! Tudo bem? Eu sou a Beatriz."
          },
          {
            "speaker": "Camilo",
            "text": "Tudo ótimo! Muito prazer, Beatriz. Eu me chamo Camilo."
          },
          {
            "speaker": "Beatriz",
            "text": "Prazer! Você é espanhol?"
          },
          {
            "speaker": "Camilo",
            "text": "Não, sou colombiano, de Medellín. E você, é paulista?"
          },
          {
            "speaker": "Beatriz",
            "text": "Não, sou carioca, do Rio. Mas moro em São Paulo."
          },
          {
            "speaker": "Camilo",
            "text": "Que legal! O que você faz?"
          },
          {
            "speaker": "Beatriz",
            "text": "Sou arquiteta. Trabalho numa construtora. E você?"
          },
          {
            "speaker": "Camilo",
            "text": "Sou programador. Trabalho numa empresa de tecnologia."
          },
          {
            "speaker": "Beatriz",
            "text": "Ah, e aquele senhor é seu colega?"
          },
          {
            "speaker": "Camilo",
            "text": "É, sim. Ele é o Diego. Ele é mexicano."
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "¿De dónde es Beatriz?",
              "options": [
                "De Río (carioca)",
                "De São Paulo",
                "De Medellín"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Dónde vive?",
              "options": [
                "En São Paulo",
                "En Lisboa",
                "En Bogotá"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Profesión de Camilo?",
              "options": [
                "Programador",
                "Arquiteta",
                "Dentista"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Nacionalidad de Diego?",
              "options": [
                "Mexicano",
                "Colombiano",
                "Brasileiro"
              ],
              "answer": 0
            }
          ],
          "id": "w3-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "fill",
        "title": "Conjuga SER",
        "items": [
          {
            "prompt": "Eu ___",
            "answers": [
              "sou"
            ]
          },
          {
            "prompt": "Ela ___",
            "answers": [
              "é"
            ]
          },
          {
            "prompt": "Nós ___",
            "answers": [
              "somos"
            ]
          },
          {
            "prompt": "Vocês ___",
            "answers": [
              "são"
            ]
          },
          {
            "prompt": "Você ___",
            "answers": [
              "é"
            ]
          },
          {
            "prompt": "Eles ___",
            "answers": [
              "são"
            ]
          }
        ],
        "instructions": "**Ej. 1 · Conjuga SER** *(completar, 6)*",
        "id": "w3-p1"
      },
      {
        "type": "fill",
        "title": "Femenino",
        "items": [
          {
            "prompt": "brasileiro → ___",
            "answers": [
              "brasileira"
            ]
          },
          {
            "prompt": "francês → ___",
            "answers": [
              "francesa"
            ]
          },
          {
            "prompt": "alemão → ___",
            "answers": [
              "alemã"
            ]
          },
          {
            "prompt": "espanhol → ___",
            "answers": [
              "espanhola"
            ]
          },
          {
            "prompt": "costarriquenho → ___",
            "answers": [
              "costarriquenha"
            ]
          },
          {
            "prompt": "português → ___",
            "answers": [
              "portuguesa"
            ]
          }
        ],
        "instructions": "**Ej. 2 · Femenino** *(escribir, 6)*",
        "id": "w3-p2"
      },
      {
        "type": "mc",
        "title": "¿No, na, num o numa?",
        "items": [
          {
            "prompt": "Trabalho ___ hospital Santa Lúcia",
            "options": [
              "no",
              "na",
              "num",
              "numa"
            ],
            "answer": 0
          },
          {
            "prompt": "___ universidade",
            "options": [
              "no",
              "na",
              "num",
              "numa"
            ],
            "answer": 1
          },
          {
            "prompt": "___ banco (cualquiera)",
            "options": [
              "no",
              "na",
              "num",
              "numa"
            ],
            "answer": 2
          },
          {
            "prompt": "___ loja de roupas",
            "options": [
              "no",
              "na",
              "num",
              "numa"
            ],
            "answer": 3
          },
          {
            "prompt": "Moro ___ Rio de Janeiro",
            "options": [
              "no",
              "na",
              "num",
              "numa"
            ],
            "answer": 0
          },
          {
            "prompt": "Estudo ___ Escola Gerardo Leyton",
            "options": [
              "no",
              "na",
              "num",
              "numa"
            ],
            "answer": 1
          }
        ],
        "instructions": "**Ej. 3 · ¿No, na, num o numa?** *(opción múltiple, 6)*",
        "id": "w3-p3"
      },
      {
        "type": "match",
        "title": "Une profesión y lugar",
        "pairs": [
          {
            "left": "enfermeira",
            "right": "hospital"
          },
          {
            "left": "professor",
            "right": "escola"
          },
          {
            "left": "garçom",
            "right": "restaurante"
          },
          {
            "left": "advogada",
            "right": "escritório"
          },
          {
            "left": "cozinheiro",
            "right": "cozinha"
          },
          {
            "left": "vendedora",
            "right": "loja"
          }
        ],
        "instructions": "**Ej. 4 · Une profesión y lugar** *(emparejar, 6)*",
        "id": "w3-p4"
      },
      {
        "type": "order",
        "title": "Ordena",
        "items": [
          {
            "words": [
              "é",
              "Ela",
              "mexicana"
            ],
            "answer": "Ela é mexicana."
          },
          {
            "words": [
              "você",
              "onde",
              "De",
              "é"
            ],
            "answer": "De onde você é?"
          },
          {
            "words": [
              "Nós",
              "colombianos",
              "somos"
            ],
            "answer": "Nós somos colombianos."
          },
          {
            "words": [
              "numa",
              "Trabalho",
              "empresa"
            ],
            "answer": "Trabalho numa empresa."
          }
        ],
        "instructions": "**Ej. 5 · Ordena** *(4)*",
        "id": "w3-p5"
      },
      {
        "type": "tf",
        "title": "Lectura: tarjetas de perfil",
        "context": "Rafael Souza, 34, carioca, dentista, trabalha numa clínica em Copacabana.",
        "items": [
          {
            "statement": "Rafael es de São Paulo",
            "answer": false
          },
          {
            "statement": "Es dentista",
            "answer": true
          },
          {
            "statement": "Trabaja en un hospital",
            "answer": false
          },
          {
            "statement": "Es brasileño",
            "answer": true
          }
        ],
        "instructions": "**Ej. 6 · Lectura",
        "id": "w3-p6"
      }
    ],
    "homework": {
      "title": "Pessoas famosas",
      "description": "**\"Pessoas famosas\"**: escribir o grabar la presentación de 3 personas famosas (nombre, nacionalidad, profesión). Ej.: *Shakira é colombiana. Ela é cantora.*\n| Criterio | Pts |\n|---|---|\n| Nacionalidad con concordancia de género | 3 |\n| Verbo ser correcto | 3 |\n| Profesión correcta | 2 |\n| Pronunciación / ortografía | 2 |",
      "rubric": [
        {
          "criterion": "Nacionalidad con concordancia de género",
          "points": 3
        },
        {
          "criterion": "Verbo ser correcto",
          "points": 3
        },
        {
          "criterion": "Profesión correcta",
          "points": 2
        },
        {
          "criterion": "Pronunciación / ortografía",
          "points": 2
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Nós ___ estudantes",
            "answers": [
              "somos"
            ]
          }
        ],
        "id": "w3-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Eles ___ peruanos",
            "answers": [
              "são"
            ]
          }
        ],
        "id": "w3-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Femenino de alemão → ___",
            "answers": [
              "alemã"
            ]
          }
        ],
        "id": "w3-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Trabalho ___ banco\" (uno cualquiera)",
            "answers": [
              "num"
            ]
          }
        ],
        "id": "w3-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Moro\" significa → ___",
            "answers": [
              "vivo"
            ]
          }
        ],
        "id": "w3-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Carioca es alguien de → ___",
            "answers": [
              "río de janeiro"
            ]
          }
        ],
        "id": "w3-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Pregunta por la profesión → ___",
            "answers": [
              "o que você faz?"
            ]
          }
        ],
        "id": "w3-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Femenino de francês → ___",
            "answers": [
              "francesa"
            ]
          }
        ],
        "id": "w3-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Aposentado = → ___",
            "answers": [
              "jubilado"
            ]
          }
        ],
        "id": "w3-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "A gente = → ___",
            "answers": [
              "nosotros"
            ]
          }
        ],
        "id": "w3-q10"
      }
    ],
    "teacherPlan": "10′ banderas: ¿qué país es? · 25′ LA p. 3 nacionalidades · 25′ ser y profesiones (LA p. 7) · 10′ pausa · 30′ juego \"¿Quién soy?\" con tarjetas de famosos · 15′ no/na/num/numa · 5′ cierre."
  },
  {
    "n": 4,
    "title": "\"Minha família\"",
    "dates": "25–29 de enero de 2027 · 2 horas",
    "classNote": "**25–29 de enero de 2027 · 2 horas** · Clase en vivo: LA pp. 4–5 y 28 (entrevista de Benedita Costa) · CE p. 7 ej. 2",
    "objectives": [
      "Nombrar a los miembros de la familia.",
      "Decir el estado civil.",
      "Usar **ter**: *Tenho dois filhos*.",
      "Preguntar y decir la edad.",
      "Usar posesivos **meu, minha, seu, sua, dele, dela**."
    ],
    "theory": "### 1.1 La familia\n| Masculino | Femenino | Plural |\n|---|---|---|\n| pai | mãe | **pais** (padres) |\n| filho | filha | filhos |\n| irmão | irmã | irmãos |\n| avô | avó | avós |\n| neto | neta | netos |\n| tio | tia | tios |\n| primo | prima | primos |\n| sobrinho | sobrinha | sobrinhos |\n| marido / esposo | mulher / esposa | — |\n| namorado | namorada | (novio/a) |\n| sogro | sogra | sogros |\n| cunhado | cunhada | cunhados |\n\n⚠️ **parentes** = familiares (no \"padres\"). **avô** (ô cerrada) = abuelo · **avó** (ó abierta) = abuela.\n\n### 1.2 Estado civil\nsolteiro(a) · casado(a) · divorciado(a) · separado(a) · viúvo(a) · *Sou casada.* · *Estou solteiro.* (también se oye con **estar**)\n\n### 1.3 Verbo TER\n| eu **tenho** | você / ele / ela **tem** | nós **temos** | vocês / eles / elas **têm** |\n|---|---|---|---|\n- *Você tem filhos?* → *Tenho, sim. Tenho uma filha.* / *Não, não tenho filhos.*\n- 💡 En Brasil se responde repitiendo el verbo: *Tem irmãos? — Tenho.*\n\n### 1.4 La edad\n*Quantos anos você tem?* → *Tenho trinta e cinco anos.* · *Meu filho tem oito anos.*\n\n### 1.5 Posesivos\n| | Masculino | Femenino |\n|---|---|---|\n| mi(s) | meu / meus | minha / minhas |\n| tu / su (de você) | seu / seus | sua / suas |\n| de él / de ella | o … **dele** / o … **dela** | a … **dele** / a … **dela** |\n\n*Minha mãe é professora.* · *O marido dela é médico.* (= su esposo, el de ella)",
    "vocab": [
      {
        "pt": "mais velho",
        "es": "mayor"
      },
      {
        "pt": "mais novo",
        "es": "menor"
      },
      {
        "pt": "único/a",
        "es": "hijo único"
      },
      {
        "pt": "gêmeos",
        "es": "gemelos"
      },
      {
        "pt": "cachorro",
        "es": "perro"
      },
      {
        "pt": "gato",
        "es": "gato"
      },
      {
        "pt": "família grande / pequena",
        "es": "família grande / pequena"
      }
    ],
    "dialogues": [
      {
        "title": "Lectura guiada (original)",
        "context": "**\"A família da Juliana\"**",
        "lines": [
          {
            "speaker": "",
            "text": "Oi! Eu sou a Juliana, tenho 38 anos e sou de Belo Horizonte. Sou casada com o Marcelo. Ele é engenheiro e tem 40 anos. Nós temos dois filhos: o Lucas, de 10 anos, e a Sofia, de 6. Meus pais moram perto da gente. Minha mãe se chama Teresa e é aposentada. Meu pai, o Antônio, ainda trabalha: ele tem uma padaria. Eu tenho um irmão mais novo, o Rafael. Ele é solteiro e mora em Lisboa. Ah, e a gente tem um cachorro, o Bolinha!"
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "Juliana es soltera",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "Tiene dos hijos",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "Sofía es la mayor",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "La madre de Juliana trabaja en una panadería",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "Rafael vive en Portugal",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "Bolinha es el perro",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            }
          ],
          "id": "w4-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "match",
        "title": "Árbol genealógico interactivo",
        "pairs": [
          {
            "left": "la madre de mi madre",
            "right": "avó"
          },
          {
            "left": "el hijo de mi hermano",
            "right": "sobrinho"
          },
          {
            "left": "la hermana de mi padre",
            "right": "tia"
          },
          {
            "left": "el padre de mi esposa",
            "right": "sogro"
          },
          {
            "left": "el hijo de mi tío",
            "right": "primo"
          },
          {
            "left": "la hija de mi hijo",
            "right": "neta"
          }
        ],
        "instructions": "**Ej. 1 · Árbol genealógico interactivo** *(arrastrar nombres, 6)*",
        "id": "w4-p1"
      },
      {
        "type": "fill",
        "title": "Conjuga TER",
        "items": [
          {
            "prompt": "Eu ___",
            "answers": [
              "tenho"
            ]
          },
          {
            "prompt": "Ela ___",
            "answers": [
              "tem"
            ]
          },
          {
            "prompt": "Nós ___",
            "answers": [
              "temos"
            ]
          },
          {
            "prompt": "Eles ___",
            "answers": [
              "têm"
            ]
          },
          {
            "prompt": "Você ___",
            "answers": [
              "tem"
            ]
          },
          {
            "prompt": "Vocês ___",
            "answers": [
              "têm"
            ]
          }
        ],
        "instructions": "**Ej. 2 · Conjuga TER** *(completar, 6)*",
        "id": "w4-p2"
      },
      {
        "type": "fill",
        "title": "Meu o minha",
        "items": [
          {
            "prompt": "___ mãe",
            "answers": [
              "minha"
            ]
          },
          {
            "prompt": "___ pai",
            "answers": [
              "meu"
            ]
          },
          {
            "prompt": "___ irmãos",
            "answers": [
              "meus"
            ]
          },
          {
            "prompt": "___ primas",
            "answers": [
              "minhas"
            ]
          },
          {
            "prompt": "___ marido",
            "answers": [
              "meu"
            ]
          },
          {
            "prompt": "___ família",
            "answers": [
              "minha"
            ]
          }
        ],
        "instructions": "**Ej. 3 · Meu o minha** *(6)*",
        "id": "w4-p3"
      },
      {
        "type": "fill",
        "title": "Dele o dela",
        "items": [
          {
            "prompt": "Marcelo tiene un auto → ___",
            "answers": [
              "dele"
            ]
          },
          {
            "prompt": "Teresa tiene una casa → ___",
            "answers": [
              "dela"
            ]
          },
          {
            "prompt": "Antônio tiene una panadería → ___",
            "answers": [
              "dele"
            ]
          },
          {
            "prompt": "Juliana tiene un perro → ___",
            "answers": [
              "dela"
            ]
          }
        ],
        "instructions": "**Ej. 4 · Dele o dela** *(4)*",
        "id": "w4-p4"
      },
      {
        "type": "fill",
        "title": "Edad en letras",
        "items": [
          {
            "prompt": "Tenho 27 anos → ___",
            "answers": [
              "vinte e sete"
            ]
          },
          {
            "prompt": "Meu avô tem 81 → ___",
            "answers": [
              "oitenta e um"
            ]
          },
          {
            "prompt": "Minha filha tem 12 → ___",
            "answers": [
              "doze"
            ]
          }
        ],
        "instructions": "**Ej. 5 · Edad en letras** *(3)*",
        "id": "w4-p5"
      },
      {
        "type": "listen",
        "title": "Avô o avó",
        "items": [
          {
            "audio": "avó",
            "options": [
              {
                "text": "abuela"
              },
              {
                "text": "abuelo"
              }
            ],
            "answer": 0
          },
          {
            "audio": "avô",
            "options": [
              {
                "text": "abuela"
              },
              {
                "text": "abuelo"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "**Ej. 6 · Avô o avó** *(audio, 2)*",
        "id": "w4-p6"
      }
    ],
    "homework": {
      "title": "Minha família em uma foto",
      "description": "**\"Minha família em uma foto\"**: audio o texto (6–8 frases) presentando a tu familia con una foto real o un dibujo: nombres, parentesco, edad, profesión, estado civil.\n| Criterio | Pts |\n|---|---|\n| Vocabulario de familia correcto | 3 |\n| Verbo ter y edades | 2 |\n| Posesivos con concordancia | 2 |\n| Uso de ser (profesión) | 1 |\n| Pronunciación / ortografía | 2 |",
      "rubric": [
        {
          "criterion": "Vocabulario de familia correcto",
          "points": 3
        },
        {
          "criterion": "Verbo ter y edades",
          "points": 2
        },
        {
          "criterion": "Posesivos con concordancia",
          "points": 2
        },
        {
          "criterion": "Uso de ser (profesión)",
          "points": 1
        },
        {
          "criterion": "Pronunciación / ortografía",
          "points": 2
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Pais significa → ___",
            "answers": [
              "padres"
            ]
          }
        ],
        "id": "w4-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Parentes significa → ___",
            "answers": [
              "familiares"
            ]
          }
        ],
        "id": "w4-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Eu ___ dois irmãos",
            "answers": [
              "tenho"
            ]
          }
        ],
        "id": "w4-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Eles ___ uma casa",
            "answers": [
              "têm"
            ]
          }
        ],
        "id": "w4-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "La madre de mi esposo → ___",
            "answers": [
              "sogra"
            ]
          }
        ],
        "id": "w4-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "___ irmã",
            "answers": [
              "minha"
            ]
          }
        ],
        "id": "w4-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "El auto de Juliana → o carro → ___",
            "answers": [
              "dela"
            ]
          }
        ],
        "id": "w4-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Quantos anos você tem?\" pregunta por → ___",
            "answers": [
              "la edad"
            ]
          }
        ],
        "id": "w4-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Avó = → ___",
            "answers": [
              "abuela"
            ]
          }
        ],
        "id": "w4-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Viúvo = → ___",
            "answers": [
              "viudo"
            ]
          }
        ],
        "id": "w4-q10"
      }
    ],
    "teacherPlan": "10′ fotos de familias famosas · 25′ LA pp. 4–5 vocabulario · 25′ entrevista de Benedita Costa (LA p. 28) y verbo ter · 10′ pausa · 30′ cada alumno presenta su familia con foto · 15′ CE p. 7 ej. 2 · 5′ cierre."
  },
  {
    "n": 5,
    "title": "\"Que horas são?\"",
    "dates": "1–5 de febrero de 2027 · 2 horas",
    "classNote": "**1–5 de febrero de 2027 · 2 horas** · Clase en vivo: LA pp. 1 y 11",
    "objectives": [
      "Preguntar y decir la hora con cortesía.",
      "Decir a qué hora ocurre algo (**às oito**).",
      "Nombrar los días de la semana y los meses.",
      "Decir fechas y cumpleaños.",
      "Felicitar a alguien."
    ],
    "theory": "### 1.1 La hora\n| Hora | Portugués |\n|---|---|\n| 1:00 | **É** uma hora. |\n| 2:00 | **São** duas horas. |\n| 3:15 | São três e quinze. |\n| 4:30 | São quatro e meia. |\n| 4:45 | São quinze para as cinco. / Faltam quinze para as cinco. |\n| 12:00 (día) | É meio-dia. |\n| 00:00 | É meia-noite. |\n| 20:00 | São oito da noite. / São vinte horas. |\n\n- **É** con 1, meio-dia y meia-noite; **São** con las demás.\n- **da manhã** (mañana) · **da tarde** · **da noite**.\n- **A que horas…?** → **À** uma · **Às** duas · **Ao** meio-dia.\n- Pedir la hora: *Com licença, você tem horas?* / *Desculpe, que horas são?*\n\n### 1.2 Días de la semana\nsegunda-feira (lunes) · terça-feira · quarta-feira · quinta-feira · sexta-feira · sábado · domingo · **fim de semana**\n💡 En el habla se dice solo *segunda, terça, quarta…* · \"en el lunes\" = **na** segunda · \"los lunes\" = **às** segundas.\n\n### 1.3 Meses (con minúscula)\njaneiro · fevereiro · março · abril · maio · junho · julho · agosto · setembro · outubro · novembro · dezembro\n\n### 1.4 Fechas\n- *Que dia é hoje?* → *Hoje é dia 3 de fevereiro.*\n- El día 1 se dice **primeiro**: *primeiro de janeiro*.\n- *Quando é o seu aniversário?* → *É no dia 12 de maio.*\n- ⚠️ **aniversário** = cumpleaños (y también aniversario). **feriado** = día festivo.\n- Felicitar: **Parabéns!** · **Feliz aniversário!** · **Felicidades!**",
    "vocab": [
      {
        "pt": "segunda-feira",
        "es": "lunes"
      }
    ],
    "dialogues": [
      {
        "title": "Diálogo modelo (original)",
        "context": "**En la parada de autobús**",
        "lines": [
          {
            "speaker": "Mariana",
            "text": "Com licença, o senhor tem horas?"
          },
          {
            "speaker": "Senhor",
            "text": "Tenho, sim. São dez para as nove."
          },
          {
            "speaker": "Mariana",
            "text": "Obrigada! Ai, meu ônibus é às nove em ponto."
          },
          {
            "speaker": "Senhor",
            "text": "Fique tranquila, ele sempre atrasa um pouco."
          },
          {
            "speaker": "",
            "text": "*(Más tarde, en la oficina)*"
          },
          {
            "speaker": "Colega",
            "text": "Mariana, hoje é seu aniversário, né?"
          },
          {
            "speaker": "Mariana",
            "text": "É sim! Hoje é dia 4 de fevereiro."
          },
          {
            "speaker": "Colega",
            "text": "Parabéns! A gente vai almoçar junto ao meio-dia?"
          },
          {
            "speaker": "Mariana",
            "text": "Combinado! Ao meio-dia, então."
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "¿Qué hora es en la parada?",
              "options": [
                "8:50",
                "9:00",
                "12:00"
              ],
              "answer": 0
            },
            {
              "prompt": "¿A qué hora sale el bus?",
              "options": [
                "9:00 en punto",
                "8:50",
                "12:00"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Qué fecha es el cumpleaños?",
              "options": [
                "4 de febrero",
                "12 de maio",
                "3 de fevereiro"
              ],
              "answer": 0
            },
            {
              "prompt": "¿A qué hora almuerzan?",
              "options": [
                "12:00",
                "9:00",
                "8:50"
              ],
              "answer": 0
            }
          ],
          "id": "w5-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "clock",
        "title": "Reloj interactivo",
        "items": [
          {
            "prompt": "São três e meia",
            "answer": "3:30"
          },
          {
            "prompt": "É uma e dez",
            "answer": "1:10"
          },
          {
            "prompt": "São quinze para as oito",
            "answer": "7:45"
          },
          {
            "prompt": "É meio-dia",
            "answer": "12:00"
          },
          {
            "prompt": "São seis e vinte",
            "answer": "6:20"
          }
        ],
        "instructions": "**Ej. 1 · Reloj interactivo** *(mueve las agujas, 5)*",
        "id": "w5-p1"
      },
      {
        "type": "fill",
        "title": "¿É o São?",
        "items": [
          {
            "prompt": "___ uma hora",
            "answers": [
              "é"
            ]
          },
          {
            "prompt": "___ duas e meia",
            "answers": [
              "são"
            ]
          },
          {
            "prompt": "___ meio-dia",
            "answers": [
              "é"
            ]
          },
          {
            "prompt": "___ dez horas",
            "answers": [
              "são"
            ]
          },
          {
            "prompt": "___ meia-noite",
            "answers": [
              "é"
            ]
          },
          {
            "prompt": "___ onze e cinco",
            "answers": [
              "são"
            ]
          }
        ],
        "instructions": "**Ej. 2 · ¿É o São?** *(6)*",
        "id": "w5-p2"
      },
      {
        "type": "order",
        "title": "Ordena la semana",
        "items": [
          {
            "words": [
              "segunda"
            ],
            "answer": "terça → quarta → quinta → sexta → sábado → domingo"
          }
        ],
        "instructions": "**Ej. 3 · Ordena la semana** *(arrastrar, 7)*",
        "id": "w5-p3"
      },
      {
        "type": "fill",
        "title": "Fecha en letras",
        "items": [
          {
            "prompt": "1/1 → ___",
            "answers": [
              "primeiro de janeiro"
            ]
          },
          {
            "prompt": "25/12 → ___",
            "answers": [
              "vinte e cinco de dezembro"
            ]
          },
          {
            "prompt": "7/9 (independencia de Brasil) → ___",
            "answers": [
              "sete de setembro"
            ]
          },
          {
            "prompt": "15/3 → ___",
            "answers": [
              "quinze de março"
            ]
          }
        ],
        "instructions": "**Ej. 4 · Fecha en letras** *(4)*",
        "id": "w5-p4"
      },
      {
        "type": "fill",
        "title": "À, às o ao",
        "items": [
          {
            "prompt": "A aula é ___ oito",
            "answers": [
              "às"
            ]
          },
          {
            "prompt": "___ uma",
            "answers": [
              "à"
            ]
          },
          {
            "prompt": "___ meio-dia",
            "answers": [
              "ao"
            ]
          },
          {
            "prompt": "___ duas e meia",
            "answers": [
              "às"
            ]
          },
          {
            "prompt": "___ nove da noite",
            "answers": [
              "às"
            ]
          }
        ],
        "instructions": "**Ej. 5 · À, às o ao** *(5)*",
        "id": "w5-p5"
      },
      {
        "type": "mc",
        "title": "Situaciones",
        "items": [
          {
            "prompt": "Es el cumpleaños de tu amiga",
            "options": [
              "Parabéns!",
              "Com licença, tem horas?",
              "día festivo"
            ],
            "answer": 0
          },
          {
            "prompt": "Quieres saber la hora a un desconocido",
            "options": [
              "Com licença, tem horas?",
              "Parabéns!",
              "día festivo"
            ],
            "answer": 0
          },
          {
            "prompt": "Feriado significa",
            "options": [
              "día festivo",
              "Parabéns!",
              "Com licença, tem horas?"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 6 · Situaciones** *(opción múltiple, 3)*",
        "id": "w5-p6"
      }
    ],
    "homework": {
      "title": "Minha semana",
      "description": "**\"Minha semana\"**: audio o texto con tu agenda: 5 actividades con día y hora (*Na segunda, às sete da manhã, vou à academia*) + la fecha de tu cumpleaños.\n| Criterio | Pts |\n|---|---|\n| Horas correctas (é/são, às) | 3 |\n| Días de la semana | 2 |\n| Fecha del cumpleaños | 2 |\n| Pronunciación / ortografía | 2 |\n| Variedad y claridad | 1 |",
      "rubric": [
        {
          "criterion": "Horas correctas (é/são, às)",
          "points": 3
        },
        {
          "criterion": "Días de la semana",
          "points": 2
        },
        {
          "criterion": "Fecha del cumpleaños",
          "points": 2
        },
        {
          "criterion": "Pronunciación / ortografía",
          "points": 2
        },
        {
          "criterion": "Variedad y claridad",
          "points": 1
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "4:30 → ___",
            "answers": [
              "quatro e meia"
            ]
          }
        ],
        "id": "w5-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "12:00 del día → ___",
            "answers": [
              "meio-dia"
            ]
          }
        ],
        "id": "w5-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "___ uma hora",
            "answers": [
              "é"
            ]
          }
        ],
        "id": "w5-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Sexta-feira\" = → ___",
            "answers": [
              "viernes"
            ]
          }
        ],
        "id": "w5-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "El mes 3 → ___",
            "answers": [
              "março"
            ]
          }
        ],
        "id": "w5-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Día 1 de un mes se dice → ___",
            "answers": [
              "primeiro"
            ]
          }
        ],
        "id": "w5-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Aniversário = → ___",
            "answers": [
              "cumpleaños"
            ]
          }
        ],
        "id": "w5-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "A reunião é ___ três",
            "answers": [
              "às"
            ]
          }
        ],
        "id": "w5-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "7:45 → ___",
            "answers": [
              "quinze para as oito"
            ]
          }
        ],
        "id": "w5-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Fin de semana\" → ___",
            "answers": [
              "fim de semana"
            ]
          }
        ],
        "id": "w5-q10"
      }
    ],
    "teacherPlan": "10′ ¿qué hora es en Río ahora? (zona horaria) · 25′ la hora con relojes de papel · 25′ días, meses y fechas (LA pp. 1 y 11) · 10′ pausa · 30′ encuesta \"¿Cuándo es tu cumpleaños?\" en grupo y agenda en parejas · 15′ canción *Parabéns pra você* y feriados de Brasil · 5′ cierre."
  },
  {
    "n": 6,
    "title": "\"Carnaval e cultura\"",
    "dates": "8–12 de febrero de 2027 · 2 horas",
    "classNote": "**8–12 de febrero de 2027 · 2 horas** · Carnaval: 6–9 feb (martes de Carnaval 9 feb; Quarta-feira de Cinzas 10 feb) · Clase en vivo: LA pp. 2 y 6 + material de carnaval",
    "objectives": [
      "Conocer el Carnaval y sus variantes por región.",
      "Ubicar las 5 regiones de Brasil.",
      "Nombrar colores y ropa.",
      "Describir con adjetivos y concordancia (*camisa vermelha*).",
      "Expresar gustos con **gostar de**."
    ],
    "theory": "### 1.1 El Carnaval\n| Lugar | Cómo se vive |\n|---|---|\n| **Rio de Janeiro** | Desfile de **escolas de samba** en el **Sambódromo** y **blocos** en la calle. |\n| **Salvador (Bahia)** | **Trio elétrico** (camión con banda) y música **axé**. |\n| **Recife y Olinda (Pernambuco)** | **Frevo**, **maracatu** y bonecos gigantes. |\n| **São Paulo** | Desfiles en el Anhembi y blocos de calle cada vez más grandes. |\n\n⚠️ **fantasia** = disfraz (¡no fantasía!). Otras palabras: máscara · confete · serpentina · bloco · desfile · samba-enredo · purpurina (escarcha).\n\n### 1.2 Las regiones de Brasil\n**Norte** (Amazonas) · **Nordeste** (Bahia, Pernambuco) · **Centro-Oeste** (Brasília) · **Sudeste** (Rio, São Paulo, Minas Gerais) · **Sul** (Paraná, Santa Catarina, Rio Grande do Sul)\n\n### 1.3 Colores\nvermelho · azul · amarelo · verde · branco · preto · rosa · roxo (morado) · laranja · cinza (gris) · marrom · dourado · prateado\n- Cambian de género: vermelh**o**/vermelh**a**, amarel**o**/amarel**a**, branc**o**/branc**a**, pret**o**/pret**a**, roxo/roxa, dourado/dourada.\n- No cambian: azul, verde, rosa, laranja, cinza, marrom. Plural: azul → **azuis**, marrom → **marrons**.\n\n### 1.4 Ropa\ncamiseta · camisa · calça (pantalón) · saia (falda) · vestido · bermuda / short · sapato · tênis · sandália · chapéu · boné (gorra) · óculos\n\n### 1.5 Adjetivos y concordancia\nalegre · bonito(a) · lindo(a) · colorido(a) · animado(a) · cansado(a) · grande · pequeno(a) · feio(a) · caro(a) · barato(a)\n**El adjetivo va después del sustantivo** y concuerda: *uma saia amarela* · *dois chapéus pretos* · *uma fantasia linda*.\n\n### 1.6 Gustos: GOSTAR DE\n*Eu gosto **de** samba.* · *Você gosta **do** Carnaval?* · *Ela gosta **da** música.* · *Não gosto **de** multidão.*\nde + o = **do** · de + a = **da**",
    "vocab": [
      {
        "pt": "roxo",
        "es": "morado"
      },
      {
        "pt": "cinza",
        "es": "gris"
      },
      {
        "pt": "calça",
        "es": "pantalón"
      },
      {
        "pt": "saia",
        "es": "falda"
      },
      {
        "pt": "boné",
        "es": "gorra"
      },
      {
        "pt": "bonito",
        "es": "a"
      },
      {
        "pt": "lindo",
        "es": "a"
      },
      {
        "pt": "colorido",
        "es": "a"
      },
      {
        "pt": "animado",
        "es": "a"
      },
      {
        "pt": "cansado",
        "es": "a"
      },
      {
        "pt": "pequeno",
        "es": "a"
      },
      {
        "pt": "feio",
        "es": "a"
      },
      {
        "pt": "caro",
        "es": "a"
      },
      {
        "pt": "barato",
        "es": "a"
      }
    ],
    "dialogues": [
      {
        "title": "Lectura (original)",
        "context": "**\"Meu primeiro Carnaval no Rio\"**\n*(El texto usa algunos verbos en pasado: foi, comprou, estava. Solo se pide entenderlos, no usarlos.)*",
        "lines": [
          {
            "speaker": "",
            "text": "Em fevereiro, a Valentina, uma costarriquenha de 29 anos, foi ao Rio pela primeira vez. Ela comprou uma fantasia de borboleta, colorida e muito bonita. No sábado, ela foi a um bloco em Santa Teresa com amigos cariocas. Todo mundo estava alegre e animado! No domingo, ela assistiu ao desfile das escolas de samba no Sambódromo. \"Eu gosto muito do samba, mas o frevo de Recife também é lindo\", diz Valentina. Na Quarta-feira de Cinzas, ela estava cansada, mas feliz."
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "Valentina es colombiana",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "Su disfraz era de mariposa",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "Fue a un bloco el sábado",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "Vio el desfile en el Sambódromo",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "No le gusta el samba",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "El miércoles estaba cansada",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            }
          ],
          "id": "w6-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "fill",
        "title": "¿De qué color es?",
        "items": [
          {
            "prompt": "bandera de Brasil → ___",
            "answers": [
              "verde, amarelo, azul e branco"
            ]
          },
          {
            "prompt": "plátano → ___",
            "answers": [
              "amarelo"
            ]
          },
          {
            "prompt": "sangre / tomate → ___",
            "answers": [
              "vermelho"
            ]
          },
          {
            "prompt": "nieve → ___",
            "answers": [
              "branco"
            ]
          },
          {
            "prompt": "berenjena → ___",
            "answers": [
              "roxo"
            ]
          },
          {
            "prompt": "elefante → ___",
            "answers": [
              "cinza"
            ]
          }
        ],
        "instructions": "**Ej. 1 · ¿De qué color es?** *(imágenes, 6)*",
        "id": "w6-p1"
      },
      {
        "type": "mc",
        "title": "Concordancia",
        "items": [
          {
            "prompt": "uma camisa ___ (vermelho)",
            "options": [
              "vermelha",
              "branco",
              "pretas"
            ],
            "answer": 0
          },
          {
            "prompt": "um vestido ___ (branco)",
            "options": [
              "branco",
              "vermelha",
              "pretas"
            ],
            "answer": 0
          },
          {
            "prompt": "duas saias ___ (preto)",
            "options": [
              "pretas",
              "vermelha",
              "branco"
            ],
            "answer": 0
          },
          {
            "prompt": "uma calça ___ (azul)",
            "options": [
              "azul",
              "vermelha",
              "branco"
            ],
            "answer": 0
          },
          {
            "prompt": "dois bonés ___ (azul)",
            "options": [
              "azuis",
              "vermelha",
              "branco"
            ],
            "answer": 0
          },
          {
            "prompt": "uma fantasia ___ (lindo)",
            "options": [
              "linda",
              "vermelha",
              "branco"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 2 · Concordancia** *(elige, 6)*",
        "id": "w6-p2"
      },
      {
        "type": "mc",
        "title": "Viste al personaje",
        "items": [
          {
            "prompt": "camiseta",
            "options": [
              "camiseta verde",
              "bermuda azul",
              "tênis brancos"
            ],
            "answer": 0
          },
          {
            "prompt": "bermuda",
            "options": [
              "bermuda azul",
              "camiseta verde",
              "tênis brancos"
            ],
            "answer": 0
          },
          {
            "prompt": "tênis",
            "options": [
              "tênis brancos",
              "camiseta verde",
              "bermuda azul"
            ],
            "answer": 0
          },
          {
            "prompt": "boné",
            "options": [
              "boné vermelho",
              "camiseta verde",
              "bermuda azul"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 3 · Viste al personaje** *(arrastrar prendas, 4)*",
        "id": "w6-p3"
      },
      {
        "type": "match",
        "title": "Une la ciudad y el ritmo",
        "pairs": [
          {
            "left": "Rio",
            "right": "samba"
          },
          {
            "left": "Salvador",
            "right": "axé"
          },
          {
            "left": "Recife",
            "right": "frevo"
          },
          {
            "left": "Olinda",
            "right": "bonecos gigantes"
          }
        ],
        "instructions": "**Ej. 4 · Une la ciudad y el ritmo** *(4)*",
        "id": "w6-p4"
      },
      {
        "type": "fill",
        "title": "Do, da o de",
        "items": [
          {
            "prompt": "Gosto ___ carnaval",
            "answers": [
              "do"
            ]
          },
          {
            "prompt": "Gosto ___ música brasileira",
            "answers": [
              "da"
            ]
          },
          {
            "prompt": "Gosto ___ dançar",
            "answers": [
              "de"
            ]
          },
          {
            "prompt": "Ela gosta ___ samba",
            "answers": [
              "do"
            ]
          },
          {
            "prompt": "Você gosta ___ praia?",
            "answers": [
              "da"
            ]
          }
        ],
        "instructions": "**Ej. 5 · Do, da o de** *(5)*",
        "id": "w6-p5"
      },
      {
        "type": "mc",
        "title": "Falso amigo",
        "items": [
          {
            "prompt": "\"Que fantasia linda!\"",
            "options": [
              "¡Qué disfraz tan lindo!",
              "¡Qué fantasía tan linda!",
              "¡Qué ropa tan cara!"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 6 · Falso amigo** *(1)*",
        "id": "w6-p6"
      }
    ],
    "homework": {
      "title": "Minha fantasia",
      "description": "**\"Minha fantasia\"**: describe (audio o texto, 5–7 frases) el disfraz que usarías en el Carnaval: colores, ropa, adjetivos, y di qué ritmo te gusta más y por qué.\n| Criterio | Pts |\n|---|---|\n| Colores y ropa | 3 |\n| Concordancia de adjetivos | 3 |\n| Gostar de (do/da) | 2 |\n| Pronunciación / ortografía | 2 |",
      "rubric": [
        {
          "criterion": "Colores y ropa",
          "points": 3
        },
        {
          "criterion": "Concordancia de adjetivos",
          "points": 3
        },
        {
          "criterion": "Gostar de (do/da)",
          "points": 2
        },
        {
          "criterion": "Pronunciación / ortografía",
          "points": 2
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Fantasia = → ___",
            "answers": [
              "disfraz"
            ]
          }
        ],
        "id": "w6-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Ciudad del trio elétrico → ___",
            "answers": [
              "salvador"
            ]
          }
        ],
        "id": "w6-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Plural de azul → ___",
            "answers": [
              "azuis"
            ]
          }
        ],
        "id": "w6-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "uma saia ___",
            "answers": [
              "amarela"
            ]
          }
        ],
        "id": "w6-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Roxo = → ___",
            "answers": [
              "morado"
            ]
          }
        ],
        "id": "w6-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Gosto ___ música",
            "answers": [
              "da"
            ]
          }
        ],
        "id": "w6-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Región de Rio y São Paulo → ___",
            "answers": [
              "sudeste"
            ]
          }
        ],
        "id": "w6-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Calça = → ___",
            "answers": [
              "pantalón"
            ]
          }
        ],
        "id": "w6-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Ritmo de Recife → ___",
            "answers": [
              "frevo"
            ]
          }
        ],
        "id": "w6-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Día que termina el Carnaval → ___",
            "answers": [
              "quarta-feira de cinzas"
            ]
          }
        ],
        "id": "w6-q10"
      }
    ],
    "teacherPlan": "10′ video corto de un desfile · 25′ el Carnaval por regiones con mapa · 25′ colores y ropa (LA pp. 2 y 6) · 10′ pausa · 30′ \"desfile de fantasías\": cada uno describe un disfraz con imágenes · 15′ escuchar un samba-enredo y una marchinha · 5′ cierre."
  },
  {
    "n": 7,
    "title": "\"No restaurante / na padaria\"",
    "dates": "15–19 de febrero de 2027 · 2 horas",
    "classNote": "**15–19 de febrero de 2027 · 2 horas** · Clase en vivo: LA pp. 8, 14, 15 y 16 · CE p. 7 ej. 1",
    "objectives": [
      "Nombrar comidas y bebidas típicas de Brasil.",
      "Pedir con cortesía en un restaurante y una panadería.",
      "Preguntar precios y pagar.",
      "Entender reales y centavos.",
      "Evitar falsos amigos de la mesa."
    ],
    "theory": "### 1.1 Las comidas del día\n**café da manhã** (desayuno) · **almoço** · **lanche** (merienda) · **jantar** (cena)\n\n### 1.2 Comida brasileña\n| Comida | Qué es |\n|---|---|\n| pão francês | pan blanco crujiente de la padaria |\n| pão de queijo | panecito de queso (Minas Gerais) |\n| cafezinho | café pequeño y dulce, se ofrece siempre |\n| arroz e feijão | la base del almuerzo diario |\n| feijoada | fríjol negro con carnes de cerdo (miércoles y sábados) |\n| farofa | harina de yuca tostada |\n| churrasco | carnes a la parrilla (picanha) |\n| coxinha | croqueta de pollo en forma de gota |\n| açaí | crema helada de una fruta amazónica |\n| brigadeiro | dulce de chocolate en bolitas |\n| guaraná | gaseosa de una fruta amazónica |\n\n### 1.3 Pedir\n| Para… | Portugués |\n|---|---|\n| Pedir la carta | **O cardápio, por favor.** |\n| Pedir (cortés) | **Eu queria** um suco de laranja. |\n| Pedir (directo) | **Eu quero** uma água sem gás. |\n| Coloquial (padaria) | **Me vê** dois pães de queijo? |\n| Para mí | **Para mim**, uma salada. |\n| Pedir algo más | **Pode trazer** mais guardanapos? |\n| La cuenta | **A conta, por favor.** |\n| Precio | **Quanto é?** / **Quanto custa?** |\n| Pagar | **Aceita cartão?** · **Posso pagar com Pix?** |\n| Antes de comer | **Bom apetite!** |\n\n💡 **Pix** = pago instantáneo con el celular, muy usado en Brasil. **Restaurante por quilo** = te sirves y pagas por peso.\n\n### 1.4 El dinero\n**R$ 1,00** = um real · **R$ 2,00** = dois **reais** · **R$ 12,50** = doze reais e cinquenta centavos · La coma separa los centavos.\n\n### 1.5 Falsos amigos en la mesa\n| Portugués | Significa | ¡Cuidado! |\n|---|---|---|\n| **copo** | vaso (para beber) | *vaso* = florero |\n| **taça** | copa (de vino) | |\n| **talher** | cubiertos | |\n| **gorjeta** | propina | ⚠️ **propina** = soborno |\n| **garçom** | mesero | |\n| **lanche** | merienda / comida rápida | |\n| **sobremesa** | postre | no es \"sobre la mesa\" |\n\n**Taxa de serviço (10%)**: suele venir incluida en la cuenta y es opcional.",
    "vocab": [
      {
        "pt": "pão francês",
        "es": "pan blanco crujiente de la padaria"
      },
      {
        "pt": "pão de queijo",
        "es": "panecito de queso (Minas Gerais)"
      },
      {
        "pt": "cafezinho",
        "es": "café pequeño y dulce, se ofrece siempre"
      },
      {
        "pt": "arroz e feijão",
        "es": "la base del almuerzo diario"
      },
      {
        "pt": "feijoada",
        "es": "fríjol negro con carnes de cerdo (miércoles y sábados)"
      },
      {
        "pt": "farofa",
        "es": "harina de yuca tostada"
      },
      {
        "pt": "churrasco",
        "es": "carnes a la parrilla (picanha)"
      },
      {
        "pt": "coxinha",
        "es": "croqueta de pollo en forma de gota"
      },
      {
        "pt": "açaí",
        "es": "crema helada de una fruta amazónica"
      },
      {
        "pt": "brigadeiro",
        "es": "dulce de chocolate en bolitas"
      },
      {
        "pt": "guaraná",
        "es": "gaseosa de una fruta amazónica"
      },
      {
        "pt": "copo",
        "es": "vaso (para beber)"
      },
      {
        "pt": "taça",
        "es": "copa (de vino)"
      },
      {
        "pt": "talher",
        "es": "cubiertos"
      },
      {
        "pt": "gorjeta",
        "es": "propina"
      },
      {
        "pt": "garçom",
        "es": "mesero"
      },
      {
        "pt": "lanche",
        "es": "merienda / comida rápida"
      },
      {
        "pt": "sobremesa",
        "es": "postre"
      }
    ],
    "dialogues": [
      {
        "title": "Diálogo modelo (original)",
        "context": "**Num restaurante em Belo Horizonte**",
        "lines": [
          {
            "speaker": "Garçom",
            "text": "Boa noite! Mesa para quantos?"
          },
          {
            "speaker": "Sergio",
            "text": "Para dois, por favor."
          },
          {
            "speaker": "Garçom",
            "text": "Aqui está o cardápio. O que vocês vão beber?"
          },
          {
            "speaker": "Lucía",
            "text": "Eu queria um suco de maracujá."
          },
          {
            "speaker": "Sergio",
            "text": "Para mim, um guaraná, por favor."
          },
          {
            "speaker": "Garçom",
            "text": "E para comer?"
          },
          {
            "speaker": "Sergio",
            "text": "Nós queremos a feijoada para dois."
          },
          {
            "speaker": "Garçom",
            "text": "Ótima escolha! Mais alguma coisa?"
          },
          {
            "speaker": "Lucía",
            "text": "Por enquanto é só, obrigada."
          },
          {
            "speaker": "",
            "text": "*(Después)*"
          },
          {
            "speaker": "Sergio",
            "text": "A conta, por favor. Aceita cartão?"
          },
          {
            "speaker": "Garçom",
            "text": "Aceita, sim. Cartão ou Pix. São cento e vinte reais com a taxa de serviço."
          },
          {
            "speaker": "Lucía",
            "text": "Estava tudo muito gostoso!"
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "¿Qué bebe Lucía?",
              "options": [
                "suco de maracujá",
                "guaraná",
                "água sem gás"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Qué comen?",
              "options": [
                "feijoada para dos",
                "arroz e feijão",
                "uma salada"
              ],
              "answer": 0
            },
            {
              "prompt": "¿Cuánto pagan?",
              "options": [
                "R$ 120",
                "R$ 12,50",
                "R$ 99,90"
              ],
              "answer": 0
            },
            {
              "prompt": "\"Por enquanto é só\" =",
              "options": [
                "por ahora es todo",
                "Hasta mañana",
                "De nada"
              ],
              "answer": 0
            }
          ],
          "id": "w7-d1"
        }
      }
    ],
    "practice": [
      {
        "type": "mc",
        "title": "¿Qué comida es?",
        "items": [
          {
            "prompt": "panecito de queso (Minas Gerais)",
            "options": [
              "pão de queijo",
              "coxinha",
              "açaí"
            ],
            "answer": 0
          },
          {
            "prompt": "croqueta de pollo en forma de gota",
            "options": [
              "coxinha",
              "pão de queijo",
              "açaí"
            ],
            "answer": 0
          },
          {
            "prompt": "crema helada de una fruta amazónica",
            "options": [
              "açaí",
              "pão de queijo",
              "coxinha"
            ],
            "answer": 0
          },
          {
            "prompt": "dulce de chocolate en bolitas",
            "options": [
              "brigadeiro",
              "pão de queijo",
              "coxinha"
            ],
            "answer": 0
          },
          {
            "prompt": "fríjol negro con carnes de cerdo (miércoles y sábados)",
            "options": [
              "feijoada",
              "pão de queijo",
              "coxinha"
            ],
            "answer": 0
          },
          {
            "prompt": "café pequeño y dulce, se ofrece siempre",
            "options": [
              "cafezinho",
              "pão de queijo",
              "coxinha"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 1 · ¿Qué comida es?** *(imagen → palabra, 6)*",
        "id": "w7-p1"
      },
      {
        "type": "order",
        "title": "Ordena el pedido",
        "items": [
          {
            "words": [
              "Boa noite!"
            ],
            "answer": "O cardápio, por favor → Eu queria… → Mais alguma coisa? → A conta, por favor → Obrigado!"
          }
        ],
        "instructions": "**Ej. 2 · Ordena el pedido** *(arrastrar el diálogo en orden, 6 líneas)*",
        "id": "w7-p2"
      },
      {
        "type": "fill",
        "title": "Precios",
        "items": [
          {
            "prompt": "🔊 \"oito reais e cinquenta centavos\" → ___",
            "answers": [
              "r$ 8,50",
              "8,50",
              "8.50"
            ],
            "audio": "oito reais e cinquenta centavos"
          },
          {
            "prompt": "🔊 \"vinte e cinco reais\" → ___",
            "answers": [
              "r$ 25,00",
              "25,00",
              "25.00"
            ],
            "audio": "vinte e cinco reais"
          },
          {
            "prompt": "🔊 \"um real\" → ___",
            "answers": [
              "r$ 1,00",
              "1,00",
              "1.00"
            ],
            "audio": "um real"
          },
          {
            "prompt": "🔊 \"noventa e nove reais e noventa centavos\" → ___",
            "answers": [
              "r$ 99,90",
              "99,90",
              "99.90"
            ],
            "audio": "noventa e nove reais e noventa centavos"
          }
        ],
        "instructions": "**Ej. 3 · Precios** *(escucha y escribe, 4)*",
        "id": "w7-p3"
      },
      {
        "type": "mc",
        "title": "Falsos amigos",
        "items": [
          {
            "prompt": "\"Um copo de água\"",
            "options": [
              "un vaso de agua",
              "la propina",
              "el postre"
            ],
            "answer": 0
          },
          {
            "prompt": "\"A gorjeta\"",
            "options": [
              "la propina",
              "un vaso de agua",
              "el postre"
            ],
            "answer": 0
          },
          {
            "prompt": "\"Qual é a sobremesa?\"",
            "options": [
              "el postre",
              "un vaso de agua",
              "la propina"
            ],
            "answer": 0
          },
          {
            "prompt": "\"A propina\"",
            "options": [
              "el soborno",
              "un vaso de agua",
              "la propina"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 4 · Falsos amigos** *(opción múltiple, 4)*",
        "id": "w7-p4"
      },
      {
        "type": "dialogue_choice",
        "title": "Simulador de restaurante",
        "turns": [
          {
            "speaker": "Garçom",
            "line": "Boa noite! Mesa para quantos?",
            "options": [
              "Para dois, por favor.",
              "Eu queria um suco de maracujá.",
              "Nós queremos a feijoada para dois."
            ],
            "answer": 0
          },
          {
            "speaker": "Garçom",
            "line": "O que vocês vão beber?",
            "options": [
              "Eu queria um suco de maracujá.",
              "Para dois, por favor.",
              "Nós queremos a feijoada para dois."
            ],
            "answer": 0
          },
          {
            "speaker": "Garçom",
            "line": "E para comer?",
            "options": [
              "Nós queremos a feijoada para dois.",
              "Para dois, por favor.",
              "Eu queria um suco de maracujá."
            ],
            "answer": 0
          },
          {
            "speaker": "Garçom",
            "line": "Mais alguma coisa?",
            "options": [
              "Por enquanto é só, obrigada.",
              "Para dois, por favor.",
              "Eu queria um suco de maracujá."
            ],
            "answer": 0
          },
          {
            "speaker": "Garçom",
            "line": "Cartão ou Pix.",
            "options": [
              "Posso pagar com Pix?",
              "Para dois, por favor.",
              "Eu queria um suco de maracujá."
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 5 · Simulador de restaurante** *(elige la frase correcta en cada turno, 5 turnos)*",
        "id": "w7-p5"
      },
      {
        "type": "classify",
        "title": "Café da manhã, almoço o jantar",
        "categories": [
          "café da manhã",
          "almoço",
          "jantar"
        ],
        "items": [
          {
            "text": "pão com manteiga",
            "category": "café da manhã"
          },
          {
            "text": "arroz e feijão",
            "category": "almoço"
          },
          {
            "text": "café com leite",
            "category": "café da manhã"
          },
          {
            "text": "feijoada no sábado",
            "category": "almoço"
          },
          {
            "text": "sopa às 20h",
            "category": "jantar"
          },
          {
            "text": "pizza à noite",
            "category": "jantar"
          }
        ],
        "instructions": "**Ej. 6 · Café da manhã, almoço o jantar** *(clasificar, 6)*",
        "id": "w7-p6"
      }
    ],
    "homework": {
      "title": "No restaurante",
      "description": "**\"No restaurante\"**: en pareja (o con el profesor por videollamada / audio de WhatsApp), graba un diálogo de 1–2 minutos pidiendo en un restaurante o padaria: saludar, pedir bebida y comida, preguntar algo, pedir la cuenta y pagar.\n| Criterio | Pts |\n|---|---|\n| Fórmulas de pedido corteses | 3 |\n| Vocabulario de comida y bebida | 2 |\n| Precio / pago | 2 |\n| Fluidez y pronunciación | 2 |\n| Saludo, agradecimiento y despedida | 1 |",
      "rubric": [
        {
          "criterion": "Fórmulas de pedido corteses",
          "points": 3
        },
        {
          "criterion": "Vocabulario de comida y bebida",
          "points": 2
        },
        {
          "criterion": "Precio / pago",
          "points": 2
        },
        {
          "criterion": "Fluidez y pronunciación",
          "points": 2
        },
        {
          "criterion": "Saludo, agradecimiento y despedida",
          "points": 1
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Desayuno → ___",
            "answers": [
              "café da manhã"
            ]
          }
        ],
        "id": "w7-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Pedir la carta → ___",
            "answers": [
              "o cardápio, por favor"
            ]
          }
        ],
        "id": "w7-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Forma más cortés → ___",
            "answers": [
              "eu queria…"
            ]
          }
        ],
        "id": "w7-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Gorjeta = → ___",
            "answers": [
              "propina"
            ]
          }
        ],
        "id": "w7-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Copo = → ___",
            "answers": [
              "vaso"
            ]
          }
        ],
        "id": "w7-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "R$ 3,50 → ___",
            "answers": [
              "três reais e cinquenta centavos"
            ]
          }
        ],
        "id": "w7-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Sobremesa = → ___",
            "answers": [
              "postre"
            ]
          }
        ],
        "id": "w7-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Panecito de queso → ___",
            "answers": [
              "pão de queijo"
            ]
          }
        ],
        "id": "w7-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Pago con celular en Brasil → ___",
            "answers": [
              "pix"
            ]
          }
        ],
        "id": "w7-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Antes de comer → ___",
            "answers": [
              "bom apetite!"
            ]
          }
        ],
        "id": "w7-q10"
      }
    ],
    "teacherPlan": "10′ ¿qué comida brasileña conocen? · 25′ LA pp. 8, 14–16 vocabulario de comida · 25′ fórmulas de pedido y dinero · 10′ pausa · 30′ role-play \"restaurante y padaria\" con menú real en reales · 15′ CE p. 7 ej. 1 · 5′ cierre."
  },
  {
    "n": 8,
    "title": "\"Meu dia a dia\" + cierre",
    "dates": "22–26 de febrero de 2027 · 2 horas",
    "classNote": "**22–26 de febrero de 2027 · 2 horas** · Clase en vivo: LA pp. 7 y 16 (texto de Adachi)",
    "objectives": [
      "Contar su rutina diaria en primera persona.",
      "Usar palabras de frecuencia y secuencia.",
      "Hacer y contestar una llamada telefónica básica.",
      "Presentarse de forma completa en la evaluación final."
    ],
    "theory": "### 1.1 Verbos de la rutina (eu / você)\n| Verbo | Eu | Você / ele / ela |\n|---|---|---|\n| acordar (despertar) | acordo | acorda |\n| levantar-se | me levanto | se levanta |\n| tomar banho (ducharse) | tomo banho | toma banho |\n| tomar café | tomo café | toma café |\n| trabalhar | trabalho | trabalha |\n| estudar | estudo | estuda |\n| almoçar | almoço | almoça |\n| chegar | chego | chega |\n| voltar | volto | volta |\n| jantar | janto | janta |\n| assistir (ver) TV | assisto | assiste |\n| dormir | **durmo** | dorme |\n| ir | **vou** | vai |\n| fazer | **faço** | faz |\n\n**Regla:** verbos en **-ar**: eu **-o**, você **-a** · verbos en **-er / -ir**: eu **-o**, você **-e**.\n💡 En Brasil el pronombre va **antes** en la conversación: *eu **me** levanto*.\n\n### 1.2 Frecuencia y secuencia\nsempre · geralmente · normalmente · às vezes · nunca · todo dia · de manhã · à tarde · à noite · primeiro · depois · então · mais tarde · no fim de semana\n\n### 1.3 Al teléfono\n| Para… | Portugués |\n|---|---|\n| Contestar | **Alô?** |\n| Preguntar quién es | **Quem fala?** / **Quem é?** |\n| Identificarse | **É o Gerardo.** / **Aqui é a Ana.** |\n| Pedir hablar con alguien | **Posso falar com a Ana, por favor?** |\n| Esperar | **Um momento, por favor.** / **Só um minutinho.** |\n| No está | **Ela não está. Quer deixar recado?** |\n| No entiendo | **Pode repetir, por favor?** · **Fala mais devagar, por favor.** |\n| Número equivocado | **Foi engano.** |\n| Despedirse | **Tchau, tchau! Um abraço!** |",
    "vocab": [
      {
        "pt": "acordar",
        "es": "despertar"
      },
      {
        "pt": "tomar banho",
        "es": "ducharse"
      },
      {
        "pt": "assistir",
        "es": "ver"
      }
    ],
    "dialogues": [
      {
        "title": "Lectura (original)",
        "context": "**\"Um dia na vida da Carolina\"**",
        "lines": [
          {
            "speaker": "",
            "text": "Eu me chamo Carolina, sou venezuelana e moro em Curitiba. De segunda a sexta, eu acordo às seis e meia. Primeiro, tomo banho; depois, tomo café com pão na chapa. Às oito, pego o ônibus e chego ao escritório às oito e meia. Trabalho como contadora. Almoço ao meio-dia, geralmente num restaurante por quilo perto do trabalho. Volto para casa às seis da tarde. À noite, eu janto, estudo português e às vezes assisto a uma série. Durmo às onze. No fim de semana, nunca acordo cedo!"
          }
        ],
        "questions": {
          "type": "mc",
          "title": "Preguntas de comprensión",
          "items": [
            {
              "prompt": "Carolina vive en Curitiba",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "Se despierta a las 7:30",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "Va en bus al trabajo",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "Es abogada",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            },
            {
              "prompt": "Estudia portugués en la noche",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 0
            },
            {
              "prompt": "El fin de semana se levanta temprano",
              "options": [
                "Verdadero",
                "Falso"
              ],
              "answer": 1
            }
          ],
          "id": "w8-d1"
        }
      },
      {
        "title": "Diálogo telefónico (original)",
        "context": "",
        "lines": [
          {
            "speaker": "Paulo",
            "text": "Alô?"
          },
          {
            "speaker": "Daniela",
            "text": "Alô, boa tarde! Quem fala?"
          },
          {
            "speaker": "Paulo",
            "text": "É o Paulo."
          },
          {
            "speaker": "Daniela",
            "text": "Oi, Paulo! Aqui é a Daniela, da escola. Posso falar com a Renata?"
          },
          {
            "speaker": "Paulo",
            "text": "Ela não está agora. Quer deixar recado?"
          },
          {
            "speaker": "Daniela",
            "text": "Quero, sim. A aula de amanhã é às sete, não às seis."
          },
          {
            "speaker": "Paulo",
            "text": "Desculpe, pode repetir mais devagar?"
          },
          {
            "speaker": "Daniela",
            "text": "Claro! A aula de amanhã… é às sete."
          },
          {
            "speaker": "Paulo",
            "text": "Entendi. Eu falo com ela. Tchau, Daniela!"
          },
          {
            "speaker": "Daniela",
            "text": "Obrigada, Paulo. Tchau, tchau!"
          }
        ]
      }
    ],
    "practice": [
      {
        "type": "fill",
        "title": "Conjuga (eu)",
        "items": [
          {
            "prompt": "acordar → ___",
            "answers": [
              "acordo"
            ]
          },
          {
            "prompt": "almoçar → ___",
            "answers": [
              "almoço"
            ]
          },
          {
            "prompt": "dormir → ___",
            "answers": [
              "durmo"
            ]
          },
          {
            "prompt": "ir → ___",
            "answers": [
              "vou"
            ]
          },
          {
            "prompt": "fazer → ___",
            "answers": [
              "faço"
            ]
          },
          {
            "prompt": "assistir → ___",
            "answers": [
              "assisto"
            ]
          }
        ],
        "instructions": "**Ej. 1 · Conjuga (eu)** *(6)*",
        "id": "w8-p1"
      },
      {
        "type": "fill",
        "title": "Conjuga (você)",
        "items": [
          {
            "prompt": "trabalhar → ___",
            "answers": [
              "trabalha"
            ]
          },
          {
            "prompt": "jantar → ___",
            "answers": [
              "janta"
            ]
          },
          {
            "prompt": "dormir → ___",
            "answers": [
              "dorme"
            ]
          },
          {
            "prompt": "ir → ___",
            "answers": [
              "vai"
            ]
          }
        ],
        "instructions": "**Ej. 2 · Conjuga (você)** *(4)*",
        "id": "w8-p2"
      },
      {
        "type": "order",
        "title": "Ordena el día de Carolina",
        "items": [
          {
            "words": [
              "acorda"
            ],
            "answer": "toma banho → toma café → chega ao escritório → almoça → janta"
          }
        ],
        "instructions": "**Ej. 3 · Ordena el día de Carolina** *(arrastrar, 6)*",
        "id": "w8-p3"
      },
      {
        "type": "fill",
        "title": "Frecuencia",
        "items": [
          {
            "prompt": "Eu ___ tomo café da manhã",
            "answers": [
              "sempre",
              "às vezes",
              "nunca"
            ]
          }
        ],
        "instructions": "**Ej. 4 · Frecuencia** *(elige según tu vida, se corrige la forma)*",
        "id": "w8-p4"
      },
      {
        "type": "fill",
        "title": "Completa la llamada",
        "items": [
          {
            "prompt": "— ___ ? — Quem fala? — É a Rita. Um momento, por favor. — Ela não está. Quer deixar recado? — Desculpe, foi engano.",
            "answers": [
              "alô"
            ]
          },
          {
            "prompt": "— Alô? — ___ ? — É a Rita. Um momento, por favor. — Ela não está. Quer deixar recado? — Desculpe, foi engano.",
            "answers": [
              "quem fala"
            ]
          },
          {
            "prompt": "— Alô? — Quem fala? — É a Rita. Um ___ , por favor. — Ela não está. Quer deixar recado? — Desculpe, foi engano.",
            "answers": [
              "momento"
            ]
          },
          {
            "prompt": "— Alô? — Quem fala? — É a Rita. Um momento, por favor. — Ela não está. Quer deixar ___ ? — Desculpe, foi engano.",
            "answers": [
              "recado"
            ]
          },
          {
            "prompt": "— Alô? — Quem fala? — É a Rita. Um momento, por favor. — Ela não está. Quer deixar recado? — Desculpe, foi ___ .",
            "answers": [
              "engano"
            ]
          }
        ],
        "bank": [
          "Alô",
          "Quem fala",
          "momento",
          "recado",
          "engano"
        ],
        "instructions": "**Ej. 5 · Completa la llamada** *(banco",
        "id": "w8-p5"
      },
      {
        "type": "mc",
        "title": "Situaciones",
        "items": [
          {
            "prompt": "No entiendes al teléfono",
            "options": [
              "Pode repetir, por favor?",
              "Foi engano",
              "Posso falar com o Pedro?"
            ],
            "answer": 0
          },
          {
            "prompt": "Marcaste mal",
            "options": [
              "Foi engano",
              "Pode repetir, por favor?",
              "Posso falar com o Pedro?"
            ],
            "answer": 0
          },
          {
            "prompt": "Quieres hablar con Pedro",
            "options": [
              "Posso falar com o Pedro?",
              "Pode repetir, por favor?",
              "Foi engano"
            ],
            "answer": 0
          }
        ],
        "instructions": "**Ej. 6 · Situaciones** *(opción múltiple, 3)*",
        "id": "w8-p6"
      }
    ],
    "homework": {
      "title": "Presentación oral final",
      "description": "### 5.1 Presentación oral final (en clase o por video, 2–3 minutos) – nota 0–10\nEl alumno se presenta usando lo aprendido en las 8 semanas: saludo, nombre (deletreado), origen y nacionalidad, profesión y lugar de trabajo, familia, cumpleaños, rutina, gustos (comida, Carnaval) y despedida.\n| Criterio | Pts |\n|---|---|\n| Contenido completo (mínimo 7 de los 9 temas) | 3 |\n| Corrección (ser, ter, concordancia, verbos de rutina) | 2 |\n| Pronunciación (sonidos clave de Río) | 2 |\n| Fluidez y naturalidad | 2 |\n| Responde 2 preguntas espontáneas del profesor | 1 |\n\n",
      "rubric": [
        {
          "criterion": "Contenido completo (mínimo 7 de los 9 temas)",
          "points": 3
        },
        {
          "criterion": "Corrección (ser, ter, concordancia, verbos de rutina)",
          "points": 2
        },
        {
          "criterion": "Pronunciación (sonidos clave de Río)",
          "points": 2
        },
        {
          "criterion": "Fluidez y naturalidad",
          "points": 2
        },
        {
          "criterion": "Responde 2 preguntas espontáneas del profesor",
          "points": 1
        }
      ]
    },
    "quiz": [
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Eu ___ às sete (acordar)",
            "answers": [
              "acordo"
            ]
          }
        ],
        "id": "w8-q1"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Eu ___ às onze (dormir)",
            "answers": [
              "durmo"
            ]
          }
        ],
        "id": "w8-q2"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Ela ___ num banco (trabalhar)",
            "answers": [
              "trabalha"
            ]
          }
        ],
        "id": "w8-q3"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Contestar el teléfono → ___",
            "answers": [
              "alô?"
            ]
          }
        ],
        "id": "w8-q4"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Quer deixar recado?\" = → ___",
            "answers": [
              "¿quiere dejar un mensaje?"
            ]
          }
        ],
        "id": "w8-q5"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Nunca = → ___",
            "answers": [
              "nunca"
            ]
          }
        ],
        "id": "w8-q6"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Foi engano = → ___",
            "answers": [
              "número equivocado"
            ]
          }
        ],
        "id": "w8-q7"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "Eu ___ ao trabalho de ônibus (ir)",
            "answers": [
              "vou"
            ]
          }
        ],
        "id": "w8-q8"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "\"Tomar banho\" = → ___",
            "answers": [
              "ducharse"
            ]
          }
        ],
        "id": "w8-q9"
      },
      {
        "type": "fill",
        "title": "Mini-evaluación",
        "items": [
          {
            "prompt": "À noite = → ___",
            "answers": [
              "en la noche"
            ]
          }
        ],
        "id": "w8-q10"
      }
    ],
    "teacherPlan": "10′ repaso rápido con juego de preguntas · 20′ rutina con LA pp. 7 y 16 (texto de Adachi) · 15′ llamadas telefónicas en parejas (espalda con espalda) · 10′ pausa · 50′ presentaciones orales finales · 10′ entrega de certificados, foto de grupo e invitación al Nivel 1 · 5′ cierre."
  }
];

export const adultFinal: { examDescription: string; exam: Exercise[]; oralDescription: string; oralRubric: { criterion: string; points: number }[] } = {
  "examDescription": "### 5.1 Presentación oral final (en clase o por video, 2–3 minutos) – nota 0–10\nEl alumno se presenta usando lo aprendido en las 8 semanas: saludo, nombre (deletreado), origen y nacionalidad, profesión y lugar de trabajo, familia, cumpleaños, rutina, gustos (comida, Carnaval) y despedida.\n| Criterio | Pts |\n|---|---|\n| Contenido completo (mínimo 7 de los 9 temas) | 3 |\n| Corrección (ser, ter, concordancia, verbos de rutina) | 2 |\n| Pronunciación (sonidos clave de Río) | 2 |\n| Fluidez y naturalidad | 2 |\n| Responde 2 preguntas espontáneas del profesor | 1 |\n\n### 5.2 Examen final en la app (20 preguntas, autocorregible) – nota 0–10\nMezcla aleatoria del banco de preguntas de las 8 mini-evaluaciones (80 preguntas), más 4 de comprensión de un audio nuevo. 0,5 puntos cada una. Un intento, 30 minutos.\n\n### 5.3 Nota final sugerida\n| Componente | Peso |\n|---|---|\n| Tareas semanales (promedio) | 30 % |\n| Mini-evaluaciones (promedio) | 20 % |\n| Asistencia y participación | 10 % |\n| Examen final en la app | 15 % |\n| Presentación oral final | 25 % |\n\n**Certificado:** nota final ≥ 6,0 y asistencia ≥ 75 % (6 de 8 clases). Pesos editables por el profesor.",
  "exam": [
    {
      "type": "tf",
      "title": "\"Boa noite\" sirve para saludar y para despedirse.",
      "items": [
        {
          "statement": "\"Boa noite\" sirve para saludar y para despedirse.",
          "answer": true
        }
      ],
      "id": "adult-final-1"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Saludo correcto a las 2:00 p. m. → ___",
          "answers": [
            "boa tarde"
          ]
        }
      ],
      "id": "adult-final-2"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Respuesta a \"Muito prazer\" → ___",
          "answers": [
            "igualmente"
          ]
        }
      ],
      "id": "adult-final-3"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "La letra H se llama → ___",
          "answers": [
            "agá"
          ]
        }
      ],
      "id": "adult-final-4"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "\"nh\" suena como → ___",
          "answers": [
            "ñ"
          ]
        }
      ],
      "id": "adult-final-5"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "17 = → ___",
          "answers": [
            "dezessete"
          ]
        }
      ],
      "id": "adult-final-6"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Nós ___ estudantes",
          "answers": [
            "somos"
          ]
        }
      ],
      "id": "adult-final-7"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Eles ___ peruanos",
          "answers": [
            "são"
          ]
        }
      ],
      "id": "adult-final-8"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Femenino de alemão → ___",
          "answers": [
            "alemã"
          ]
        }
      ],
      "id": "adult-final-9"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Pais significa → ___",
          "answers": [
            "padres"
          ]
        }
      ],
      "id": "adult-final-10"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Parentes significa → ___",
          "answers": [
            "familiares"
          ]
        }
      ],
      "id": "adult-final-11"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Eu ___ dois irmãos",
          "answers": [
            "tenho"
          ]
        }
      ],
      "id": "adult-final-12"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "4:30 → ___",
          "answers": [
            "quatro e meia"
          ]
        }
      ],
      "id": "adult-final-13"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "12:00 del día → ___",
          "answers": [
            "meio-dia"
          ]
        }
      ],
      "id": "adult-final-14"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Fantasia = → ___",
          "answers": [
            "disfraz"
          ]
        }
      ],
      "id": "adult-final-15"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Ciudad del trio elétrico → ___",
          "answers": [
            "salvador"
          ]
        }
      ],
      "id": "adult-final-16"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Desayuno → ___",
          "answers": [
            "café da manhã"
          ]
        }
      ],
      "id": "adult-final-17"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Pedir la carta → ___",
          "answers": [
            "o cardápio, por favor"
          ]
        }
      ],
      "id": "adult-final-18"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Eu ___ às sete (acordar)",
          "answers": [
            "acordo"
          ]
        }
      ],
      "id": "adult-final-19"
    },
    {
      "type": "fill",
      "title": "Mini-evaluación",
      "items": [
        {
          "prompt": "Eu ___ às onze (dormir)",
          "answers": [
            "durmo"
          ]
        }
      ],
      "id": "adult-final-20"
    }
  ],
  "oralDescription": "### 5.1 Presentación oral final (en clase o por video, 2–3 minutos) – nota 0–10\nEl alumno se presenta usando lo aprendido en las 8 semanas: saludo, nombre (deletreado), origen y nacionalidad, profesión y lugar de trabajo, familia, cumpleaños, rutina, gustos (comida, Carnaval) y despedida.\n| Criterio | Pts |\n|---|---|\n| Contenido completo (mínimo 7 de los 9 temas) | 3 |\n| Corrección (ser, ter, concordancia, verbos de rutina) | 2 |\n| Pronunciación (sonidos clave de Río) | 2 |\n| Fluidez y naturalidad | 2 |\n| Responde 2 preguntas espontáneas del profesor | 1 |\n\n",
  "oralRubric": [
    {
      "criterion": "Contenido completo (mínimo 7 de los 9 temas)",
      "points": 3
    },
    {
      "criterion": "Corrección (ser, ter, concordancia, verbos de rutina)",
      "points": 2
    },
    {
      "criterion": "Pronunciación (sonidos clave de Río)",
      "points": 2
    },
    {
      "criterion": "Fluidez y naturalidad",
      "points": 2
    },
    {
      "criterion": "Responde 2 preguntas espontáneas del profesor",
      "points": 1
    }
  ]
};
