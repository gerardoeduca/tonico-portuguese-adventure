import type { AdultWeek, KidsWeek, Exercise, Rubric } from "./types";
export const adultWeeks: AdultWeek[] = [
  {
    "n": 1,
    "title": "\"Prazer em conhecê-lo\"",
    "dates": "Semana 1 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase en vivo de 2 horas. Fecha y horario por definir. Curso inicial, sin certificación oficial.",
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
    "teacherPlan": "120 minutos: bienvenida y repaso 10; pronunciación y vocabulario 25; diálogo guiado 25; pausa 10; situaciones prácticas 30; evaluación formativa 15; cierre 5. Usar materiales originales del curso, sin referencias a libros externos."
  },
  {
    "n": 2,
    "title": "\"Sons do português\"",
    "dates": "Semana 2 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase en vivo de 2 horas. Fecha y horario por definir. Curso inicial, sin certificación oficial.",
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
    "teacherPlan": "120 minutos: bienvenida y repaso 10; pronunciación y vocabulario 25; diálogo guiado 25; pausa 10; situaciones prácticas 30; evaluación formativa 15; cierre 5. Usar materiales originales del curso, sin referencias a libros externos."
  },
  {
    "n": 3,
    "title": "\"De onde você é?\"",
    "dates": "Semana 3 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase en vivo de 2 horas. Fecha y horario por definir. Curso inicial, sin certificación oficial.",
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
    "teacherPlan": "120 minutos: bienvenida y repaso 10; pronunciación y vocabulario 25; diálogo guiado 25; pausa 10; situaciones prácticas 30; evaluación formativa 15; cierre 5. Usar materiales originales del curso, sin referencias a libros externos."
  },
  {
    "n": 4,
    "title": "\"No restaurante / na padaria\"",
    "dates": "Semana 4 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase en vivo de 2 horas. Fecha y horario por definir. Curso inicial, sin certificación oficial.",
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
          "id": "w4-d1"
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
        "id": "w4-p1"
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
        "id": "w4-p2"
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
        "id": "w4-p3"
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
        "id": "w4-p4"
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
        "id": "w4-p5"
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
        "id": "w4-p6"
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
        "id": "w4-q1"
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
        "id": "w4-q2"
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
        "id": "w4-q3"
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
        "id": "w4-q4"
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
        "id": "w4-q5"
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
        "id": "w4-q6"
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
        "id": "w4-q7"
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
        "id": "w4-q8"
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
        "id": "w4-q9"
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
        "id": "w4-q10"
      }
    ],
    "teacherPlan": "120 minutos: bienvenida y repaso 10; pronunciación y vocabulario 25; diálogo guiado 25; pausa 10; situaciones prácticas 30; evaluación formativa 15; cierre 5. Usar materiales originales del curso, sin referencias a libros externos."
  }
];
export const kidsWeeks: KidsWeek[] = [
  {
    "n": 1,
    "title": "Oi! Tudo bem?",
    "dates": "Semana 1 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase de 2 horas con juegos, canciones, historias, movimiento y pausas. Fecha y horario por definir.",
    "medal": "Amigo do Tonico",
    "goals": [
      "Saludar según el momento del día.",
      "Preguntar y responder \"Tudo bem?\".",
      "Decir mi nombre y preguntar el de otro.",
      "Despedirme.",
      "Decir \"obrigado/obrigada\" y \"por favor\"."
    ],
    "story": {
      "intro": "Davi llega a Río. En el parque encuentra un lobito naranja de orejas enormes.",
      "lines": [
        {
          "speaker": "Tonico",
          "text": "Oi! Tudo bem?"
        },
        {
          "speaker": "Davi",
          "text": "Oi! Tudo bem! E você?"
        },
        {
          "speaker": "Tonico",
          "text": "Tudo ótimo! Meu nome é Tonico. Eu sou um lobo-guará! Qual é o seu nome?"
        },
        {
          "speaker": "Davi",
          "text": "Meu nome é Davi."
        },
        {
          "speaker": "Lia",
          "text": "Bom dia! Eu sou a Lia!"
        },
        {
          "speaker": "Davi",
          "text": "Bom dia, Lia! Muito prazer!"
        },
        {
          "speaker": "Lia",
          "text": "Bem-vindo ao Brasil, Davi!"
        },
        {
          "speaker": "Davi",
          "text": "Obrigado!"
        },
        {
          "speaker": "",
          "text": "(Llega la noche.)"
        },
        {
          "speaker": "Tonico",
          "text": "Tchau, Davi! Até amanhã!"
        },
        {
          "speaker": "Davi",
          "text": "Tchau, Tonico! Boa noite!"
        }
      ],
      "questions": {
        "id": "k1-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Qué animal es Tonico?",
            "options": [
              "un lobo-guará 🐺",
              "Lia",
              "Tchau! 👋"
            ],
            "answer": 0
          },
          {
            "prompt": "¿Cómo se llama la niña?",
            "options": [
              "un lobo-guará 🐺",
              "Lia",
              "Tchau! 👋"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Qué dice Davi cuando se va?",
            "options": [
              "un lobo-guará 🐺",
              "Lia",
              "Tchau! 👋"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "☀️",
        "pt": "Bom dia!",
        "es": "¡Buenos días!",
        "pron": "bon DJÍ-a"
      },
      {
        "emoji": "🌤️",
        "pt": "Boa tarde!",
        "es": "¡Buenas tardes!",
        "pron": "BÔ-a TÁR-dji"
      },
      {
        "emoji": "🌙",
        "pt": "Boa noite!",
        "es": "¡Buenas noches!",
        "pron": "BÔ-a NÔI-tchi"
      },
      {
        "emoji": "👋",
        "pt": "Oi! / Olá!",
        "es": "¡Hola!",
        "pron": "ói / o-LÁ"
      },
      {
        "emoji": "🙂",
        "pt": "Tudo bem?",
        "es": "¿Todo bien?",
        "pron": "TÚ-du bein"
      },
      {
        "emoji": "😄",
        "pt": "Tudo ótimo!",
        "es": "¡Súper bien!",
        "pron": "TÚ-du Ó-tchi-mu"
      },
      {
        "emoji": "👋",
        "pt": "Tchau!",
        "es": "¡Chao!",
        "pron": "chau"
      },
      {
        "emoji": "🔜",
        "pt": "Até logo!",
        "es": "¡Hasta luego!",
        "pron": "a-TÉ LÓ-gu"
      },
      {
        "emoji": "🛏️",
        "pt": "Até amanhã!",
        "es": "¡Hasta mañana!",
        "pron": "a-TÉ a-ma-ÑÁN"
      },
      {
        "emoji": "🙏",
        "pt": "Obrigado / Obrigada",
        "es": "Gracias",
        "pron": "o-bri-GÁ-du / -da"
      },
      {
        "emoji": "🙋",
        "pt": "Por favor",
        "es": "Por favor",
        "pron": "pur fa-VÔR"
      },
      {
        "emoji": "🤝",
        "pt": "Muito prazer!",
        "es": "¡Mucho gusto!",
        "pron": "MÚIN-tu pra-SÊR"
      },
      {
        "emoji": "🧒",
        "pt": "menino",
        "es": "niño",
        "pron": "me-NÍ-nu"
      },
      {
        "emoji": "👧",
        "pt": "menina",
        "es": "niña",
        "pron": "me-NÍ-na"
      },
      {
        "emoji": "🧑‍🤝‍🧑",
        "pt": "amigo / amiga",
        "es": "amigo / amiga",
        "pron": "a-MÍ-gu"
      }
    ],
    "wordsNote": "| Imagen | Portugués | Español | Suena como* |\n|---|---|---|---|\n| ☀️ | Bom dia! | ¡Buenos días! | *bon DJÍ-a* |\n| 🌤️ | Boa tarde! | ¡Buenas tardes! | *BÔ-a TÁR-dji* |\n| 🌙 | Boa noite! | ¡Buenas noches! | *BÔ-a NÔI-tchi* |\n| 👋 | Oi! / Olá! | ¡Hola! | *ói / o-LÁ* |\n| 🙂 | Tudo bem? | ¿Todo bien? | *TÚ-du bein* |\n| 😄 | Tudo ótimo! | ¡Súper bien! | *TÚ-du Ó-tchi-mu* |\n| 👋 | Tchau! | ¡Chao! | *chau* |\n| 🔜 | Até logo! | ¡Hasta luego! | *a-TÉ LÓ-gu* |\n| 🛏️ | Até amanhã! | ¡Hasta mañana! | *a-TÉ a-ma-ÑÁN* |\n| 🙏 | Obrigado / Obrigada | Gracias | *o-bri-GÁ-du / -da* |\n| 🙋 | Por favor | Por favor | *pur fa-VÔR* |\n| 🤝 | Muito prazer! | ¡Mucho gusto! | *MÚIN-tu pra-SÊR* |\n| 🧒 | menino | niño | *me-NÍ-nu* |\n| 👧 | menina | niña | *me-NÍ-na* |\n| 🧑‍🤝‍🧑 | amigo / amiga | amigo / amiga | *a-MÍ-gu* |\n\n\\*La **o** final suena casi como **u**, y la **e** final casi como **i**. \"Dia\" suena *djía* y \"noite\", *nôitchi*.",
    "phrases": [
      {
        "pt": "Meu nome é ___.",
        "es": "Mi nombre es ___."
      },
      {
        "pt": "Qual é o seu nome?",
        "es": "¿Cómo te llamas?"
      },
      {
        "pt": "Eu sou o Davi / a Lia.",
        "es": "Yo soy Davi / Lia."
      },
      {
        "pt": "Obrigado (lo dice un niño) · Obrigada (lo dice una niña).",
        "es": ""
      }
    ],
    "song": {
      "title": "Canción: \"Bom dia, Tonico!\" (melodía de \"Frère Jacques\", dominio público)",
      "lyrics": [
        "Bom dia, Tonico! Bom dia, Tonico!",
        "Tudo bem? Tudo bem?",
        "Eu estou muito bem, eu estou muito bem!",
        "E você? E você?"
      ],
      "note": "*(Segunda estrofa al final de la clase: \"Tchau, Tonico! / Até logo! / Até amanhã! Até amanhã! / Boa noite, Tonico! / Tchau, tchau, tchau!\")*",
      "extra": "(Segunda estrofa al final de la clase: \"Tchau, Tonico! / Até logo! / Até amanhã! Até amanhã! / Boa noite, Tonico! / Tchau, tchau, tchau!\")"
    },
    "games": [
      {
        "id": "k1-g1",
        "title": "1 · ¿Qué hora es?",
        "instructions": "escucha el saludo y toca el dibujo: Bom dia → **☀️ sol de mañana** · Boa tarde → **🌤️ tarde** · Boa noite → **🌙 luna** · Bom dia → ☀️ · Boa noite → 🌙 · Boa tarde → 🌤️",
        "type": "listen",
        "items": [
          {
            "audio": "escucha el saludo y toca el dibujo: Bom dia",
            "options": [
              {
                "emoji": "☀️",
                "text": "sol de mañana"
              },
              {
                "emoji": "🌤️",
                "text": "tarde"
              },
              {
                "emoji": "🌙",
                "text": "luna"
              },
              {
                "emoji": "☀️",
                "text": ""
              },
              {
                "emoji": "🌙",
                "text": ""
              },
              {
                "emoji": "🌤️",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "Boa tarde",
            "options": [
              {
                "emoji": "☀️",
                "text": "sol de mañana"
              },
              {
                "emoji": "🌤️",
                "text": "tarde"
              },
              {
                "emoji": "🌙",
                "text": "luna"
              },
              {
                "emoji": "☀️",
                "text": ""
              },
              {
                "emoji": "🌙",
                "text": ""
              },
              {
                "emoji": "🌤️",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "Boa noite",
            "options": [
              {
                "emoji": "☀️",
                "text": "sol de mañana"
              },
              {
                "emoji": "🌤️",
                "text": "tarde"
              },
              {
                "emoji": "🌙",
                "text": "luna"
              },
              {
                "emoji": "☀️",
                "text": ""
              },
              {
                "emoji": "🌙",
                "text": ""
              },
              {
                "emoji": "🌤️",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "Bom dia",
            "options": [
              {
                "emoji": "☀️",
                "text": "sol de mañana"
              },
              {
                "emoji": "🌤️",
                "text": "tarde"
              },
              {
                "emoji": "🌙",
                "text": "luna"
              },
              {
                "emoji": "☀️",
                "text": ""
              },
              {
                "emoji": "🌙",
                "text": ""
              },
              {
                "emoji": "🌤️",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "Boa noite",
            "options": [
              {
                "emoji": "☀️",
                "text": "sol de mañana"
              },
              {
                "emoji": "🌤️",
                "text": "tarde"
              },
              {
                "emoji": "🌙",
                "text": "luna"
              },
              {
                "emoji": "☀️",
                "text": ""
              },
              {
                "emoji": "🌙",
                "text": ""
              },
              {
                "emoji": "🌤️",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "Boa tarde",
            "options": [
              {
                "emoji": "☀️",
                "text": "sol de mañana"
              },
              {
                "emoji": "🌤️",
                "text": "tarde"
              },
              {
                "emoji": "🌙",
                "text": "luna"
              },
              {
                "emoji": "☀️",
                "text": ""
              },
              {
                "emoji": "🌙",
                "text": ""
              },
              {
                "emoji": "🌤️",
                "text": ""
              }
            ],
            "answer": 5
          }
        ]
      },
      {
        "id": "k1-g2",
        "title": "2 · Memoria de saludos",
        "instructions": "👋 Oi · 👋 Tchau · 🙏 Obrigado · 🛏️ Até amanhã · ☀️ Bom dia · 🤝 Muito prazer",
        "type": "memory",
        "pairs": [
          {
            "emoji": "👋",
            "word": "Oi"
          },
          {
            "emoji": "👋",
            "word": "Tchau"
          },
          {
            "emoji": "🙏",
            "word": "Obrigado"
          },
          {
            "emoji": "🛏️",
            "word": "Até amanhã"
          },
          {
            "emoji": "☀️",
            "word": "Bom dia"
          },
          {
            "emoji": "🤝",
            "word": "Muito prazer"
          }
        ]
      },
      {
        "id": "k1-g3",
        "title": "3 · ¿Qué responde?",
        "instructions": "1. \"Tudo bem?\" → **Tudo bem! E você?** (no: Tchau)\n2. \"Obrigado!\" → **De nada!** (no: Bom dia)\n3. \"Muito prazer!\" → **Igualmente!** (no: Boa noite)\n4. \"Qual é o seu nome?\" → **Meu nome é Lia.** (no: Tudo ótimo)\n5. \"Tchau!\" → **Tchau! Até logo!** (no: Oi)",
        "type": "listen",
        "items": [
          {
            "audio": "Tudo bem?",
            "options": [
              {
                "emoji": "",
                "text": "Tudo bem! E você?"
              },
              {
                "emoji": "",
                "text": "De nada!"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              },
              {
                "emoji": "",
                "text": "Meu nome é Lia."
              },
              {
                "emoji": "",
                "text": "Tchau! Até logo!"
              }
            ],
            "answer": 0
          },
          {
            "audio": "Obrigado!",
            "options": [
              {
                "emoji": "",
                "text": "Tudo bem! E você?"
              },
              {
                "emoji": "",
                "text": "De nada!"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              },
              {
                "emoji": "",
                "text": "Meu nome é Lia."
              },
              {
                "emoji": "",
                "text": "Tchau! Até logo!"
              }
            ],
            "answer": 1
          },
          {
            "audio": "Muito prazer!",
            "options": [
              {
                "emoji": "",
                "text": "Tudo bem! E você?"
              },
              {
                "emoji": "",
                "text": "De nada!"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              },
              {
                "emoji": "",
                "text": "Meu nome é Lia."
              },
              {
                "emoji": "",
                "text": "Tchau! Até logo!"
              }
            ],
            "answer": 2
          },
          {
            "audio": "Qual é o seu nome?",
            "options": [
              {
                "emoji": "",
                "text": "Tudo bem! E você?"
              },
              {
                "emoji": "",
                "text": "De nada!"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              },
              {
                "emoji": "",
                "text": "Meu nome é Lia."
              },
              {
                "emoji": "",
                "text": "Tchau! Até logo!"
              }
            ],
            "answer": 3
          },
          {
            "audio": "Tchau!",
            "options": [
              {
                "emoji": "",
                "text": "Tudo bem! E você?"
              },
              {
                "emoji": "",
                "text": "De nada!"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              },
              {
                "emoji": "",
                "text": "Meu nome é Lia."
              },
              {
                "emoji": "",
                "text": "Tchau! Até logo!"
              }
            ],
            "answer": 4
          }
        ]
      },
      {
        "id": "k1-g4",
        "title": "4 · ¿Obrigado u obrigada?",
        "instructions": "aparece un niño o una niña recibiendo un regalo; tocan la palabra correcta: 🧒 → **Obrigado** · 👧 → **Obrigada** · 👧 → **Obrigada** · 🧒 → **Obrigado**",
        "type": "listen",
        "items": [
          {
            "audio": "aparece un niño o una niña recibiendo un regalo; tocan la palabra correcta: 🧒",
            "options": [
              {
                "emoji": "",
                "text": "Obrigado"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              }
            ],
            "answer": 0
          },
          {
            "audio": "👧",
            "options": [
              {
                "emoji": "",
                "text": "Obrigado"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              }
            ],
            "answer": 1
          },
          {
            "audio": "👧",
            "options": [
              {
                "emoji": "",
                "text": "Obrigado"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              }
            ],
            "answer": 1
          },
          {
            "audio": "🧒",
            "options": [
              {
                "emoji": "",
                "text": "Obrigado"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              }
            ],
            "answer": 0
          }
        ]
      },
      {
        "id": "k1-g5",
        "title": "5 · Arma la frase",
        "instructions": "[nome] [Meu] [é] [Davi] → **Meu nome é Davi.** · [bem?] [Tudo] → **Tudo bem?** · [amanhã!] [Até] → **Até amanhã!**",
        "type": "order",
        "items": [
          {
            "words": [
              "nome",
              "Meu",
              "é",
              "Davi"
            ],
            "answer": "Meu nome é Davi."
          },
          {
            "words": [
              "bem?",
              "Tudo"
            ],
            "answer": "Tudo bem?"
          },
          {
            "words": [
              "amanhã!",
              "Até"
            ],
            "answer": "Até amanhã!"
          }
        ]
      },
      {
        "id": "k1-g6",
        "title": "6 · Habla con Tonico",
        "instructions": "Tonico pregunta \"Qual é o seu nome?\" y el niño graba: \"Meu nome é ___\".",
        "type": "record",
        "prompt": "Tonico pregunta \"Qual é o seu nome?\" y el niño graba: \"Meu nome é ___\"."
      }
    ],
    "mission": {
      "title": "Ensina a tua família",
      "description": "el niño enseña a un familiar a decir **Bom dia**, **Tudo bem?** y **Tchau**. El acudiente sube un video o audio de 20 a 40 segundos donde los dos se saludan en portugués y el niño dice su nombre.",
      "rubric": [
        {
          "criterion": "Saluda y responde \"Tudo bem?\"",
          "points": 3
        },
        {
          "criterion": "Dice \"Meu nome é ___\"",
          "points": 3
        },
        {
          "criterion": "Se despide (Tchau / Até logo)",
          "points": 2
        },
        {
          "criterion": "Se entiende y lo dice con entusiasmo",
          "points": 2
        }
      ]
    },
    "challenge": [
      {
        "id": "k1-c1",
        "title": "🔊 \"Bom dia\" → toca ☀️",
        "type": "listen",
        "items": [
          {
            "audio": "\"Bom dia\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c2",
        "title": "🔊 \"Boa noite\" → toca 🌙",
        "type": "listen",
        "items": [
          {
            "audio": "\"Boa noite\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c3",
        "title": "\"Tudo bem?\" → **Tudo bem!**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Tudo bem?\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c4",
        "title": "Niña recibe regalo → **Obrigada**",
        "type": "listen",
        "items": [
          {
            "audio": "Niña recibe regalo",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c5",
        "title": "\"Qual é o seu nome?\" → **Meu nome é…**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Qual é o seu nome?\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c6",
        "title": "🔊 \"Tchau\" → toca 👋",
        "type": "listen",
        "items": [
          {
            "audio": "\"Tchau\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c7",
        "title": "\"Até amanhã\" = **hasta mañana** (😀)",
        "type": "listen",
        "items": [
          {
            "audio": "\"Até amanhã\" = ___ (😀)",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c8",
        "title": "\"Menina\" = **niña**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Menina\" = ___",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c9",
        "title": "\"Muito prazer!\" → **Igualmente!**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Muito prazer!\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "k1-c10",
        "title": "Ordena: [Oi] [Tonico!] → **Oi, Tonico!**",
        "type": "order",
        "items": [
          {
            "words": [
              "Oi",
              "Tonico!"
            ],
            "answer": "Oi, Tonico!"
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      }
    ],
    "teacherPlan": "120 minutos: bienvenida 10; historia y palabras 20; canción y movimiento 15; pausa 10; juegos 25; misión en familia 15; conversación y repaso 20; despedida 5. Adaptar la actividad y acompañar con una persona adulta responsable."
  },
  {
    "n": 2,
    "title": "O alfabeto e os números",
    "dates": "Semana 2 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase de 2 horas con juegos, canciones, historias, movimiento y pausas. Fecha y horario por definir.",
    "medal": "Contador Campeão",
    "goals": [
      "Cantar el alfabeto y deletrear mi nombre.",
      "Reconocer los sonidos especiales: ão, nh, lh, ç.",
      "Contar de 0 a 20.",
      "Decir mi edad."
    ],
    "story": {
      "intro": "Es el cumpleaños de Lia. Hay velitas en el pastel.",
      "lines": [
        {
          "speaker": "Davi",
          "text": "Parabéns, Lia! Quantos anos você tem?"
        },
        {
          "speaker": "Lia",
          "text": "Eu tenho oito anos!"
        },
        {
          "speaker": "Tonico",
          "text": "Vamos contar as velas! Um, dois, três… oito!"
        },
        {
          "speaker": "Lia",
          "text": "E você, Davi? Quantos anos você tem?"
        },
        {
          "speaker": "Davi",
          "text": "Eu tenho nove anos."
        },
        {
          "speaker": "Tonico",
          "text": "E eu tenho… dois anos! Sou um lobinho! 🐺"
        }
      ],
      "questions": {
        "id": "k2-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Cuántos años tiene Lia?",
            "options": [
              "8",
              "9",
              "Parabéns!"
            ],
            "answer": 0
          },
          {
            "prompt": "¿Y Davi?",
            "options": [
              "8",
              "9",
              "Parabéns!"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Qué se dice en un cumpleaños?",
            "options": [
              "8",
              "9",
              "Parabéns!"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "",
        "pt": "zero",
        "es": "0"
      },
      {
        "emoji": "",
        "pt": "seis",
        "es": "6"
      },
      {
        "emoji": "",
        "pt": "doze",
        "es": "12"
      },
      {
        "emoji": "",
        "pt": "dezoito",
        "es": "18"
      },
      {
        "emoji": "",
        "pt": "um",
        "es": "1"
      },
      {
        "emoji": "",
        "pt": "sete",
        "es": "7"
      },
      {
        "emoji": "",
        "pt": "treze",
        "es": "13"
      },
      {
        "emoji": "",
        "pt": "dezenove",
        "es": "19"
      },
      {
        "emoji": "",
        "pt": "dois",
        "es": "2"
      },
      {
        "emoji": "",
        "pt": "oito",
        "es": "8"
      },
      {
        "emoji": "",
        "pt": "catorze",
        "es": "14"
      },
      {
        "emoji": "",
        "pt": "vinte",
        "es": "20"
      },
      {
        "emoji": "",
        "pt": "três",
        "es": "3"
      },
      {
        "emoji": "",
        "pt": "nove",
        "es": "9"
      },
      {
        "emoji": "",
        "pt": "quinze",
        "es": "15"
      },
      {
        "emoji": "",
        "pt": "quatro",
        "es": "4"
      },
      {
        "emoji": "",
        "pt": "dez",
        "es": "10"
      },
      {
        "emoji": "",
        "pt": "dezesseis",
        "es": "16"
      },
      {
        "emoji": "",
        "pt": "cinco",
        "es": "5"
      },
      {
        "emoji": "",
        "pt": "onze",
        "es": "11"
      },
      {
        "emoji": "",
        "pt": "dezessete",
        "es": "17"
      },
      {
        "emoji": "🖐️",
        "pt": "mão",
        "es": "",
        "pron": "\"aun\" por la nariz"
      },
      {
        "emoji": "🍞",
        "pt": "pão",
        "es": "",
        "pron": "\"aun\" por la nariz"
      },
      {
        "emoji": "🐶",
        "pt": "cão",
        "es": "",
        "pron": "\"aun\" por la nariz"
      },
      {
        "emoji": "❤️",
        "pt": "coração",
        "es": "",
        "pron": "\"aun\" por la nariz"
      },
      {
        "emoji": "🐔",
        "pt": "galinha",
        "es": "",
        "pron": "ñ"
      },
      {
        "emoji": "🪺",
        "pt": "ninho",
        "es": "",
        "pron": "ñ"
      },
      {
        "emoji": "🌅",
        "pt": "amanhã",
        "es": "",
        "pron": "ñ"
      },
      {
        "emoji": "🐝",
        "pt": "abelha",
        "es": "",
        "pron": "\"lli\" suave"
      },
      {
        "emoji": "🍃",
        "pt": "folha",
        "es": "",
        "pron": "\"lli\" suave"
      },
      {
        "emoji": "🐑",
        "pt": "ovelha",
        "es": "",
        "pron": "\"lli\" suave"
      },
      {
        "emoji": "🤡",
        "pt": "palhaço",
        "es": "",
        "pron": "s"
      },
      {
        "emoji": "🍹",
        "pt": "açaí",
        "es": "",
        "pron": "s"
      },
      {
        "emoji": "❤️",
        "pt": "coração",
        "es": "",
        "pron": "s"
      },
      {
        "emoji": "🐭",
        "pt": "rato",
        "es": "",
        "pron": "j suave"
      },
      {
        "emoji": "🌹",
        "pt": "rosa",
        "es": "",
        "pron": "j suave"
      },
      {
        "emoji": "🏙️",
        "pt": "Rio",
        "es": "",
        "pron": "j suave"
      }
    ],
    "wordsNote": "**Números 0–20** (cada uno con dedos y objetos que se cuentan):\n| | | | |\n|---|---|---|---|\n| 0 zero | 6 seis | 12 doze | 18 dezoito |\n| 1 um | 7 sete | 13 treze | 19 dezenove |\n| 2 dois | 8 oito | 14 catorze | 20 vinte |\n| 3 três | 9 nove | 15 quinze | |\n| 4 quatro | 10 dez | 16 dezesseis | |\n| 5 cinco | 11 onze | 17 dezessete | |\n\n**Sonidos especiales (palabras con imagen):**\n| Sonido | Suena como… | Palabras |\n|---|---|---|\n| **ão** | \"aun\" por la nariz | 🖐️ mão · 🍞 pão · 🐶 cão · ❤️ coração |\n| **nh** | ñ | 🐔 galinha · 🪺 ninho · 🌅 amanhã |\n| **lh** | \"lli\" suave | 🐝 abelha · 🍃 folha · 🐑 ovelha |\n| **ç** | s | 🤡 palhaço · 🍹 açaí · ❤️ coração |\n| **r** inicial | j suave | 🐭 rato · 🌹 rosa · 🏙️ Rio |",
    "phrases": [
      {
        "pt": "Quantos anos você tem?",
        "es": "¿Cuántos años tienes?"
      },
      {
        "pt": "Eu tenho sete anos.",
        "es": "Tengo siete años."
      },
      {
        "pt": "Parabéns!",
        "es": "¡Felicitaciones! / ¡Feliz cumpleaños!"
      },
      {
        "pt": "Como se escreve?",
        "es": "¿Cómo se escribe?"
      }
    ],
    "song": {
      "title": "Rima tradicional brasileña (dominio público): \"Um, dois, feijão com arroz\"",
      "lyrics": [
        "Um, dois, feijão com arroz!",
        "Três, quatro, feijão no prato!",
        "Cinco, seis, falar inglês!",
        "Sete, oito, comer biscoito!",
        "Nove, dez, comer pastéis!",
        "Onze, doze, todo mundo pode!",
        "Treze, catorze, ninguém se esconde!",
        "Quinze, dezesseis, é a nossa vez!",
        "Dezessete, dezoito, pula o biscoito!",
        "Dezenove, vinte, até o próximo!"
      ],
      "note": "*Versión original de la escuela para 11–20, con palmas:*\n\n**Alfabeto cantado** *(melodía de \"Twinkle, Twinkle, Little Star\", dominio público)*: A bê cê dê é efe gê / agá i jota cá ele eme / ene ó pê quê erre esse tê / u vê dáblio xis ípsilon zê! / Agora eu sei o alfabeto, / canta comigo, que é tão certo!",
      "extra": "*Versión original de la escuela para 11–20, con palmas:*\n> Onze, doze, todo mundo pode!\n> Treze, catorze, ninguém se esconde!\n> Quinze, dezesseis, é a nossa vez!\n> Dezessete, dezoito, pula o biscoito!\n> Dezenove, vinte, até o próximo!\n\n**Alfabeto cantado** *(melodía de \"Twinkle, Twinkle, Little Star\", dominio público)*: A bê cê dê é efe gê / agá i jota cá ele eme / ene ó pê quê erre esse tê / u vê dáblio xis ípsilon zê! / Agora eu sei o alfabeto, / canta comigo, que é tão certo!"
    },
    "games": [
      {
        "id": "k2-g1",
        "title": "1 · Toca el número",
        "instructions": "🔊 três → **3** · sete → **7** · dez → **10** · doze → **12** · quinze → **15** · dezesseis → **16** · dezenove → **19** · vinte → **20**",
        "type": "listen",
        "items": [
          {
            "audio": "três",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 0
          },
          {
            "audio": "sete",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 1
          },
          {
            "audio": "dez",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 2
          },
          {
            "audio": "doze",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 3
          },
          {
            "audio": "quinze",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 4
          },
          {
            "audio": "dezesseis",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 5
          },
          {
            "audio": "dezenove",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 6
          },
          {
            "audio": "vinte",
            "options": [
              {
                "emoji": "",
                "text": "3"
              },
              {
                "emoji": "",
                "text": "7"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "12"
              },
              {
                "emoji": "",
                "text": "15"
              },
              {
                "emoji": "",
                "text": "16"
              },
              {
                "emoji": "",
                "text": "19"
              },
              {
                "emoji": "",
                "text": "20"
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k2-g2",
        "title": "2 · ¡Cuenta y elige!",
        "instructions": "aparecen 🍌🍌🍌🍌 → **quatro** · ⭐×6 → **seis** · 🎈×11 → **onze** · 🐟×14 → **catorze** · 🍎×18 → **dezoito**",
        "type": "listen",
        "items": [
          {
            "audio": "aparecen 🍌🍌🍌🍌",
            "options": [
              {
                "emoji": "",
                "text": "quatro"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "onze"
              },
              {
                "emoji": "",
                "text": "catorze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              }
            ],
            "answer": 0
          },
          {
            "audio": "⭐×6",
            "options": [
              {
                "emoji": "",
                "text": "quatro"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "onze"
              },
              {
                "emoji": "",
                "text": "catorze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              }
            ],
            "answer": 1
          },
          {
            "audio": "🎈×11",
            "options": [
              {
                "emoji": "",
                "text": "quatro"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "onze"
              },
              {
                "emoji": "",
                "text": "catorze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              }
            ],
            "answer": 2
          },
          {
            "audio": "🐟×14",
            "options": [
              {
                "emoji": "",
                "text": "quatro"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "onze"
              },
              {
                "emoji": "",
                "text": "catorze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              }
            ],
            "answer": 3
          },
          {
            "audio": "🍎×18",
            "options": [
              {
                "emoji": "",
                "text": "quatro"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "onze"
              },
              {
                "emoji": "",
                "text": "catorze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              }
            ],
            "answer": 4
          }
        ]
      },
      {
        "id": "k2-g3",
        "title": "3 · Revienta el globo",
        "instructions": "globos con números; Tonico dice un número y el niño revienta el correcto antes de que suba.",
        "type": "listen",
        "items": [
          {
            "audio": "zero",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 0
          },
          {
            "audio": "seis",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 1
          },
          {
            "audio": "doze",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 2
          },
          {
            "audio": "dezoito",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 3
          },
          {
            "audio": "um",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 4
          },
          {
            "audio": "sete",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 5
          },
          {
            "audio": "treze",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 6
          },
          {
            "audio": "dezenove",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 7
          },
          {
            "audio": "dois",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 8
          },
          {
            "audio": "oito",
            "options": [
              {
                "emoji": "",
                "text": "zero"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezoito"
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "treze"
              },
              {
                "emoji": "",
                "text": "dezenove"
              },
              {
                "emoji": "",
                "text": "dois"
              },
              {
                "emoji": "",
                "text": "oito"
              }
            ],
            "answer": 9
          }
        ]
      },
      {
        "id": "k2-g4",
        "title": "4 · ¿Qué sonido tiene?",
        "instructions": "cajas **ão / nh / lh**: mão→ão · pão→ão · galinha→nh · ninho→nh · abelha→lh · folha→lh · cão→ão · ovelha→lh",
        "type": "classify",
        "categories": [
          "ão",
          "nh",
          "lh"
        ],
        "items": [
          {
            "text": "mão",
            "category": "ão"
          },
          {
            "text": "pão",
            "category": "ão"
          },
          {
            "text": "galinha",
            "category": "nh"
          },
          {
            "text": "ninho",
            "category": "nh"
          },
          {
            "text": "abelha",
            "category": "lh"
          },
          {
            "text": "folha",
            "category": "lh"
          },
          {
            "text": "cão",
            "category": "ão"
          },
          {
            "text": "ovelha",
            "category": "lh"
          }
        ]
      },
      {
        "id": "k2-g5",
        "title": "5 · ¿Cuántos años tiene?",
        "instructions": "velitas en pasteles: 🎂 \"Eu tenho seis anos\" → **6 velas** · \"oito anos\" → **8** · \"dez anos\" → **10** · \"sete anos\" → **7**",
        "type": "listen",
        "items": [
          {
            "audio": "velitas en pasteles: 🎂 \"Eu tenho seis anos",
            "options": [
              {
                "emoji": "",
                "text": "6 velas"
              },
              {
                "emoji": "",
                "text": "8"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "7"
              }
            ],
            "answer": 0
          },
          {
            "audio": "oito anos",
            "options": [
              {
                "emoji": "",
                "text": "6 velas"
              },
              {
                "emoji": "",
                "text": "8"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "7"
              }
            ],
            "answer": 1
          },
          {
            "audio": "dez anos",
            "options": [
              {
                "emoji": "",
                "text": "6 velas"
              },
              {
                "emoji": "",
                "text": "8"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "7"
              }
            ],
            "answer": 2
          },
          {
            "audio": "sete anos",
            "options": [
              {
                "emoji": "",
                "text": "6 velas"
              },
              {
                "emoji": "",
                "text": "8"
              },
              {
                "emoji": "",
                "text": "10"
              },
              {
                "emoji": "",
                "text": "7"
              }
            ],
            "answer": 3
          }
        ]
      },
      {
        "id": "k2-g6",
        "title": "6 · Deletrea con Tonico",
        "instructions": "Tonico deletrea su nombre: T-O-N-I-C-O (\"tê, ó, ene, i, cê, ó\") y luego el niño graba las letras de su nombre.",
        "type": "record",
        "prompt": "Tonico deletrea su nombre: T-O-N-I-C-O (\"tê, ó, ene, i, cê, ó\") y luego el niño graba las letras de su nombre."
      }
    ],
    "mission": {
      "title": "Minha idade e meu nome",
      "description": "el niño graba un audio o video diciendo su nombre, deletreándolo en portugués y su edad. Bonus: contar del 1 al 10 con un familiar.",
      "rubric": [
        {
          "criterion": "Dice su nombre",
          "points": 2
        },
        {
          "criterion": "Deletrea su nombre en portugués (al menos 4 letras)",
          "points": 3
        },
        {
          "criterion": "Dice \"Eu tenho ___ anos\"",
          "points": 3
        },
        {
          "criterion": "Cuenta hasta 10 (o hasta 20)",
          "points": 2
        }
      ]
    },
    "challenge": [
      {
        "id": "k2-c1",
        "title": "🔊 cinco → **5**",
        "type": "listen",
        "items": [
          {
            "audio": "cinco",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c2",
        "title": "🔊 nove → **9**",
        "type": "listen",
        "items": [
          {
            "audio": "nove",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c3",
        "title": "🔊 treze → **13**",
        "type": "listen",
        "items": [
          {
            "audio": "treze",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c4",
        "title": "🔊 vinte → **20**",
        "type": "listen",
        "items": [
          {
            "audio": "vinte",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c5",
        "title": "🐝 \"abelha\" tiene el sonido → **lh**",
        "type": "listen",
        "items": [
          {
            "audio": "🐝 \"abelha\" tiene el sonido",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c6",
        "title": "🖐️ \"mão\" tiene el sonido → **ão**",
        "type": "listen",
        "items": [
          {
            "audio": "🖐️ \"mão\" tiene el sonido",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c7",
        "title": "\"Quantos anos você tem?\" → **Eu tenho oito anos.**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Quantos anos você tem?\"",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c8",
        "title": "En un cumpleaños se dice → **Parabéns!**",
        "type": "listen",
        "items": [
          {
            "audio": "En un cumpleaños se dice",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c9",
        "title": "⭐×12 → **doze**",
        "type": "listen",
        "items": [
          {
            "audio": "⭐×12",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "k2-c10",
        "title": "¿Qué número va después de \"quinze\"? → **dezesseis**",
        "type": "listen",
        "items": [
          {
            "audio": "¿Qué número va después de \"quinze\"?",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 9
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      }
    ],
    "teacherPlan": "120 minutos: bienvenida 10; historia y palabras 20; canción y movimiento 15; pausa 10; juegos 25; misión en familia 15; conversación y repaso 20; despedida 5. Adaptar la actividad y acompañar con una persona adulta responsable."
  },
  {
    "n": 3,
    "title": "As cores e a escola",
    "dates": "Semana 3 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase de 2 horas con juegos, canciones, historias, movimiento y pausas. Fecha y horario por definir.",
    "medal": "Arco-íris",
    "goals": [
      "Nombrar 11 colores.",
      "Nombrar los objetos de mi mochila y de mi salón.",
      "Preguntar \"O que é isso?\" y responder \"É um… / É uma…\".",
      "Decir de qué color es algo."
    ],
    "story": {
      "intro": "Primer día de clase en la escuela de Lia. Tonico se metió en la mochila de Davi.",
      "lines": [
        {
          "speaker": "Professora",
          "text": "Bom dia, turma! Davi, o que é isso na sua mochila?"
        },
        {
          "speaker": "Davi",
          "text": "É… um lápis? Não! É um lobo-guará!"
        },
        {
          "speaker": "Tonico",
          "text": "Oi, professora! Eu sou o Tonico!"
        },
        {
          "speaker": "Lia",
          "text": "Que lindo! De que cor você é, Tonico?"
        },
        {
          "speaker": "Tonico",
          "text": "Eu sou laranja, com as patas pretas!"
        },
        {
          "speaker": "Professora",
          "text": "Muito bem! E o caderno do Davi? De que cor é?"
        },
        {
          "speaker": "Davi",
          "text": "O meu caderno é azul!"
        }
      ],
      "questions": {
        "id": "k3-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Qué había en la mochila?",
            "options": [
              "un lobo-guará (Tonico)",
              "naranja, con las patas negras",
              "azul"
            ],
            "answer": 0
          },
          {
            "prompt": "¿De qué color es Tonico?",
            "options": [
              "un lobo-guará (Tonico)",
              "naranja, con las patas negras",
              "azul"
            ],
            "answer": 1
          },
          {
            "prompt": "¿De qué color es el cuaderno de Davi?",
            "options": [
              "un lobo-guará (Tonico)",
              "naranja, con las patas negras",
              "azul"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "🔴",
        "pt": "vermelho",
        "es": ""
      },
      {
        "emoji": "🔵",
        "pt": "azul",
        "es": ""
      },
      {
        "emoji": "🟡",
        "pt": "amarelo",
        "es": ""
      },
      {
        "emoji": "🟢",
        "pt": "verde",
        "es": ""
      },
      {
        "emoji": "🟠",
        "pt": "laranja",
        "es": ""
      },
      {
        "emoji": "🟣",
        "pt": "roxo",
        "es": ""
      },
      {
        "emoji": "🩷",
        "pt": "rosa",
        "es": ""
      },
      {
        "emoji": "⚪",
        "pt": "branco",
        "es": ""
      },
      {
        "emoji": "⚫",
        "pt": "preto",
        "es": ""
      },
      {
        "emoji": "🟤",
        "pt": "marrom",
        "es": ""
      },
      {
        "emoji": "🩶",
        "pt": "cinza",
        "es": ""
      },
      {
        "emoji": "✏️",
        "pt": "o lápis",
        "es": ""
      },
      {
        "emoji": "🖊️",
        "pt": "a caneta",
        "es": ""
      },
      {
        "emoji": "🧽",
        "pt": "a borracha (¡es la goma de borrar!)",
        "es": ""
      },
      {
        "emoji": "📓",
        "pt": "o caderno",
        "es": ""
      },
      {
        "emoji": "📕",
        "pt": "o livro",
        "es": ""
      },
      {
        "emoji": "🎒",
        "pt": "a mochila",
        "es": ""
      },
      {
        "emoji": "✂️",
        "pt": "a tesoura",
        "es": ""
      },
      {
        "emoji": "🧴",
        "pt": "a cola (pegante)",
        "es": ""
      },
      {
        "emoji": "📏",
        "pt": "a régua",
        "es": ""
      },
      {
        "emoji": "🖍️",
        "pt": "o lápis de cor",
        "es": ""
      },
      {
        "emoji": "🪑",
        "pt": "a cadeira",
        "es": ""
      },
      {
        "emoji": "🗄️",
        "pt": "a mesa",
        "es": ""
      },
      {
        "emoji": "👩‍🏫",
        "pt": "a professora / o professor",
        "es": ""
      }
    ],
    "wordsNote": "**As cores:** 🔴 vermelho · 🔵 azul · 🟡 amarelo · 🟢 verde · 🟠 laranja · 🟣 roxo · 🩷 rosa · ⚪ branco · ⚫ preto · 🟤 marrom · 🩶 cinza\n\n**A escola:** ✏️ o lápis · 🖊️ a caneta · 🧽 a borracha (¡es la goma de borrar!) · 📓 o caderno · 📕 o livro · 🎒 a mochila · ✂️ a tesoura · 🧴 a cola (pegante) · 📏 a régua · 🖍️ o lápis de cor · 🪑 a cadeira · 🗄️ a mesa · 👩‍🏫 a professora / o professor\n\n💡 **o / um** van con palabras \"niño\" (o lápis, um livro). **a / uma** con palabras \"niña\" (a mochila, uma régua). En la app, las tarjetas **o/um** tienen borde azul y las **a/uma** borde rosado: el niño lo aprende viendo, sin explicación.",
    "phrases": [
      {
        "pt": "O que é isso?",
        "es": "¿Qué es eso?"
      },
      {
        "pt": "É um lápis. / É uma mochila.",
        "es": "Es un lápiz / una mochila."
      },
      {
        "pt": "De que cor é?",
        "es": "¿De qué color es?"
      },
      {
        "pt": "É azul.",
        "es": "Es azul."
      },
      {
        "pt": "A bandeira do Brasil é verde, amarela, azul e branca.",
        "es": ""
      }
    ],
    "song": {
      "title": "Canción original: \"As cores do Tonico\" (ritmo libre, con palmas)",
      "lyrics": [
        "Vermelho, azul, amarelo também,",
        "verde e laranja, que lindo também!",
        "Rosa, roxo, branco e preto,",
        "o arco-íris do Tonico é perfeito!",
        "🎶 Que cor é essa? (¡el profe muestra una!) — É ___!"
      ],
      "note": ""
    },
    "games": [
      {
        "id": "k3-g1",
        "title": "1 · Toca el color",
        "instructions": "🔊 vermelho → 🔴 · azul → 🔵 · amarelo → 🟡 · verde → 🟢 · roxo → 🟣 · preto → ⚫ · branco → ⚪ · laranja → 🟠",
        "type": "listen",
        "items": [
          {
            "audio": "vermelho",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "azul",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "amarelo",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "verde",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "roxo",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "preto",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 5
          },
          {
            "audio": "branco",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 6
          },
          {
            "audio": "laranja",
            "options": [
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🔵",
                "text": ""
              },
              {
                "emoji": "🟡",
                "text": ""
              },
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "⚫",
                "text": ""
              },
              {
                "emoji": "⚪",
                "text": ""
              },
              {
                "emoji": "🟠",
                "text": ""
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k3-g2",
        "title": "2 · Pinta a Tonico",
        "instructions": "\"Pinte o corpo de laranja\" · \"Pinte as patas de preto\" · \"Pinte as orelhas de branco por dentro\" · \"Pinte os olhos de marrom\" · \"Pinte a árvore de verde\". Se corrige cada zona.",
        "type": "listen",
        "items": [
          {
            "audio": "Pinte o corpo de laranja",
            "options": [
              {
                "emoji": "",
                "text": "laranja"
              },
              {
                "emoji": "",
                "text": "preto"
              },
              {
                "emoji": "",
                "text": "marrom"
              },
              {
                "emoji": "",
                "text": "verde"
              }
            ],
            "answer": 0
          },
          {
            "audio": "Pinte as patas de preto",
            "options": [
              {
                "emoji": "",
                "text": "laranja"
              },
              {
                "emoji": "",
                "text": "preto"
              },
              {
                "emoji": "",
                "text": "marrom"
              },
              {
                "emoji": "",
                "text": "verde"
              }
            ],
            "answer": 1
          },
          {
            "audio": "Pinte os olhos de marrom",
            "options": [
              {
                "emoji": "",
                "text": "laranja"
              },
              {
                "emoji": "",
                "text": "preto"
              },
              {
                "emoji": "",
                "text": "marrom"
              },
              {
                "emoji": "",
                "text": "verde"
              }
            ],
            "answer": 2
          },
          {
            "audio": "Pinte a árvore de verde",
            "options": [
              {
                "emoji": "",
                "text": "laranja"
              },
              {
                "emoji": "",
                "text": "preto"
              },
              {
                "emoji": "",
                "text": "marrom"
              },
              {
                "emoji": "",
                "text": "verde"
              }
            ],
            "answer": 3
          }
        ]
      },
      {
        "id": "k3-g3",
        "title": "3 · ¿Qué es eso?",
        "instructions": "\"É um lápis\" → ✏️ · \"É uma mochila\" → 🎒 · \"É um livro\" → 📕 · \"É uma borracha\" → 🧽 · \"É uma tesoura\" → ✂️ · \"É um caderno\" → 📓 · \"É uma régua\" → 📏 · \"É uma cadeira\" → 🪑",
        "type": "listen",
        "items": [
          {
            "audio": "É um lápis",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "É uma mochila",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "É um livro",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "É uma borracha",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "É uma tesoura",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "É um caderno",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 5
          },
          {
            "audio": "É uma régua",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 6
          },
          {
            "audio": "É uma cadeira",
            "options": [
              {
                "emoji": "✏️",
                "text": ""
              },
              {
                "emoji": "🎒",
                "text": ""
              },
              {
                "emoji": "📕",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": ""
              },
              {
                "emoji": "✂️",
                "text": ""
              },
              {
                "emoji": "📓",
                "text": ""
              },
              {
                "emoji": "📏",
                "text": ""
              },
              {
                "emoji": "🪑",
                "text": ""
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k3-g4",
        "title": "4 · Ordena la mochila",
        "instructions": "cajas **um** (azul) / **uma** (rosado): lápis→um · livro→um · caderno→um · mochila→uma · régua→uma · tesoura→uma · borracha→uma · lápis de cor→um",
        "type": "classify",
        "categories": [
          "um",
          "uma"
        ],
        "items": [
          {
            "text": "lápis",
            "category": "um"
          },
          {
            "text": "livro",
            "category": "um"
          },
          {
            "text": "caderno",
            "category": "um"
          },
          {
            "text": "mochila",
            "category": "uma"
          },
          {
            "text": "régua",
            "category": "uma"
          },
          {
            "text": "tesoura",
            "category": "uma"
          },
          {
            "text": "borracha",
            "category": "uma"
          },
          {
            "text": "lápis de cor",
            "category": "um"
          }
        ]
      },
      {
        "id": "k3-g5",
        "title": "5 · La bandera",
        "instructions": "pinta la bandera de Brasil siguiendo el audio: verde · amarelo · azul · branco.",
        "type": "activity",
        "text": "pinta la bandera de Brasil siguiendo el audio: verde · amarelo · azul · branco."
      },
      {
        "id": "k3-g6",
        "title": "6 · Arma la frase",
        "instructions": "[é] [O] [isso?] [que] → **O que é isso?** · [um] [É] [livro.] → **É um livro.** · [azul.] [É] → **É azul.**",
        "type": "order",
        "items": [
          {
            "words": [
              "é",
              "O",
              "isso?",
              "que"
            ],
            "answer": "O que é isso?"
          },
          {
            "words": [
              "um",
              "É",
              "livro."
            ],
            "answer": "É um livro."
          },
          {
            "words": [
              "azul.",
              "É"
            ],
            "answer": "É azul."
          }
        ]
      }
    ],
    "mission": {
      "title": "Minha mochila",
      "description": "el niño muestra en video 4 objetos de su mochila. El acudiente pregunta \"O que é isso?\" y el niño responde \"É um/uma ___. É ___ (color).\"",
      "rubric": [
        {
          "criterion": "Nombra 4 objetos",
          "points": 4
        },
        {
          "criterion": "Dice el color de al menos 3",
          "points": 3
        },
        {
          "criterion": "Usa \"É um / É uma\"",
          "points": 2
        },
        {
          "criterion": "Pronunciación comprensible",
          "points": 1
        }
      ]
    },
    "challenge": [
      {
        "id": "k3-c1",
        "title": "🔊 verde → 🟢",
        "type": "listen",
        "items": [
          {
            "audio": "verde",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c2",
        "title": "🔊 vermelho → 🔴",
        "type": "listen",
        "items": [
          {
            "audio": "vermelho",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c3",
        "title": "🔊 roxo → 🟣",
        "type": "listen",
        "items": [
          {
            "audio": "roxo",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c4",
        "title": "\"borracha\" es → **🧽 goma de borrar**",
        "type": "listen",
        "items": [
          {
            "audio": "\"borracha\" es",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c5",
        "title": "\"O que é isso?\" ✂️ → **É uma tesoura.**",
        "type": "listen",
        "items": [
          {
            "audio": "\"O que é isso?\" ✂️",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c6",
        "title": "\"É ___ livro\" → **um**",
        "type": "listen",
        "items": [
          {
            "audio": "\"É ___ livro\"",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c7",
        "title": "\"É ___ mochila\" → **uma**",
        "type": "listen",
        "items": [
          {
            "audio": "\"É ___ mochila\"",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c8",
        "title": "La bandera de Brasil tiene verde 😀",
        "type": "listen",
        "items": [
          {
            "audio": "La bandera de Brasil tiene verde",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c9",
        "title": "\"Preto\" = **negro**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Preto\" = ___",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "k3-c10",
        "title": "\"De que cor é?\" 🍌 → **É amarelo.**",
        "type": "listen",
        "items": [
          {
            "audio": "\"De que cor é?\" 🍌",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 9
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      }
    ],
    "teacherPlan": "120 minutos: bienvenida 10; historia y palabras 20; canción y movimiento 15; pausa 10; juegos 25; misión en familia 15; conversación y repaso 20; despedida 5. Adaptar la actividad y acompañar con una persona adulta responsable."
  },
  {
    "n": 4,
    "title": "Os animais",
    "dates": "Semana 4 · 2 horas en vivo · Fecha por definir",
    "classNote": "Clase de 2 horas con juegos, canciones, historias, movimiento y pausas. Fecha y horario por definir.",
    "medal": "Amigo dos Bichos",
    "goals": [
      "Nombrar 10 animales de la granja.",
      "Nombrar 6 animales de la selva brasileña.",
      "Decir qué sonido hace cada animal.",
      "Decir qué animal me gusta."
    ],
    "story": {
      "intro": "Tonico lleva a Davi y a Lia a la granja de una amiga y luego a la selva.",
      "lines": [
        {
          "speaker": "Tonico",
          "text": "Olha! Uma vaca! A vaca faz \"muuu\"."
        },
        {
          "speaker": "Lia",
          "text": "E o porco faz \"oinc, oinc\"!"
        },
        {
          "speaker": "Davi",
          "text": "Que bicho é esse?"
        },
        {
          "speaker": "Tonico",
          "text": "É um pintinho. O pintinho faz \"piu, piu\"!"
        },
        {
          "speaker": "",
          "text": "(Ahora en la selva.)"
        },
        {
          "speaker": "Davi",
          "text": "Uau! Um macaco! E aquele é um jacaré!"
        },
        {
          "speaker": "Tonico",
          "text": "E aquela é a onça! Ela faz \"grrr\"! Mas eu sou um lobo-guará: eu sou tranquilo e como frutas! 🍌"
        },
        {
          "speaker": "Lia",
          "text": "Eu gosto da arara. Ela é azul e amarela!"
        }
      ],
      "questions": {
        "id": "k4-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Qué sonido hace la vaca?",
            "options": [
              "muuu",
              "el pollito",
              "la guacamaya (arara)"
            ],
            "answer": 0
          },
          {
            "prompt": "¿Qué animal hace \"piu, piu\"?",
            "options": [
              "muuu",
              "el pollito",
              "la guacamaya (arara)"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Qué animal le gusta a Lia?",
            "options": [
              "muuu",
              "el pollito",
              "la guacamaya (arara)"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "🐶",
        "pt": "o cachorro",
        "es": ""
      },
      {
        "emoji": "🐱",
        "pt": "o gato",
        "es": ""
      },
      {
        "emoji": "🐄",
        "pt": "a vaca",
        "es": ""
      },
      {
        "emoji": "🐷",
        "pt": "o porco",
        "es": ""
      },
      {
        "emoji": "🐔",
        "pt": "a galinha",
        "es": ""
      },
      {
        "emoji": "🐤",
        "pt": "o pintinho",
        "es": ""
      },
      {
        "emoji": "🦆",
        "pt": "o pato",
        "es": ""
      },
      {
        "emoji": "🐴",
        "pt": "o cavalo",
        "es": ""
      },
      {
        "emoji": "🐑",
        "pt": "a ovelha",
        "es": ""
      },
      {
        "emoji": "🐸",
        "pt": "o sapo",
        "es": ""
      },
      {
        "emoji": "🐒",
        "pt": "o macaco",
        "es": ""
      },
      {
        "emoji": "🐆",
        "pt": "a onça",
        "es": ""
      },
      {
        "emoji": "🐊",
        "pt": "o jacaré",
        "es": ""
      },
      {
        "emoji": "🦜",
        "pt": "a arara",
        "es": ""
      },
      {
        "emoji": "🦥",
        "pt": "a preguiça (perezoso; también significa \"pereza\")",
        "es": ""
      },
      {
        "emoji": "🐦",
        "pt": "o tucano",
        "es": ""
      },
      {
        "emoji": "🦋",
        "pt": "a borboleta",
        "es": ""
      },
      {
        "emoji": "🐍",
        "pt": "a cobra",
        "es": ""
      },
      {
        "emoji": "🐺",
        "pt": "o lobo-guará (¡como Tonico! vive en el Cerrado)",
        "es": ""
      }
    ],
    "wordsNote": "**Na fazenda (la granja):**\n| | Animal | Sonido en Brasil |\n|---|---|---|\n| 🐶 | o cachorro | au au |\n| 🐱 | o gato | miau |\n| 🐄 | a vaca | muuu |\n| 🐷 | o porco | oinc oinc |\n| 🐔 | a galinha | có-có-ri-có (gallo) / cocó (gallina) |\n| 🐤 | o pintinho | piu piu |\n| 🦆 | o pato | quá quá |\n| 🐴 | o cavalo | iiirrí |\n| 🐑 | a ovelha | mééé |\n| 🐸 | o sapo | croac |\n\n**Na floresta (la selva):** 🐒 o macaco · 🐆 a onça · 🐊 o jacaré · 🦜 a arara · 🦥 a preguiça (perezoso; también significa \"pereza\") · 🐦 o tucano · 🦋 a borboleta · 🐍 a cobra · 🐺 o lobo-guará (¡como Tonico! vive en el Cerrado)\n\n💡 **cachorro** = perro, de cualquier edad (en español \"cachorro\" es solo la cría). **sapo** = sapo, igual que en español.",
    "phrases": [
      {
        "pt": "Que bicho é esse?",
        "es": "¿Qué animal es ese?"
      },
      {
        "pt": "O gato faz miau.",
        "es": "El gato hace miau."
      },
      {
        "pt": "Eu gosto do cachorro. / Eu gosto da arara.",
        "es": "Me gusta el perro / la guacamaya."
      },
      {
        "pt": "Olha!",
        "es": "¡Mira!"
      }
    ],
    "song": {
      "title": "Canción original: \"Na fazenda do Tonico\" (melodía de \"Old MacDonald\", tradicional, dominio público)",
      "lyrics": [
        "Na fazenda do Tonico, ia-ia-ô!",
        "Tem uma vaca, olha só, ia-ia-ô!",
        "Faz muuu aqui, faz muuu ali,",
        "muuu, muuu, muuu por todo lado!",
        "Na fazenda do Tonico, ia-ia-ô!"
      ],
      "note": "*(Se repite con gato–miau, porco–oinc, pato–quá, cachorro–au au. En la app, el niño elige el animal y la canción cambia sola.)*"
    },
    "games": [
      {
        "id": "k4-g1",
        "title": "1 · ¿Quién hace ese sonido?",
        "instructions": "🔊 miau → 🐱 · au au → 🐶 · muuu → 🐄 · quá quá → 🦆 · oinc → 🐷 · mééé → 🐑 · piu piu → 🐤 · croac → 🐸",
        "type": "listen",
        "items": [
          {
            "audio": "miau",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "au au",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "muuu",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "quá quá",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "oinc",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "mééé",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 5
          },
          {
            "audio": "piu piu",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 6
          },
          {
            "audio": "croac",
            "options": [
              {
                "emoji": "🐱",
                "text": ""
              },
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🐄",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "🐷",
                "text": ""
              },
              {
                "emoji": "🐑",
                "text": ""
              },
              {
                "emoji": "🐤",
                "text": ""
              },
              {
                "emoji": "🐸",
                "text": ""
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k4-g2",
        "title": "2 · Memoria de animales",
        "instructions": "palabra en audio + imagen: gato, cachorro, vaca, porco, cavalo, macaco, onça, jacaré.",
        "type": "memory",
        "pairs": [
          {
            "emoji": "🐱",
            "word": "gato"
          },
          {
            "emoji": "🐶",
            "word": "cachorro"
          },
          {
            "emoji": "🐄",
            "word": "vaca"
          },
          {
            "emoji": "🐷",
            "word": "porco"
          },
          {
            "emoji": "🐴",
            "word": "cavalo"
          },
          {
            "emoji": "🐒",
            "word": "macaco"
          },
          {
            "emoji": "🐆",
            "word": "onça"
          },
          {
            "emoji": "🐊",
            "word": "jacaré"
          }
        ]
      },
      {
        "id": "k4-g3",
        "title": "3 · ¿Granja o selva?",
        "instructions": "🏡 **fazenda**: vaca, porco, galinha, cavalo, ovelha · 🌳 **floresta**: macaco, onça, jacaré, arara, preguiça",
        "type": "classify",
        "categories": [
          "fazenda",
          "floresta"
        ],
        "items": [
          {
            "text": "vaca",
            "category": "fazenda"
          },
          {
            "text": "porco",
            "category": "fazenda"
          },
          {
            "text": "galinha",
            "category": "fazenda"
          },
          {
            "text": "cavalo",
            "category": "fazenda"
          },
          {
            "text": "ovelha",
            "category": "fazenda"
          },
          {
            "text": "macaco",
            "category": "floresta"
          },
          {
            "text": "onça",
            "category": "floresta"
          },
          {
            "text": "jacaré",
            "category": "floresta"
          },
          {
            "text": "arara",
            "category": "floresta"
          },
          {
            "text": "preguiça",
            "category": "floresta"
          }
        ]
      },
      {
        "id": "k4-g4",
        "title": "4 · Verdadero o falso",
        "instructions": "\"O gato faz miau\" 😀 · \"A vaca faz quá quá\" 😟 · \"O cachorro faz au au\" 😀 · \"O pato faz muuu\" 😟 · \"O pintinho faz piu piu\" 😀",
        "type": "tf",
        "items": [
          {
            "statement": "O gato faz miau",
            "answer": true
          },
          {
            "statement": "A vaca faz quá quá",
            "answer": false
          },
          {
            "statement": "O cachorro faz au au",
            "answer": true
          },
          {
            "statement": "O pato faz muuu",
            "answer": false
          },
          {
            "statement": "O pintinho faz piu piu",
            "answer": true
          }
        ]
      },
      {
        "id": "k4-g5",
        "title": "5 · Pinta los animales",
        "instructions": "\"Pinte o pintinho de amarelo\" · \"Pinte o porco de rosa\" · \"Pinte o sapo de verde\" · \"Pinte a arara de azul\" (repasa los colores de la semana 3).",
        "type": "listen",
        "items": [
          {
            "audio": "Pinte o pintinho de amarelo",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "rosa"
              },
              {
                "emoji": "",
                "text": "verde"
              },
              {
                "emoji": "",
                "text": "azul"
              }
            ],
            "answer": 0
          },
          {
            "audio": "Pinte o porco de rosa",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "rosa"
              },
              {
                "emoji": "",
                "text": "verde"
              },
              {
                "emoji": "",
                "text": "azul"
              }
            ],
            "answer": 1
          },
          {
            "audio": "Pinte o sapo de verde",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "rosa"
              },
              {
                "emoji": "",
                "text": "verde"
              },
              {
                "emoji": "",
                "text": "azul"
              }
            ],
            "answer": 2
          },
          {
            "audio": "Pinte a arara de azul",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "rosa"
              },
              {
                "emoji": "",
                "text": "verde"
              },
              {
                "emoji": "",
                "text": "azul"
              }
            ],
            "answer": 3
          }
        ]
      },
      {
        "id": "k4-g6",
        "title": "6 · Arma la frase",
        "instructions": "[faz] [O gato] [miau.] → **O gato faz miau.** · [gosto] [Eu] [do cachorro.] → **Eu gosto do cachorro.** · [bicho] [Que] [é esse?] → **Que bicho é esse?**",
        "type": "order",
        "items": [
          {
            "words": [
              "faz",
              "O gato",
              "miau."
            ],
            "answer": "O gato faz miau."
          },
          {
            "words": [
              "gosto",
              "Eu",
              "do cachorro."
            ],
            "answer": "Eu gosto do cachorro."
          },
          {
            "words": [
              "bicho",
              "Que",
              "é esse?"
            ],
            "answer": "Que bicho é esse?"
          }
        ]
      }
    ],
    "mission": {
      "title": "Meu animal favorito",
      "description": "dibujar su animal favorito y presentarlo en video: \"Este é o ___. Ele faz ___. Ele é ___ (color). Eu gosto do/da ___.\"",
      "rubric": [
        {
          "criterion": "Nombra el animal",
          "points": 2
        },
        {
          "criterion": "Dice el sonido",
          "points": 2
        },
        {
          "criterion": "Dice el color",
          "points": 2
        },
        {
          "criterion": "Dice \"Eu gosto do/da ___\"",
          "points": 2
        },
        {
          "criterion": "Dibujo y entusiasmo",
          "points": 2
        }
      ]
    },
    "challenge": [
      {
        "id": "k4-c1",
        "title": "🔊 au au → 🐶",
        "type": "listen",
        "items": [
          {
            "audio": "au au",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c2",
        "title": "🔊 quá quá → 🦆",
        "type": "listen",
        "items": [
          {
            "audio": "quá quá",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c3",
        "title": "\"cachorro\" = **perro**",
        "type": "listen",
        "items": [
          {
            "audio": "\"cachorro\" = ___",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c4",
        "title": "🐄 → **vaca**",
        "type": "listen",
        "items": [
          {
            "audio": "🐄",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c5",
        "title": "🐒 → **macaco**",
        "type": "listen",
        "items": [
          {
            "audio": "🐒",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c6",
        "title": "La onça vive en la **floresta**",
        "type": "listen",
        "items": [
          {
            "audio": "La onça vive en la ___",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c7",
        "title": "\"O porco faz ___\" → **oinc**",
        "type": "listen",
        "items": [
          {
            "audio": "\"O porco faz ___\"",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c8",
        "title": "🦥 → **preguiça**",
        "type": "listen",
        "items": [
          {
            "audio": "🦥",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c9",
        "title": "\"Eu gosto ___ gato\" → **do**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Eu gosto ___ gato\"",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      },
      {
        "id": "k4-c10",
        "title": "🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Que bicho é esse?\" 🐴",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 9
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      }
    ],
    "teacherPlan": "120 minutos: bienvenida 10; historia y palabras 20; canción y movimiento 15; pausa 10; juegos 25; misión en familia 15; conversación y repaso 20; despedida 5. Adaptar la actividad y acompañar con una persona adulta responsable.",
    "finalGame": [
      {
        "id": "kids-intro-final-1",
        "title": "🔊 \"Bom dia\" → toca ☀️",
        "type": "listen",
        "items": [
          {
            "audio": "\"Bom dia\"",
            "options": [
              {
                "emoji": "",
                "text": "toca ☀️"
              },
              {
                "emoji": "",
                "text": "toca 🌙"
              },
              {
                "emoji": "",
                "text": "Tudo bem!"
              },
              {
                "emoji": "",
                "text": "Obrigada"
              },
              {
                "emoji": "",
                "text": "Meu nome é…"
              },
              {
                "emoji": "",
                "text": "toca 👋"
              },
              {
                "emoji": "",
                "text": "hasta mañana"
              },
              {
                "emoji": "",
                "text": "niña"
              },
              {
                "emoji": "",
                "text": "Igualmente!"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 \"Bom dia\" → toca ☀️ · 2. 🔊 \"Boa noite\" → toca 🌙 · 3. \"Tudo bem?\" → **Tudo bem!** · 4. Niña recibe regalo → **Obrigada** · 5. \"Qual é o seu nome?\" → **Meu nome é…** · 6. 🔊 \"Tchau\" → toca 👋 · 7. \"Até amanhã\" = **hasta mañana** (😀) · 8. \"Menina\" = **niña** · 9. \"Muito prazer!\" → **Igualmente!** · 10. Ordena: [Oi] [Tonico!] → **Oi, Tonico!**\n*Dos intentos; cuenta el mejor.*"
      },
      {
        "id": "kids-intro-final-2",
        "title": "🔊 cinco → **5**",
        "type": "listen",
        "items": [
          {
            "audio": "cinco",
            "options": [
              {
                "emoji": "",
                "text": "5"
              },
              {
                "emoji": "",
                "text": "9"
              },
              {
                "emoji": "",
                "text": "13"
              },
              {
                "emoji": "",
                "text": "20"
              },
              {
                "emoji": "",
                "text": "lh"
              },
              {
                "emoji": "",
                "text": "ão"
              },
              {
                "emoji": "",
                "text": "Eu tenho oito anos."
              },
              {
                "emoji": "",
                "text": "Parabéns!"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "dezesseis"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 cinco → **5** · 2. 🔊 nove → **9** · 3. 🔊 treze → **13** · 4. 🔊 vinte → **20** · 5. 🐝 \"abelha\" tiene el sonido → **lh** · 6. 🖐️ \"mão\" tiene el sonido → **ão** · 7. \"Quantos anos você tem?\" → **Eu tenho oito anos.** · 8. En un cumpleaños se dice → **Parabéns!** · 9. ⭐×12 → **doze** · 10. ¿Qué número va después de \"quinze\"? → **dezesseis**"
      },
      {
        "id": "kids-intro-final-3",
        "title": "🔊 verde → 🟢",
        "type": "listen",
        "items": [
          {
            "audio": "verde",
            "options": [
              {
                "emoji": "🟢",
                "text": ""
              },
              {
                "emoji": "🔴",
                "text": ""
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "🧽",
                "text": "goma de borrar"
              },
              {
                "emoji": "",
                "text": "É uma tesoura."
              },
              {
                "emoji": "",
                "text": "um"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "😀",
                "text": ""
              },
              {
                "emoji": "",
                "text": "negro"
              },
              {
                "emoji": "",
                "text": "É amarelo."
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 verde → 🟢 · 2. 🔊 vermelho → 🔴 · 3. 🔊 roxo → 🟣 · 4. \"borracha\" es → **🧽 goma de borrar** · 5. \"O que é isso?\" ✂️ → **É uma tesoura.** · 6. \"É ___ livro\" → **um** · 7. \"É ___ mochila\" → **uma** · 8. La bandera de Brasil tiene verde 😀 · 9. \"Preto\" = **negro** · 10. \"De que cor é?\" 🍌 → **É amarelo.**"
      },
      {
        "id": "kids-intro-final-4",
        "title": "🔊 au au → 🐶",
        "type": "listen",
        "items": [
          {
            "audio": "au au",
            "options": [
              {
                "emoji": "🐶",
                "text": ""
              },
              {
                "emoji": "🦆",
                "text": ""
              },
              {
                "emoji": "",
                "text": "perro"
              },
              {
                "emoji": "",
                "text": "vaca"
              },
              {
                "emoji": "",
                "text": "macaco"
              },
              {
                "emoji": "",
                "text": "floresta"
              },
              {
                "emoji": "",
                "text": "oinc"
              },
              {
                "emoji": "",
                "text": "preguiça"
              },
              {
                "emoji": "",
                "text": "do"
              },
              {
                "emoji": "",
                "text": "É um cavalo."
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 au au → 🐶 · 2. 🔊 quá quá → 🦆 · 3. \"cachorro\" = **perro** · 4. 🐄 → **vaca** · 5. 🐒 → **macaco** · 6. La onça vive en la **floresta** · 7. \"O porco faz ___\" → **oinc** · 8. 🦥 → **preguiça** · 9. \"Eu gosto ___ gato\" → **do** · 10. 🔊 \"Que bicho é esse?\" 🐴 → **É um cavalo.**"
      }
    ],
    "finalShow": {
      "description": "Saluda, di tu nombre y comparte tres palabras aprendidas con Tonico. Cierre del primer contacto de 4 semanas, sin diploma ni nivel certificado.",
      "rubric": [
        {
          "criterion": "Participación y esfuerzo",
          "points": 5
        },
        {
          "criterion": "Uso de saludos y palabras",
          "points": 5
        }
      ]
    }
  }
];
export const adultFinal: { examDescription: string; exam: Exercise[]; oralDescription: string; oralRubric: Rubric } = {
  "examDescription": "Repaso formativo de las cuatro semanas: saludos, pronunciación, presentaciones y situaciones cotidianas. No acredita A1 ni certificación oficial.",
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
      "id": "adult-final-intro-1"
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
      "id": "adult-final-intro-2"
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
      "id": "adult-final-intro-3"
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
      "id": "adult-final-intro-4"
    }
  ],
  "oralDescription": "Presentación breve: saluda, di tu nombre y origen y simula un pedido sencillo. Cierre del curso inicial de 8 horas.",
  "oralRubric": [
    {
      "criterion": "Claridad y esfuerzo comunicativo",
      "points": 5
    },
    {
      "criterion": "Uso de expresiones del curso",
      "points": 5
    }
  ]
};
