/* Marvel Güç Simülatörü v2.1 - 8 Arena, 12 Derbi, 16 Counter Kuralı */
window.MGS = window.MGS || {};
window.MGS.ARENAS = [
  {
    "id": "manhattan",
    "name": {
      "tr": "Manhattan Çatıları",
      "en": "Manhattan Rooftops"
    },
    "desc": {
      "tr": "Ağ salanlar, sokak dövüşçüleri ve hızlı karakterler +%8 hız ve +%6 kaçınma kazanır.",
      "en": "Web-slingers, street brawlers and agile fighters gain +8% speed & +6% evasion."
    },
    "bg": [
      "#0f172a",
      "#1e293b",
      "#b91c1c"
    ],
    "accent": "#facc15",
    "skyline": "city",
    "bonusTags": [
      "web",
      "speedster",
      "martial",
      "stealth"
    ],
    "statBonus": {
      "spd": 8,
      "cmb": 6
    }
  },
  {
    "id": "latveria",
    "name": {
      "tr": "Latveria — Doomstadt Kalesi",
      "en": "Latveria — Castle Doomstadt"
    },
    "desc": {
      "tr": "Büyü ve teknoloji ustaları +%10 enerji, Doctor Doom ekstra +%6 savunma kazanır.",
      "en": "Magic & tech masters gain +10% energy; Doctor Doom gains +6% defense."
    },
    "bg": [
      "#064e3b",
      "#0f2e24",
      "#1f2937"
    ],
    "accent": "#34d399",
    "skyline": "castle",
    "bonusTags": [
      "magic",
      "tech",
      "armor",
      "metal"
    ],
    "statBonus": {
      "eng": 10,
      "dur": 5
    }
  },
  {
    "id": "battleworld",
    "name": {
      "tr": "Battleworld Arenası",
      "en": "Battleworld Arena"
    },
    "desc": {
      "tr": "Çokluevren ve kozmik karakterlerin hasarı +%10 artar; kritik şansı yükselir.",
      "en": "Multiversal and cosmic fighters gain +10% damage & higher crit rate."
    },
    "bg": [
      "#312e81",
      "#1e1b4b",
      "#581c87"
    ],
    "accent": "#fde047",
    "skyline": "cosmic",
    "bonusTags": [
      "cosmic",
      "reality",
      "god",
      "time"
    ],
    "statBonus": {
      "str": 8,
      "eng": 8
    }
  },
  {
    "id": "klyntar",
    "name": {
      "tr": "Klyntar — Simbiyot Gezegeni",
      "en": "Klyntar — Symbiote Planet"
    },
    "desc": {
      "tr": "Simbiyot ve karanlık güçler +%12 yenilenme & güç alır; ateş/sonik zayıflığı yarılanır.",
      "en": "Symbiote & dark fighters gain +12% power/regen; fire/sonic weakness halved."
    },
    "bg": [
      "#18080c",
      "#2d0b14",
      "#09090b"
    ],
    "accent": "#ff1744",
    "skyline": "hive",
    "bonusTags": [
      "symbiote",
      "dark",
      "regen",
      "shadow"
    ],
    "statBonus": {
      "str": 9,
      "dur": 8
    }
  },
  {
    "id": "asgard",
    "name": {
      "tr": "Asgard — Bifröst Köprüsü",
      "en": "Asgard — Bifrost Bridge"
    },
    "desc": {
      "tr": "Tanrısal ve yıldırım kullanıcıları +%10 güç ve +%8 dayanıklılık kazanır.",
      "en": "Gods and lightning wielders gain +10% power & +8% durability."
    },
    "bg": [
      "#0c4a6e",
      "#1e3a8a",
      "#92400e"
    ],
    "accent": "#38bdf8",
    "skyline": "bifrost",
    "bonusTags": [
      "god",
      "lightning",
      "magic",
      "blade"
    ],
    "statBonus": {
      "str": 7,
      "eng": 10
    }
  },
  {
    "id": "krakoa",
    "name": {
      "tr": "Krakoa / Xavier Okulu",
      "en": "Krakoa / Xavier Institute"
    },
    "desc": {
      "tr": "Mutant ve telepatlar +%10 zihin/enerji ve +%6 kombo hassasiyeti kazanır.",
      "en": "Mutants & telepaths gain +10% energy/mind & +6% combo precision."
    },
    "bg": [
      "#065f46",
      "#047857",
      "#1e3a5f"
    ],
    "accent": "#fbbf24",
    "skyline": "island",
    "bonusTags": [
      "mutant",
      "psychic",
      "telepath",
      "omega"
    ],
    "statBonus": {
      "eng": 10,
      "int": 8
    }
  },
  {
    "id": "wakanda",
    "name": {
      "tr": "Wakanda — Birnin Zana",
      "en": "Wakanda — Birnin Zana"
    },
    "desc": {
      "tr": "Vibranium ve taktiksel savaşçılar +%9 savunma ve +%6 hız bonusu alır.",
      "en": "Vibranium & tactical warriors gain +9% defense & +6% speed."
    },
    "bg": [
      "#2e1065",
      "#4c1d95",
      "#0f172a"
    ],
    "accent": "#c084fc",
    "skyline": "wakanda",
    "bonusTags": [
      "vibranium",
      "tech",
      "tactical",
      "shield"
    ],
    "statBonus": {
      "dur": 9,
      "spd": 6
    }
  },
  {
    "id": "sakaar",
    "name": {
      "tr": "Sakaar Gladyatör Arenası",
      "en": "Sakaar Gladiator Arena"
    },
    "desc": {
      "tr": "Saf yakın dövüş, öfke ve gama savaşçıları +%12 fiziksel hasar kazanır!",
      "en": "Pure brawlers, rage and gamma beasts gain +12% physical damage!"
    },
    "bg": [
      "#7c2d12",
      "#9a3412",
      "#1c1917"
    ],
    "accent": "#fb923c",
    "skyline": "arena",
    "bonusTags": [
      "gamma",
      "rage",
      "heavy",
      "blade"
    ],
    "statBonus": {
      "str": 12,
      "dur": 6
    }
  }
];
window.MGS.DERBIES = [
  {
    "id": "d1",
    "title": {
      "tr": "Battleworld Kıyameti",
      "en": "Battleworld Reckoning"
    },
    "p1": "doctor_doom",
    "f1": "god_emperor",
    "p2": "thanos",
    "f2": "ig_mcu",
    "arena": "battleworld",
    "desc": {
      "tr": "God Emperor Doom vs 6 Taşlı Thanos",
      "en": "God Emperor Doom vs Infinity Gauntlet Thanos"
    }
  },
  {
    "id": "d2",
    "title": {
      "tr": "Dünyaların Çarpışması",
      "en": "World-Breaker Showdown"
    },
    "p1": "sentry",
    "f1": "merged",
    "p2": "hulk",
    "f2": "world_breaker",
    "arena": "sakaar",
    "desc": {
      "tr": "Birleşmiş Sentry vs World Breaker Hulk",
      "en": "Merged Sentry vs World Breaker Hulk"
    }
  },
  {
    "id": "d3",
    "title": {
      "tr": "Simbiyot Tahtı",
      "en": "Throne of Symbiotes"
    },
    "p1": "knull",
    "f1": "necrosword",
    "p2": "venom",
    "f2": "king_in_black",
    "arena": "klyntar",
    "desc": {
      "tr": "All-Black Knull vs King in Black Eddie",
      "en": "All-Black Knull vs King in Black Eddie"
    }
  },
  {
    "id": "d4",
    "title": {
      "tr": "Gerçeklik Savaşı",
      "en": "War of Reality"
    },
    "p1": "scarlet_witch",
    "f1": "house_m",
    "p2": "doctor_strange",
    "f2": "strange_supreme",
    "arena": "battleworld",
    "desc": {
      "tr": "House of M Wanda vs Strange Supreme",
      "en": "House of M Wanda vs Strange Supreme"
    }
  },
  {
    "id": "d5",
    "title": {
      "tr": "New York Derbisi",
      "en": "New York Rivalry"
    },
    "p1": "spiderman",
    "f1": "symbiote",
    "p2": "venom",
    "f2": "lethal",
    "arena": "manhattan",
    "desc": {
      "tr": "Simbiyot Spider-Man vs Venom",
      "en": "Symbiote Spider-Man vs Venom"
    }
  },
  {
    "id": "d6",
    "title": {
      "tr": "İç Savaş (Civil War)",
      "en": "Civil War Classic"
    },
    "p1": "ironman",
    "f1": "bleeding_edge",
    "p2": "captain_america",
    "f2": "worthy",
    "arena": "wakanda",
    "desc": {
      "tr": "Bleeding Edge Iron Man vs Worthy Cap",
      "en": "Bleeding Edge Iron Man vs Worthy Cap"
    }
  },
  {
    "id": "d7",
    "title": {
      "tr": "Asgard Zirvesi",
      "en": "Asgardian Apex"
    },
    "p1": "thor",
    "f1": "rune_king",
    "p2": "loki",
    "f2": "time_keeper",
    "arena": "asgard",
    "desc": {
      "tr": "Rune King Thor vs Yggdrasil Loki",
      "en": "Rune King Thor vs Yggdrasil Loki"
    }
  },
  {
    "id": "d8",
    "title": {
      "tr": "Ölümsüz Öfke",
      "en": "Unstoppable Rage"
    },
    "p1": "wolverine",
    "f1": "classic",
    "p2": "hulk",
    "f2": "savage",
    "arena": "sakaar",
    "desc": {
      "tr": "Wolverine vs Vahşi Hulk",
      "en": "Wolverine vs Savage Hulk"
    }
  },
  {
    "id": "d9",
    "title": {
      "tr": "Zihinler Çarpışıyor",
      "en": "Clash of Minds"
    },
    "p1": "cassandra_nova",
    "f1": "time_ripper",
    "p2": "jean_grey",
    "f2": "white_phoenix",
    "arena": "krakoa",
    "desc": {
      "tr": "Cassandra Nova vs White Phoenix Jean",
      "en": "Cassandra Nova vs White Phoenix Jean"
    }
  },
  {
    "id": "d10",
    "title": {
      "tr": "Kardeşlik vs Okul",
      "en": "Brotherhood vs School"
    },
    "p1": "magneto",
    "f1": "krakoa",
    "p2": "professor_x",
    "f2": "krakoa_x",
    "arena": "krakoa",
    "desc": {
      "tr": "Zirve Magneto vs Krakoa X",
      "en": "Peak Magneto vs Krakoa X"
    }
  },
  {
    "id": "d11",
    "title": {
      "tr": "Kozmik Hüküm",
      "en": "Cosmic Decree"
    },
    "p1": "galactus",
    "f1": "full",
    "p2": "silver_surfer",
    "f2": "worth_surfer",
    "arena": "battleworld",
    "desc": {
      "tr": "Tam Güç Galactus vs Fallen Surfer",
      "en": "Full-Power Galactus vs Fallen One Surfer"
    }
  },
  {
    "id": "d12",
    "title": {
      "tr": "Doomsday & Son Oyun",
      "en": "Doomsday Preview"
    },
    "p1": "doctor_doom",
    "f1": "doomsday",
    "p2": "spiderman",
    "f2": "brand_new_day",
    "arena": "latveria",
    "desc": {
      "tr": "Doomsday Doom vs Brand New Day Spidey",
      "en": "Doomsday Doom vs Brand New Day Spidey"
    }
  }
];
window.MGS.COUNTER_RULES = [
  {
    "id": "c1",
    "attTag": "sonic",
    "defTag": "symbiote",
    "mult": 1.24,
    "label": {
      "tr": "SONİK ZAYIFLIK!",
      "en": "SONIC WEAKNESS!"
    },
    "desc": {
      "tr": "Sonik saldırılar simbiyotlara +%24 hasar verir.",
      "en": "Sonic attacks deal +24% vs symbiotes."
    }
  },
  {
    "id": "c2",
    "attTag": "fire",
    "defTag": "symbiote",
    "mult": 1.2,
    "label": {
      "tr": "ALEV HASSASİYETİ!",
      "en": "FIRE VULNERABILITY!"
    },
    "desc": {
      "tr": "Ateş/ısı simbiyotları yakar (+%20).",
      "en": "Fire/heat burns symbiotes (+20%)."
    }
  },
  {
    "id": "c3",
    "attTag": "hellfire",
    "defTag": "undead",
    "mult": 1.22,
    "label": {
      "tr": "CEHENNEM ATEŞİ!",
      "en": "HELLFIRE PURGE!"
    },
    "desc": {
      "tr": "Hellfire ruhları ve ölümsüzleri deler (+%22).",
      "en": "Hellfire pierces undead spirits (+22%)."
    }
  },
  {
    "id": "c4",
    "attTag": "magic",
    "defTag": "tech",
    "mult": 1.15,
    "label": {
      "tr": "BÜYÜ > TEKNOLOJİ!",
      "en": "MAGIC > TECH!"
    },
    "desc": {
      "tr": "Mistik sanatlar zırh ve devreleri aşar (+%15).",
      "en": "Mystic arts bypass armor circuits (+15%)."
    }
  },
  {
    "id": "c5",
    "attTag": "lightning",
    "defTag": "metal",
    "mult": 1.18,
    "label": {
      "tr": "ELEKTRİK İLETKENİ!",
      "en": "CONDUCTOR SHOCK!"
    },
    "desc": {
      "tr": "Yıldırım metal/zırhlı rakiplere +%18 vurur.",
      "en": "Lightning conducts through metal (+18%)."
    }
  },
  {
    "id": "c6",
    "attTag": "ranged",
    "defTag": "heavy",
    "mult": 1.12,
    "label": {
      "tr": "MESAFE AVANTAJI!",
      "en": "RANGE ADVANTAGE!"
    },
    "desc": {
      "tr": "Menzilli ataklar hantal devleri yıpratır (+%12).",
      "en": "Ranged attacks kite heavy brutes (+12%)."
    }
  },
  {
    "id": "c7",
    "attTag": "psychic",
    "defTag": "rage",
    "mult": 1.2,
    "label": {
      "tr": "ZİHİN KONTROLÜ!",
      "en": "MIND OVER RAGE!"
    },
    "desc": {
      "tr": "Telepatlar öfkeli rakipleri manipüle eder (+%20).",
      "en": "Telepaths exploit rage-driven foes (+20%)."
    }
  },
  {
    "id": "c8",
    "attTag": "energy_absorb",
    "defTag": "lightning",
    "mult": 1.16,
    "label": {
      "tr": "ENERJİ EMİLİMİ!",
      "en": "ENERGY ABSORBED!"
    },
    "desc": {
      "tr": "Enerji emiciler elektrik saldırısını güç olarak çeker (+%16).",
      "en": "Energy absorbers drain lightning (+16%)."
    }
  },
  {
    "id": "c9",
    "attTag": "blade",
    "defTag": "regen",
    "mult": 1.14,
    "label": {
      "tr": "DERİN KESİK!",
      "en": "DEEP LACERATION!"
    },
    "desc": {
      "tr": "Usta kılıç/pençe vuruşları yenilenmeyi geciktirir (+%14).",
      "en": "Razor blades slow regeneration (+14%)."
    }
  },
  {
    "id": "c10",
    "attTag": "light",
    "defTag": "dark",
    "mult": 1.18,
    "label": {
      "tr": "IŞIK > KARANLIK!",
      "en": "LIGHT > DARK!"
    },
    "desc": {
      "tr": "Kutsal/kozmik ışık karanlık özü deler (+%18).",
      "en": "Cosmic light burns darkness (+18%)."
    }
  },
  {
    "id": "c11",
    "attTag": "dark",
    "defTag": "psychic",
    "mult": 1.16,
    "label": {
      "tr": "KARANLIK PERDE!",
      "en": "DARK SHIELD!"
    },
    "desc": {
      "tr": "Karanlık zihin okunmasını engeller (+%16).",
      "en": "Darkness scrambles psychic intrusion (+16%)."
    }
  },
  {
    "id": "c12",
    "attTag": "reality",
    "defTag": "armor",
    "mult": 1.22,
    "label": {
      "tr": "ZIRH SİLİNDİ!",
      "en": "ARMOR ERASED!"
    },
    "desc": {
      "tr": "Gerçeklik bükme fiziksel zırhı yok sayar (+%22).",
      "en": "Reality warp ignores physical armor (+22%)."
    }
  },
  {
    "id": "c13",
    "attTag": "vibranium",
    "defTag": "heavy",
    "mult": 1.15,
    "label": {
      "tr": "KİNETİK EMİLİM!",
      "en": "KINETIC ABSORB!"
    },
    "desc": {
      "tr": "Vibranium ağır darbeleri emip geri yansıtır (+%15).",
      "en": "Vibranium redirects heavy force (+15%)."
    }
  },
  {
    "id": "c14",
    "attTag": "time",
    "defTag": "speedster",
    "mult": 1.2,
    "label": {
      "tr": "ZAMAN KİLİDİ!",
      "en": "TIME LOCK!"
    },
    "desc": {
      "tr": "Zaman manipülasyonu hızcıları durdurur (+%20).",
      "en": "Time control halts speedsters (+20%)."
    }
  },
  {
    "id": "c15",
    "attTag": "tactical",
    "defTag": "omega",
    "mult": 1.12,
    "label": {
      "tr": "TAKTİKSEL AÇIK!",
      "en": "TACTICAL OPENING!"
    },
    "desc": {
      "tr": "Üstün taktik plan omega güçlerde zayıf nokta bulur (+%12).",
      "en": "Master tactics find openings vs omega foes (+12%)."
    }
  },
  {
    "id": "c16",
    "attTag": "light",
    "defTag": "vampire",
    "mult": 1.25,
    "label": {
      "tr": "UV / IŞIK ŞOKU!",
      "en": "UV / LIGHT BURN!"
    },
    "desc": {
      "tr": "Işık ve UV vampir gücüne ağır vurur (+%25).",
      "en": "Light & UV obliterate vampires (+25%)."
    }
  }
];
