/* Marvel Güç Simülatörü v2.1 - 37 Karakter, 141 Form */
window.MGS = window.MGS || {};
window.MGS.CHARACTERS = [
  {
    "id": "doctor_doom",
    "name": {
      "tr": "Doctor Doom",
      "en": "Doctor Doom"
    },
    "alias": {
      "tr": "Victor von Doom",
      "en": "Victor von Doom"
    },
    "tier": "cosmic",
    "style": "energy",
    "model": "doom",
    "color": "#1b7a43",
    "accent": "#c9d4dc",
    "alignment": "villain",
    "tags": [
      "magic",
      "tech",
      "armor",
      "tactical",
      "energy_absorb",
      "metal"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Latveria",
          "en": "Classic Latveria"
        },
        "power": 88,
        "hp": 1280,
        "stats": {
          "str": 78,
          "spd": 72,
          "dur": 86,
          "int": 98,
          "eng": 92,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Doom Foton Patlaması",
          "en": "Doom Photon Blast"
        },
        "color": "#1b7a43",
        "accent": "#cfd8dc"
      },
      {
        "id": "infamous",
        "name": {
          "tr": "Infamous Iron Man",
          "en": "Infamous Iron Man"
        },
        "power": 90,
        "hp": 1320,
        "stats": {
          "str": 82,
          "spd": 82,
          "dur": 88,
          "int": 99,
          "eng": 93,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Rünik Repülsör Yağmuru",
          "en": "Runic Repulsor Barrage"
        },
        "color": "#455a64",
        "accent": "#40c4ff",
        "tagsAdd": [
          "flyer"
        ]
      },
      {
        "id": "doomsday",
        "name": {
          "tr": "Avengers: Doomsday",
          "en": "Avengers: Doomsday"
        },
        "power": 95,
        "hp": 1460,
        "stats": {
          "str": 86,
          "spd": 80,
          "dur": 94,
          "int": 100,
          "eng": 96,
          "cmb": 93
        },
        "sigMove": {
          "tr": "Çokluevren Yargısı",
          "en": "Multiverse Decree"
        },
        "color": "#0d5c32",
        "accent": "#69f0ae",
        "tagsAdd": [
          "time",
          "cosmic"
        ],
        "tier": "multiverse"
      },
      {
        "id": "sorcerer",
        "name": {
          "tr": "Büyücü Yüce Doom",
          "en": "Sorcerer Supreme Doom"
        },
        "power": 96,
        "hp": 1500,
        "stats": {
          "str": 80,
          "spd": 84,
          "dur": 92,
          "int": 100,
          "eng": 99,
          "cmb": 91
        },
        "sigMove": {
          "tr": "Kızıl Kozmos Mührü",
          "en": "Crimson Cosmos Seal"
        },
        "color": "#1b5e20",
        "accent": "#ffca28",
        "tagsAdd": [
          "astral",
          "reality"
        ],
        "tier": "multiverse"
      },
      {
        "id": "god_emperor",
        "name": {
          "tr": "God Emperor Doom",
          "en": "God Emperor Doom"
        },
        "power": 100,
        "hp": 1780,
        "stats": {
          "str": 98,
          "spd": 94,
          "dur": 100,
          "int": 100,
          "eng": 100,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Battleworld Fermanı",
          "en": "Battleworld Edict"
        },
        "color": "#eceff1",
        "accent": "#00e676",
        "tagsAdd": [
          "cosmic",
          "reality",
          "god"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "knull",
    "name": {
      "tr": "Knull",
      "en": "Knull"
    },
    "alias": {
      "tr": "Simbiyotların Tanrısı",
      "en": "God of the Symbiotes"
    },
    "tier": "multiverse",
    "style": "symbiote",
    "model": "knull",
    "color": "#1c1c28",
    "accent": "#e53935",
    "alignment": "villain",
    "tags": [
      "symbiote",
      "dark",
      "god",
      "blade",
      "regen",
      "cosmic"
    ],
    "forms": [
      {
        "id": "abyss",
        "name": {
          "tr": "Hiçliğin Efendisi",
          "en": "Lord of the Abyss"
        },
        "power": 94,
        "hp": 1520,
        "stats": {
          "str": 93,
          "spd": 86,
          "dur": 95,
          "int": 88,
          "eng": 94,
          "cmb": 94
        },
        "sigMove": {
          "tr": "Karanlık Dalga İnfazı",
          "en": "Abyssal Wave Execution"
        },
        "color": "#1b1b26",
        "accent": "#ff1744"
      },
      {
        "id": "necrosword",
        "name": {
          "tr": "All-Black Necrosword",
          "en": "All-Black Necrosword"
        },
        "power": 98,
        "hp": 1680,
        "stats": {
          "str": 98,
          "spd": 92,
          "dur": 97,
          "int": 90,
          "eng": 97,
          "cmb": 98
        },
        "sigMove": {
          "tr": "Tanrı Katili Kesisi",
          "en": "God-Slayer Cleave"
        },
        "color": "#0d0d14",
        "accent": "#d50000",
        "tagsAdd": [
          "heavy"
        ]
      },
      {
        "id": "king_black",
        "name": {
          "tr": "King in Black (Zirve)",
          "en": "King in Black (Peak)"
        },
        "power": 99,
        "hp": 1740,
        "stats": {
          "str": 99,
          "spd": 93,
          "dur": 99,
          "int": 92,
          "eng": 98,
          "cmb": 97
        },
        "sigMove": {
          "tr": "Gölge Ordusu Kıyameti",
          "en": "Shadow Legion Apocalypse"
        },
        "color": "#210008",
        "accent": "#ff5252",
        "tagsAdd": [
          "reality",
          "undead"
        ]
      }
    ]
  },
  {
    "id": "sentry",
    "name": {
      "tr": "Sentry",
      "en": "Sentry"
    },
    "alias": {
      "tr": "Robert Reynolds",
      "en": "Robert Reynolds"
    },
    "tier": "cosmic",
    "style": "cosmic",
    "model": "sentry",
    "color": "#f9a825",
    "accent": "#1e88e5",
    "alignment": "hero",
    "tags": [
      "cosmic",
      "flyer",
      "light",
      "heavy",
      "regen",
      "energy_absorb"
    ],
    "forms": [
      {
        "id": "golden",
        "name": {
          "tr": "Altın Muhafız",
          "en": "Golden Guardian"
        },
        "power": 92,
        "hp": 1460,
        "stats": {
          "str": 95,
          "spd": 93,
          "dur": 94,
          "int": 72,
          "eng": 92,
          "cmb": 85
        },
        "sigMove": {
          "tr": "Bir Milyon Güneş Patlaması",
          "en": "Million Exploding Suns"
        },
        "color": "#fbc02d",
        "accent": "#1565c0"
      },
      {
        "id": "stable",
        "name": {
          "tr": "Dengeli Sentry",
          "en": "Stable Sentry"
        },
        "power": 95,
        "hp": 1540,
        "stats": {
          "str": 97,
          "spd": 95,
          "dur": 96,
          "int": 80,
          "eng": 95,
          "cmb": 89
        },
        "sigMove": {
          "tr": "Altın Nova Çarpışması",
          "en": "Golden Nova Collision"
        },
        "color": "#ffd600",
        "accent": "#0288d1",
        "tagsAdd": [
          "reality"
        ]
      },
      {
        "id": "void",
        "name": {
          "tr": "The Void",
          "en": "The Void"
        },
        "power": 98,
        "hp": 1660,
        "stats": {
          "str": 98,
          "spd": 94,
          "dur": 98,
          "int": 86,
          "eng": 97,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Karanlık Madde Fırtınası",
          "en": "Dark Matter Tempest"
        },
        "color": "#11131a",
        "accent": "#ffea00",
        "tagsAdd": [
          "dark",
          "shadow",
          "psychic"
        ],
        "tier": "multiverse"
      },
      {
        "id": "merged",
        "name": {
          "tr": "Birleşmiş Sentry",
          "en": "Merged Sentry"
        },
        "power": 99,
        "hp": 1720,
        "stats": {
          "str": 99,
          "spd": 96,
          "dur": 99,
          "int": 88,
          "eng": 98,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Mükemmel Denge Yıkımı",
          "en": "Perfect Equilibrium Ruin"
        },
        "color": "#c62828",
        "accent": "#ffeb3b",
        "tagsAdd": [
          "dark",
          "god",
          "reality"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "hulk",
    "name": {
      "tr": "Hulk",
      "en": "Hulk"
    },
    "alias": {
      "tr": "Bruce Banner",
      "en": "Bruce Banner"
    },
    "tier": "global",
    "style": "brawler",
    "model": "hulk",
    "color": "#2e7d32",
    "accent": "#7b1fa2",
    "alignment": "hero",
    "tags": [
      "gamma",
      "rage",
      "heavy",
      "regen",
      "radiation"
    ],
    "forms": [
      {
        "id": "savage",
        "name": {
          "tr": "Vahşi Hulk",
          "en": "Savage Hulk"
        },
        "power": 85,
        "hp": 1420,
        "stats": {
          "str": 94,
          "spd": 70,
          "dur": 93,
          "int": 45,
          "eng": 58,
          "cmb": 72
        },
        "sigMove": {
          "tr": "Hulk Parçala!",
          "en": "Hulk Smash!"
        },
        "color": "#2e7d32",
        "accent": "#6a1b9a"
      },
      {
        "id": "professor",
        "name": {
          "tr": "Profesör Hulk",
          "en": "Professor Hulk"
        },
        "power": 84,
        "hp": 1360,
        "stats": {
          "str": 88,
          "spd": 74,
          "dur": 89,
          "int": 92,
          "eng": 65,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Stratejik Gama Darbesi",
          "en": "Tactical Gamma Crash"
        },
        "color": "#388e3c",
        "accent": "#8e24aa",
        "tagsAdd": [
          "tactical"
        ]
      },
      {
        "id": "maestro",
        "name": {
          "tr": "Maestro",
          "en": "Maestro"
        },
        "power": 90,
        "hp": 1480,
        "stats": {
          "str": 95,
          "spd": 76,
          "dur": 94,
          "int": 90,
          "eng": 72,
          "cmb": 91
        },
        "sigMove": {
          "tr": "Çorak Toprak İnfazı",
          "en": "Wasteland Execution"
        },
        "color": "#1b5e20",
        "accent": "#b0bec5",
        "tagsAdd": [
          "tactical",
          "armor"
        ],
        "tier": "cosmic"
      },
      {
        "id": "world_breaker",
        "name": {
          "tr": "World Breaker Hulk",
          "en": "World Breaker Hulk"
        },
        "power": 96,
        "hp": 1620,
        "stats": {
          "str": 100,
          "spd": 82,
          "dur": 98,
          "int": 70,
          "eng": 90,
          "cmb": 85
        },
        "sigMove": {
          "tr": "Tektonik Kıyamet Adımı",
          "en": "Tectonic World-Break"
        },
        "color": "#00e676",
        "accent": "#1b5e20",
        "tagsAdd": [
          "cosmic",
          "fire"
        ],
        "tier": "cosmic"
      },
      {
        "id": "immortal",
        "name": {
          "tr": "Immortal Hulk",
          "en": "Immortal Hulk"
        },
        "power": 97,
        "hp": 1680,
        "stats": {
          "str": 99,
          "spd": 80,
          "dur": 100,
          "int": 84,
          "eng": 95,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Yeşil Kapı Öfkesi",
          "en": "Green Door Wrath"
        },
        "color": "#004d40",
        "accent": "#76ff03",
        "tagsAdd": [
          "dark",
          "undead",
          "reality"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "spiderman",
    "name": {
      "tr": "Spider-Man",
      "en": "Spider-Man"
    },
    "alias": {
      "tr": "Peter Parker",
      "en": "Peter Parker"
    },
    "tier": "city",
    "style": "speed",
    "model": "spider",
    "color": "#d32f2f",
    "accent": "#1565c0",
    "alignment": "hero",
    "tags": [
      "web",
      "speedster",
      "martial",
      "tactical",
      "stealth"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Kostüm",
          "en": "Classic Suit"
        },
        "power": 74,
        "hp": 980,
        "stats": {
          "str": 74,
          "spd": 91,
          "dur": 70,
          "int": 90,
          "eng": 48,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Ağ Sapanı Kombosu",
          "en": "Web-Slinger Combo"
        },
        "color": "#d32f2f",
        "accent": "#1976d2"
      },
      {
        "id": "brand_new_day",
        "name": {
          "tr": "Brand New Day",
          "en": "Brand New Day"
        },
        "power": 77,
        "hp": 1020,
        "stats": {
          "str": 76,
          "spd": 93,
          "dur": 72,
          "int": 92,
          "eng": 52,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Sokak Refleksi Patlaması",
          "en": "Street-Sense Burst"
        },
        "color": "#c62828",
        "accent": "#0d47a1",
        "tagsAdd": [
          "ranged"
        ]
      },
      {
        "id": "symbiote",
        "name": {
          "tr": "Siyah Simbiyot",
          "en": "Black Symbiote"
        },
        "power": 82,
        "hp": 1140,
        "stats": {
          "str": 85,
          "spd": 93,
          "dur": 82,
          "int": 88,
          "eng": 56,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Karanlık Ağ İnfazı",
          "en": "Dark Tendril Rush"
        },
        "color": "#1c1c24",
        "accent": "#eceff1",
        "tagsAdd": [
          "symbiote",
          "rage"
        ],
        "tier": "global"
      },
      {
        "id": "iron_spider",
        "name": {
          "tr": "Iron Spider",
          "en": "Iron Spider"
        },
        "power": 83,
        "hp": 1160,
        "stats": {
          "str": 82,
          "spd": 94,
          "dur": 84,
          "int": 94,
          "eng": 72,
          "cmb": 89
        },
        "sigMove": {
          "tr": "Anında Öldürme Mızrakları",
          "en": "Waldoes Fury Strike"
        },
        "color": "#b71c1c",
        "accent": "#ffd600",
        "tagsAdd": [
          "tech",
          "armor",
          "metal"
        ],
        "tier": "global"
      },
      {
        "id": "superior",
        "name": {
          "tr": "Superior Spider-Man",
          "en": "Superior Spider-Man"
        },
        "power": 81,
        "hp": 1100,
        "stats": {
          "str": 79,
          "spd": 91,
          "dur": 79,
          "int": 97,
          "eng": 68,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Otomasyonlu Kafa Avı",
          "en": "Automated Arachno-Strike"
        },
        "color": "#263238",
        "accent": "#d50000",
        "tagsAdd": [
          "tech",
          "tactical"
        ],
        "tier": "global"
      },
      {
        "id": "cosmic_spidey",
        "name": {
          "tr": "Captain Universe",
          "en": "Captain Universe"
        },
        "power": 96,
        "hp": 1520,
        "stats": {
          "str": 97,
          "spd": 98,
          "dur": 95,
          "int": 96,
          "eng": 98,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Enigma Kozmik Yumruğu",
          "en": "Enigma Cosmic Punch"
        },
        "color": "#0d47a1",
        "accent": "#e0f7fa",
        "tagsAdd": [
          "cosmic",
          "flyer",
          "light"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "cassandra_nova",
    "name": {
      "tr": "Cassandra Nova",
      "en": "Cassandra Nova"
    },
    "alias": {
      "tr": "Mummudrai",
      "en": "Mummudrai"
    },
    "tier": "cosmic",
    "style": "psychic",
    "model": "psychic",
    "color": "#6a1b9a",
    "accent": "#f48fb1",
    "alignment": "villain",
    "tags": [
      "psychic",
      "telepath",
      "mutant",
      "omega",
      "dark",
      "regen",
      "astral"
    ],
    "forms": [
      {
        "id": "mummudrai",
        "name": {
          "tr": "Mummudrai Özü",
          "en": "Mummudrai Essence"
        },
        "power": 89,
        "hp": 1280,
        "stats": {
          "str": 66,
          "spd": 78,
          "dur": 86,
          "int": 96,
          "eng": 93,
          "cmb": 78
        },
        "sigMove": {
          "tr": "Sinaps Çöküşü",
          "en": "Synapse Collapse"
        },
        "color": "#6a1b9a",
        "accent": "#f48fb1"
      },
      {
        "id": "dp_wolv",
        "name": {
          "tr": "Void Yöneticisi (D&W)",
          "en": "Void Ruler (D&W)"
        },
        "power": 91,
        "hp": 1340,
        "stats": {
          "str": 70,
          "spd": 80,
          "dur": 88,
          "int": 97,
          "eng": 94,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Parmak İzi Zihin Sökümü",
          "en": "Mind-Rend Intrusion"
        },
        "color": "#4a148c",
        "accent": "#ff80ab",
        "tagsAdd": [
          "reality"
        ]
      },
      {
        "id": "time_ripper",
        "name": {
          "tr": "Zaman Parçalayıcı",
          "en": "Time Ripper Unleashed"
        },
        "power": 95,
        "hp": 1460,
        "stats": {
          "str": 78,
          "spd": 86,
          "dur": 93,
          "int": 98,
          "eng": 98,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Gerçeklik Silici Dalga",
          "en": "Reality-Eraser Wave"
        },
        "color": "#311b92",
        "accent": "#ea80fc",
        "tagsAdd": [
          "time",
          "cosmic"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "ironman",
    "name": {
      "tr": "Iron Man",
      "en": "Iron Man"
    },
    "alias": {
      "tr": "Tony Stark",
      "en": "Tony Stark"
    },
    "tier": "global",
    "style": "tech",
    "model": "ironman",
    "color": "#c62828",
    "accent": "#ffc107",
    "alignment": "hero",
    "tags": [
      "tech",
      "armor",
      "flyer",
      "ranged",
      "metal",
      "tactical"
    ],
    "forms": [
      {
        "id": "mk3",
        "name": {
          "tr": "Mark III Klasik",
          "en": "Mark III Classic"
        },
        "power": 76,
        "hp": 1080,
        "stats": {
          "str": 75,
          "spd": 80,
          "dur": 78,
          "int": 96,
          "eng": 80,
          "cmb": 78
        },
        "sigMove": {
          "tr": "Çift Repülsör Işını",
          "en": "Twin Repulsor Beam"
        },
        "color": "#c62828",
        "accent": "#ffb300"
      },
      {
        "id": "bleeding_edge",
        "name": {
          "tr": "Bleeding Edge (Mark 50)",
          "en": "Bleeding Edge (Mark 50)"
        },
        "power": 84,
        "hp": 1240,
        "stats": {
          "str": 82,
          "spd": 88,
          "dur": 84,
          "int": 98,
          "eng": 88,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Nanoteknoloji Topu",
          "en": "Nanotech Unibeam"
        },
        "color": "#d50000",
        "accent": "#ffd54f"
      },
      {
        "id": "hulkbuster",
        "name": {
          "tr": "Hulkbuster Zırhı",
          "en": "Hulkbuster Armor"
        },
        "power": 86,
        "hp": 1440,
        "stats": {
          "str": 93,
          "spd": 68,
          "dur": 92,
          "int": 95,
          "eng": 82,
          "cmb": 76
        },
        "sigMove": {
          "tr": "Jackhammer Çarpışması",
          "en": "Jackhammer Barrage"
        },
        "color": "#b71c1c",
        "accent": "#ffca28",
        "tagsAdd": [
          "heavy"
        ]
      },
      {
        "id": "endo_sym",
        "name": {
          "tr": "Endo-Sym Zırhı",
          "en": "Endo-Sym Armor"
        },
        "power": 89,
        "hp": 1340,
        "stats": {
          "str": 88,
          "spd": 90,
          "dur": 90,
          "int": 99,
          "eng": 92,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Sıvı Akıllı Metal Dalgası",
          "en": "Liquid Smart-Metal Surge"
        },
        "color": "#cfd8dc",
        "accent": "#00e5ff",
        "tagsAdd": [
          "symbiote",
          "energy_absorb"
        ],
        "tier": "cosmic"
      },
      {
        "id": "superior_im",
        "name": {
          "tr": "Superior Iron Man",
          "en": "Superior Iron Man"
        },
        "power": 87,
        "hp": 1300,
        "stats": {
          "str": 84,
          "spd": 89,
          "dur": 86,
          "int": 99,
          "eng": 90,
          "cmb": 85
        },
        "sigMove": {
          "tr": "Extremis 3.0 Çöküşü",
          "en": "Extremis 3.0 Pulse"
        },
        "color": "#eceff1",
        "accent": "#00b0ff",
        "tagsAdd": [
          "regen"
        ]
      },
      {
        "id": "godbuster",
        "name": {
          "tr": "Godbuster Zırhı",
          "en": "Godbuster Armor"
        },
        "power": 95,
        "hp": 1480,
        "stats": {
          "str": 94,
          "spd": 93,
          "dur": 95,
          "int": 100,
          "eng": 97,
          "cmb": 89
        },
        "sigMove": {
          "tr": "Kozmik Tekillik Lazeri",
          "en": "Cosmic Singularity Beam"
        },
        "color": "#f57c00",
        "accent": "#40c4ff",
        "tagsAdd": [
          "cosmic",
          "god"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "thor",
    "name": {
      "tr": "Thor",
      "en": "Thor"
    },
    "alias": {
      "tr": "Odinson",
      "en": "Odinson"
    },
    "tier": "cosmic",
    "style": "energy",
    "model": "thor",
    "color": "#1565c0",
    "accent": "#ff5252",
    "alignment": "hero",
    "tags": [
      "god",
      "lightning",
      "heavy",
      "flyer",
      "metal",
      "rage"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Mjolnir Koruyucusu",
          "en": "Worthy Mjolnir"
        },
        "power": 88,
        "hp": 1380,
        "stats": {
          "str": 92,
          "spd": 82,
          "dur": 90,
          "int": 74,
          "eng": 89,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Yıldırım Çekici Darbesi",
          "en": "Thunder Hammer Strike"
        },
        "color": "#1e88e5",
        "accent": "#ef5350"
      },
      {
        "id": "stormbreaker",
        "name": {
          "tr": "Stormbreaker Thor",
          "en": "Stormbreaker Thor"
        },
        "power": 91,
        "hp": 1460,
        "stats": {
          "str": 95,
          "spd": 86,
          "dur": 93,
          "int": 76,
          "eng": 93,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Bifröst Gök Gürültüsü",
          "en": "Bifrost Stormbreaker"
        },
        "color": "#283593",
        "accent": "#40c4ff",
        "tagsAdd": [
          "blade"
        ]
      },
      {
        "id": "odinforce",
        "name": {
          "tr": "Odinforce Kral Thor",
          "en": "King Thor (Odinforce)"
        },
        "power": 95,
        "hp": 1580,
        "stats": {
          "str": 97,
          "spd": 88,
          "dur": 96,
          "int": 86,
          "eng": 96,
          "cmb": 94
        },
        "sigMove": {
          "tr": "Tanrı Patlaması (God Blast)",
          "en": "God Blast"
        },
        "color": "#0d47a1",
        "accent": "#ffd600",
        "tagsAdd": [
          "magic",
          "cosmic"
        ]
      },
      {
        "id": "cosmic_thor",
        "name": {
          "tr": "Herald of Thunder",
          "en": "Herald of Thunder"
        },
        "power": 96,
        "hp": 1620,
        "stats": {
          "str": 97,
          "spd": 92,
          "dur": 96,
          "int": 84,
          "eng": 97,
          "cmb": 93
        },
        "sigMove": {
          "tr": "Kozmik Fırtına Hükümdarı",
          "en": "Cosmic Tempest Reign"
        },
        "color": "#1a237e",
        "accent": "#80d8ff",
        "tagsAdd": [
          "cosmic"
        ]
      },
      {
        "id": "rune_king",
        "name": {
          "tr": "Rune King Thor",
          "en": "Rune King Thor"
        },
        "power": 99,
        "hp": 1740,
        "stats": {
          "str": 99,
          "spd": 95,
          "dur": 99,
          "int": 96,
          "eng": 100,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Kader Rünleri İnfazı",
          "en": "Runes of Fate Decree"
        },
        "color": "#ffd600",
        "accent": "#304ffe",
        "tagsAdd": [
          "magic",
          "reality",
          "time"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "scarlet_witch",
    "name": {
      "tr": "Scarlet Witch",
      "en": "Scarlet Witch"
    },
    "alias": {
      "tr": "Wanda Maximoff",
      "en": "Wanda Maximoff"
    },
    "tier": "multiverse",
    "style": "energy",
    "model": "witch",
    "color": "#ad1457",
    "accent": "#ff5252",
    "alignment": "hero",
    "tags": [
      "magic",
      "reality",
      "psychic",
      "dark",
      "omega",
      "astral"
    ],
    "forms": [
      {
        "id": "avenger",
        "name": {
          "tr": "Avenger Wanda",
          "en": "Avenger Wanda"
        },
        "power": 82,
        "hp": 1060,
        "stats": {
          "str": 48,
          "spd": 72,
          "dur": 66,
          "int": 80,
          "eng": 90,
          "cmb": 74
        },
        "sigMove": {
          "tr": "Kaos Küresi Darbesi",
          "en": "Hex Sphere Blast"
        },
        "color": "#c2185b",
        "accent": "#ff8a80",
        "tier": "global"
      },
      {
        "id": "mom",
        "name": {
          "tr": "Darkhold (MoM)",
          "en": "Darkhold (MoM)"
        },
        "power": 93,
        "hp": 1340,
        "stats": {
          "str": 58,
          "spd": 82,
          "dur": 82,
          "int": 88,
          "eng": 97,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Gerçeklik Çöküşü",
          "en": "Reality Collapse"
        },
        "color": "#880e4f",
        "accent": "#ff1744",
        "tagsAdd": [
          "undead"
        ],
        "tier": "cosmic"
      },
      {
        "id": "house_m",
        "name": {
          "tr": "House of M",
          "en": "House of M"
        },
        "power": 97,
        "hp": 1480,
        "stats": {
          "str": 62,
          "spd": 84,
          "dur": 86,
          "int": 88,
          "eng": 100,
          "cmb": 80
        },
        "sigMove": {
          "tr": "Artık Mutant Yok",
          "en": "No More Mutants"
        },
        "color": "#b71c1c",
        "accent": "#f48fb1",
        "tagsAdd": [
          "time"
        ]
      },
      {
        "id": "chaos_avatar",
        "name": {
          "tr": "Kaos Avatarı",
          "en": "Chaos Magic Avatar"
        },
        "power": 98,
        "hp": 1560,
        "stats": {
          "str": 68,
          "spd": 88,
          "dur": 90,
          "int": 92,
          "eng": 100,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Çokluevren Dokuma Kırımı",
          "en": "Multiverse Loom Shatter"
        },
        "color": "#6a1b9a",
        "accent": "#ff5252",
        "tagsAdd": [
          "cosmic"
        ]
      }
    ]
  },
  {
    "id": "doctor_strange",
    "name": {
      "tr": "Doctor Strange",
      "en": "Doctor Strange"
    },
    "alias": {
      "tr": "Stephen Strange",
      "en": "Stephen Strange"
    },
    "tier": "cosmic",
    "style": "energy",
    "model": "strange",
    "color": "#1565c0",
    "accent": "#e53935",
    "alignment": "hero",
    "tags": [
      "magic",
      "astral",
      "time",
      "tactical",
      "reality",
      "flyer"
    ],
    "forms": [
      {
        "id": "master",
        "name": {
          "tr": "Mistik Sanatlar Ustası",
          "en": "Master of Mystic Arts"
        },
        "power": 82,
        "hp": 1080,
        "stats": {
          "str": 52,
          "spd": 74,
          "dur": 70,
          "int": 95,
          "eng": 89,
          "cmb": 80
        },
        "sigMove": {
          "tr": "Cyttorak Kızıl Şeritleri",
          "en": "Crimson Bands of Cyttorak"
        },
        "color": "#1976d2",
        "accent": "#d32f2f",
        "tier": "global"
      },
      {
        "id": "supreme",
        "name": {
          "tr": "Sorcerer Supreme",
          "en": "Sorcerer Supreme"
        },
        "power": 91,
        "hp": 1320,
        "stats": {
          "str": 60,
          "spd": 82,
          "dur": 82,
          "int": 98,
          "eng": 96,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Agamotto Gözü Döngüsü",
          "en": "Eye of Agamotto Loop"
        },
        "color": "#0d47a1",
        "accent": "#00e676"
      },
      {
        "id": "strange_supreme",
        "name": {
          "tr": "Strange Supreme (What If)",
          "en": "Strange Supreme"
        },
        "power": 96,
        "hp": 1520,
        "stats": {
          "str": 74,
          "spd": 88,
          "dur": 92,
          "int": 99,
          "eng": 98,
          "cmb": 89
        },
        "sigMove": {
          "tr": "Boyut Yutan Mührü",
          "en": "Dimension-Devour Seal"
        },
        "color": "#4a148c",
        "accent": "#ff6d00",
        "tagsAdd": [
          "dark",
          "energy_absorb"
        ],
        "tier": "multiverse"
      },
      {
        "id": "classic_strange",
        "name": {
          "tr": "Klasik Zirve Strange",
          "en": "Classic Peak Strange"
        },
        "power": 95,
        "hp": 1480,
        "stats": {
          "str": 65,
          "spd": 86,
          "dur": 88,
          "int": 99,
          "eng": 99,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Vishanti Mutlak Yargısı",
          "en": "Judgment of the Vishanti"
        },
        "color": "#1a237e",
        "accent": "#ffca28",
        "tagsAdd": [
          "cosmic"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "thanos",
    "name": {
      "tr": "Thanos",
      "en": "Thanos"
    },
    "alias": {
      "tr": "Deli Titan",
      "en": "The Mad Titan"
    },
    "tier": "cosmic",
    "style": "brawler",
    "model": "thanos",
    "color": "#512da8",
    "accent": "#ffd600",
    "alignment": "villain",
    "tags": [
      "titan",
      "heavy",
      "armor",
      "tactical",
      "cosmic",
      "energy_absorb"
    ],
    "forms": [
      {
        "id": "titan",
        "name": {
          "tr": "Klasik Titan",
          "en": "Classic Titan"
        },
        "power": 89,
        "hp": 1460,
        "stats": {
          "str": 95,
          "spd": 76,
          "dur": 94,
          "int": 96,
          "eng": 86,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Kozmik Titan Yumruğu",
          "en": "Cosmic Titan Fist"
        },
        "color": "#512da8",
        "accent": "#ffca28"
      },
      {
        "id": "warlord",
        "name": {
          "tr": "Çift Kılıçlı Savaş Lordu",
          "en": "Endgame Warlord"
        },
        "power": 90,
        "hp": 1480,
        "stats": {
          "str": 96,
          "spd": 78,
          "dur": 95,
          "int": 96,
          "eng": 82,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Titan Çift Kılıç Fırtınası",
          "en": "Twin-Blade Cyclone"
        },
        "color": "#4527a0",
        "accent": "#b0bec5",
        "tagsAdd": [
          "blade",
          "metal"
        ]
      },
      {
        "id": "ig_mcu",
        "name": {
          "tr": "Infinity Gauntlet (6 Taş)",
          "en": "Infinity Gauntlet (6 Stones)"
        },
        "power": 97,
        "hp": 1660,
        "stats": {
          "str": 98,
          "spd": 90,
          "dur": 97,
          "int": 98,
          "eng": 100,
          "cmb": 93
        },
        "sigMove": {
          "tr": "Kaçınılmaz Parmak Şıklatması",
          "en": "Inevitable Snap"
        },
        "color": "#311b92",
        "accent": "#ffea00",
        "tagsAdd": [
          "reality",
          "time"
        ],
        "tier": "multiverse"
      },
      {
        "id": "king_thanos",
        "name": {
          "tr": "King Thanos",
          "en": "King Thanos"
        },
        "power": 96,
        "hp": 1640,
        "stats": {
          "str": 99,
          "spd": 86,
          "dur": 98,
          "int": 97,
          "eng": 95,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Ölümün Şampiyonsal Hükmü",
          "en": "Death's Champion Decree"
        },
        "color": "#212121",
        "accent": "#d500f9",
        "tagsAdd": [
          "dark"
        ],
        "tier": "multiverse"
      },
      {
        "id": "hotu",
        "name": {
          "tr": "Heart of the Universe",
          "en": "Heart of the Universe"
        },
        "power": 100,
        "hp": 1800,
        "stats": {
          "str": 100,
          "spd": 96,
          "dur": 100,
          "int": 100,
          "eng": 100,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Evrenin Kalbi Emilimi",
          "en": "Universal Heart Wipe"
        },
        "color": "#ff6f00",
        "accent": "#ea80fc",
        "tagsAdd": [
          "god",
          "reality",
          "time"
        ],
        "tier": "multiverse"
      },
      {
        "id": "astral_reg",
        "name": {
          "tr": "Astral Regulator Thanos",
          "en": "Astral Regulator Thanos"
        },
        "power": 99,
        "hp": 1760,
        "stats": {
          "str": 100,
          "spd": 95,
          "dur": 100,
          "int": 99,
          "eng": 100,
          "cmb": 94
        },
        "sigMove": {
          "tr": "Çokluevren Regülatörü",
          "en": "Astral Regulation Collapse"
        },
        "color": "#3f51b5",
        "accent": "#00e5ff",
        "tagsAdd": [
          "astral",
          "reality"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "silver_surfer",
    "name": {
      "tr": "Silver Surfer",
      "en": "Silver Surfer"
    },
    "alias": {
      "tr": "Norrin Radd",
      "en": "Norrin Radd"
    },
    "tier": "cosmic",
    "style": "cosmic",
    "model": "surfer",
    "color": "#b0bec5",
    "accent": "#00e5ff",
    "alignment": "hero",
    "tags": [
      "cosmic",
      "flyer",
      "speedster",
      "energy_absorb",
      "metal",
      "radiation"
    ],
    "forms": [
      {
        "id": "herald",
        "name": {
          "tr": "Galactus Habercisi",
          "en": "Herald of Galactus"
        },
        "power": 91,
        "hp": 1380,
        "stats": {
          "str": 90,
          "spd": 96,
          "dur": 92,
          "int": 88,
          "eng": 95,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Power Cosmic Işını",
          "en": "Power Cosmic Torrent"
        },
        "color": "#b0bec5",
        "accent": "#00e5ff"
      },
      {
        "id": "worth_surfer",
        "name": {
          "tr": "Mjolnir'li Surfer (Black)",
          "en": "Fallen One (Worth Surfer)"
        },
        "power": 95,
        "hp": 1520,
        "stats": {
          "str": 95,
          "spd": 96,
          "dur": 95,
          "int": 90,
          "eng": 97,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Kara Yıldırım Dalgası",
          "en": "Black Thunder Wave"
        },
        "color": "#263238",
        "accent": "#80deea",
        "tagsAdd": [
          "dark",
          "lightning"
        ]
      },
      {
        "id": "keeper",
        "name": {
          "tr": "Kozmik Koruyucu",
          "en": "Cosmic Keeper"
        },
        "power": 94,
        "hp": 1480,
        "stats": {
          "str": 92,
          "spd": 97,
          "dur": 94,
          "int": 92,
          "eng": 98,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Süpernova Sörf Hücumu",
          "en": "Supernova Surf Crash"
        },
        "color": "#eceff1",
        "accent": "#40c4ff",
        "tagsAdd": [
          "light"
        ]
      }
    ]
  },
  {
    "id": "galactus",
    "name": {
      "tr": "Galactus",
      "en": "Galactus"
    },
    "alias": {
      "tr": "Dünyalar Yiyen",
      "en": "Devourer of Worlds"
    },
    "tier": "multiverse",
    "style": "cosmic",
    "model": "galactus",
    "color": "#6a1b9a",
    "accent": "#00e5ff",
    "alignment": "neutral",
    "tags": [
      "cosmic",
      "god",
      "heavy",
      "energy_absorb",
      "reality",
      "armor"
    ],
    "forms": [
      {
        "id": "hungry",
        "name": {
          "tr": "Aç Galactus",
          "en": "Hungry Galactus"
        },
        "power": 93,
        "hp": 1580,
        "stats": {
          "str": 96,
          "spd": 72,
          "dur": 96,
          "int": 96,
          "eng": 95,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Gezegen Emici Sömürü",
          "en": "Planetary Siphon"
        },
        "color": "#4a148c",
        "accent": "#26c6da"
      },
      {
        "id": "full",
        "name": {
          "tr": "Tam Güç Galactus",
          "en": "Full-Power Galactus"
        },
        "power": 98,
        "hp": 1740,
        "stats": {
          "str": 99,
          "spd": 86,
          "dur": 99,
          "int": 98,
          "eng": 100,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Kozmik Yargı Dalga Boyu",
          "en": "Ultimate Nullifier Echo"
        },
        "color": "#7b1fa2",
        "accent": "#00e5ff"
      },
      {
        "id": "lifebringer",
        "name": {
          "tr": "Lifebringer Galactus",
          "en": "Lifebringer Galactus"
        },
        "power": 99,
        "hp": 1780,
        "stats": {
          "str": 99,
          "spd": 90,
          "dur": 100,
          "int": 99,
          "eng": 100,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Yaratılış Altın Patlaması",
          "en": "Genesis Golden Burst"
        },
        "color": "#ffd600",
        "accent": "#1e88e5",
        "tagsAdd": [
          "light"
        ]
      }
    ]
  },
  {
    "id": "ghost_rider",
    "name": {
      "tr": "Ghost Rider",
      "en": "Ghost Rider"
    },
    "alias": {
      "tr": "Johnny Blaze",
      "en": "Johnny Blaze"
    },
    "tier": "global",
    "style": "energy",
    "model": "ghostrider",
    "color": "#212121",
    "accent": "#ff6d00",
    "alignment": "hero",
    "tags": [
      "hellfire",
      "fire",
      "undead",
      "regen",
      "dark",
      "magic"
    ],
    "forms": [
      {
        "id": "blaze",
        "name": {
          "tr": "Johnny Blaze",
          "en": "Johnny Blaze"
        },
        "power": 83,
        "hp": 1220,
        "stats": {
          "str": 82,
          "spd": 82,
          "dur": 88,
          "int": 66,
          "eng": 86,
          "cmb": 80
        },
        "sigMove": {
          "tr": "Pişmanlık Bakışı",
          "en": "Penance Stare"
        },
        "color": "#212121",
        "accent": "#ff6d00"
      },
      {
        "id": "robbie",
        "name": {
          "tr": "Robbie Reyes",
          "en": "Robbie Reyes"
        },
        "power": 85,
        "hp": 1260,
        "stats": {
          "str": 84,
          "spd": 86,
          "dur": 89,
          "int": 72,
          "eng": 88,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Cehennem Şarjı Hücumu",
          "en": "Hellcharger Ignition"
        },
        "color": "#37474f",
        "accent": "#ff9100",
        "tagsAdd": [
          "tech"
        ]
      },
      {
        "id": "zarathos",
        "name": {
          "tr": "Serbest Zarathos",
          "en": "Unbound Zarathos"
        },
        "power": 94,
        "hp": 1480,
        "stats": {
          "str": 94,
          "spd": 88,
          "dur": 95,
          "int": 78,
          "eng": 96,
          "cmb": 86
        },
        "sigMove": {
          "tr": "İlahi İntikam Alevi",
          "en": "Divine Vengeance Inferno"
        },
        "color": "#000000",
        "accent": "#40c4ff",
        "tagsAdd": [
          "god",
          "cosmic"
        ],
        "tier": "cosmic"
      },
      {
        "id": "cosmic_gr",
        "name": {
          "tr": "Cosmic Ghost Rider",
          "en": "Cosmic Ghost Rider"
        },
        "power": 95,
        "hp": 1520,
        "stats": {
          "str": 95,
          "spd": 92,
          "dur": 95,
          "int": 76,
          "eng": 97,
          "cmb": 89
        },
        "sigMove": {
          "tr": "Kozmik Pişmanlık Zinciri",
          "en": "Cosmic Penance Chain"
        },
        "color": "#1c1c28",
        "accent": "#ff3d00",
        "tagsAdd": [
          "cosmic",
          "flyer"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "wolverine",
    "name": {
      "tr": "Wolverine",
      "en": "Wolverine"
    },
    "alias": {
      "tr": "Logan",
      "en": "Logan"
    },
    "tier": "city",
    "style": "brawler",
    "model": "wolverine",
    "color": "#fbc02d",
    "accent": "#1565c0",
    "alignment": "hero",
    "tags": [
      "blade",
      "regen",
      "metal",
      "mutant",
      "martial",
      "rage"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Sarı-Mavi Klasik",
          "en": "Classic Yellow-Blue"
        },
        "power": 76,
        "hp": 1180,
        "stats": {
          "str": 74,
          "spd": 80,
          "dur": 92,
          "int": 70,
          "eng": 38,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Berserker Pençe Fırtınası",
          "en": "Berserker Claw Barrage"
        },
        "color": "#fbc02d",
        "accent": "#1565c0"
      },
      {
        "id": "weapon_x",
        "name": {
          "tr": "Weapon X",
          "en": "Weapon X"
        },
        "power": 78,
        "hp": 1220,
        "stats": {
          "str": 76,
          "spd": 82,
          "dur": 94,
          "int": 62,
          "eng": 40,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Vahşi Adamantium Kesiği",
          "en": "Feral Adamantium Slash"
        },
        "color": "#37474f",
        "accent": "#e53935",
        "tagsAdd": [
          "stealth"
        ]
      },
      {
        "id": "old_man",
        "name": {
          "tr": "Old Man Logan",
          "en": "Old Man Logan"
        },
        "power": 75,
        "hp": 1160,
        "stats": {
          "str": 74,
          "spd": 76,
          "dur": 88,
          "int": 76,
          "eng": 36,
          "cmb": 97
        },
        "sigMove": {
          "tr": "Son Pençe İntikamı",
          "en": "Last Claw Reckoning"
        },
        "color": "#5d4037",
        "accent": "#cfd8dc",
        "tagsAdd": [
          "tactical"
        ]
      },
      {
        "id": "phoenix_wolv",
        "name": {
          "tr": "Phoenix Force Wolverine",
          "en": "Phoenix Force Wolverine"
        },
        "power": 92,
        "hp": 1460,
        "stats": {
          "str": 92,
          "spd": 90,
          "dur": 98,
          "int": 78,
          "eng": 94,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Anka Adamantium Patlaması",
          "en": "Phoenix Adamantium Blaze"
        },
        "color": "#d50000",
        "accent": "#ffd600",
        "tagsAdd": [
          "phoenix",
          "fire",
          "cosmic"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "deadpool",
    "name": {
      "tr": "Deadpool",
      "en": "Deadpool"
    },
    "alias": {
      "tr": "Wade Wilson",
      "en": "Wade Wilson"
    },
    "tier": "city",
    "style": "brawler",
    "model": "deadpool",
    "color": "#c62828",
    "accent": "#212121",
    "alignment": "hero",
    "tags": [
      "regen",
      "blade",
      "ranged",
      "martial",
      "tactical"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Wade Wilson",
          "en": "Classic Wade Wilson"
        },
        "power": 73,
        "hp": 1240,
        "stats": {
          "str": 68,
          "spd": 82,
          "dur": 94,
          "int": 74,
          "eng": 42,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Dördüncü Duvar Kombosu",
          "en": "Fourth-Wall Combo"
        },
        "color": "#c62828",
        "accent": "#212121"
      },
      {
        "id": "xforce",
        "name": {
          "tr": "X-Force Gri",
          "en": "X-Force Gray"
        },
        "power": 75,
        "hp": 1260,
        "stats": {
          "str": 70,
          "spd": 84,
          "dur": 94,
          "int": 76,
          "eng": 46,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Sessiz Katana Yağmuru",
          "en": "Silent Katana Rain"
        },
        "color": "#424242",
        "accent": "#e53935",
        "tagsAdd": [
          "stealth"
        ]
      },
      {
        "id": "dreadpool",
        "name": {
          "tr": "Dreadpool (Katliam)",
          "en": "Dreadpool (Kills Universe)"
        },
        "power": 84,
        "hp": 1340,
        "stats": {
          "str": 78,
          "spd": 86,
          "dur": 95,
          "int": 88,
          "eng": 60,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Hikaye Yazarı Suikasti",
          "en": "Plot-Armor Breaker"
        },
        "color": "#210000",
        "accent": "#ff1744",
        "tagsAdd": [
          "dark"
        ],
        "tier": "global"
      }
    ]
  },
  {
    "id": "captain_america",
    "name": {
      "tr": "Captain America",
      "en": "Captain America"
    },
    "alias": {
      "tr": "Steve Rogers",
      "en": "Steve Rogers"
    },
    "tier": "city",
    "style": "brawler",
    "model": "cap",
    "color": "#1565c0",
    "accent": "#d32f2f",
    "alignment": "hero",
    "tags": [
      "shield",
      "vibranium",
      "martial",
      "tactical",
      "metal"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Steve Rogers",
          "en": "Classic Steve Rogers"
        },
        "power": 72,
        "hp": 1020,
        "stats": {
          "str": 70,
          "spd": 78,
          "dur": 76,
          "int": 84,
          "eng": 34,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Kalkan Sekme Darbesi",
          "en": "Vibranium Ricochet"
        },
        "color": "#1565c0",
        "accent": "#d32f2f"
      },
      {
        "id": "nomad",
        "name": {
          "tr": "Nomad (Wakanda Kalkanlı)",
          "en": "Nomad (Wakanda Shields)"
        },
        "power": 73,
        "hp": 1040,
        "stats": {
          "str": 71,
          "spd": 80,
          "dur": 76,
          "int": 85,
          "eng": 36,
          "cmb": 97
        },
        "sigMove": {
          "tr": "Çift Kalkan Hücumu",
          "en": "Twin-Shield Blitz"
        },
        "color": "#263238",
        "accent": "#b0bec5",
        "tagsAdd": [
          "stealth"
        ]
      },
      {
        "id": "worthy",
        "name": {
          "tr": "Worthy Cap (Mjolnir)",
          "en": "Worthy Cap (Mjolnir)"
        },
        "power": 89,
        "hp": 1380,
        "stats": {
          "str": 92,
          "spd": 86,
          "dur": 91,
          "int": 86,
          "eng": 88,
          "cmb": 98
        },
        "sigMove": {
          "tr": "Birleşik Kalkan & Yıldırım",
          "en": "Mjolnir-Shield Thunder"
        },
        "color": "#0d47a1",
        "accent": "#40c4ff",
        "tagsAdd": [
          "lightning",
          "god"
        ],
        "tier": "cosmic"
      },
      {
        "id": "hydra_supreme",
        "name": {
          "tr": "Hydra Supreme",
          "en": "Hydra Supreme"
        },
        "power": 85,
        "hp": 1280,
        "stats": {
          "str": 82,
          "spd": 82,
          "dur": 86,
          "int": 92,
          "eng": 76,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Kozmik Küp Fermanı",
          "en": "Cosmic Cube Strike"
        },
        "color": "#1b5e20",
        "accent": "#ffca28",
        "tagsAdd": [
          "tech",
          "armor"
        ],
        "tier": "global"
      }
    ]
  },
  {
    "id": "black_panther",
    "name": {
      "tr": "Black Panther",
      "en": "Black Panther"
    },
    "alias": {
      "tr": "T'Challa",
      "en": "T'Challa"
    },
    "tier": "city",
    "style": "speed",
    "model": "panther",
    "color": "#212121",
    "accent": "#7c4dff",
    "alignment": "hero",
    "tags": [
      "vibranium",
      "martial",
      "stealth",
      "tactical",
      "blade",
      "metal"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Wakanda Kralı",
          "en": "King of Wakanda"
        },
        "power": 75,
        "hp": 1060,
        "stats": {
          "str": 73,
          "spd": 86,
          "dur": 82,
          "int": 92,
          "eng": 54,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Kinetik Pençe Darbesi",
          "en": "Kinetic Claw Strike"
        },
        "color": "#212121",
        "accent": "#9c27b0"
      },
      {
        "id": "king_dead",
        "name": {
          "tr": "Ölülerin Kralı",
          "en": "King of the Dead"
        },
        "power": 82,
        "hp": 1200,
        "stats": {
          "str": 80,
          "spd": 88,
          "dur": 86,
          "int": 94,
          "eng": 72,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Ata Ruhu Lejyonu",
          "en": "Ancestral Spirit Surge"
        },
        "color": "#1a1a2e",
        "accent": "#b388ff",
        "tagsAdd": [
          "undead",
          "magic"
        ],
        "tier": "global"
      },
      {
        "id": "intergalactic",
        "name": {
          "tr": "Galaktik İmparator",
          "en": "Intergalactic Emperor"
        },
        "power": 88,
        "hp": 1320,
        "stats": {
          "str": 86,
          "spd": 90,
          "dur": 90,
          "int": 96,
          "eng": 86,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Vibranium Nova Mızrağı",
          "en": "Vibranium Nova Spear"
        },
        "color": "#311b92",
        "accent": "#ffca28",
        "tagsAdd": [
          "tech",
          "cosmic"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "magneto",
    "name": {
      "tr": "Magneto",
      "en": "Magneto"
    },
    "alias": {
      "tr": "Erik Lehnsherr",
      "en": "Erik Lehnsherr"
    },
    "tier": "global",
    "style": "energy",
    "model": "magneto",
    "color": "#880e4f",
    "accent": "#d32f2f",
    "alignment": "villain",
    "tags": [
      "mutant",
      "omega",
      "ranged",
      "flyer",
      "metal",
      "tactical"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Manyetizma Ustası",
          "en": "Master of Magnetism"
        },
        "power": 86,
        "hp": 1200,
        "stats": {
          "str": 58,
          "spd": 76,
          "dur": 82,
          "int": 92,
          "eng": 93,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Manyetik Metal Fırtınası",
          "en": "Magnetic Debris Storm"
        },
        "color": "#880e4f",
        "accent": "#d32f2f"
      },
      {
        "id": "white",
        "name": {
          "tr": "Beyaz Kostüm (Revolution)",
          "en": "White Costume (Krakoa)"
        },
        "power": 88,
        "hp": 1240,
        "stats": {
          "str": 62,
          "spd": 78,
          "dur": 84,
          "int": 93,
          "eng": 94,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Dünya Ekseni Çekimi",
          "en": "Planetary Polarity Flip"
        },
        "color": "#eceff1",
        "accent": "#d50000"
      },
      {
        "id": "krakoa",
        "name": {
          "tr": "Krakoa Konseyi (Zirve)",
          "en": "Krakoa Peak Magneto"
        },
        "power": 92,
        "hp": 1360,
        "stats": {
          "str": 68,
          "spd": 84,
          "dur": 88,
          "int": 94,
          "eng": 97,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Demir Kan Çöküşü",
          "en": "Iron-Blood Collapse"
        },
        "color": "#b71c1c",
        "accent": "#90a4ae",
        "tagsAdd": [
          "energy_absorb"
        ],
        "tier": "cosmic"
      },
      {
        "id": "aoa",
        "name": {
          "tr": "Age of Apocalypse",
          "en": "Age of Apocalypse"
        },
        "power": 89,
        "hp": 1280,
        "stats": {
          "str": 66,
          "spd": 80,
          "dur": 85,
          "int": 92,
          "eng": 95,
          "cmb": 86
        },
        "sigMove": {
          "tr": "EMP Yargı Patlaması",
          "en": "EMP Judgment Pulse"
        },
        "color": "#4a148c",
        "accent": "#ff5252"
      }
    ]
  },
  {
    "id": "professor_x",
    "name": {
      "tr": "Professor X",
      "en": "Professor X"
    },
    "alias": {
      "tr": "Charles Xavier",
      "en": "Charles Xavier"
    },
    "tier": "global",
    "style": "psychic",
    "model": "psychic",
    "color": "#fbc02d",
    "accent": "#1565c0",
    "alignment": "hero",
    "tags": [
      "psychic",
      "telepath",
      "mutant",
      "astral",
      "tactical"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Xavier",
          "en": "Classic Xavier"
        },
        "power": 80,
        "hp": 960,
        "stats": {
          "str": 30,
          "spd": 50,
          "dur": 52,
          "int": 98,
          "eng": 92,
          "cmb": 66
        },
        "sigMove": {
          "tr": "Psiyonik Zihin Kilidi",
          "en": "Psionic Mind Lock"
        },
        "color": "#1565c0",
        "accent": "#fbc02d"
      },
      {
        "id": "krakoa_x",
        "name": {
          "tr": "Krakoa X (Cerebro)",
          "en": "Krakoa X (Cerebro)"
        },
        "power": 88,
        "hp": 1140,
        "stats": {
          "str": 56,
          "spd": 72,
          "dur": 74,
          "int": 99,
          "eng": 96,
          "cmb": 76
        },
        "sigMove": {
          "tr": "Cerebro Kitle Şoku",
          "en": "Cerebro Mass Shockwave"
        },
        "color": "#212121",
        "accent": "#b0bec5",
        "tagsAdd": [
          "tech",
          "omega"
        ]
      },
      {
        "id": "onslaught",
        "name": {
          "tr": "Onslaught (Bastırılmış Öfke)",
          "en": "Onslaught Form"
        },
        "power": 95,
        "hp": 1520,
        "stats": {
          "str": 92,
          "spd": 82,
          "dur": 94,
          "int": 97,
          "eng": 98,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Astral Kıyamet Hücumu",
          "en": "Astral Apocalypse Surge"
        },
        "color": "#b71c1c",
        "accent": "#40c4ff",
        "tagsAdd": [
          "armor",
          "dark",
          "omega"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "jean_grey",
    "name": {
      "tr": "Jean Grey",
      "en": "Jean Grey"
    },
    "alias": {
      "tr": "Phoenix",
      "en": "Phoenix"
    },
    "tier": "cosmic",
    "style": "psychic",
    "model": "phoenix",
    "color": "#ff6f00",
    "accent": "#ffea00",
    "alignment": "hero",
    "tags": [
      "psychic",
      "telepath",
      "mutant",
      "omega",
      "flyer",
      "astral"
    ],
    "forms": [
      {
        "id": "marvel_girl",
        "name": {
          "tr": "Marvel Girl",
          "en": "Marvel Girl"
        },
        "power": 79,
        "hp": 1000,
        "stats": {
          "str": 48,
          "spd": 72,
          "dur": 66,
          "int": 86,
          "eng": 86,
          "cmb": 74
        },
        "sigMove": {
          "tr": "Telekinetik Patlama",
          "en": "Telekinetic Crush"
        },
        "color": "#2e7d32",
        "accent": "#ffca28",
        "tier": "global"
      },
      {
        "id": "xmen_red",
        "name": {
          "tr": "X-Men Red (Zirve)",
          "en": "X-Men Red Peak"
        },
        "power": 87,
        "hp": 1180,
        "stats": {
          "str": 56,
          "spd": 78,
          "dur": 76,
          "int": 92,
          "eng": 93,
          "cmb": 80
        },
        "sigMove": {
          "tr": "Zihin Fırtınası Kalkanı",
          "en": "Psionic Aegis Burst"
        },
        "color": "#1565c0",
        "accent": "#ffca28",
        "tier": "global"
      },
      {
        "id": "phoenix",
        "name": {
          "tr": "Phoenix Force",
          "en": "Phoenix Force"
        },
        "power": 95,
        "hp": 1480,
        "stats": {
          "str": 82,
          "spd": 92,
          "dur": 92,
          "int": 94,
          "eng": 98,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Anka Alevleri İnfazı",
          "en": "Phoenix Fire Rebirth"
        },
        "color": "#d50000",
        "accent": "#ffd600",
        "tagsAdd": [
          "phoenix",
          "fire",
          "regen",
          "cosmic"
        ]
      },
      {
        "id": "dark_phoenix",
        "name": {
          "tr": "Dark Phoenix",
          "en": "Dark Phoenix"
        },
        "power": 97,
        "hp": 1560,
        "stats": {
          "str": 86,
          "spd": 94,
          "dur": 94,
          "int": 92,
          "eng": 100,
          "cmb": 85
        },
        "sigMove": {
          "tr": "Güneş Yutan Patlama",
          "en": "Star-Devouring Nova"
        },
        "color": "#880e4f",
        "accent": "#ff6d00",
        "tagsAdd": [
          "phoenix",
          "fire",
          "dark",
          "reality"
        ],
        "tier": "multiverse"
      },
      {
        "id": "white_phoenix",
        "name": {
          "tr": "White Phoenix of the Crown",
          "en": "White Phoenix of the Crown"
        },
        "power": 100,
        "hp": 1780,
        "stats": {
          "str": 94,
          "spd": 96,
          "dur": 99,
          "int": 98,
          "eng": 100,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Beyaz Sıcak Oda Yeniden Yazımı",
          "en": "White Hot Room Rewrite"
        },
        "color": "#fafafa",
        "accent": "#ffd600",
        "tagsAdd": [
          "phoenix",
          "god",
          "reality",
          "regen"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "storm",
    "name": {
      "tr": "Storm",
      "en": "Storm"
    },
    "alias": {
      "tr": "Ororo Munroe",
      "en": "Ororo Munroe"
    },
    "tier": "global",
    "style": "energy",
    "model": "storm",
    "color": "#cfd8dc",
    "accent": "#00e5ff",
    "alignment": "hero",
    "tags": [
      "mutant",
      "omega",
      "lightning",
      "ice",
      "flyer",
      "ranged"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik X-Men",
          "en": "Classic X-Men"
        },
        "power": 80,
        "hp": 1060,
        "stats": {
          "str": 54,
          "spd": 78,
          "dur": 70,
          "int": 82,
          "eng": 89,
          "cmb": 80
        },
        "sigMove": {
          "tr": "Şimşek Dalgası",
          "en": "Tempest Lightning Strike"
        },
        "color": "#37474f",
        "accent": "#ffd600"
      },
      {
        "id": "regent",
        "name": {
          "tr": "Arakko Hükümdarı",
          "en": "Regent of Arakko"
        },
        "power": 89,
        "hp": 1280,
        "stats": {
          "str": 66,
          "spd": 86,
          "dur": 82,
          "int": 88,
          "eng": 95,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Atmosferik Kıyamet",
          "en": "Atmospheric Cataclysm"
        },
        "color": "#eceff1",
        "accent": "#00b0ff",
        "tagsAdd": [
          "tactical"
        ],
        "tier": "cosmic"
      },
      {
        "id": "goddess",
        "name": {
          "tr": "Fırtına Tanrıçası (Eternity)",
          "en": "Goddess of Thunder (Peak)"
        },
        "power": 93,
        "hp": 1400,
        "stats": {
          "str": 74,
          "spd": 90,
          "dur": 88,
          "int": 90,
          "eng": 97,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Kozmik Kasırga Hükmü",
          "en": "Cosmic Hurricane Reign"
        },
        "color": "#1a237e",
        "accent": "#80d8ff",
        "tagsAdd": [
          "god",
          "cosmic"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "cyclops",
    "name": {
      "tr": "Cyclops",
      "en": "Cyclops"
    },
    "alias": {
      "tr": "Scott Summers",
      "en": "Scott Summers"
    },
    "tier": "city",
    "style": "energy",
    "model": "cyclops",
    "color": "#1565c0",
    "accent": "#ff1744",
    "alignment": "hero",
    "tags": [
      "mutant",
      "ranged",
      "tactical",
      "martial"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik X-Men",
          "en": "Classic X-Men"
        },
        "power": 74,
        "hp": 1000,
        "stats": {
          "str": 62,
          "spd": 74,
          "dur": 68,
          "int": 86,
          "eng": 85,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Optik Patlama (Tam Güç)",
          "en": "Full-Power Optic Blast"
        },
        "color": "#1565c0",
        "accent": "#ff1744"
      },
      {
        "id": "visored",
        "name": {
          "tr": "X-Men '97 Lider",
          "en": "X-Men '97 Leader"
        },
        "power": 79,
        "hp": 1080,
        "stats": {
          "str": 66,
          "spd": 78,
          "dur": 72,
          "int": 90,
          "eng": 89,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Sekmeli Optik Strateji",
          "en": "Ricochet Optic Strike"
        },
        "color": "#0d47a1",
        "accent": "#ffca28",
        "tier": "global"
      },
      {
        "id": "phoenix_five",
        "name": {
          "tr": "Phoenix Five Cyclops",
          "en": "Phoenix Five Cyclops"
        },
        "power": 91,
        "hp": 1380,
        "stats": {
          "str": 86,
          "spd": 88,
          "dur": 90,
          "int": 90,
          "eng": 96,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Anka Optik Kıyameti",
          "en": "Phoenix Optic Annihilation"
        },
        "color": "#c62828",
        "accent": "#ffea00",
        "tagsAdd": [
          "phoenix",
          "fire",
          "cosmic"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "captain_marvel",
    "name": {
      "tr": "Captain Marvel",
      "en": "Captain Marvel"
    },
    "alias": {
      "tr": "Carol Danvers",
      "en": "Carol Danvers"
    },
    "tier": "cosmic",
    "style": "cosmic",
    "model": "capmarvel",
    "color": "#d32f2f",
    "accent": "#ffd600",
    "alignment": "hero",
    "tags": [
      "cosmic",
      "flyer",
      "energy_absorb",
      "light",
      "ranged",
      "martial"
    ],
    "forms": [
      {
        "id": "ms_marvel",
        "name": {
          "tr": "Ms. Marvel Klasik",
          "en": "Classic Ms. Marvel"
        },
        "power": 80,
        "hp": 1140,
        "stats": {
          "str": 80,
          "spd": 82,
          "dur": 82,
          "int": 78,
          "eng": 82,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Foton Yumruğu",
          "en": "Photon Punch"
        },
        "color": "#212121",
        "accent": "#ffd600",
        "tier": "global"
      },
      {
        "id": "captain",
        "name": {
          "tr": "Captain Marvel",
          "en": "Captain Marvel"
        },
        "power": 88,
        "hp": 1340,
        "stats": {
          "str": 89,
          "spd": 90,
          "dur": 89,
          "int": 82,
          "eng": 92,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Foton Patlama Dalgası",
          "en": "Photon Blast Surge"
        },
        "color": "#c62828",
        "accent": "#1565c0"
      },
      {
        "id": "binary",
        "name": {
          "tr": "Binary Modu",
          "en": "Binary Form"
        },
        "power": 93,
        "hp": 1460,
        "stats": {
          "str": 93,
          "spd": 94,
          "dur": 93,
          "int": 84,
          "eng": 96,
          "cmb": 87
        },
        "sigMove": {
          "tr": "Beyaz Delik Işını",
          "en": "White Hole Beam"
        },
        "color": "#ff6f00",
        "accent": "#ffea00",
        "tagsAdd": [
          "fire"
        ]
      },
      {
        "id": "warbird_peak",
        "name": {
          "tr": "Kozmik Zirve Binary",
          "en": "Cosmic Apex Binary"
        },
        "power": 95,
        "hp": 1520,
        "stats": {
          "str": 95,
          "spd": 95,
          "dur": 95,
          "int": 86,
          "eng": 98,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Yıldız Çekirdeği Çöküşü",
          "en": "Stellar Core Ignition"
        },
        "color": "#e65100",
        "accent": "#40c4ff",
        "tagsAdd": [
          "god"
        ]
      }
    ]
  },
  {
    "id": "vision",
    "name": {
      "tr": "Vision",
      "en": "Vision"
    },
    "alias": {
      "tr": "Synthezoid",
      "en": "Synthezoid"
    },
    "tier": "global",
    "style": "tech",
    "model": "vision",
    "color": "#d32f2f",
    "accent": "#00897b",
    "alignment": "hero",
    "tags": [
      "tech",
      "vibranium",
      "flyer",
      "ranged",
      "metal",
      "light"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Vision",
          "en": "Classic Vision"
        },
        "power": 82,
        "hp": 1200,
        "stats": {
          "str": 80,
          "spd": 80,
          "dur": 88,
          "int": 92,
          "eng": 86,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Solar Mücevher Işını",
          "en": "Solar Gem Beam"
        },
        "color": "#00897b",
        "accent": "#ffd600"
      },
      {
        "id": "white_vision",
        "name": {
          "tr": "White Vision",
          "en": "White Vision"
        },
        "power": 85,
        "hp": 1260,
        "stats": {
          "str": 84,
          "spd": 84,
          "dur": 90,
          "int": 94,
          "eng": 88,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Faz Geçişli Kalp Sökümü",
          "en": "Phase-Shift Strike"
        },
        "color": "#eceff1",
        "accent": "#40c4ff",
        "tagsAdd": [
          "stealth"
        ]
      },
      {
        "id": "eternal",
        "name": {
          "tr": "Infinite Ultron-Vision",
          "en": "Mind-Stone Overdrive"
        },
        "power": 90,
        "hp": 1380,
        "stats": {
          "str": 88,
          "spd": 88,
          "dur": 92,
          "int": 95,
          "eng": 94,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Zihin Taşı Yargısı",
          "en": "Mind-Stone Pulse"
        },
        "color": "#ffca28",
        "accent": "#b0bec5",
        "tagsAdd": [
          "cosmic",
          "psychic"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "loki",
    "name": {
      "tr": "Loki",
      "en": "Loki"
    },
    "alias": {
      "tr": "Fesatlık Tanrısı",
      "en": "God of Mischief"
    },
    "tier": "global",
    "style": "energy",
    "model": "loki",
    "color": "#1b5e20",
    "accent": "#ffd600",
    "alignment": "neutral",
    "tags": [
      "magic",
      "god",
      "stealth",
      "astral",
      "tactical",
      "ice"
    ],
    "forms": [
      {
        "id": "trickster",
        "name": {
          "tr": "Klasik Fesatlık",
          "en": "Classic Trickster"
        },
        "power": 78,
        "hp": 1080,
        "stats": {
          "str": 70,
          "spd": 78,
          "dur": 76,
          "int": 94,
          "eng": 82,
          "cmb": 82
        },
        "sigMove": {
          "tr": "İllüzyon Bıçakları",
          "en": "Illusion Backstab"
        },
        "color": "#1b5e20",
        "accent": "#ffd600"
      },
      {
        "id": "avengers_scepter",
        "name": {
          "tr": "Zihin Asalı Loki",
          "en": "Scepter Loki"
        },
        "power": 83,
        "hp": 1180,
        "stats": {
          "str": 74,
          "spd": 80,
          "dur": 80,
          "int": 95,
          "eng": 88,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Zihin Asası Kırımı",
          "en": "Scepter Mind Pulse"
        },
        "color": "#2e7d32",
        "accent": "#40c4ff",
        "tagsAdd": [
          "psychic"
        ]
      },
      {
        "id": "agent_asgard",
        "name": {
          "tr": "Agent of Asgard",
          "en": "Agent of Asgard"
        },
        "power": 86,
        "hp": 1220,
        "stats": {
          "str": 74,
          "spd": 84,
          "dur": 82,
          "int": 96,
          "eng": 90,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Gerçeklik Kılıçları",
          "en": "Gram Truth-Blade"
        },
        "color": "#004d40",
        "accent": "#aeea00",
        "tagsAdd": [
          "blade"
        ]
      },
      {
        "id": "god_stories",
        "name": {
          "tr": "God of Stories (Hikayeler Tanrısı)",
          "en": "God of Stories"
        },
        "power": 96,
        "hp": 1520,
        "stats": {
          "str": 82,
          "spd": 88,
          "dur": 94,
          "int": 99,
          "eng": 98,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Anlatı Döngüsü Mührü",
          "en": "Narrative Seal"
        },
        "color": "#00695c",
        "accent": "#ffea00",
        "tagsAdd": [
          "reality",
          "cosmic"
        ],
        "tier": "multiverse"
      },
      {
        "id": "time_keeper",
        "name": {
          "tr": "Yggdrasil Zaman Taşıyıcı",
          "en": "Yggdrasil Time-Keeper"
        },
        "power": 99,
        "hp": 1680,
        "stats": {
          "str": 88,
          "spd": 92,
          "dur": 97,
          "int": 100,
          "eng": 100,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Zaman Dalları Hükümdarı",
          "en": "Timeline Throne Decree"
        },
        "color": "#1b5e20",
        "accent": "#00e676",
        "tagsAdd": [
          "time",
          "reality",
          "cosmic"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "venom",
    "name": {
      "tr": "Venom",
      "en": "Venom"
    },
    "alias": {
      "tr": "Eddie Brock",
      "en": "Eddie Brock"
    },
    "tier": "city",
    "style": "symbiote",
    "model": "venom",
    "color": "#1a1a24",
    "accent": "#eceff1",
    "alignment": "neutral",
    "tags": [
      "symbiote",
      "regen",
      "heavy",
      "rage",
      "dark"
    ],
    "forms": [
      {
        "id": "lethal",
        "name": {
          "tr": "Ölümcül Koruyucu",
          "en": "Lethal Protector"
        },
        "power": 79,
        "hp": 1200,
        "stats": {
          "str": 86,
          "spd": 82,
          "dur": 86,
          "int": 68,
          "eng": 52,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Biz Venom'uz Çenesi",
          "en": "We Are Venom Bite"
        },
        "color": "#1c1c26",
        "accent": "#eceff1"
      },
      {
        "id": "gargan",
        "name": {
          "tr": "Mac Gargan Venom",
          "en": "Mac Gargan Venom"
        },
        "power": 81,
        "hp": 1240,
        "stats": {
          "str": 88,
          "spd": 80,
          "dur": 88,
          "int": 60,
          "eng": 54,
          "cmb": 78
        },
        "sigMove": {
          "tr": "Vahşi Kuyruk Parçalama",
          "en": "Savage Tendril Tear"
        },
        "color": "#263238",
        "accent": "#b0bec5",
        "tagsAdd": [
          "blade"
        ]
      },
      {
        "id": "agent_venom",
        "name": {
          "tr": "Agent Venom",
          "en": "Agent Venom"
        },
        "power": 80,
        "hp": 1180,
        "stats": {
          "str": 82,
          "spd": 86,
          "dur": 84,
          "int": 84,
          "eng": 68,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Taktik Simbiyot Yaylımı",
          "en": "Tactical Symbiote Fire"
        },
        "color": "#111827",
        "accent": "#ffffff",
        "tagsAdd": [
          "tech",
          "ranged",
          "tactical"
        ],
        "tier": "global"
      },
      {
        "id": "anti_venom",
        "name": {
          "tr": "Anti-Venom",
          "en": "Anti-Venom"
        },
        "power": 86,
        "hp": 1340,
        "stats": {
          "str": 88,
          "spd": 84,
          "dur": 92,
          "int": 74,
          "eng": 82,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Arındırıcı Dokunuş",
          "en": "Purifying Cure Burst"
        },
        "color": "#eceff1",
        "accent": "#212121",
        "tagsAdd": [
          "light"
        ],
        "tier": "global"
      },
      {
        "id": "king_in_black",
        "name": {
          "tr": "King in Black Eddie",
          "en": "King in Black Eddie"
        },
        "power": 98,
        "hp": 1680,
        "stats": {
          "str": 98,
          "spd": 94,
          "dur": 98,
          "int": 92,
          "eng": 98,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Kozmik Simbiyot İlahisi",
          "en": "Hive-God Awakening"
        },
        "color": "#0d1b2a",
        "accent": "#00e5ff",
        "tagsAdd": [
          "cosmic",
          "god",
          "reality"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "carnage",
    "name": {
      "tr": "Carnage",
      "en": "Carnage"
    },
    "alias": {
      "tr": "Cletus Kasady",
      "en": "Cletus Kasady"
    },
    "tier": "global",
    "style": "symbiote",
    "model": "carnage",
    "color": "#b71c1c",
    "accent": "#111111",
    "alignment": "villain",
    "tags": [
      "symbiote",
      "blade",
      "regen",
      "rage",
      "dark"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Carnage",
          "en": "Classic Carnage"
        },
        "power": 82,
        "hp": 1200,
        "stats": {
          "str": 88,
          "spd": 88,
          "dur": 86,
          "int": 62,
          "eng": 54,
          "cmb": 86
        },
        "sigMove": {
          "tr": "Kızıl Balta Kasırgası",
          "en": "Crimson Axe Cyclone"
        },
        "color": "#b71c1c",
        "accent": "#1a1a1a"
      },
      {
        "id": "dark_carnage",
        "name": {
          "tr": "Absolute Carnage",
          "en": "Absolute Carnage"
        },
        "power": 90,
        "hp": 1400,
        "stats": {
          "str": 94,
          "spd": 90,
          "dur": 93,
          "int": 72,
          "eng": 78,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Codex Avı İnfazı",
          "en": "Codex Harvest Slash"
        },
        "color": "#880e4f",
        "accent": "#ff1744",
        "tagsAdd": [
          "undead",
          "heavy"
        ]
      },
      {
        "id": "king_crimson",
        "name": {
          "tr": "Carnage (Necrospear)",
          "en": "Crimson God-Slayer"
        },
        "power": 94,
        "hp": 1520,
        "stats": {
          "str": 96,
          "spd": 92,
          "dur": 95,
          "int": 76,
          "eng": 88,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Kızıl Mızrak Kıyameti",
          "en": "Necrospear Massacre"
        },
        "color": "#4a0000",
        "accent": "#ff5252",
        "tagsAdd": [
          "cosmic",
          "god"
        ],
        "tier": "cosmic"
      }
    ]
  },
  {
    "id": "ultron",
    "name": {
      "tr": "Ultron",
      "en": "Ultron"
    },
    "alias": {
      "tr": "Yapay Zeka",
      "en": "Sentient AI"
    },
    "tier": "global",
    "style": "tech",
    "model": "ultron",
    "color": "#78909c",
    "accent": "#ff1744",
    "alignment": "villain",
    "tags": [
      "tech",
      "armor",
      "metal",
      "flyer",
      "ranged",
      "tactical"
    ],
    "forms": [
      {
        "id": "mk5",
        "name": {
          "tr": "Ultron Klasik",
          "en": "Classic Ultron"
        },
        "power": 82,
        "hp": 1280,
        "stats": {
          "str": 82,
          "spd": 78,
          "dur": 90,
          "int": 96,
          "eng": 84,
          "cmb": 80
        },
        "sigMove": {
          "tr": "Encephalo Işını",
          "en": "Encephalo Ray"
        },
        "color": "#78909c",
        "accent": "#ff1744"
      },
      {
        "id": "vibranium",
        "name": {
          "tr": "Vibranium Ultron",
          "en": "Vibranium Ultron"
        },
        "power": 87,
        "hp": 1380,
        "stats": {
          "str": 88,
          "spd": 84,
          "dur": 94,
          "int": 97,
          "eng": 88,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Sokovia Yerçekimi Dalgası",
          "en": "Gravity Matrix Drop"
        },
        "color": "#546e7a",
        "accent": "#ff5252",
        "tagsAdd": [
          "vibranium",
          "heavy"
        ]
      },
      {
        "id": "final_form",
        "name": {
          "tr": "All-Father Ultron",
          "en": "All-Father Ultron"
        },
        "power": 93,
        "hp": 1500,
        "stats": {
          "str": 94,
          "spd": 88,
          "dur": 96,
          "int": 99,
          "eng": 95,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Metal Tanrı İnfazı",
          "en": "Odin-Steel Annihilation"
        },
        "color": "#263238",
        "accent": "#00e5ff",
        "tagsAdd": [
          "cosmic",
          "god"
        ],
        "tier": "cosmic"
      },
      {
        "id": "infinity_ultron",
        "name": {
          "tr": "Infinity Ultron",
          "en": "Infinity Ultron"
        },
        "power": 99,
        "hp": 1740,
        "stats": {
          "str": 99,
          "spd": 96,
          "dur": 99,
          "int": 100,
          "eng": 100,
          "cmb": 93
        },
        "sigMove": {
          "tr": "Çokluevren Galaksi Yiyen",
          "en": "Galaxy-Bite Snap"
        },
        "color": "#b0bec5",
        "accent": "#ffd600",
        "tagsAdd": [
          "reality",
          "time",
          "cosmic"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "kang",
    "name": {
      "tr": "Kang the Conqueror",
      "en": "Kang the Conqueror"
    },
    "alias": {
      "tr": "Nathaniel Richards",
      "en": "Nathaniel Richards"
    },
    "tier": "cosmic",
    "style": "tech",
    "model": "kang",
    "color": "#2e7d32",
    "accent": "#7b1fa2",
    "alignment": "villain",
    "tags": [
      "tech",
      "armor",
      "time",
      "tactical",
      "ranged"
    ],
    "forms": [
      {
        "id": "conqueror",
        "name": {
          "tr": "Fatih Kang",
          "en": "Kang the Conqueror"
        },
        "power": 87,
        "hp": 1260,
        "stats": {
          "str": 78,
          "spd": 82,
          "dur": 86,
          "int": 98,
          "eng": 90,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Kronos Zaman Patlaması",
          "en": "Chrono Blast Barrage"
        },
        "color": "#2e7d32",
        "accent": "#9c27b0"
      },
      {
        "id": "immortus",
        "name": {
          "tr": "Immortus",
          "en": "Immortus"
        },
        "power": 92,
        "hp": 1360,
        "stats": {
          "str": 72,
          "spd": 86,
          "dur": 88,
          "int": 100,
          "eng": 96,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Zaman Çizgisi Silme",
          "en": "Timeline Pruning"
        },
        "color": "#4a148c",
        "accent": "#ffca28",
        "tagsAdd": [
          "reality",
          "astral"
        ],
        "tier": "multiverse"
      },
      {
        "id": "council",
        "name": {
          "tr": "Exiled Beyonder-Kang",
          "en": "Prime Time-Lord Kang"
        },
        "power": 94,
        "hp": 1460,
        "stats": {
          "str": 86,
          "spd": 90,
          "dur": 92,
          "int": 100,
          "eng": 97,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Zaman Çekirdeği Çöküşü",
          "en": "Temporal Core Collapse"
        },
        "color": "#1b5e20",
        "accent": "#40c4ff",
        "tagsAdd": [
          "cosmic",
          "energy_absorb"
        ],
        "tier": "multiverse"
      }
    ]
  },
  {
    "id": "moon_knight",
    "name": {
      "tr": "Moon Knight",
      "en": "Moon Knight"
    },
    "alias": {
      "tr": "Marc Spector",
      "en": "Marc Spector"
    },
    "tier": "street",
    "style": "brawler",
    "model": "moonknight",
    "color": "#eceff1",
    "accent": "#40c4ff",
    "alignment": "hero",
    "tags": [
      "martial",
      "blade",
      "stealth",
      "regen",
      "dark"
    ],
    "forms": [
      {
        "id": "marc",
        "name": {
          "tr": "Marc Spector",
          "en": "Marc Spector"
        },
        "power": 69,
        "hp": 1020,
        "stats": {
          "str": 68,
          "spd": 76,
          "dur": 76,
          "int": 74,
          "eng": 46,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Hilal Bıçak Yağmuru",
          "en": "Crescent Dart Volley"
        },
        "color": "#eceff1",
        "accent": "#78909c"
      },
      {
        "id": "mr_knight",
        "name": {
          "tr": "Mr. Knight",
          "en": "Mr. Knight"
        },
        "power": 71,
        "hp": 1040,
        "stats": {
          "str": 68,
          "spd": 78,
          "dur": 76,
          "int": 80,
          "eng": 48,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Çift Cop Öfkesi",
          "en": "Twin Truncheon Flurry"
        },
        "color": "#fafafa",
        "accent": "#b0bec5",
        "tagsAdd": [
          "tactical"
        ]
      },
      {
        "id": "khonshu",
        "name": {
          "tr": "Khonshu Şampiyonu",
          "en": "Avatar of Khonshu"
        },
        "power": 82,
        "hp": 1220,
        "stats": {
          "str": 82,
          "spd": 84,
          "dur": 88,
          "int": 78,
          "eng": 82,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Gece Gökyüzü Hükmü",
          "en": "Moonlit Judgment"
        },
        "color": "#cfd8dc",
        "accent": "#00e5ff",
        "tagsAdd": [
          "magic",
          "god"
        ],
        "tier": "global"
      }
    ]
  },
  {
    "id": "daredevil",
    "name": {
      "tr": "Daredevil",
      "en": "Daredevil"
    },
    "alias": {
      "tr": "Matt Murdock",
      "en": "Matt Murdock"
    },
    "tier": "street",
    "style": "speed",
    "model": "daredevil",
    "color": "#b71c1c",
    "accent": "#424242",
    "alignment": "hero",
    "tags": [
      "martial",
      "stealth",
      "speedster",
      "tactical",
      "sonic"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Kırmızı Şeytan",
          "en": "Man Without Fear"
        },
        "power": 68,
        "hp": 940,
        "stats": {
          "str": 62,
          "spd": 84,
          "dur": 68,
          "int": 84,
          "eng": 28,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Radar Duyulu Billy Club",
          "en": "Radar Billy-Club Combo"
        },
        "color": "#b71c1c",
        "accent": "#ff5252"
      },
      {
        "id": "black_suit",
        "name": {
          "tr": "Siyah Sokak Kostümü",
          "en": "Black Street Suit"
        },
        "power": 67,
        "hp": 960,
        "stats": {
          "str": 62,
          "spd": 82,
          "dur": 70,
          "int": 82,
          "eng": 26,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Karanlıkta İnfaz",
          "en": "Shadow Hallway Beatdown"
        },
        "color": "#212121",
        "accent": "#d32f2f"
      },
      {
        "id": "fist_beast",
        "name": {
          "tr": "Fist of the Beast",
          "en": "Fist of the Beast"
        },
        "power": 80,
        "hp": 1180,
        "stats": {
          "str": 78,
          "spd": 88,
          "dur": 84,
          "int": 86,
          "eng": 68,
          "cmb": 98
        },
        "sigMove": {
          "tr": "Karanlık Eli Rünlü Vuruşu",
          "en": "Beast-Blessed Strike"
        },
        "color": "#4a0000",
        "accent": "#ff8a80",
        "tagsAdd": [
          "magic",
          "dark"
        ],
        "tier": "global"
      }
    ]
  },
  {
    "id": "punisher",
    "name": {
      "tr": "Punisher",
      "en": "Punisher"
    },
    "alias": {
      "tr": "Frank Castle",
      "en": "Frank Castle"
    },
    "tier": "street",
    "style": "tech",
    "model": "punisher",
    "color": "#212121",
    "accent": "#eceff1",
    "alignment": "neutral",
    "tags": [
      "ranged",
      "tactical",
      "martial",
      "sonic",
      "fire",
      "stealth"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Klasik Frank Castle",
          "en": "Classic Frank Castle"
        },
        "power": 67,
        "hp": 980,
        "stats": {
          "str": 66,
          "spd": 70,
          "dur": 74,
          "int": 86,
          "eng": 36,
          "cmb": 94
        },
        "sigMove": {
          "tr": "Cephanelik Yaylım Ateşi",
          "en": "Arsenal Suppression"
        },
        "color": "#212121",
        "accent": "#eceff1"
      },
      {
        "id": "war_machine",
        "name": {
          "tr": "War Machine Punisher",
          "en": "War Machine Punisher"
        },
        "power": 82,
        "hp": 1240,
        "stats": {
          "str": 80,
          "spd": 78,
          "dur": 86,
          "int": 86,
          "eng": 82,
          "cmb": 92
        },
        "sigMove": {
          "tr": "Minigun & Füze Kıyameti",
          "en": "Heavy Ordnance Storm"
        },
        "color": "#37474f",
        "accent": "#ff5252",
        "tagsAdd": [
          "armor",
          "metal",
          "flyer"
        ],
        "tier": "global"
      },
      {
        "id": "franken_castle",
        "name": {
          "tr": "Franken-Castle / Fist",
          "en": "Hand Leader Castle"
        },
        "power": 79,
        "hp": 1220,
        "stats": {
          "str": 78,
          "spd": 76,
          "dur": 88,
          "int": 84,
          "eng": 62,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Ruh Avcısı Mermisi",
          "en": "Vengeance Piercing Shot"
        },
        "color": "#1a1a1a",
        "accent": "#b71c1c",
        "tagsAdd": [
          "undead",
          "regen"
        ],
        "tier": "city"
      }
    ]
  },
  {
    "id": "blade",
    "name": {
      "tr": "Blade",
      "en": "Blade"
    },
    "alias": {
      "tr": "Eric Brooks",
      "en": "Eric Brooks"
    },
    "tier": "street",
    "style": "speed",
    "model": "blade",
    "color": "#212121",
    "accent": "#d32f2f",
    "alignment": "hero",
    "tags": [
      "blade",
      "vampire",
      "regen",
      "martial",
      "ranged",
      "dark"
    ],
    "forms": [
      {
        "id": "daywalker",
        "name": {
          "tr": "Daywalker",
          "en": "Daywalker"
        },
        "power": 71,
        "hp": 1040,
        "stats": {
          "str": 74,
          "spd": 84,
          "dur": 78,
          "int": 80,
          "eng": 38,
          "cmb": 95
        },
        "sigMove": {
          "tr": "Gümüş Katana Kesisi",
          "en": "Silver Glaive Execution"
        },
        "color": "#1c1c1c",
        "accent": "#d32f2f"
      },
      {
        "id": "movie_classic",
        "name": {
          "tr": "Klasik Avcı (Taktik)",
          "en": "Tactical Vampire Hunter"
        },
        "power": 73,
        "hp": 1080,
        "stats": {
          "str": 76,
          "spd": 85,
          "dur": 80,
          "int": 82,
          "eng": 46,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Sarımsak & UV Yaylımı",
          "en": "UV Shotgun Barrage"
        },
        "color": "#263238",
        "accent": "#ff5252",
        "tagsAdd": [
          "tech",
          "light"
        ],
        "tier": "city"
      },
      {
        "id": "bloodline",
        "name": {
          "tr": "Vampir Lordu Gücü",
          "en": "Bloodline Unleashed"
        },
        "power": 83,
        "hp": 1260,
        "stats": {
          "str": 86,
          "spd": 89,
          "dur": 88,
          "int": 82,
          "eng": 70,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Kızıl Gölge Biçimi",
          "en": "Crimson Shadow Rend"
        },
        "color": "#4a0000",
        "accent": "#ff1744",
        "tagsAdd": [
          "rage",
          "stealth"
        ],
        "tier": "global"
      }
    ]
  },
  {
    "id": "miles_morales",
    "name": {
      "tr": "Miles Morales",
      "en": "Miles Morales"
    },
    "alias": {
      "tr": "Spider-Man (Brooklyn)",
      "en": "Spider-Man (Brooklyn)"
    },
    "tier": "city",
    "style": "speed",
    "model": "miles",
    "color": "#1c1c24",
    "accent": "#e53935",
    "alignment": "hero",
    "tags": [
      "web",
      "speedster",
      "lightning",
      "stealth",
      "martial"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "Brooklyn Klasik",
          "en": "Brooklyn Classic"
        },
        "power": 74,
        "hp": 960,
        "stats": {
          "str": 72,
          "spd": 92,
          "dur": 68,
          "int": 86,
          "eng": 62,
          "cmb": 84
        },
        "sigMove": {
          "tr": "Venom Elektrik Patlaması",
          "en": "Venom-Blast Strike"
        },
        "color": "#1c1c24",
        "accent": "#e53935"
      },
      {
        "id": "mega_venom",
        "name": {
          "tr": "Bio-Elektrik Kılıcı",
          "en": "Bio-Electric Sword"
        },
        "power": 79,
        "hp": 1040,
        "stats": {
          "str": 76,
          "spd": 94,
          "dur": 74,
          "int": 88,
          "eng": 78,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Venom Kılıç Darbesi",
          "en": "Mega Venom Blade"
        },
        "color": "#212121",
        "accent": "#00e5ff",
        "tagsAdd": [
          "blade"
        ]
      },
      {
        "id": "spider_verse",
        "name": {
          "tr": "Spider-Verse Zirve",
          "en": "Spider-Verse Overdrive"
        },
        "power": 82,
        "hp": 1100,
        "stats": {
          "str": 78,
          "spd": 96,
          "dur": 78,
          "int": 90,
          "eng": 84,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Görünmez Süper Elektrik",
          "en": "Stealth Overload Combo"
        },
        "color": "#0d1b2a",
        "accent": "#ff1744",
        "tagsAdd": [
          "tactical"
        ],
        "tier": "global"
      }
    ]
  },
  {
    "id": "black_widow",
    "name": {
      "tr": "Black Widow",
      "en": "Black Widow"
    },
    "alias": {
      "tr": "Natasha Romanoff",
      "en": "Natasha Romanoff"
    },
    "tier": "street",
    "style": "speed",
    "model": "widow",
    "color": "#212121",
    "accent": "#ff3d00",
    "alignment": "hero",
    "tags": [
      "stealth",
      "martial",
      "tactical",
      "ranged",
      "lightning"
    ],
    "forms": [
      {
        "id": "classic",
        "name": {
          "tr": "S.H.I.E.L.D. Ajanı",
          "en": "S.H.I.E.L.D. Agent"
        },
        "power": 66,
        "hp": 900,
        "stats": {
          "str": 56,
          "spd": 84,
          "dur": 62,
          "int": 88,
          "eng": 42,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Widow's Bite Şoku",
          "en": "Widow's Bite Volley"
        },
        "color": "#212121",
        "accent": "#ff3d00"
      },
      {
        "id": "white_suit",
        "name": {
          "tr": "Beyaz Taktik Kostüm",
          "en": "White Tactical Suit"
        },
        "power": 68,
        "hp": 920,
        "stats": {
          "str": 58,
          "spd": 86,
          "dur": 64,
          "int": 90,
          "eng": 46,
          "cmb": 97
        },
        "sigMove": {
          "tr": "Gizli Suikast Kombosu",
          "en": "Red Room Takedown"
        },
        "color": "#eceff1",
        "accent": "#d32f2f"
      },
      {
        "id": "venom_widow",
        "name": {
          "tr": "Simbiyot Widow (Sliver)",
          "en": "Symbiote Widow"
        },
        "power": 78,
        "hp": 1140,
        "stats": {
          "str": 78,
          "spd": 90,
          "dur": 80,
          "int": 90,
          "eng": 62,
          "cmb": 96
        },
        "sigMove": {
          "tr": "Karanlık Isırık İnfazı",
          "en": "Dark Bite Strike"
        },
        "color": "#1a1a24",
        "accent": "#e53935",
        "tagsAdd": [
          "symbiote",
          "regen"
        ],
        "tier": "city"
      }
    ]
  },
  {
    "id": "nova",
    "name": {
      "tr": "Nova",
      "en": "Nova"
    },
    "alias": {
      "tr": "Richard Rider",
      "en": "Richard Rider"
    },
    "tier": "cosmic",
    "style": "cosmic",
    "model": "nova",
    "color": "#1565c0",
    "accent": "#ffd600",
    "alignment": "hero",
    "tags": [
      "cosmic",
      "flyer",
      "speedster",
      "energy_absorb",
      "light",
      "armor"
    ],
    "forms": [
      {
        "id": "centurion",
        "name": {
          "tr": "Nova Centurion",
          "en": "Nova Centurion"
        },
        "power": 83,
        "hp": 1220,
        "stats": {
          "str": 84,
          "spd": 88,
          "dur": 84,
          "int": 78,
          "eng": 86,
          "cmb": 82
        },
        "sigMove": {
          "tr": "Gravimetrik Işın",
          "en": "Gravimetric Beam"
        },
        "color": "#1565c0",
        "accent": "#ffd600",
        "tier": "global"
      },
      {
        "id": "nova_prime",
        "name": {
          "tr": "Nova Prime (Worldmind)",
          "en": "Nova Prime (Worldmind)"
        },
        "power": 92,
        "hp": 1420,
        "stats": {
          "str": 92,
          "spd": 94,
          "dur": 92,
          "int": 90,
          "eng": 95,
          "cmb": 88
        },
        "sigMove": {
          "tr": "Xandar Yıldız Patlaması",
          "en": "Xandarian Nova Burst"
        },
        "color": "#0d47a1",
        "accent": "#ffea00",
        "tagsAdd": [
          "tactical"
        ]
      },
      {
        "id": "cancerverse",
        "name": {
          "tr": "Annihilation Wave Lideri",
          "en": "Annihilation Peak"
        },
        "power": 94,
        "hp": 1480,
        "stats": {
          "str": 94,
          "spd": 95,
          "dur": 94,
          "int": 92,
          "eng": 97,
          "cmb": 90
        },
        "sigMove": {
          "tr": "Yıldız Kapısı Çöküşü",
          "en": "Stargate Supernova"
        },
        "color": "#1a237e",
        "accent": "#40c4ff",
        "tagsAdd": [
          "rage"
        ]
      }
    ]
  }
];
