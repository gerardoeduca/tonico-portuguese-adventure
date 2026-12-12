import type { KidsWeek } from "./types";

export const kidsWeeks: KidsWeek[] = [
  {
    "n": 1,
    "title": "Oi! Tudo bem?",
    "dates": "4–8 de enero de 2027",
    "classNote": "En clase: LA p. 1 (cumprimentos) y tu documento *Saudações e despedidas*",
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
    "teacherPlan": "| Tiempo | Actividad |\n|---|---|\n| 10′ | Bienvenida con la canción \"Bom dia, Tonico!\" (gestos: sol, luna, mano que saluda). |\n| 30′ | Palabras con tarjetas grandes y LA p. 1. Juego \"¿sol o luna?\": el profe dice un saludo y los niños muestran la tarjeta. |\n| 30′ | Juego \"Ronda de nombres\": en círculo, se pasan un muñeco de Tonico: \"Oi! Meu nome é… Qual é o seu nome?\" |\n| 10′ | Pausa. |\n| 20′ | Mapa de Brasil: dónde está Río, qué es el lobo-guará y dónde vive (el Cerrado). Palabras que ya conocen (futebol, praia, samba). |\n| 15′ | Ficha: colorear a Tonico y escribir \"Meu nome é ___\". |\n| 5′ | Despedida con la segunda estrofa y explicación de la Missão em família. |"
  },
  {
    "n": 2,
    "title": "O alfabeto e os números",
    "dates": "11–15 de enero de 2027",
    "classNote": "En clase: LA p. 1 y Apéndice I (alfabeto)",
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
    "teacherPlan": "10′ canción \"Bom dia, Tonico!\" · 30′ alfabeto cantado (LA p. 1) y números con dedos · 30′ juego \"Bingo de números\" (0–20) con cartones · 10′ pausa · 20′ rima \"Um, dois, feijão com arroz\" con palmas y en parejas · 15′ ficha: \"Mi tarjeta de cumpleaños\": nombre, edad en letras y dibujo del pastel · 5′ despedida."
  },
  {
    "n": 3,
    "title": "As cores e a escola",
    "dates": "18–22 de enero de 2027",
    "classNote": "En clase: LA pp. 2 y 6",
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
    "teacherPlan": "10′ canción de bienvenida · 30′ colores con LA p. 6 y objetos con LA p. 2 (objetos reales del salón) · 30′ juego \"Bolsa misteriosa\": sacan un objeto con los ojos cerrados: \"O que é isso?\" / \"É um…\" · 10′ pausa · 20′ canción \"As cores do Tonico\" y juego \"Toca algo ___\" (\"Toca algo azul!\") · 15′ ficha: colorear la bandera de Brasil · 5′ despedida."
  },
  {
    "n": 4,
    "title": "Os animais",
    "dates": "25–29 de enero de 2027",
    "classNote": "En clase: tus videos *Animais da Floresta*, *Los animales de la granja*, *Que som esse bicho faz* y *Pintinho Amarelinho*",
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
    "teacherPlan": "10′ bienvenida · 30′ animales de la granja con tu video *Los animales de la granja* y *Que som esse bicho faz* · 30′ juego \"Adivina el bicho\": un niño imita un animal y los demás preguntan \"É um gato?\" · 10′ pausa · 20′ animales de la selva con *Animais da Floresta*; cantar *Pintinho Amarelinho* y \"Na fazenda do Tonico\" · 15′ ficha: máscara de su animal favorito · 5′ despedida."
  },
  {
    "n": 5,
    "title": "Minha família",
    "dates": "1–5 de febrero de 2027",
    "classNote": "En clase: LA p. 5",
    "medal": "Coração de Família",
    "goals": [
      "Nombrar a los miembros de mi familia.",
      "Presentarlos: \"Este é meu pai\", \"Esta é minha mãe\".",
      "Decir cuántos hermanos tengo.",
      "Decir \"Eu te amo\"."
    ],
    "story": {
      "intro": "Lia invita a Davi a almorzar con su familia.",
      "lines": [
        {
          "speaker": "Lia",
          "text": "Davi, esta é a minha família! Esta é a minha mãe, Ana."
        },
        {
          "speaker": "Davi",
          "text": "Muito prazer!"
        },
        {
          "speaker": "Lia",
          "text": "Este é o meu pai, Pedro. E este é o meu irmão, o Léo. Ele tem cinco anos."
        },
        {
          "speaker": "Léo",
          "text": "Oi!"
        },
        {
          "speaker": "Lia",
          "text": "E esta é a minha avó, a vovó Rosa."
        },
        {
          "speaker": "Vovó Rosa",
          "text": "Bem-vindo, Davi! Você tem irmãos?"
        },
        {
          "speaker": "Davi",
          "text": "Sim! Eu tenho uma irmã. O nome dela é Sofia."
        },
        {
          "speaker": "Tonico",
          "text": "E eu tenho dez primos lobinhos! 🐺🐺🐺"
        }
      ],
      "questions": {
        "id": "k5-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Cómo se llama la mamá de Lia?",
            "options": [
              "Ana",
              "5",
              "una hermana, Sofia"
            ],
            "answer": 0
          },
          {
            "prompt": "¿Cuántos años tiene Léo?",
            "options": [
              "Ana",
              "5",
              "una hermana, Sofia"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Davi tiene hermano o hermana?",
            "options": [
              "Ana",
              "5",
              "una hermana, Sofia"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "👨",
        "pt": "o pai",
        "es": "papá"
      },
      {
        "emoji": "👩",
        "pt": "a mãe",
        "es": "mamá"
      },
      {
        "emoji": "👦",
        "pt": "o irmão",
        "es": "hermano"
      },
      {
        "emoji": "👧",
        "pt": "a irmã",
        "es": "hermana"
      },
      {
        "emoji": "👴",
        "pt": "o avô (vovô)",
        "es": "abuelo (a-VÔ, boca cerrada)"
      },
      {
        "emoji": "👵",
        "pt": "a avó (vovó)",
        "es": "abuela (a-VÓ, boca abierta)"
      },
      {
        "emoji": "🧔",
        "pt": "o tio",
        "es": "tío"
      },
      {
        "emoji": "👱‍♀️",
        "pt": "a tia",
        "es": "tía"
      },
      {
        "emoji": "🧒",
        "pt": "o primo / a prima",
        "es": "primo / prima"
      },
      {
        "emoji": "👶",
        "pt": "o bebê",
        "es": "bebé"
      },
      {
        "emoji": "🐕",
        "pt": "o bichinho de estimação",
        "es": "mascota"
      },
      {
        "emoji": "👨‍👩‍👧‍👦",
        "pt": "a família",
        "es": "familia"
      }
    ],
    "wordsNote": "| | Portugués | Español |\n|---|---|---|\n| 👨 | o pai | papá |\n| 👩 | a mãe | mamá |\n| 👦 | o irmão | hermano |\n| 👧 | a irmã | hermana |\n| 👴 | o avô (vovô) | abuelo (*a-VÔ*, boca cerrada) |\n| 👵 | a avó (vovó) | abuela (*a-VÓ*, boca abierta) |\n| 🧔 | o tio | tío |\n| 👱‍♀️ | a tia | tía |\n| 🧒 | o primo / a prima | primo / prima |\n| 👶 | o bebê | bebé |\n| 🐕 | o bichinho de estimação | mascota |\n| 👨‍👩‍👧‍👦 | a família | familia |\n\n💡 **avô** (abuelo) y **avó** (abuela) se distinguen solo por el sonido de la **o**. En la app hay un juego especial para escuchar la diferencia.",
    "phrases": [
      {
        "pt": "Este é o meu pai.",
        "es": "Este es mi papá. (para hombres)"
      },
      {
        "pt": "Esta é a minha mãe.",
        "es": "Esta es mi mamá. (para mujeres)"
      },
      {
        "pt": "Eu tenho um irmão / uma irmã.",
        "es": "Tengo un hermano / una hermana."
      },
      {
        "pt": "Eu não tenho irmãos.",
        "es": "No tengo hermanos."
      },
      {
        "pt": "Eu te amo!",
        "es": "¡Te quiero! ❤️"
      }
    ],
    "song": {
      "title": "Canción original: \"Família do Tonico\" (melodía de \"Frère Jacques\", como la canción de la semana 1)",
      "lyrics": [
        "Este é o pai, esta é a mãe,",
        "o irmão, a irmã,",
        "vovô e vovó,",
        "vovô e vovó,",
        "eu te amo! Eu te amo!"
      ],
      "note": "*(Cada verso se acompaña con un dedo de la mano: pulgar = pai, índice = mãe…)*"
    },
    "games": [
      {
        "id": "k5-g1",
        "title": "1 · ¿Quién es?",
        "instructions": "🔊 pai → 👨 · mãe → 👩 · irmão → 👦 · irmã → 👧 · avô → 👴 · avó → 👵 · bebê → 👶 · tia → 👱‍♀️",
        "type": "listen",
        "items": [
          {
            "audio": "pai",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "mãe",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "irmão",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "irmã",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "avô",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "avó",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 5
          },
          {
            "audio": "bebê",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 6
          },
          {
            "audio": "tia",
            "options": [
              {
                "emoji": "👨",
                "text": ""
              },
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👦",
                "text": ""
              },
              {
                "emoji": "👧",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "👶",
                "text": ""
              },
              {
                "emoji": "👱‍♀️",
                "text": ""
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k5-g2",
        "title": "2 · ¿Avô o avó?",
        "instructions": "escucha con atención y toca 👴 o 👵 (audio con las dos \"o\" bien marcadas).",
        "type": "listen",
        "items": [
          {
            "audio": "o pai",
            "options": [
              {
                "emoji": "👨",
                "text": "o pai"
              },
              {
                "emoji": "👩",
                "text": "a mãe"
              },
              {
                "emoji": "👦",
                "text": "o irmão"
              },
              {
                "emoji": "👧",
                "text": "a irmã"
              },
              {
                "emoji": "👴",
                "text": "o avô (vovô)"
              },
              {
                "emoji": "👵",
                "text": "a avó (vovó)"
              }
            ],
            "answer": 0
          },
          {
            "audio": "a mãe",
            "options": [
              {
                "emoji": "👨",
                "text": "o pai"
              },
              {
                "emoji": "👩",
                "text": "a mãe"
              },
              {
                "emoji": "👦",
                "text": "o irmão"
              },
              {
                "emoji": "👧",
                "text": "a irmã"
              },
              {
                "emoji": "👴",
                "text": "o avô (vovô)"
              },
              {
                "emoji": "👵",
                "text": "a avó (vovó)"
              }
            ],
            "answer": 1
          },
          {
            "audio": "o irmão",
            "options": [
              {
                "emoji": "👨",
                "text": "o pai"
              },
              {
                "emoji": "👩",
                "text": "a mãe"
              },
              {
                "emoji": "👦",
                "text": "o irmão"
              },
              {
                "emoji": "👧",
                "text": "a irmã"
              },
              {
                "emoji": "👴",
                "text": "o avô (vovô)"
              },
              {
                "emoji": "👵",
                "text": "a avó (vovó)"
              }
            ],
            "answer": 2
          },
          {
            "audio": "a irmã",
            "options": [
              {
                "emoji": "👨",
                "text": "o pai"
              },
              {
                "emoji": "👩",
                "text": "a mãe"
              },
              {
                "emoji": "👦",
                "text": "o irmão"
              },
              {
                "emoji": "👧",
                "text": "a irmã"
              },
              {
                "emoji": "👴",
                "text": "o avô (vovô)"
              },
              {
                "emoji": "👵",
                "text": "a avó (vovó)"
              }
            ],
            "answer": 3
          },
          {
            "audio": "o avô (vovô)",
            "options": [
              {
                "emoji": "👨",
                "text": "o pai"
              },
              {
                "emoji": "👩",
                "text": "a mãe"
              },
              {
                "emoji": "👦",
                "text": "o irmão"
              },
              {
                "emoji": "👧",
                "text": "a irmã"
              },
              {
                "emoji": "👴",
                "text": "o avô (vovô)"
              },
              {
                "emoji": "👵",
                "text": "a avó (vovó)"
              }
            ],
            "answer": 4
          },
          {
            "audio": "a avó (vovó)",
            "options": [
              {
                "emoji": "👨",
                "text": "o pai"
              },
              {
                "emoji": "👩",
                "text": "a mãe"
              },
              {
                "emoji": "👦",
                "text": "o irmão"
              },
              {
                "emoji": "👧",
                "text": "a irmã"
              },
              {
                "emoji": "👴",
                "text": "o avô (vovô)"
              },
              {
                "emoji": "👵",
                "text": "a avó (vovó)"
              }
            ],
            "answer": 5
          }
        ]
      },
      {
        "id": "k5-g3",
        "title": "3 · El árbol de la familia de Lia",
        "instructions": "arrastra las fotos al árbol según el audio: \"A avó está em cima\", \"O pai está aqui\", \"O Léo é o irmão\"…",
        "type": "classify",
        "categories": [
          "A avó está em cima",
          "O pai está aqui",
          "O Léo é o irmão"
        ],
        "items": [
          {
            "text": "A avó está em cima",
            "category": "A avó está em cima"
          },
          {
            "text": "O pai está aqui",
            "category": "O pai está aqui"
          },
          {
            "text": "O Léo é o irmão",
            "category": "O Léo é o irmão"
          }
        ]
      },
      {
        "id": "k5-g4",
        "title": "4 · ¿Este o esta?",
        "instructions": "\"___ é o meu pai\" → **Este** · \"___ é a minha mãe\" → **Esta** · \"___ é o meu avô\" → **Este** · \"___ é a minha tia\" → **Esta** · \"___ é o meu primo\" → **Este** · \"___ é a minha irmã\" → **Esta**",
        "type": "listen",
        "items": [
          {
            "audio": "___ é o meu pai",
            "options": [
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              }
            ],
            "answer": 0
          },
          {
            "audio": "___ é a minha mãe",
            "options": [
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              }
            ],
            "answer": 1
          },
          {
            "audio": "___ é o meu avô",
            "options": [
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              }
            ],
            "answer": 0
          },
          {
            "audio": "___ é a minha tia",
            "options": [
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              }
            ],
            "answer": 1
          },
          {
            "audio": "___ é o meu primo",
            "options": [
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              }
            ],
            "answer": 0
          },
          {
            "audio": "___ é a minha irmã",
            "options": [
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              }
            ],
            "answer": 1
          }
        ]
      },
      {
        "id": "k5-g5",
        "title": "5 · Arma la frase",
        "instructions": "[é] [Esta] [a minha mãe.] → **Esta é a minha mãe.** · [tenho] [Eu] [um irmão.] → **Eu tenho um irmão.** · [te] [Eu] [amo!] → **Eu te amo!**",
        "type": "order",
        "items": [
          {
            "words": [
              "é",
              "Esta",
              "a minha mãe."
            ],
            "answer": "Esta é a minha mãe."
          },
          {
            "words": [
              "tenho",
              "Eu",
              "um irmão."
            ],
            "answer": "Eu tenho um irmão."
          },
          {
            "words": [
              "te",
              "Eu",
              "amo!"
            ],
            "answer": "Eu te amo!"
          }
        ]
      },
      {
        "id": "k5-g6",
        "title": "6 · Mi familia",
        "instructions": "el niño arma su propio árbol con avatares (el acudiente puede subir fotos si quiere; queda privado) y graba \"Este é o meu…\".",
        "type": "record",
        "prompt": "el niño arma su propio árbol con avatares (el acudiente puede subir fotos si quiere; queda privado) y graba \"Este é o meu…\"."
      }
    ],
    "mission": {
      "title": "Apresento a minha família",
      "description": "con una foto o un dibujo, el niño presenta a 4 personas o mascotas de su familia en video. Al final abraza a alguien y dice \"Eu te amo!\".",
      "rubric": [
        {
          "criterion": "Presenta a 4 miembros con la palabra correcta",
          "points": 4
        },
        {
          "criterion": "Usa \"Este é / Esta é\"",
          "points": 2
        },
        {
          "criterion": "Dice cuántos hermanos tiene (o \"não tenho irmãos\")",
          "points": 2
        },
        {
          "criterion": "Pronunciación y entusiasmo",
          "points": 2
        }
      ]
    },
    "challenge": [
      {
        "id": "k5-c1",
        "title": "🔊 mãe → 👩",
        "type": "listen",
        "items": [
          {
            "audio": "mãe",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c2",
        "title": "🔊 avô → 👴",
        "type": "listen",
        "items": [
          {
            "audio": "avô",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c3",
        "title": "🔊 avó → 👵",
        "type": "listen",
        "items": [
          {
            "audio": "avó",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c4",
        "title": "\"irmã\" = **hermana**",
        "type": "listen",
        "items": [
          {
            "audio": "\"irmã\" = ___",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c5",
        "title": "\"___ é o meu pai\" → **Este**",
        "type": "listen",
        "items": [
          {
            "audio": "\"___ é o meu pai\"",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c6",
        "title": "\"___ é a minha tia\" → **Esta**",
        "type": "listen",
        "items": [
          {
            "audio": "\"___ é a minha tia\"",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c7",
        "title": "\"Eu te amo\" = **te quiero**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Eu te amo\" = ___",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c8",
        "title": "👶 → **bebê**",
        "type": "listen",
        "items": [
          {
            "audio": "👶",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c9",
        "title": "\"Eu tenho ___ irmã\" → **uma**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Eu tenho ___ irmã\"",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      },
      {
        "id": "k5-c10",
        "title": "¿Cuántos años tiene Léo? (historia) → **cinco**",
        "type": "listen",
        "items": [
          {
            "audio": "¿Cuántos años tiene Léo? (historia)",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 9
          }
        ],
        "instructions": "1. 🔊 mãe → 👩 · 2. 🔊 avô → 👴 · 3. 🔊 avó → 👵 · 4. \"irmã\" = **hermana** · 5. \"___ é o meu pai\" → **Este** · 6. \"___ é a minha tia\" → **Esta** · 7. \"Eu te amo\" = **te quiero** · 8. 👶 → **bebê** · 9. \"Eu tenho ___ irmã\" → **uma** · 10. ¿Cuántos años tiene Léo? (historia) → **cinco**"
      }
    ],
    "teacherPlan": "10′ bienvenida · 30′ familia con LA p. 5 y fotos de la familia de Tonico · 30′ juego \"Familia de tarjetas\": cada niño recibe un rol (pai, mãe…) y debe encontrar a su familia preguntando \"Você é o pai?\" · 10′ pausa · 20′ canción \"Família do Tonico\" con dedos · 15′ ficha: dibujar el árbol familiar · 5′ despedida."
  },
  {
    "n": 6,
    "title": "Carnaval!",
    "dates": "8–12 de febrero de 2027",
    "classNote": "(el Carnaval es el 8 y 9 de febrero) · En clase: video o canción de carnaval y LA pp. 2 y 6",
    "medal": "Rei / Rainha do Carnaval",
    "goals": [
      "Saber qué es el Carnaval de Brasil.",
      "Nombrar 8 palabras del Carnaval.",
      "Repasar colores y números con máscaras.",
      "Decir \"Eu gosto de dançar / cantar\"."
    ],
    "story": {
      "intro": "Es Carnaval en Río. Las calles están llenas de música.",
      "lines": [
        {
          "speaker": "Lia",
          "text": "Davi, hoje é Carnaval! Vamos para o bloco!"
        },
        {
          "speaker": "Davi",
          "text": "O que é um bloco?"
        },
        {
          "speaker": "Lia",
          "text": "É uma festa na rua, com música e fantasias!"
        },
        {
          "speaker": "Tonico",
          "text": "Eu tenho uma fantasia de super-herói! 🦸"
        },
        {
          "speaker": "Davi",
          "text": "E eu tenho uma máscara vermelha e dourada!"
        },
        {
          "speaker": "Lia",
          "text": "Escuta o tambor! Bum, bum, bum! Vamos dançar samba!"
        },
        {
          "speaker": "Todos",
          "text": "Viva o Carnaval! 🎉"
        }
      ],
      "questions": {
        "id": "k6-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Qué es un bloco?",
            "options": [
              "una fiesta en la calle",
              "roja y dorada",
              "samba"
            ],
            "answer": 0
          },
          {
            "prompt": "¿De qué colores es la máscara de Davi?",
            "options": [
              "una fiesta en la calle",
              "roja y dorada",
              "samba"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Qué baile bailan?",
            "options": [
              "una fiesta en la calle",
              "roja y dorada",
              "samba"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "🎭",
        "pt": "a máscara",
        "es": ""
      },
      {
        "emoji": "🦸",
        "pt": "a fantasia (¡es el disfraz!)",
        "es": ""
      },
      {
        "emoji": "🎊",
        "pt": "o confete",
        "es": ""
      },
      {
        "emoji": "🎉",
        "pt": "a serpentina",
        "es": ""
      },
      {
        "emoji": "🥁",
        "pt": "o tambor",
        "es": ""
      },
      {
        "emoji": "🪘",
        "pt": "o pandeiro",
        "es": ""
      },
      {
        "emoji": "💃",
        "pt": "dançar",
        "es": ""
      },
      {
        "emoji": "🎤",
        "pt": "cantar",
        "es": ""
      },
      {
        "emoji": "🎶",
        "pt": "a música",
        "es": ""
      },
      {
        "emoji": "🥳",
        "pt": "a festa",
        "es": ""
      },
      {
        "emoji": "🚶‍♀️🚶",
        "pt": "o bloco (fiesta en la calle)",
        "es": ""
      },
      {
        "emoji": "🏟️",
        "pt": "o desfile",
        "es": ""
      },
      {
        "emoji": "😄",
        "pt": "alegre",
        "es": ""
      },
      {
        "emoji": "✨",
        "pt": "dourado (dorado)",
        "es": ""
      }
    ],
    "wordsNote": "🎭 a máscara · 🦸 a fantasia (¡es el **disfraz**!) · 🎊 o confete · 🎉 a serpentina · 🥁 o tambor · 🪘 o pandeiro · 💃 dançar · 🎤 cantar · 🎶 a música · 🥳 a festa · 🚶‍♀️🚶 o bloco (fiesta en la calle) · 🏟️ o desfile · 😄 alegre · ✨ dourado (dorado)\n\n💡 **fantasia** en portugués = **disfraz**. \"Qual é a sua fantasia?\" = \"¿De qué te disfrazas?\"",
    "phrases": [
      {
        "pt": "Viva o Carnaval!",
        "es": "¡Viva el Carnaval!"
      },
      {
        "pt": "Eu gosto de dançar.",
        "es": "Me gusta bailar."
      },
      {
        "pt": "Qual é a sua fantasia?",
        "es": "¿De qué te disfrazas?"
      },
      {
        "pt": "Minha fantasia é de pirata / princesa / onça.",
        "es": ""
      },
      {
        "pt": "Minha máscara é azul e amarela.",
        "es": ""
      }
    ],
    "song": {
      "title": "Música",
      "lyrics": [
        "Olha o bloco do Tonico passando,",
        "todo mundo cantando e dançando!",
        "Uma máscara azul, outra amarela,",
        "confete e serpentina na janela!",
        "Viva, viva, viva o Carnaval! 🥁"
      ],
      "note": "- **En clase (tradicional, dominio público):** *Ó abre alas* (Chiquinha Gonzaga, 1899), la primera marchinha de Carnaval. Se canta el estribillo con pandeiro o palmas.\n- **En la app, canción original \"Bloco do Tonico\"** *(ritmo de marchinha, con palmas)*:"
    },
    "games": [
      {
        "id": "k6-g1",
        "title": "1 · Toca la palabra",
        "instructions": "🔊 máscara → 🎭 · fantasia → 🦸 · tambor → 🥁 · confete → 🎊 · dançar → 💃 · cantar → 🎤 · festa → 🥳 · pandeiro → 🪘",
        "type": "listen",
        "items": [
          {
            "audio": "máscara",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "fantasia",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "tambor",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "confete",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "dançar",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "cantar",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 5
          },
          {
            "audio": "festa",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 6
          },
          {
            "audio": "pandeiro",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "🦸",
                "text": ""
              },
              {
                "emoji": "🥁",
                "text": ""
              },
              {
                "emoji": "🎊",
                "text": ""
              },
              {
                "emoji": "💃",
                "text": ""
              },
              {
                "emoji": "🎤",
                "text": ""
              },
              {
                "emoji": "🥳",
                "text": ""
              },
              {
                "emoji": "🪘",
                "text": ""
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k6-g2",
        "title": "2 · Decora tu máscara",
        "instructions": "\"Pinte a máscara de roxo\" · \"Coloque três estrelas amarelas\" · \"Coloque duas penas verdes\" · \"Pinte o nariz de vermelho\" · \"Coloque cinco confetes azuis\" *(repasa colores de la semana 3 y números de la semana 2).*",
        "type": "listen",
        "items": [
          {
            "audio": "Pinte a máscara de roxo",
            "options": [
              {
                "emoji": "",
                "text": "roxo"
              },
              {
                "emoji": "",
                "text": "vermelho"
              }
            ],
            "answer": 0
          },
          {
            "audio": "Pinte o nariz de vermelho",
            "options": [
              {
                "emoji": "",
                "text": "roxo"
              },
              {
                "emoji": "",
                "text": "vermelho"
              }
            ],
            "answer": 1
          }
        ]
      },
      {
        "id": "k6-g3",
        "title": "3 · Cuenta los confetes",
        "instructions": "🎊×7 → **sete** · ×12 → **doze** · ×9 → **nove** · ×15 → **quinze** · ×20 → **vinte**",
        "type": "listen",
        "items": [
          {
            "audio": "🎊×7",
            "options": [
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "nove"
              },
              {
                "emoji": "",
                "text": "quinze"
              },
              {
                "emoji": "",
                "text": "vinte"
              }
            ],
            "answer": 0
          },
          {
            "audio": "×12",
            "options": [
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "nove"
              },
              {
                "emoji": "",
                "text": "quinze"
              },
              {
                "emoji": "",
                "text": "vinte"
              }
            ],
            "answer": 1
          },
          {
            "audio": "×9",
            "options": [
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "nove"
              },
              {
                "emoji": "",
                "text": "quinze"
              },
              {
                "emoji": "",
                "text": "vinte"
              }
            ],
            "answer": 2
          },
          {
            "audio": "×15",
            "options": [
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "nove"
              },
              {
                "emoji": "",
                "text": "quinze"
              },
              {
                "emoji": "",
                "text": "vinte"
              }
            ],
            "answer": 3
          },
          {
            "audio": "×20",
            "options": [
              {
                "emoji": "",
                "text": "sete"
              },
              {
                "emoji": "",
                "text": "doze"
              },
              {
                "emoji": "",
                "text": "nove"
              },
              {
                "emoji": "",
                "text": "quinze"
              },
              {
                "emoji": "",
                "text": "vinte"
              }
            ],
            "answer": 4
          }
        ]
      },
      {
        "id": "k6-g4",
        "title": "4 · Ritmo del bloco",
        "instructions": "suena el tambor; en cada golpe aparece un globo con una palabra y el niño revienta la que dice Tonico.",
        "type": "listen",
        "items": [
          {
            "audio": "a máscara",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 0
          },
          {
            "audio": "a fantasia (¡es el disfraz!)",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 1
          },
          {
            "audio": "o confete",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 2
          },
          {
            "audio": "a serpentina",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 3
          },
          {
            "audio": "o tambor",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 4
          },
          {
            "audio": "o pandeiro",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 5
          },
          {
            "audio": "dançar",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 6
          },
          {
            "audio": "cantar",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 7
          },
          {
            "audio": "a música",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 8
          },
          {
            "audio": "a festa",
            "options": [
              {
                "emoji": "🎭",
                "text": "a máscara"
              },
              {
                "emoji": "🦸",
                "text": "a fantasia (¡es el disfraz!)"
              },
              {
                "emoji": "🎊",
                "text": "o confete"
              },
              {
                "emoji": "🎉",
                "text": "a serpentina"
              },
              {
                "emoji": "🥁",
                "text": "o tambor"
              },
              {
                "emoji": "🪘",
                "text": "o pandeiro"
              },
              {
                "emoji": "💃",
                "text": "dançar"
              },
              {
                "emoji": "🎤",
                "text": "cantar"
              },
              {
                "emoji": "🎶",
                "text": "a música"
              },
              {
                "emoji": "🥳",
                "text": "a festa"
              }
            ],
            "answer": 9
          }
        ]
      },
      {
        "id": "k6-g5",
        "title": "5 · Verdadero o falso",
        "instructions": "\"Fantasia é disfraz\" 😀 · \"O Carnaval é triste\" 😟 · \"Bloco é uma festa na rua\" 😀 · \"Samba é uma comida\" 😟 · \"Tambor faz bum bum\" 😀",
        "type": "tf",
        "items": [
          {
            "statement": "Fantasia é disfraz",
            "answer": true
          },
          {
            "statement": "O Carnaval é triste",
            "answer": false
          },
          {
            "statement": "Bloco é uma festa na rua",
            "answer": true
          },
          {
            "statement": "Samba é uma comida",
            "answer": false
          },
          {
            "statement": "Tambor faz bum bum",
            "answer": true
          }
        ]
      },
      {
        "id": "k6-g6",
        "title": "6 · Viste a Tonico",
        "instructions": "el audio dice qué ponerle: \"a máscara azul\", \"a fantasia de pirata\", \"o chapéu dourado\", \"o pandeiro\".",
        "type": "classify",
        "categories": [
          "a máscara azul",
          "a fantasia de pirata",
          "o chapéu dourado",
          "o pandeiro"
        ],
        "items": [
          {
            "text": "a máscara azul",
            "category": "a máscara azul"
          },
          {
            "text": "a fantasia de pirata",
            "category": "a fantasia de pirata"
          },
          {
            "text": "o chapéu dourado",
            "category": "o chapéu dourado"
          },
          {
            "text": "o pandeiro",
            "category": "o pandeiro"
          }
        ]
      }
    ],
    "mission": {
      "title": "Minha máscara de Carnaval",
      "description": "hacer una máscara con la familia (papel, cartón, colores) y mostrarla en video: \"Esta é a minha máscara. Ela é ___ e ___. Eu gosto de dançar! Viva o Carnaval!\" Bonus: bailar 10 segundos de samba.",
      "rubric": [
        {
          "criterion": "Presenta la máscara (\"Esta é a minha máscara\")",
          "points": 2
        },
        {
          "criterion": "Dice 2 colores",
          "points": 3
        },
        {
          "criterion": "Dice \"Eu gosto de ___\"",
          "points": 3
        },
        {
          "criterion": "Creatividad y alegría",
          "points": 2
        }
      ]
    },
    "challenge": [
      {
        "id": "k6-c1",
        "title": "🔊 máscara → 🎭",
        "type": "listen",
        "items": [
          {
            "audio": "máscara",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c2",
        "title": "\"fantasia\" = **disfraz**",
        "type": "listen",
        "items": [
          {
            "audio": "\"fantasia\" = ___",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c3",
        "title": "🥁 → **tambor**",
        "type": "listen",
        "items": [
          {
            "audio": "🥁",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c4",
        "title": "\"dançar\" = **bailar**",
        "type": "listen",
        "items": [
          {
            "audio": "\"dançar\" = ___",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c5",
        "title": "El Carnaval es **alegre**",
        "type": "listen",
        "items": [
          {
            "audio": "El Carnaval es ___",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c6",
        "title": "\"Bloco\" = **fiesta en la calle**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Bloco\" = ___",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c7",
        "title": "🎊×6 → **seis**",
        "type": "listen",
        "items": [
          {
            "audio": "🎊×6",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c8",
        "title": "🔊 roxo → 🟣",
        "type": "listen",
        "items": [
          {
            "audio": "roxo",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c9",
        "title": "\"Eu gosto ___ cantar\" → **de**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Eu gosto ___ cantar\"",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      },
      {
        "id": "k6-c10",
        "title": "Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**",
        "type": "order",
        "items": [
          {
            "words": [
              "o Carnaval!",
              "Viva"
            ],
            "answer": "Viva o Carnaval!"
          }
        ],
        "instructions": "1. 🔊 máscara → 🎭 · 2. \"fantasia\" = **disfraz** · 3. 🥁 → **tambor** · 4. \"dançar\" = **bailar** · 5. El Carnaval es **alegre** · 6. \"Bloco\" = **fiesta en la calle** · 7. 🎊×6 → **seis** · 8. 🔊 roxo → 🟣 · 9. \"Eu gosto ___ cantar\" → **de** · 10. Ordena: [o Carnaval!] [Viva] → **Viva o Carnaval!**"
      }
    ],
    "teacherPlan": "⚠️ Si el 8 o 9 de febrero cae en tu día de clase y no das clase por festivo, pasa la clase al 10–12 de febrero.\n10′ bienvenida con música de Carnaval · 25′ qué es el Carnaval (video corto, fotos de blocos y desfiles), palabras nuevas · 35′ taller de máscaras: los niños piden materiales en portugués (\"Por favor, a cola!\", \"Uma tesoura, por favor!\") · 10′ pausa · 25′ desfile del bloco en el salón con *Ó abre alas*, pandeiro y confeti · 10′ cada niño presenta su máscara · 5′ despedida."
  },
  {
    "n": 7,
    "title": "Comida gostosa",
    "dates": "15–19 de febrero de 2027",
    "classNote": "En clase: LA pp. 8, 9 y 16 (recuadros de comida)",
    "medal": "Chef Brasileiro",
    "goals": [
      "Nombrar 10 frutas.",
      "Nombrar comidas brasileñas típicas.",
      "Decir lo que me gusta y lo que no.",
      "Pedir algo con \"Eu quero ___, por favor\"."
    ],
    "story": {
      "intro": "Davi, Lia y Tonico van a la feria (mercado al aire libre).",
      "lines": [
        {
          "speaker": "Feirante",
          "text": "Olha a fruta fresquinha! Banana, manga, abacaxi!"
        },
        {
          "speaker": "Tonico",
          "text": "Eu adoro fruta-do-lobo! E abacaxi também! Hmmm, que delícia!"
        },
        {
          "speaker": "Lia",
          "text": "Eu quero uma melancia, por favor."
        },
        {
          "speaker": "Davi",
          "text": "Lia, o que é isso?"
        },
        {
          "speaker": "Lia",
          "text": "É pão de queijo! É muito gostoso!"
        },
        {
          "speaker": "Davi",
          "text": "Eu gosto de pão de queijo! Mas eu não gosto de… cebola! 😝"
        },
        {
          "speaker": "Tonico",
          "text": "Estou com fome! Vamos comer brigadeiro?"
        },
        {
          "speaker": "Todos",
          "text": "Sim! 🍫"
        }
      ],
      "questions": {
        "id": "k7-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿Qué frutas adora Tonico?",
            "options": [
              "la fruta-do-lobo y la piña (abacaxi)",
              "una sandía (melancia)",
              "la cebolla"
            ],
            "answer": 0
          },
          {
            "prompt": "¿Qué pide Lia?",
            "options": [
              "la fruta-do-lobo y la piña (abacaxi)",
              "una sandía (melancia)",
              "la cebolla"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Qué no le gusta a Davi?",
            "options": [
              "la fruta-do-lobo y la piña (abacaxi)",
              "una sandía (melancia)",
              "la cebolla"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "🍌",
        "pt": "a banana",
        "es": ""
      },
      {
        "emoji": "🍎",
        "pt": "a maçã",
        "es": ""
      },
      {
        "emoji": "🍊",
        "pt": "a laranja",
        "es": ""
      },
      {
        "emoji": "🍉",
        "pt": "a melancia (sandía)",
        "es": ""
      },
      {
        "emoji": "🍍",
        "pt": "o abacaxi (piña)",
        "es": ""
      },
      {
        "emoji": "🥭",
        "pt": "a manga",
        "es": ""
      },
      {
        "emoji": "🍇",
        "pt": "a uva",
        "es": ""
      },
      {
        "emoji": "🍓",
        "pt": "o morango (fresa)",
        "es": ""
      },
      {
        "emoji": "🍋",
        "pt": "o limão",
        "es": ""
      },
      {
        "emoji": "🥥",
        "pt": "o coco",
        "es": ""
      },
      {
        "emoji": "🫐",
        "pt": "o açaí",
        "es": ""
      },
      {
        "emoji": "🍞",
        "pt": "o pão",
        "es": ""
      },
      {
        "emoji": "🧀",
        "pt": "o queijo",
        "es": ""
      },
      {
        "emoji": "🥛",
        "pt": "o leite",
        "es": ""
      },
      {
        "emoji": "🧃",
        "pt": "o suco",
        "es": ""
      },
      {
        "emoji": "💧",
        "pt": "a água",
        "es": ""
      },
      {
        "emoji": "🍚",
        "pt": "o arroz",
        "es": ""
      },
      {
        "emoji": "🫘",
        "pt": "o feijão",
        "es": ""
      },
      {
        "emoji": "🥚",
        "pt": "o ovo",
        "es": ""
      },
      {
        "emoji": "🍫",
        "pt": "o brigadeiro",
        "es": ""
      },
      {
        "emoji": "🧀🍞",
        "pt": "o pão de queijo",
        "es": ""
      },
      {
        "emoji": "🍰",
        "pt": "o bolo",
        "es": ""
      },
      {
        "emoji": "🍦",
        "pt": "o sorvete (helado)",
        "es": ""
      }
    ],
    "wordsNote": "**As frutas:** 🍌 a banana · 🍎 a maçã · 🍊 a laranja · 🍉 a melancia (sandía) · 🍍 o abacaxi (piña) · 🥭 a manga · 🍇 a uva · 🍓 o morango (fresa) · 🍋 o limão · 🥥 o coco · 🫐 o açaí\n\n💡 Tonico ama la **fruta-do-lobo** (*lobeira*), una fruta verde y redonda del Cerrado que comen los lobos-guará.\n\n**Comidas:** 🍞 o pão · 🧀 o queijo · 🥛 o leite · 🧃 o suco · 💧 a água · 🍚 o arroz · 🫘 o feijão · 🥚 o ovo · 🍫 o brigadeiro · 🧀🍞 o pão de queijo · 🍰 o bolo · 🍦 o sorvete (helado)\n\n💡 **morango** = fresa · **sorvete** = helado · **abacaxi** = piña · **melancia** = sandía. ¡Palabras muy distintas al español!",
    "phrases": [
      {
        "pt": "Eu gosto de banana.",
        "es": "Me gusta el banano."
      },
      {
        "pt": "Eu não gosto de cebola.",
        "es": "No me gusta la cebolla."
      },
      {
        "pt": "Eu adoro brigadeiro!",
        "es": "¡Me encanta el brigadeiro!"
      },
      {
        "pt": "Eu quero um suco, por favor.",
        "es": "Quiero un jugo, por favor."
      },
      {
        "pt": "Estou com fome!",
        "es": "¡Tengo hambre!"
      },
      {
        "pt": "Que delícia! / Que gostoso!",
        "es": "¡Qué rico!"
      }
    ],
    "song": {
      "title": "Canción original: \"Salada de frutas do Tonico\" (melodía de \"Twinkle, Twinkle\", como el alfabeto)",
      "lyrics": [
        "Banana, maçã e manga,",
        "uva, morango e laranja,",
        "abacaxi e melancia,",
        "que salada! Que delícia!",
        "Eu gosto, eu gosto, eu gosto sim,",
        "salada de frutas é pra mim!"
      ],
      "note": ""
    },
    "games": [
      {
        "id": "k7-g1",
        "title": "1 · Toca la fruta",
        "instructions": "🔊 morango → 🍓 · abacaxi → 🍍 · melancia → 🍉 · maçã → 🍎 · uva → 🍇 · manga → 🥭 · laranja → 🍊 · banana → 🍌",
        "type": "listen",
        "items": [
          {
            "audio": "morango",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "abacaxi",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "melancia",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "maçã",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "uva",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "manga",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 5
          },
          {
            "audio": "laranja",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 6
          },
          {
            "audio": "banana",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "🍉",
                "text": ""
              },
              {
                "emoji": "🍎",
                "text": ""
              },
              {
                "emoji": "🍇",
                "text": ""
              },
              {
                "emoji": "🥭",
                "text": ""
              },
              {
                "emoji": "🍊",
                "text": ""
              },
              {
                "emoji": "🍌",
                "text": ""
              }
            ],
            "answer": 7
          }
        ]
      },
      {
        "id": "k7-g2",
        "title": "2 · Memoria de comidas",
        "instructions": "pão, queijo, leite, suco, arroz, feijão, brigadeiro, sorvete.",
        "type": "memory",
        "pairs": [
          {
            "emoji": "🍞",
            "word": "pão"
          },
          {
            "emoji": "🧀",
            "word": "queijo"
          },
          {
            "emoji": "🥛",
            "word": "leite"
          },
          {
            "emoji": "🧃",
            "word": "suco"
          },
          {
            "emoji": "🍚",
            "word": "arroz"
          },
          {
            "emoji": "🫘",
            "word": "feijão"
          },
          {
            "emoji": "🍫",
            "word": "brigadeiro"
          },
          {
            "emoji": "",
            "word": "sorvete"
          }
        ]
      },
      {
        "id": "k7-g3",
        "title": "3 · Mi plato",
        "instructions": "Tonico pide \"Eu quero arroz, feijão, ovo e suco de laranja\" y el niño arrastra esos 4 al plato. Después arma su plato favorito libremente y lo graba: \"Eu gosto de ___\".",
        "type": "classify",
        "categories": [
          "plato"
        ],
        "items": [
          {
            "text": "arroz",
            "category": "plato"
          },
          {
            "text": "feijão",
            "category": "plato"
          },
          {
            "text": "ovo",
            "category": "plato"
          },
          {
            "text": "suco de laranja",
            "category": "plato"
          }
        ]
      },
      {
        "id": "k7-g4",
        "title": "4 · Me gusta / no me gusta",
        "instructions": "Davi dice frases y el niño toca 😋 o 😝: \"Eu gosto de pão de queijo\" 😋 · \"Eu não gosto de cebola\" 😝 · \"Eu adoro sorvete\" 😋 · \"Eu não gosto de limão\" 😝 · \"Eu gosto de manga\" 😋",
        "type": "listen",
        "items": [
          {
            "audio": "a banana",
            "options": [
              {
                "emoji": "🍌",
                "text": "a banana"
              },
              {
                "emoji": "🍎",
                "text": "a maçã"
              },
              {
                "emoji": "🍊",
                "text": "a laranja"
              },
              {
                "emoji": "🍉",
                "text": "a melancia (sandía)"
              },
              {
                "emoji": "🍍",
                "text": "o abacaxi (piña)"
              }
            ],
            "answer": 0
          },
          {
            "audio": "a maçã",
            "options": [
              {
                "emoji": "🍌",
                "text": "a banana"
              },
              {
                "emoji": "🍎",
                "text": "a maçã"
              },
              {
                "emoji": "🍊",
                "text": "a laranja"
              },
              {
                "emoji": "🍉",
                "text": "a melancia (sandía)"
              },
              {
                "emoji": "🍍",
                "text": "o abacaxi (piña)"
              }
            ],
            "answer": 1
          },
          {
            "audio": "a laranja",
            "options": [
              {
                "emoji": "🍌",
                "text": "a banana"
              },
              {
                "emoji": "🍎",
                "text": "a maçã"
              },
              {
                "emoji": "🍊",
                "text": "a laranja"
              },
              {
                "emoji": "🍉",
                "text": "a melancia (sandía)"
              },
              {
                "emoji": "🍍",
                "text": "o abacaxi (piña)"
              }
            ],
            "answer": 2
          },
          {
            "audio": "a melancia (sandía)",
            "options": [
              {
                "emoji": "🍌",
                "text": "a banana"
              },
              {
                "emoji": "🍎",
                "text": "a maçã"
              },
              {
                "emoji": "🍊",
                "text": "a laranja"
              },
              {
                "emoji": "🍉",
                "text": "a melancia (sandía)"
              },
              {
                "emoji": "🍍",
                "text": "o abacaxi (piña)"
              }
            ],
            "answer": 3
          },
          {
            "audio": "o abacaxi (piña)",
            "options": [
              {
                "emoji": "🍌",
                "text": "a banana"
              },
              {
                "emoji": "🍎",
                "text": "a maçã"
              },
              {
                "emoji": "🍊",
                "text": "a laranja"
              },
              {
                "emoji": "🍉",
                "text": "a melancia (sandía)"
              },
              {
                "emoji": "🍍",
                "text": "o abacaxi (piña)"
              }
            ],
            "answer": 4
          }
        ]
      },
      {
        "id": "k7-g5",
        "title": "5 · La feria de Tonico (simulador `ordenar_frase`, 4)",
        "instructions": "el niño \"compra\" armando la frase: [quero] [Eu] [uma banana,] [por favor.] → **Eu quero uma banana, por favor.** · [com fome!] [Estou] → **Estou com fome!** · [delícia!] [Que] → **Que delícia!** · [gosto de] [Eu] [morango.] → **Eu gosto de morango.**",
        "type": "order",
        "items": [
          {
            "words": [
              "quero",
              "Eu",
              "uma banana,",
              "por favor."
            ],
            "answer": "Eu quero uma banana, por favor."
          },
          {
            "words": [
              "com fome!",
              "Estou"
            ],
            "answer": "Estou com fome!"
          },
          {
            "words": [
              "delícia!",
              "Que"
            ],
            "answer": "Que delícia!"
          },
          {
            "words": [
              "gosto de",
              "Eu",
              "morango."
            ],
            "answer": "Eu gosto de morango."
          }
        ]
      },
      {
        "id": "k7-g6",
        "title": "6 · Colores de las frutas",
        "instructions": "\"Pinte a banana de amarelo\" · \"Pinte o morango de vermelho\" · \"Pinte a uva de roxo\" · \"Pinte a melancia de verde e vermelho\".",
        "type": "listen",
        "items": [
          {
            "audio": "Pinte a banana de amarelo",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "vermelho"
              },
              {
                "emoji": "",
                "text": "roxo"
              }
            ],
            "answer": 0
          },
          {
            "audio": "Pinte o morango de vermelho",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "vermelho"
              },
              {
                "emoji": "",
                "text": "roxo"
              }
            ],
            "answer": 1
          },
          {
            "audio": "Pinte a uva de roxo",
            "options": [
              {
                "emoji": "",
                "text": "amarelo"
              },
              {
                "emoji": "",
                "text": "vermelho"
              },
              {
                "emoji": "",
                "text": "roxo"
              }
            ],
            "answer": 2
          }
        ]
      }
    ],
    "mission": {
      "title": "Cozinhando com a família",
      "description": "preparar con un adulto algo sencillo (salada de frutas, o brigadeiro: leche condensada, cacao y mantequilla, siempre con un adulto en la estufa) y grabar 30 segundos nombrando 4 ingredientes, diciendo qué le gusta y terminando con \"Que delícia!\".",
      "rubric": [
        {
          "criterion": "Nombra 4 alimentos",
          "points": 4
        },
        {
          "criterion": "Dice \"Eu gosto de ___\" y \"Eu não gosto de ___\"",
          "points": 3
        },
        {
          "criterion": "Usa \"Eu quero ___, por favor\" o \"Que delícia!\"",
          "points": 2
        },
        {
          "criterion": "Pronunciación y entusiasmo",
          "points": 1
        }
      ]
    },
    "challenge": [
      {
        "id": "k7-c1",
        "title": "🔊 morango → 🍓",
        "type": "listen",
        "items": [
          {
            "audio": "morango",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c2",
        "title": "🔊 abacaxi → 🍍",
        "type": "listen",
        "items": [
          {
            "audio": "abacaxi",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c3",
        "title": "\"sorvete\" = **helado**",
        "type": "listen",
        "items": [
          {
            "audio": "\"sorvete\" = ___",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c4",
        "title": "🍉 → **melancia**",
        "type": "listen",
        "items": [
          {
            "audio": "🍉",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c5",
        "title": "\"Estou com fome\" = **tengo hambre**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Estou com fome\" = ___",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c6",
        "title": "\"Eu ___ um suco, por favor\" → **quero**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Eu ___ um suco, por favor\"",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c7",
        "title": "😝 cebola → **Eu não gosto de cebola.**",
        "type": "listen",
        "items": [
          {
            "audio": "😝 cebola",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c8",
        "title": "🧀🍞 → **pão de queijo**",
        "type": "listen",
        "items": [
          {
            "audio": "🧀🍞",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c9",
        "title": "\"Que delícia!\" = **¡qué rico!**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Que delícia!\" = ___",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      },
      {
        "id": "k7-c10",
        "title": "¿Qué pidió Lia en la feria? → **melancia**",
        "type": "listen",
        "items": [
          {
            "audio": "¿Qué pidió Lia en la feria?",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. 🔊 morango → 🍓 · 2. 🔊 abacaxi → 🍍 · 3. \"sorvete\" = **helado** · 4. 🍉 → **melancia** · 5. \"Estou com fome\" = **tengo hambre** · 6. \"Eu ___ um suco, por favor\" → **quero** · 7. 😝 cebola → **Eu não gosto de cebola.** · 8. 🧀🍞 → **pão de queijo** · 9. \"Que delícia!\" = **¡qué rico!** · 10. ¿Qué pidió Lia en la feria? → **melancia**"
      }
    ],
    "teacherPlan": "10′ bienvenida · 30′ frutas y comidas con LA pp. 8, 9 y 16, frutas reales o de juguete · 30′ juego \"A feira\": la mitad del grupo vende, la otra compra con billetes de juguete (\"Eu quero ___, por favor.\" / \"Aqui está!\" / \"Obrigado!\") · 10′ pausa · 20′ canción \"Salada de frutas do Tonico\" y degustación (si es posible: banana, mango, pan de queso) · 15′ ficha: \"Mi plato favorito\" (dibujar y escribir 3 palabras) · 5′ despedida."
  },
  {
    "n": 8,
    "title": "Brincadeiras e festa",
    "dates": "22–26 de febrero de 2027",
    "classNote": "En clase: LA p. 23 (brincadeiras) y p. 1 (dias da semana)",
    "medal": "Campeão do Olá, Brasil! 🏆 + diploma",
    "goals": [
      "Conocer juegos tradicionales de Brasil.",
      "Decir los días de la semana.",
      "Invitar a jugar: \"Vamos brincar?\".",
      "Mostrar todo lo que aprendí en el show final."
    ],
    "story": {
      "intro": "Último día de Davi en Brasil. Los amigos juegan en el parque.",
      "lines": [
        {
          "speaker": "Lia",
          "text": "Davi, vamos brincar de amarelinha?"
        },
        {
          "speaker": "Davi",
          "text": "Sim! Um, dois, três… pulo!"
        },
        {
          "speaker": "Tonico",
          "text": "Agora vamos brincar de estátua! Quando a música para… estátua! 🗿"
        },
        {
          "speaker": "Davi",
          "text": "Ha ha! Você mexeu, Tonico!"
        },
        {
          "speaker": "Lia",
          "text": "Que dia é hoje?"
        },
        {
          "speaker": "Davi",
          "text": "Hoje é sábado. Amanhã, domingo, eu volto para a Colômbia."
        },
        {
          "speaker": "Lia",
          "text": "Vou sentir saudade! 😢"
        },
        {
          "speaker": "Tonico",
          "text": "Saudade é quando a gente sente falta de um amigo. Mas a gente se vê no Nível 1!"
        },
        {
          "speaker": "Todos",
          "text": "Tchau, Brasil! Até logo! 💛💚"
        }
      ],
      "questions": {
        "id": "k8-story",
        "title": "¿Entendiste?",
        "type": "mc",
        "items": [
          {
            "prompt": "¿A qué juegan primero?",
            "options": [
              "a la rayuela (amarelinha)",
              "sábado",
              "extrañar a alguien"
            ],
            "answer": 0
          },
          {
            "prompt": "¿Qué día es hoy en la historia?",
            "options": [
              "a la rayuela (amarelinha)",
              "sábado",
              "extrañar a alguien"
            ],
            "answer": 1
          },
          {
            "prompt": "¿Qué es \"saudade\"?",
            "options": [
              "a la rayuela (amarelinha)",
              "sábado",
              "extrañar a alguien"
            ],
            "answer": 2
          }
        ]
      }
    },
    "words": [
      {
        "emoji": "🔢",
        "pt": "a amarelinha (rayuela)",
        "es": ""
      },
      {
        "emoji": "🏃",
        "pt": "o pega-pega (la lleva)",
        "es": ""
      },
      {
        "emoji": "🙈",
        "pt": "o esconde-esconde (escondidas)",
        "es": ""
      },
      {
        "emoji": "🗿",
        "pt": "a estátua (estatua)",
        "es": ""
      },
      {
        "emoji": "🪶",
        "pt": "a peteca (volante de mano típico de Brasil)",
        "es": ""
      },
      {
        "emoji": "🪁",
        "pt": "a pipa (cometa)",
        "es": ""
      },
      {
        "emoji": "⚽",
        "pt": "a bola",
        "es": ""
      },
      {
        "emoji": "🪢",
        "pt": "pular corda (saltar la cuerda)",
        "es": ""
      },
      {
        "emoji": "🤸",
        "pt": "brincar (jugar)",
        "es": ""
      },
      {
        "emoji": "🦘",
        "pt": "pular (saltar)",
        "es": ""
      },
      {
        "emoji": "🏃‍♀️",
        "pt": "correr",
        "es": ""
      },
      {
        "emoji": "💛",
        "pt": "saudade: el sentimiento de extrañar a alguien o algo. ¡Es una palabra muy brasileña!",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "domingo",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "segunda-feira",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "terça-feira",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "quarta-feira",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "quinta-feira",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "sexta-feira",
        "es": ""
      },
      {
        "emoji": "",
        "pt": "sábado",
        "es": ""
      }
    ],
    "wordsNote": "**Brincadeiras (juegos):** 🔢 a amarelinha (rayuela) · 🏃 o pega-pega (la lleva) · 🙈 o esconde-esconde (escondidas) · 🗿 a estátua (estatua) · 🪶 a peteca (volante de mano típico de Brasil) · 🪁 a pipa (cometa) · ⚽ a bola · 🪢 pular corda (saltar la cuerda) · 🤸 brincar (jugar) · 🦘 pular (saltar) · 🏃‍♀️ correr\n\n**Dias da semana:** domingo · segunda-feira · terça-feira · quarta-feira · quinta-feira · sexta-feira · sábado\n💡 En Brasil los días se cuentan como \"segundo día, tercer día…\". Por eso el lunes es **segunda-feira**. En la conversación se dice solo **segunda, terça, quarta, quinta, sexta**.\n\n**Palabra especial:** 💛 **saudade**: el sentimiento de extrañar a alguien o algo. ¡Es una palabra muy brasileña!",
    "phrases": [
      {
        "pt": "Vamos brincar?",
        "es": "¿Vamos a jugar?"
      },
      {
        "pt": "Vamos brincar de pega-pega!",
        "es": "¡Juguemos a la lleva!"
      },
      {
        "pt": "Que dia é hoje?",
        "es": "¿Qué día es hoy?"
      },
      {
        "pt": "Hoje é sexta-feira.",
        "es": "Hoy es viernes."
      },
      {
        "pt": "Eu gosto de brincar de ___.",
        "es": "Me gusta jugar a ___."
      },
      {
        "pt": "Vou sentir saudade!",
        "es": "¡Te voy a extrañar!"
      }
    ],
    "song": {
      "title": "Canción original: \"A semana do Tonico\" (melodía de \"Frère Jacques\")",
      "lyrics": [
        "Domingo, segunda,",
        "terça, quarta,",
        "quinta, sexta,",
        "quinta, sexta,",
        "e sábado é festa! E sábado é festa!",
        "Vamos brincar! Vamos brincar!"
      ],
      "note": "*En clase también: la cantiga tradicional* **Ciranda, cirandinha** *(dominio público), cantada en círculo.*"
    },
    "games": [
      {
        "id": "k8-g1",
        "title": "1 · Amarelinha digital",
        "instructions": "el niño salta por las casillas de la rayuela y en cada una toca el número o la palabra que oye (repaso de números, colores, animales, familia, comida).",
        "type": "listen",
        "items": [
          {
            "audio": "a amarelinha (rayuela)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 0
          },
          {
            "audio": "o pega-pega (la lleva)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 1
          },
          {
            "audio": "o esconde-esconde (escondidas)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 2
          },
          {
            "audio": "a estátua (estatua)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 3
          },
          {
            "audio": "a peteca (volante de mano típico de Brasil)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 4
          },
          {
            "audio": "a pipa (cometa)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 5
          },
          {
            "audio": "a bola",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 6
          },
          {
            "audio": "pular corda (saltar la cuerda)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 7
          },
          {
            "audio": "brincar (jugar)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 8
          },
          {
            "audio": "pular (saltar)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 9
          }
        ]
      },
      {
        "id": "k8-g2",
        "title": "2 · Ordena la semana",
        "instructions": "domingo → segunda → terça → quarta → quinta → sexta → sábado",
        "type": "order",
        "items": [
          {
            "words": [],
            "answer": "segunda → terça → quarta → quinta → sexta → sábado"
          }
        ]
      },
      {
        "id": "k8-g3",
        "title": "3 · ¿Qué juego es?",
        "instructions": "🔊 amarelinha → 🔢 · esconde-esconde → 🙈 · pipa → 🪁 · pular corda → 🪢 · estátua → 🗿 · pega-pega → 🏃",
        "type": "listen",
        "items": [
          {
            "audio": "amarelinha",
            "options": [
              {
                "emoji": "🔢",
                "text": ""
              },
              {
                "emoji": "🙈",
                "text": ""
              },
              {
                "emoji": "🪁",
                "text": ""
              },
              {
                "emoji": "🪢",
                "text": ""
              },
              {
                "emoji": "🗿",
                "text": ""
              },
              {
                "emoji": "🏃",
                "text": ""
              }
            ],
            "answer": 0
          },
          {
            "audio": "esconde-esconde",
            "options": [
              {
                "emoji": "🔢",
                "text": ""
              },
              {
                "emoji": "🙈",
                "text": ""
              },
              {
                "emoji": "🪁",
                "text": ""
              },
              {
                "emoji": "🪢",
                "text": ""
              },
              {
                "emoji": "🗿",
                "text": ""
              },
              {
                "emoji": "🏃",
                "text": ""
              }
            ],
            "answer": 1
          },
          {
            "audio": "pipa",
            "options": [
              {
                "emoji": "🔢",
                "text": ""
              },
              {
                "emoji": "🙈",
                "text": ""
              },
              {
                "emoji": "🪁",
                "text": ""
              },
              {
                "emoji": "🪢",
                "text": ""
              },
              {
                "emoji": "🗿",
                "text": ""
              },
              {
                "emoji": "🏃",
                "text": ""
              }
            ],
            "answer": 2
          },
          {
            "audio": "pular corda",
            "options": [
              {
                "emoji": "🔢",
                "text": ""
              },
              {
                "emoji": "🙈",
                "text": ""
              },
              {
                "emoji": "🪁",
                "text": ""
              },
              {
                "emoji": "🪢",
                "text": ""
              },
              {
                "emoji": "🗿",
                "text": ""
              },
              {
                "emoji": "🏃",
                "text": ""
              }
            ],
            "answer": 3
          },
          {
            "audio": "estátua",
            "options": [
              {
                "emoji": "🔢",
                "text": ""
              },
              {
                "emoji": "🙈",
                "text": ""
              },
              {
                "emoji": "🪁",
                "text": ""
              },
              {
                "emoji": "🪢",
                "text": ""
              },
              {
                "emoji": "🗿",
                "text": ""
              },
              {
                "emoji": "🏃",
                "text": ""
              }
            ],
            "answer": 4
          },
          {
            "audio": "pega-pega",
            "options": [
              {
                "emoji": "🔢",
                "text": ""
              },
              {
                "emoji": "🙈",
                "text": ""
              },
              {
                "emoji": "🪁",
                "text": ""
              },
              {
                "emoji": "🪢",
                "text": ""
              },
              {
                "emoji": "🗿",
                "text": ""
              },
              {
                "emoji": "🏃",
                "text": ""
              }
            ],
            "answer": 5
          }
        ]
      },
      {
        "id": "k8-g4",
        "title": "4 · Estátua",
        "instructions": "suena música; cuando para, Tonico dice una palabra y el niño debe tocarla de inmediato.",
        "type": "listen",
        "items": [
          {
            "audio": "a amarelinha (rayuela)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 0
          },
          {
            "audio": "o pega-pega (la lleva)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 1
          },
          {
            "audio": "o esconde-esconde (escondidas)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 2
          },
          {
            "audio": "a estátua (estatua)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 3
          },
          {
            "audio": "a peteca (volante de mano típico de Brasil)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 4
          },
          {
            "audio": "a pipa (cometa)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 5
          },
          {
            "audio": "a bola",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 6
          },
          {
            "audio": "pular corda (saltar la cuerda)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 7
          },
          {
            "audio": "brincar (jugar)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 8
          },
          {
            "audio": "pular (saltar)",
            "options": [
              {
                "emoji": "🔢",
                "text": "a amarelinha (rayuela)"
              },
              {
                "emoji": "🏃",
                "text": "o pega-pega (la lleva)"
              },
              {
                "emoji": "🙈",
                "text": "o esconde-esconde (escondidas)"
              },
              {
                "emoji": "🗿",
                "text": "a estátua (estatua)"
              },
              {
                "emoji": "🪶",
                "text": "a peteca (volante de mano típico de Brasil)"
              },
              {
                "emoji": "🪁",
                "text": "a pipa (cometa)"
              },
              {
                "emoji": "⚽",
                "text": "a bola"
              },
              {
                "emoji": "🪢",
                "text": "pular corda (saltar la cuerda)"
              },
              {
                "emoji": "🤸",
                "text": "brincar (jugar)"
              },
              {
                "emoji": "🦘",
                "text": "pular (saltar)"
              }
            ],
            "answer": 9
          }
        ]
      },
      {
        "id": "k8-g5",
        "title": "5 · Verdadero o falso",
        "instructions": "\"Segunda-feira é lunes\" 😀 · \"Pipa é una fruta\" 😟 · \"Saudade es extrañar\" 😀 · \"Sábado vem depois de domingo\" 😟 · \"Brincar é jogar\" 😀",
        "type": "tf",
        "items": [
          {
            "statement": "Segunda-feira é lunes",
            "answer": true
          },
          {
            "statement": "Pipa é una fruta",
            "answer": false
          },
          {
            "statement": "Saudade es extrañar",
            "answer": true
          },
          {
            "statement": "Sábado vem depois de domingo",
            "answer": false
          },
          {
            "statement": "Brincar é jogar",
            "answer": true
          }
        ]
      }
    ],
    "mission": {
      "title": "Ensaio do show",
      "description": "practicar el show final en casa y que el acudiente suba el ensayo. Así el profesor da una recomendación antes del día de la presentación. Se califica con la misma rúbrica del show.",
      "rubric": [
        {
          "criterion": "Saluda, dice su nombre y edad",
          "points": 2
        },
        {
          "criterion": "Habla de su familia",
          "points": 2
        },
        {
          "criterion": "Dice animal, color y comida favoritos",
          "points": 3
        },
        {
          "criterion": "Dice un juego favorito y se despide",
          "points": 1
        },
        {
          "criterion": "Pronunciación comprensible y confianza",
          "points": 2
        }
      ]
    },
    "challenge": [
      {
        "id": "k8-c1",
        "title": "\"segunda-feira\" = **lunes**",
        "type": "listen",
        "items": [
          {
            "audio": "\"segunda-feira\" = ___",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c2",
        "title": "Después de quarta viene **quinta**",
        "type": "listen",
        "items": [
          {
            "audio": "Después de quarta viene ___",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c3",
        "title": "🪁 → **pipa**",
        "type": "listen",
        "items": [
          {
            "audio": "🪁",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 2
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c4",
        "title": "\"brincar\" = **jugar**",
        "type": "listen",
        "items": [
          {
            "audio": "\"brincar\" = ___",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 3
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c5",
        "title": "\"Vamos ___?\" → **brincar**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Vamos ___?\"",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 4
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c6",
        "title": "🔢 → **amarelinha**",
        "type": "listen",
        "items": [
          {
            "audio": "🔢",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 5
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c7",
        "title": "\"Saudade\" = **extrañar**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Saudade\" = ___",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 6
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c8",
        "title": "El día que empieza la semana en Brasil → **domingo**",
        "type": "listen",
        "items": [
          {
            "audio": "El día que empieza la semana en Brasil",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 7
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c9",
        "title": "🙈 → **esconde-esconde**",
        "type": "listen",
        "items": [
          {
            "audio": "🙈",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 8
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      },
      {
        "id": "k8-c10",
        "title": "\"Que dia é hoje?\" → **Hoje é sábado.**",
        "type": "listen",
        "items": [
          {
            "audio": "\"Que dia é hoje?\"",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 9
          }
        ],
        "instructions": "1. \"segunda-feira\" = **lunes** · 2. Después de quarta viene **quinta** · 3. 🪁 → **pipa** · 4. \"brincar\" = **jugar** · 5. \"Vamos ___?\" → **brincar** · 6. 🔢 → **amarelinha** · 7. \"Saudade\" = **extrañar** · 8. El día que empieza la semana en Brasil → **domingo** · 9. 🙈 → **esconde-esconde** · 10. \"Que dia é hoje?\" → **Hoje é sábado.**"
      }
    ],
    "teacherPlan": "10′ bienvenida con todas las canciones del curso (medley) · 20′ juegos brasileños reales con LA p. 23: amarelinha en el piso, estátua con música · 15′ días de la semana con la canción · 10′ pausa con merienda brasileña (si es posible) · 45′ **Show final \"Eu e o Brasil\"** (con aplausos para cada niño) · 15′ **entrega de diplomas y medallas**, foto de grupo, *Ciranda, cirandinha* en círculo e invitación al Nivel 1 · 5′ \"Tchau, Brasil!\"",
    "finalShow": {
      "description": "**\"Eu e o Brasil\"**: cada niño sale al frente (o envía un video si no puede asistir) y en 1 a 2 minutos dice:\n> \"Oi! Bom dia! Meu nome é ___. Eu tenho ___ anos. Esta é a minha família: ___. Eu gosto do/da ___ (animal). Minha cor favorita é ___. Eu gosto de ___ (comida). Eu gosto de brincar de ___. Tchau! Obrigado/a!\"\n\n*Puede llevar su máscara de Carnaval o su dibujo de familia como apoyo. Se vale que el profe ayude con la primera palabra de cada frase.*",
      "rubric": [
        {
          "criterion": "Saluda, dice su nombre y edad",
          "points": 2
        },
        {
          "criterion": "Habla de su familia",
          "points": 2
        },
        {
          "criterion": "Dice animal, color y comida favoritos",
          "points": 3
        },
        {
          "criterion": "Dice un juego favorito y se despide",
          "points": 1
        },
        {
          "criterion": "Pronunciación comprensible y confianza",
          "points": 2
        }
      ]
    },
    "finalGame": [
      {
        "id": "k8-final1",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final2",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final3",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final4",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final5",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final6",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final7",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final8",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final9",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final10",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final11",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final12",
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
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final13",
        "title": "🔊 mãe → 👩",
        "type": "listen",
        "items": [
          {
            "audio": "mãe",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final14",
        "title": "🔊 avô → 👴",
        "type": "listen",
        "items": [
          {
            "audio": "avô",
            "options": [
              {
                "emoji": "👩",
                "text": ""
              },
              {
                "emoji": "👴",
                "text": ""
              },
              {
                "emoji": "👵",
                "text": ""
              },
              {
                "emoji": "",
                "text": "hermana"
              },
              {
                "emoji": "",
                "text": "Este"
              },
              {
                "emoji": "",
                "text": "Esta"
              },
              {
                "emoji": "",
                "text": "te quiero"
              },
              {
                "emoji": "",
                "text": "bebê"
              },
              {
                "emoji": "",
                "text": "uma"
              },
              {
                "emoji": "",
                "text": "cinco"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final15",
        "title": "🔊 máscara → 🎭",
        "type": "listen",
        "items": [
          {
            "audio": "máscara",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final16",
        "title": "\"fantasia\" = **disfraz**",
        "type": "listen",
        "items": [
          {
            "audio": "\"fantasia\" = ___",
            "options": [
              {
                "emoji": "🎭",
                "text": ""
              },
              {
                "emoji": "",
                "text": "disfraz"
              },
              {
                "emoji": "",
                "text": "tambor"
              },
              {
                "emoji": "",
                "text": "bailar"
              },
              {
                "emoji": "",
                "text": "alegre"
              },
              {
                "emoji": "",
                "text": "fiesta en la calle"
              },
              {
                "emoji": "",
                "text": "seis"
              },
              {
                "emoji": "🟣",
                "text": ""
              },
              {
                "emoji": "",
                "text": "de"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final17",
        "title": "🔊 morango → 🍓",
        "type": "listen",
        "items": [
          {
            "audio": "morango",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final18",
        "title": "🔊 abacaxi → 🍍",
        "type": "listen",
        "items": [
          {
            "audio": "abacaxi",
            "options": [
              {
                "emoji": "🍓",
                "text": ""
              },
              {
                "emoji": "🍍",
                "text": ""
              },
              {
                "emoji": "",
                "text": "helado"
              },
              {
                "emoji": "",
                "text": "melancia"
              },
              {
                "emoji": "",
                "text": "tengo hambre"
              },
              {
                "emoji": "",
                "text": "quero"
              },
              {
                "emoji": "",
                "text": "Eu não gosto de cebola."
              },
              {
                "emoji": "",
                "text": "pão de queijo"
              },
              {
                "emoji": "¡",
                "text": "qué rico!"
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final19",
        "title": "\"segunda-feira\" = **lunes**",
        "type": "listen",
        "items": [
          {
            "audio": "\"segunda-feira\" = ___",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 0
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      },
      {
        "id": "k8-final20",
        "title": "Después de quarta viene **quinta**",
        "type": "listen",
        "items": [
          {
            "audio": "Después de quarta viene ___",
            "options": [
              {
                "emoji": "",
                "text": "lunes"
              },
              {
                "emoji": "",
                "text": "quinta"
              },
              {
                "emoji": "",
                "text": "pipa"
              },
              {
                "emoji": "",
                "text": "jugar"
              },
              {
                "emoji": "",
                "text": "brincar"
              },
              {
                "emoji": "",
                "text": "amarelinha"
              },
              {
                "emoji": "",
                "text": "extrañar"
              },
              {
                "emoji": "",
                "text": "domingo"
              },
              {
                "emoji": "",
                "text": "esconde-esconde"
              },
              {
                "emoji": "",
                "text": "Hoje é sábado."
              }
            ],
            "answer": 1
          }
        ],
        "instructions": "Un \"camino de Tonico\" por todo Brasil (Río → Amazonia → Salvador → São Paulo), con 20 paradas que repasan las 8 semanas: 3 de saludos, 3 de números, 3 de colores y escuela, 3 de animales, 2 de familia, 2 de Carnaval, 2 de comida y 2 de juegos y días. Preguntas al azar del banco de los 8 desafíos semanales (80 preguntas). Un intento con calma, sin tiempo límite. Al final, Tonico celebra y se desbloquea el diploma."
      }
    ]
  }
];

export const kidsAnnex: { evaluation: string; medals: { week: number; name: string; description: string }[]; diploma: string; appGuide: string } = {
  "evaluation": "# Anexo A · Evaluación del curso infantil (propuesta para aprobar)\n\n### Nota final sugerida (0–10)\n| Componente | Peso |\n|---|---|\n| Missões em família (promedio de 8) | 30 % |\n| Desafíos semanales en la app (promedio de 8) | 20 % |\n| Asistencia y participación en clase | 20 % |\n| Gran juego final | 10 % |\n| Show final \"Eu e o Brasil\" | 20 % |\n\nPesos editables por el profesor. Las semanas sin conexión (por ejemplo, un niño sin dispositivo) se pueden calificar con la ficha en papel o el audio por WhatsApp; el profesor registra la nota a mano.\n\n### Cómo lo ve cada persona\n| Quién | Qué ve |\n|---|---|\n| **Niño** | **Nunca ve números.** Ve estrellas ⭐, medallas 🏅 y frases de ánimo: 9–10 = ⭐⭐⭐ \"Incrível!\" · 7–8,9 = ⭐⭐ \"Muito bem!\" · 6–6,9 = ⭐ \"Bom trabalho!\" · menos de 6 = 🌱 \"Vamos praticar juntos!\" |\n| **Acudiente** | La nota 0–10 de cada missão y desafío, la asistencia, los comentarios del profesor, las medallas del niño y un **boletín final** descargable. |\n| **Profesor** | Todo lo anterior por niño y por grupo, más los audios y videos para calificar con la rúbrica (la nota se calcula sola). |\n\n### Diploma\n- **Diploma \"Olá, Brasil!\"** para quien asista a **6 de 8 clases (75 %)** y presente el show final (en vivo o en video). Indica la nota en estrellas, no en número.\n- Si no alcanza la asistencia: **constancia de participación**, para que ningún niño se vaya sin reconocimiento.\n\n### Las 8 medallas\n| Sem. | Medalla | Se gana al… |\n|---|---|---|\n| 1 | Amigo do Tonico 🐺 | completar los juegos de la semana 1 |\n| 2 | Contador Campeão 🔢 | … semana 2 |\n| 3 | Arco-íris 🌈 | … semana 3 |\n| 4 | Amigo dos Bichos 🐒 | … semana 4 |\n| 5 | Coração de Família ❤️ | … semana 5 |\n| 6 | Rei / Rainha do Carnaval 👑 | … semana 6 |\n| 7 | Chef Brasileiro 👨‍🍳 | … semana 7 |\n| 8 | Campeão do Olá, Brasil! 🏆 | terminar el gran juego final |\n\nMedallas extra opcionales: **Ouvido de Ouro** 👂 (10 juegos de escucha perfectos), **Voz do Brasil** 🎙️ (8 grabaciones), **Racha de 5 días** 🔥.\n\n---\n\n",
  "medals": [
    {
      "week": 1,
      "name": "Amigo do Tonico 🐺",
      "description": "completar los juegos de la semana 1"
    },
    {
      "week": 2,
      "name": "Contador Campeão 🔢",
      "description": "… semana 2"
    },
    {
      "week": 3,
      "name": "Arco-íris 🌈",
      "description": "… semana 3"
    },
    {
      "week": 4,
      "name": "Amigo dos Bichos 🐒",
      "description": "… semana 4"
    },
    {
      "week": 5,
      "name": "Coração de Família ❤️",
      "description": "… semana 5"
    },
    {
      "week": 6,
      "name": "Rei / Rainha do Carnaval 👑",
      "description": "… semana 6"
    },
    {
      "week": 7,
      "name": "Chef Brasileiro 👨‍🍳",
      "description": "… semana 7"
    },
    {
      "week": 8,
      "name": "Campeão do Olá, Brasil! 🏆",
      "description": "terminar el gran juego final"
    }
  ],
  "diploma": "- **Diploma \"Olá, Brasil!\"** para quien asista a **6 de 8 clases (75 %)** y presente el show final (en vivo o en video). Indica la nota en estrellas, no en número.\n- Si no alcanza la asistencia: **constancia de participación**, para que ningún niño se vaya sin reconocimiento.",
  "appGuide": "# Anexo B · Cómo debe verse y funcionar la app (portal infantil)\n\n**Misma base que el portal de adultos** (inspirada en la English Guide: módulos por semana y progreso guardado), pero con la **paleta infantil alterna** de la marca:\n- Se mantiene el **logo horizontal Gerardo Leyton** arriba, pequeño, y el azul noche como color de base para que se reconozca la escuela.\n- Acentos alegres: **amarillo sol, verde Brasil, turquesa y coral**, con fondos claros, esquinas muy redondeadas y letra grande y redonda.\n- **Tonico** aparece en todas las pantallas: da instrucciones en voz alta, celebra los aciertos y anima en los errores.\n\n**Pantalla de inicio del niño:** un **mapa de aventura** con 8 islas o paradas (una por semana) unidas por un camino. Las semanas completadas muestran su medalla; la siguiente brilla. Arriba: avatar del niño, total de estrellas ⭐ y \"Minhas medalhas\".\n\n**Dentro de cada semana:** botones grandes con íconos en lugar de pestañas de texto: 📖 Historia · 🖼️ Palabras · 🎵 Canción · 🎮 Juegos · 🏠 Missão · ⭐ Desafío.\n\n**Interactividad (sin costo adicional de servicios):**\n- 🔊 **Todo se escucha**: palabras, frases, historias e instrucciones (voz pt-BR del navegador). La historia resalta cada palabra mientras se lee, como karaoke.\n- 🎙️ **Grabar mi voz** para \"Habla con Tonico\" y para las missões.\n- Cartas de **memoria**, **arrastrar y soltar**, **colorear tocando**, **reventar globos** y **amarelinha digital**.\n- Botones grandes (mínimo 48 px), pensados para tableta y celular; casi sin escribir.\n- Sonidos de celebración y confeti al acertar, que se pueden apagar.\n- **Avance guardado** en la cuenta (no solo en el navegador), visible para el profesor y el acudiente.\n\n**Seguridad de menores:**\n- El niño entra con su cuenta creada por el administrador y vinculada a su acudiente.\n- Los videos y fotos de las missões los sube **el acudiente** y solo los ven el acudiente, el profesor y el administrador.\n- Sin chat abierto, sin enlaces externos y sin publicidad dentro del portal infantil.\n- Se recomienda una autorización firmada del acudiente para el uso de audio y video (revisión legal pendiente, como quedó en el plan v1.1).\n\n**Panel del acudiente:** avance del niño por semana, missões pendientes con botón **\"Subir video / audio / foto\"**, notas, asistencia, comentarios del profesor, medallas y boletín final.\n"
};
