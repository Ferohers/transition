import { G as EXCHANGES_KEY, a6 as LINE_MOMENTS, a7 as LINE_PLACEHOLDERS, ar as OWN_OFFICE_THEMES, c6 as isOwnBuiltInTheme, cU as parseThemeManifest, c7 as isOwnManifest, dh as refused, as as OWN_THEME_NAMES, M as FACINGS, ee as validateManifest, an as OFFICE_THEME_ID, cq as moveCells, _ as IDLE_KINDS, aF as SAFE_FIELDS, D as DATA_SLOTS, aq as OWN_CAPS, g as CAST_ROWS, cF as officeThemeBaseOf, ao as OFFICE_THEME_NAME, df as recolorPixels } from "./ui-CyUfM8WT.js";
const __vite_glob_0_0 = {url: new URL("theme-data/executive-wing/lines.json", import.meta.url).href};
const __vite_glob_0_1 = '{\n  "format": 2,\n  "id": "executive-wing",\n  "label": "Off-white House",\n  "base": "own",\n  "inspiredBy": "The White House and a fictional presidential staff",\n  "detail": "rich",\n  "scene": {\n    "cell": 16,\n    "width": 64,\n    "height": 32\n  },\n  "tiles": [\n    {\n      "file": "art/floor.png",\n      "cell": 16\n    }\n  ],\n  "rooms": [\n    {\n      "name": "Office",\n      "kind": "desks",\n      "x": 1,\n      "y": 2,\n      "w": 62,\n      "h": 29\n    }\n  ],\n  "seats": [\n    {\n      "name": "Lead seat",\n      "x": 32,\n      "y": 9,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 1",\n      "x": 6,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 2",\n      "x": 12,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 3",\n      "x": 6,\n      "y": 24,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 4",\n      "x": 12,\n      "y": 24,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 5",\n      "x": 21,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 6",\n      "x": 27,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 7",\n      "x": 37,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 8",\n      "x": 44,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 9",\n      "x": 50,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 10",\n      "x": 56,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 11",\n      "x": 3,\n      "y": 9,\n      "facing": "right",\n      "room": "Office"\n    },\n    {\n      "name": "Station 12",\n      "x": 12,\n      "y": 9,\n      "facing": "left",\n      "room": "Office"\n    }\n  ],\n  "activities": [\n    {\n      "kind": "work",\n      "at": "Office",\n      "weight": 10\n    },\n    {\n      "kind": "chat",\n      "at": "Sitting area",\n      "weight": 3,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "chat",\n      "at": "Oval rug",\n      "weight": 2,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "coffee",\n      "at": "Coffee table west",\n      "weight": 3,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "coffee",\n      "at": "Coffee table east",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "snack",\n      "at": "Side table west",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "snack",\n      "at": "Side table east",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "sofa",\n      "at": "Lounge armchair west",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Lounge armchair east",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "read",\n      "at": "Cabinet bookshelf",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "read",\n      "at": "Corridor shelf",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "plant",\n      "at": "Hall plant",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Lounge plant",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Oval plant west",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Press plant east",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Oval west",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Corridor",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "look",\n      "at": "West window",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "East window",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "pressBriefing",\n      "at": "Podium",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "photoOp",\n      "at": "Flag west",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "photoOp",\n      "at": "Flag east",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "rehearseSpeech",\n      "at": "Press aisle west",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "rehearseSpeech",\n      "at": "Press back row",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "fileMemos",\n      "at": "West filing",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "fileMemos",\n      "at": "Corridor filing",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "fileMemos",\n      "at": "East filing",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "confCall",\n      "at": "Cabinet west",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "confCall",\n      "at": "Cabinet east",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "securitySweep",\n      "at": "Cabinet door",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "securitySweep",\n      "at": "Press door",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "securitySweep",\n      "at": "Front door",\n      "weight": 1,\n      "secs": 10\n    }\n  ],\n  "dataShown": {\n    "tag": [\n      "name",\n      "status"\n    ],\n    "desk": [\n      "tool"\n    ],\n    "card": [\n      "role",\n      "engine",\n      "context",\n      "tokens"\n    ]\n  },\n  "colors": {\n    "background": "#18222D"\n  },\n  "inboxThinking": {\n    "fill": "#F1E9D5",\n    "ink": "#26313B",\n    "outline": "#26313B",\n    "shape": "panel",\n    "motion": "dots"\n  },\n  "cover": "art/cover.png",\n  "cast": {\n    "sheet": "art/cast.png",\n    "frameWidth": 48,\n    "frameHeight": 48,\n    "frames": 4,\n    "rows": [\n      "down",\n      "up",\n      "left",\n      "right",\n      "sitDown",\n      "sitUp",\n      "sitLeft",\n      "sitRight",\n      "workDown",\n      "workUp",\n      "workLeft",\n      "workRight",\n      "carryDown",\n      "carryUp",\n      "carryLeft",\n      "carryRight",\n      "stretch",\n      "drink",\n      "read",\n      "use",\n      "talk",\n      "cheer",\n      "nap",\n      "crouch",\n      "reach"\n    ],\n    "scale": 1.18,\n    "characters": [\n      {\n        "name": "Tonald D",\n        "column": 0,\n        "avatar": "art/avatars/c0.png",\n        "headshot": "art/headshots/c0.png"\n      },\n      {\n        "name": "Nancy Peloadsi",\n        "column": 4,\n        "avatar": "art/avatars/c1.png",\n        "headshot": "art/headshots/c1.png"\n      },\n      {\n        "name": "Hillary Clipton",\n        "column": 8,\n        "avatar": "art/avatars/c2.png",\n        "headshot": "art/headshots/c2.png"\n      },\n      {\n        "name": "Secret Serverice",\n        "column": 12,\n        "avatar": "art/avatars/c3.png",\n        "headshot": "art/headshots/c3.png"\n      },\n      {\n        "name": "Pete Boot-edge-edge",\n        "column": 16,\n        "avatar": "art/avatars/c4.png",\n        "headshot": "art/headshots/c4.png"\n      },\n      {\n        "name": "Kamala Harri-sync",\n        "column": 20,\n        "avatar": "art/avatars/c5.png",\n        "headshot": "art/headshots/c5.png"\n      },\n      {\n        "name": "Bernie Sandboxes",\n        "column": 24,\n        "avatar": "art/avatars/c6.png",\n        "headshot": "art/headshots/c6.png"\n      },\n      {\n        "name": "Alexandria Ocasio-Codez",\n        "column": 28,\n        "avatar": "art/avatars/c7.png",\n        "headshot": "art/headshots/c7.png"\n      },\n      {\n        "name": "Captain Air Force Once",\n        "column": 32,\n        "avatar": "art/avatars/c8.png",\n        "headshot": "art/headshots/c8.png"\n      },\n      {\n        "name": "Michelle ODrama",\n        "column": 36,\n        "avatar": "art/avatars/c9.png",\n        "headshot": "art/headshots/c9.png"\n      }\n    ]\n  },\n  "orchestrator": {\n    "character": 0,\n    "seat": 0\n  },\n  "props": [\n    {\n      "name": "Chair 0",\n      "file": "art/chair-0.png",\n      "x": 490,\n      "y": 126,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 1",\n      "file": "art/chair-1.png",\n      "x": 90,\n      "y": 281,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 2",\n      "file": "art/chair-2.png",\n      "x": 185,\n      "y": 281,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 3",\n      "file": "art/chair-3.png",\n      "x": 90,\n      "y": 375,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 4",\n      "file": "art/chair-4.png",\n      "x": 185,\n      "y": 375,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 5",\n      "file": "art/chair-5.png",\n      "x": 326,\n      "y": 443,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 6",\n      "file": "art/chair-6.png",\n      "x": 423,\n      "y": 443,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 7",\n      "file": "art/chair-7.png",\n      "x": 592,\n      "y": 443,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 8",\n      "file": "art/chair-8.png",\n      "x": 692,\n      "y": 443,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 9",\n      "file": "art/chair-9.png",\n      "x": 795,\n      "y": 443,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 10",\n      "file": "art/chair-10.png",\n      "x": 892,\n      "y": 443,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 11",\n      "file": "art/chair-11.png",\n      "x": 50,\n      "y": 115,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 12",\n      "file": "art/chair-12.png",\n      "x": 187,\n      "y": 115,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 0",\n      "file": "art/desk-0.png",\n      "x": 455,\n      "y": 159,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 1",\n      "file": "art/desk-1.png",\n      "x": 62,\n      "y": 249,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 2",\n      "file": "art/desk-2.png",\n      "x": 157,\n      "y": 249,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 3",\n      "file": "art/desk-3.png",\n      "x": 62,\n      "y": 342,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 4",\n      "file": "art/desk-4.png",\n      "x": 157,\n      "y": 342,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 5",\n      "file": "art/desk-5.png",\n      "x": 307,\n      "y": 408,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 6",\n      "file": "art/desk-6.png",\n      "x": 405,\n      "y": 408,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 7",\n      "file": "art/desk-7.png",\n      "x": 575,\n      "y": 408,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 8",\n      "file": "art/desk-8.png",\n      "x": 675,\n      "y": 408,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 9",\n      "file": "art/desk-9.png",\n      "x": 778,\n      "y": 408,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 10",\n      "file": "art/desk-10.png",\n      "x": 875,\n      "y": 408,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 11",\n      "file": "art/desk-11.png",\n      "x": 68,\n      "y": 111,\n      "depth": "sort",\n      "solid": false\n    }\n  ],\n  "stops": [\n    {\n      "name": "Cabinet west",\n      "x": 2,\n      "y": 6,\n      "facing": "right"\n    },\n    {\n      "name": "Cabinet east",\n      "x": 13,\n      "y": 10,\n      "facing": "left"\n    },\n    {\n      "name": "Cabinet bookshelf",\n      "x": 14,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Cabinet door",\n      "x": 17,\n      "y": 9,\n      "facing": "left"\n    },\n    {\n      "name": "West filing",\n      "x": 4,\n      "y": 19,\n      "facing": "left"\n    },\n    {\n      "name": "Hall plant",\n      "x": 15,\n      "y": 15,\n      "facing": "right"\n    },\n    {\n      "name": "Lounge plant",\n      "x": 16,\n      "y": 25,\n      "facing": "right"\n    },\n    {\n      "name": "Lounge armchair west",\n      "x": 8,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "Lounge armchair east",\n      "x": 12,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "West window",\n      "x": 24,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "East window",\n      "x": 40,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Oval plant west",\n      "x": 20,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Flag west",\n      "x": 28,\n      "y": 9,\n      "facing": "down"\n    },\n    {\n      "name": "Flag east",\n      "x": 36,\n      "y": 9,\n      "facing": "down"\n    },\n    {\n      "name": "Oval west",\n      "x": 21,\n      "y": 12,\n      "facing": "down"\n    },\n    {\n      "name": "Side table west",\n      "x": 22,\n      "y": 15,\n      "facing": "right"\n    },\n    {\n      "name": "Side table east",\n      "x": 42,\n      "y": 15,\n      "facing": "left"\n    },\n    {\n      "name": "Sitting area",\n      "x": 32,\n      "y": 19,\n      "facing": "up"\n    },\n    {\n      "name": "Coffee table west",\n      "x": 30,\n      "y": 19,\n      "facing": "up"\n    },\n    {\n      "name": "Coffee table east",\n      "x": 34,\n      "y": 19,\n      "facing": "up"\n    },\n    {\n      "name": "Oval rug",\n      "x": 32,\n      "y": 21,\n      "facing": "up"\n    },\n    {\n      "name": "Press door",\n      "x": 45,\n      "y": 15,\n      "facing": "right"\n    },\n    {\n      "name": "Front door",\n      "x": 33,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "Podium",\n      "x": 57,\n      "y": 9,\n      "facing": "down"\n    },\n    {\n      "name": "Press plant east",\n      "x": 61,\n      "y": 8,\n      "facing": "up"\n    },\n    {\n      "name": "Press aisle west",\n      "x": 49,\n      "y": 13,\n      "facing": "right"\n    },\n    {\n      "name": "Press back row",\n      "x": 55,\n      "y": 18,\n      "facing": "up"\n    },\n    {\n      "name": "Corridor",\n      "x": 50,\n      "y": 22,\n      "facing": "down"\n    },\n    {\n      "name": "Corridor filing",\n      "x": 55,\n      "y": 24,\n      "facing": "up"\n    },\n    {\n      "name": "Corridor shelf",\n      "x": 59,\n      "y": 24,\n      "facing": "up"\n    },\n    {\n      "name": "East filing",\n      "x": 60,\n      "y": 28,\n      "facing": "right"\n    }\n  ],\n  "moves": [\n    {\n      "id": "pressBriefing",\n      "pose": "talk",\n      "effect": "sparkle"\n    },\n    {\n      "id": "photoOp",\n      "pose": "stand",\n      "effect": "sparkle"\n    },\n    {\n      "id": "rehearseSpeech",\n      "pose": "read",\n      "effect": "notes"\n    },\n    {\n      "id": "fileMemos",\n      "pose": "reach",\n      "effect": "pages"\n    },\n    {\n      "id": "confCall",\n      "pose": "use",\n      "effect": "notes"\n    },\n    {\n      "id": "securitySweep",\n      "pose": "use"\n    }\n  ],\n  "hangout": "Sitting area",\n  "board": {\n    "x": 846,\n    "y": 34,\n    "w": 72,\n    "h": 54,\n    "askMe": {\n      "x": 868,\n      "y": 133,\n      "w": 26,\n      "h": 22\n    },\n    "stand": {\n      "x": 52,\n      "y": 8\n    }\n  },\n  "oneOnOne": {\n    "x": 10,\n    "y": 25,\n    "facing": "down"\n  },\n  "waitAt": {\n    "x": 32,\n    "y": 25,\n    "facing": "down"\n  },\n  "reportTo": {\n    "x": 32,\n    "y": 15\n  },\n  "work": {\n    "effect": "glow",\n    "color": "#9FD3FF"\n  },\n  "burst": {\n    "kind": "confetti",\n    "colors": [\n      "#F2C14E",\n      "#FFF6D8",\n      "#2F5DA8",\n      "#9FD3FF"\n    ]\n  }\n}\n';
const __vite_glob_0_2 = {url: new URL("theme-data/executive-wing/map.json", import.meta.url).href};
const __vite_glob_0_3 = {url: new URL("theme-data/hacker-house/lines.json", import.meta.url).href};
const __vite_glob_0_4 = '{\n  "format": 2,\n  "id": "hacker-house",\n  "label": "Hacker House",\n  "base": "own",\n  "inspiredBy": "Silicon Valley startup hacker houses",\n  "detail": "rich",\n  "scene": {\n    "cell": 16,\n    "width": 64,\n    "height": 32\n  },\n  "tiles": [\n    {\n      "file": "art/floor.png",\n      "cell": 16\n    }\n  ],\n  "rooms": [\n    {\n      "name": "Office",\n      "kind": "desks",\n      "x": 3,\n      "y": 3,\n      "w": 58,\n      "h": 24\n    }\n  ],\n  "seats": [\n    {\n      "name": "Lead seat",\n      "x": 19,\n      "y": 8,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 1",\n      "x": 22,\n      "y": 7,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 2",\n      "x": 19,\n      "y": 13,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 3",\n      "x": 22,\n      "y": 14,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 4",\n      "x": 29,\n      "y": 11,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 5",\n      "x": 32,\n      "y": 11,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 6",\n      "x": 29,\n      "y": 17,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 7",\n      "x": 32,\n      "y": 17,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 8",\n      "x": 41,\n      "y": 8,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 9",\n      "x": 42,\n      "y": 14,\n      "facing": "left",\n      "room": "Office"\n    },\n    {\n      "name": "Station 10",\n      "x": 48,\n      "y": 11,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 11",\n      "x": 40,\n      "y": 20,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 12",\n      "x": 44,\n      "y": 20,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 13",\n      "x": 40,\n      "y": 24,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 14",\n      "x": 44,\n      "y": 24,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 15",\n      "x": 7,\n      "y": 25,\n      "facing": "up",\n      "room": "Office"\n    }\n  ],\n  "activities": [\n    {\n      "kind": "work",\n      "at": "Office",\n      "weight": 10\n    },\n    {\n      "kind": "chat",\n      "at": "Rug",\n      "weight": 3,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "chat",\n      "at": "Rug east",\n      "weight": 2,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "coffee",\n      "at": "Coffee bar",\n      "weight": 3,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "coffee",\n      "at": "Kitchen counter",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "snack",\n      "at": "Fridge",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "snack",\n      "at": "Pizza cart",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "snack",\n      "at": "Long table",\n      "weight": 1,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "sofa",\n      "at": "Sofa",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Blue bean bag",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Purple bean bag",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Bed",\n      "weight": 1,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "read",\n      "at": "Bedroom shelf",\n      "weight": 1,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "read",\n      "at": "Garage shelf",\n      "weight": 1,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "plant",\n      "at": "Fern",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Couch plant",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Front plant",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Desk plant",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Middle aisle",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Bike",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "look",\n      "at": "Kitchen window",\n      "weight": 1,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "Front window",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "Garage door",\n      "weight": 1,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "drawDiagram",\n      "at": "Whiteboard west",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "drawDiagram",\n      "at": "Whiteboard east",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "rebootServer",\n      "at": "Server rack",\n      "weight": 2,\n      "secs": 10\n    },\n    {\n      "kind": "pitchPractice",\n      "at": "TV",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "pitchPractice",\n      "at": "Garage floor",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "reviewRoadmap",\n      "at": "Roadmap board",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "testBuild",\n      "at": "Garage desk",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "testBuild",\n      "at": "Car",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "rubberDuck",\n      "at": "Rack plant",\n      "weight": 1,\n      "secs": 12\n    }\n  ],\n  "dataShown": {\n    "tag": [\n      "name",\n      "status"\n    ],\n    "desk": [\n      "tool"\n    ],\n    "card": [\n      "role",\n      "engine",\n      "context",\n      "tokens"\n    ]\n  },\n  "colors": {\n    "background": "#18222D"\n  },\n  "inboxThinking": {\n    "fill": "#F1E9D5",\n    "ink": "#26313B",\n    "outline": "#26313B",\n    "shape": "panel",\n    "motion": "dots"\n  },\n  "cover": "art/cover.png",\n  "cast": {\n    "sheet": "art/cast.png",\n    "frameWidth": 48,\n    "frameHeight": 48,\n    "frames": 4,\n    "rows": [\n      "down",\n      "up",\n      "left",\n      "right",\n      "sitDown",\n      "sitUp",\n      "sitLeft",\n      "sitRight",\n      "workDown",\n      "workUp",\n      "workLeft",\n      "workRight",\n      "carryDown",\n      "carryUp",\n      "carryLeft",\n      "carryRight",\n      "stretch",\n      "drink",\n      "read",\n      "use",\n      "talk",\n      "cheer",\n      "nap",\n      "crouch",\n      "reach"\n    ],\n    "scale": 1.18,\n    "characters": [\n      {\n        "name": "Yian Jang",\n        "column": 0,\n        "avatar": "art/avatars/c0.png",\n        "headshot": "art/headshots/c0.png"\n      },\n      {\n        "name": "Erlich Bachmanity",\n        "column": 4,\n        "avatar": "art/avatars/c1.png",\n        "headshot": "art/headshots/c1.png"\n      },\n      {\n        "name": "Bertram GIFoyle",\n        "column": 8,\n        "avatar": "art/avatars/c2.png",\n        "headshot": "art/headshots/c2.png"\n      },\n      {\n        "name": "Richard Hendricksum",\n        "column": 12,\n        "avatar": "art/avatars/c3.png",\n        "headshot": "art/headshots/c3.png"\n      },\n      {\n        "name": "Jared Done",\n        "column": 16,\n        "avatar": "art/avatars/c4.png",\n        "headshot": "art/headshots/c4.png"\n      },\n      {\n        "name": "Dinesh Chugarray",\n        "column": 20,\n        "avatar": "art/avatars/c5.png",\n        "headshot": "art/headshots/c5.png"\n      },\n      {\n        "name": "Peter Gregorithm",\n        "column": 24,\n        "avatar": "art/avatars/c6.png",\n        "headshot": "art/headshots/c6.png"\n      },\n      {\n        "name": "Monica Stall",\n        "column": 28,\n        "avatar": "art/avatars/c7.png",\n        "headshot": "art/headshots/c7.png"\n      },\n      {\n        "name": "Gavin Belsearch",\n        "column": 32,\n        "avatar": "art/avatars/c8.png",\n        "headshot": "art/headshots/c8.png"\n      },\n      {\n        "name": "Nelson BighettiByte",\n        "column": 36,\n        "avatar": "art/avatars/c9.png",\n        "headshot": "art/headshots/c9.png"\n      }\n    ]\n  },\n  "orchestrator": {\n    "character": 0,\n    "seat": 0\n  },\n  "props": [\n    {\n      "name": "Chair 0",\n      "file": "art/chair-0.png",\n      "x": 301,\n      "y": 117,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 1",\n      "file": "art/chair-1.png",\n      "x": 352,\n      "y": 117,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 2",\n      "file": "art/chair-2.png",\n      "x": 301,\n      "y": 199,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 3",\n      "file": "art/chair-3.png",\n      "x": 352,\n      "y": 199,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 4",\n      "file": "art/chair-4.png",\n      "x": 455,\n      "y": 169,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 5",\n      "file": "art/chair-5.png",\n      "x": 514,\n      "y": 169,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 6",\n      "file": "art/chair-6.png",\n      "x": 455,\n      "y": 266,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 7",\n      "file": "art/chair-7.png",\n      "x": 517,\n      "y": 266,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 8",\n      "file": "art/chair-8.png",\n      "x": 647,\n      "y": 116,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 9",\n      "file": "art/chair-9.png",\n      "x": 680,\n      "y": 200,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 10",\n      "file": "art/chair-10.png",\n      "x": 767,\n      "y": 173,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 11",\n      "file": "art/chair-11.png",\n      "x": 643,\n      "y": 315,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 12",\n      "file": "art/chair-12.png",\n      "x": 702,\n      "y": 315,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 13",\n      "file": "art/chair-13.png",\n      "x": 643,\n      "y": 368,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 14",\n      "file": "art/chair-14.png",\n      "x": 702,\n      "y": 368,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 15",\n      "file": "art/chair-15.png",\n      "x": 115,\n      "y": 394,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 0",\n      "file": "art/desk-0.png",\n      "x": 290,\n      "y": 136,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 1",\n      "file": "art/desk-1.png",\n      "x": 339,\n      "y": 136,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 2",\n      "file": "art/desk-2.png",\n      "x": 290,\n      "y": 174,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 3",\n      "file": "art/desk-3.png",\n      "x": 339,\n      "y": 174,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 4",\n      "file": "art/desk-4.png",\n      "x": 439,\n      "y": 187,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 5",\n      "file": "art/desk-5.png",\n      "x": 439,\n      "y": 230,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 6",\n      "file": "art/desk-6.png",\n      "x": 639,\n      "y": 141,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 7",\n      "file": "art/desk-7.png",\n      "x": 751,\n      "y": 193,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 8",\n      "file": "art/desk-8.png",\n      "x": 627,\n      "y": 334,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 9",\n      "file": "art/desk-9.png",\n      "x": 106,\n      "y": 370,\n      "depth": "sort",\n      "solid": false\n    }\n  ],\n  "stops": [\n    {\n      "name": "Fridge",\n      "x": 4,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Kitchen counter",\n      "x": 11,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Kitchen window",\n      "x": 13,\n      "y": 4,\n      "facing": "up"\n    },\n    {\n      "name": "Fern",\n      "x": 17,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Whiteboard west",\n      "x": 25,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Whiteboard east",\n      "x": 28,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Rack plant",\n      "x": 33,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Server rack",\n      "x": 36,\n      "y": 8,\n      "facing": "up"\n    },\n    {\n      "name": "Coffee bar",\n      "x": 44,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Middle aisle",\n      "x": 25,\n      "y": 15,\n      "facing": "down"\n    },\n    {\n      "name": "Roadmap board",\n      "x": 37,\n      "y": 18,\n      "facing": "up"\n    },\n    {\n      "name": "Rug",\n      "x": 20,\n      "y": 19,\n      "facing": "right"\n    },\n    {\n      "name": "Rug east",\n      "x": 22,\n      "y": 19,\n      "facing": "left"\n    },\n    {\n      "name": "Sofa",\n      "x": 17,\n      "y": 21,\n      "facing": "down"\n    },\n    {\n      "name": "Blue bean bag",\n      "x": 24,\n      "y": 19,\n      "facing": "down"\n    },\n    {\n      "name": "Purple bean bag",\n      "x": 24,\n      "y": 23,\n      "facing": "down"\n    },\n    {\n      "name": "Couch plant",\n      "x": 17,\n      "y": 18,\n      "facing": "left"\n    },\n    {\n      "name": "TV",\n      "x": 15,\n      "y": 21,\n      "facing": "down"\n    },\n    {\n      "name": "Bed",\n      "x": 5,\n      "y": 21,\n      "facing": "down"\n    },\n    {\n      "name": "Bedroom shelf",\n      "x": 6,\n      "y": 20,\n      "facing": "up"\n    },\n    {\n      "name": "Front plant",\n      "x": 28,\n      "y": 22,\n      "facing": "right"\n    },\n    {\n      "name": "Pizza cart",\n      "x": 33,\n      "y": 22,\n      "facing": "down"\n    },\n    {\n      "name": "Front window",\n      "x": 38,\n      "y": 25,\n      "facing": "down"\n    },\n    {\n      "name": "Desk plant",\n      "x": 46,\n      "y": 18,\n      "facing": "up"\n    },\n    {\n      "name": "Long table",\n      "x": 47,\n      "y": 22,\n      "facing": "right"\n    },\n    {\n      "name": "Bike",\n      "x": 55,\n      "y": 10,\n      "facing": "up"\n    },\n    {\n      "name": "Garage shelf",\n      "x": 57,\n      "y": 13,\n      "facing": "right"\n    },\n    {\n      "name": "Garage desk",\n      "x": 54,\n      "y": 14,\n      "facing": "left"\n    },\n    {\n      "name": "Garage floor",\n      "x": 52,\n      "y": 21,\n      "facing": "down"\n    },\n    {\n      "name": "Car",\n      "x": 59,\n      "y": 21,\n      "facing": "left"\n    },\n    {\n      "name": "Garage door",\n      "x": 56,\n      "y": 25,\n      "facing": "down"\n    }\n  ],\n  "moves": [\n    {\n      "id": "drawDiagram",\n      "pose": "reach",\n      "effect": "sparkle"\n    },\n    {\n      "id": "rebootServer",\n      "pose": "reach",\n      "effect": "sparkle"\n    },\n    {\n      "id": "pitchPractice",\n      "pose": "talk",\n      "effect": "notes"\n    },\n    {\n      "id": "reviewRoadmap",\n      "pose": "stand"\n    },\n    {\n      "id": "testBuild",\n      "pose": "use",\n      "effect": "sparkle"\n    },\n    {\n      "id": "rubberDuck",\n      "pose": "talk",\n      "effect": "hearts"\n    }\n  ],\n  "hangout": "Rug",\n  "board": {\n    "x": 634,\n    "y": 48,\n    "w": 58,\n    "h": 52,\n    "askMe": {\n      "x": 448,\n      "y": 87,\n      "w": 26,\n      "h": 17\n    },\n    "stand": {\n      "x": 42,\n      "y": 7\n    }\n  },\n  "oneOnOne": {\n    "x": 6,\n    "y": 10,\n    "facing": "right"\n  },\n  "waitAt": {\n    "x": 31,\n    "y": 24,\n    "facing": "down"\n  },\n  "reportTo": {\n    "x": 17,\n    "y": 9\n  },\n  "work": {\n    "effect": "scroll",\n    "color": "#7CF29A"\n  },\n  "burst": {\n    "kind": "confetti",\n    "colors": [\n      "#7CF29A",\n      "#5B8DEF",\n      "#F2C14E",\n      "#B48CF2"\n    ]\n  }\n}\n';
const __vite_glob_0_5 = {url: new URL("theme-data/hacker-house/map.json", import.meta.url).href};
const __vite_glob_0_6 = {url: new URL("theme-data/neon-district/lines.json", import.meta.url).href};
const __vite_glob_0_7 = '{\n  "format": 2,\n  "id": "neon-district",\n  "label": "Neon District",\n  "base": "own",\n  "inspiredBy": "Cyberpunk futuristic city life",\n  "detail": "rich",\n  "scene": {\n    "cell": 16,\n    "width": 64,\n    "height": 32\n  },\n  "tiles": [\n    {\n      "file": "art/floor.png",\n      "cell": 16\n    }\n  ],\n  "rooms": [\n    {\n      "name": "Office",\n      "kind": "desks",\n      "x": 1,\n      "y": 5,\n      "w": 62,\n      "h": 26\n    }\n  ],\n  "seats": [\n    {\n      "name": "Lead seat",\n      "x": 29,\n      "y": 14,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 1",\n      "x": 33,\n      "y": 14,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 2",\n      "x": 29,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 3",\n      "x": 32,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 4",\n      "x": 27,\n      "y": 17,\n      "facing": "right",\n      "room": "Office"\n    },\n    {\n      "name": "Station 5",\n      "x": 35,\n      "y": 17,\n      "facing": "left",\n      "room": "Office"\n    },\n    {\n      "name": "Station 6",\n      "x": 16,\n      "y": 9,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 7",\n      "x": 21,\n      "y": 9,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 8",\n      "x": 7,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 9",\n      "x": 12,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 10",\n      "x": 14,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 11",\n      "x": 8,\n      "y": 25,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 12",\n      "x": 13,\n      "y": 25,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 13",\n      "x": 18,\n      "y": 25,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 14",\n      "x": 8,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 15",\n      "x": 13,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 16",\n      "x": 18,\n      "y": 29,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 17",\n      "x": 51,\n      "y": 14,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 18",\n      "x": 53,\n      "y": 14,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 19",\n      "x": 56,\n      "y": 14,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 20",\n      "x": 51,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 21",\n      "x": 53,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 22",\n      "x": 56,\n      "y": 19,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 23",\n      "x": 49,\n      "y": 17,\n      "facing": "right",\n      "room": "Office"\n    },\n    {\n      "name": "Station 24",\n      "x": 58,\n      "y": 17,\n      "facing": "left",\n      "room": "Office"\n    }\n  ],\n  "activities": [\n    {\n      "kind": "work",\n      "at": "Office",\n      "weight": 10\n    },\n    {\n      "kind": "chat",\n      "at": "Lounge",\n      "weight": 3,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "chat",\n      "at": "Lounge table",\n      "weight": 2,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "coffee",\n      "at": "Vending kiosk",\n      "weight": 4,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "snack",\n      "at": "Kiosk side",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "sofa",\n      "at": "Lounge sofa",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Sofa end",\n      "weight": 1,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Corner sofa",\n      "weight": 1,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "read",\n      "at": "Tool cart",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "read",\n      "at": "Lounge table",\n      "weight": 1,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "plant",\n      "at": "Crate plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Rack plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Corner plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Lounge plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Main aisle",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "East aisle",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "look",\n      "at": "Skyline west",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "Skyline east",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "tuneBike",\n      "at": "Bike bay",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "tuneBike",\n      "at": "Bike tail",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "rackServer",\n      "at": "Server rack west",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "rackServer",\n      "at": "Server rack east",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "rackServer",\n      "at": "Floor rack",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "jackIn",\n      "at": "Wall terminal",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "jackIn",\n      "at": "Net panels",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "checkCryo",\n      "at": "Cryo tanks",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "checkCryo",\n      "at": "Cryo east",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "stockCrates",\n      "at": "Supply lockers",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "stockCrates",\n      "at": "Crate stack",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "patchCable",\n      "at": "Cable run",\n      "weight": 2,\n      "secs": 12\n    }\n  ],\n  "dataShown": {\n    "tag": [\n      "name",\n      "status"\n    ],\n    "desk": [\n      "tool"\n    ],\n    "card": [\n      "role",\n      "engine",\n      "context",\n      "tokens"\n    ]\n  },\n  "colors": {\n    "background": "#18222D"\n  },\n  "inboxThinking": {\n    "fill": "#F1E9D5",\n    "ink": "#26313B",\n    "outline": "#26313B",\n    "shape": "panel",\n    "motion": "dots"\n  },\n  "cover": "art/cover.png",\n  "cast": {\n    "sheet": "art/cast.png",\n    "frameWidth": 48,\n    "frameHeight": 48,\n    "frames": 4,\n    "rows": [\n      "down",\n      "up",\n      "left",\n      "right",\n      "sitDown",\n      "sitUp",\n      "sitLeft",\n      "sitRight",\n      "workDown",\n      "workUp",\n      "workLeft",\n      "workRight",\n      "carryDown",\n      "carryUp",\n      "carryLeft",\n      "carryRight",\n      "stretch",\n      "drink",\n      "read",\n      "use",\n      "talk",\n      "cheer",\n      "nap",\n      "crouch",\n      "reach"\n    ],\n    "scale": 1.18,\n    "characters": [\n      {\n        "name": "Johnny Silvercode",\n        "column": 0,\n        "avatar": "art/avatars/c0.png",\n        "headshot": "art/headshots/c0.png"\n      },\n      {\n        "name": "Vee Byte",\n        "column": 4,\n        "avatar": "art/avatars/c1.png",\n        "headshot": "art/headshots/c1.png"\n      },\n      {\n        "name": "Judy Alvaresistor",\n        "column": 8,\n        "avatar": "art/avatars/c2.png",\n        "headshot": "art/headshots/c2.png"\n      },\n      {\n        "name": "Goro Takemerge",\n        "column": 12,\n        "avatar": "art/avatars/c3.png",\n        "headshot": "art/headshots/c3.png"\n      },\n      {\n        "name": "Delamainframe",\n        "column": 16,\n        "avatar": "art/avatars/c4.png",\n        "headshot": "art/headshots/c4.png"\n      },\n      {\n        "name": "Panam Palmerge",\n        "column": 20,\n        "avatar": "art/avatars/c5.png",\n        "headshot": "art/headshots/c5.png"\n      },\n      {\n        "name": "Kerry Eurobyte",\n        "column": 24,\n        "avatar": "art/avatars/c6.png",\n        "headshot": "art/headshots/c6.png"\n      },\n      {\n        "name": "Adam Smashware",\n        "column": 28,\n        "avatar": "art/avatars/c7.png",\n        "headshot": "art/headshots/c7.png"\n      },\n      {\n        "name": "Viktor Vector",\n        "column": 32,\n        "avatar": "art/avatars/c8.png",\n        "headshot": "art/headshots/c8.png"\n      },\n      {\n        "name": "Misty OlszewskiFi",\n        "column": 36,\n        "avatar": "art/avatars/c9.png",\n        "headshot": "art/headshots/c9.png"\n      }\n    ]\n  },\n  "orchestrator": {\n    "character": 0,\n    "seat": 0\n  },\n  "props": [\n    {\n      "name": "Chair 0",\n      "file": "art/chair-0.png",\n      "x": 466,\n      "y": 221,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 1",\n      "file": "art/chair-1.png",\n      "x": 526,\n      "y": 221,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 2",\n      "file": "art/chair-2.png",\n      "x": 467,\n      "y": 300,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 3",\n      "file": "art/chair-3.png",\n      "x": 517,\n      "y": 300,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 4",\n      "file": "art/chair-4.png",\n      "x": 430,\n      "y": 258,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 5",\n      "file": "art/chair-5.png",\n      "x": 557,\n      "y": 258,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 6",\n      "file": "art/chair-6.png",\n      "x": 260,\n      "y": 136,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 7",\n      "file": "art/chair-7.png",\n      "x": 332,\n      "y": 136,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 8",\n      "file": "art/chair-8.png",\n      "x": 116,\n      "y": 281,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 9",\n      "file": "art/chair-9.png",\n      "x": 183,\n      "y": 281,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 10",\n      "file": "art/chair-10.png",\n      "x": 228,\n      "y": 281,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 11",\n      "file": "art/chair-11.png",\n      "x": 124,\n      "y": 388,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 12",\n      "file": "art/chair-12.png",\n      "x": 202,\n      "y": 388,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 13",\n      "file": "art/chair-13.png",\n      "x": 278,\n      "y": 388,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 14",\n      "file": "art/chair-14.png",\n      "x": 124,\n      "y": 453,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 15",\n      "file": "art/chair-15.png",\n      "x": 202,\n      "y": 453,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 16",\n      "file": "art/chair-16.png",\n      "x": 278,\n      "y": 453,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 17",\n      "file": "art/chair-17.png",\n      "x": 808,\n      "y": 221,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 18",\n      "file": "art/chair-18.png",\n      "x": 848,\n      "y": 221,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 19",\n      "file": "art/chair-19.png",\n      "x": 888,\n      "y": 221,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 20",\n      "file": "art/chair-20.png",\n      "x": 808,\n      "y": 291,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 21",\n      "file": "art/chair-21.png",\n      "x": 848,\n      "y": 291,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 22",\n      "file": "art/chair-22.png",\n      "x": 888,\n      "y": 291,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 23",\n      "file": "art/chair-23.png",\n      "x": 779,\n      "y": 254,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 24",\n      "file": "art/chair-24.png",\n      "x": 922,\n      "y": 254,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 0",\n      "file": "art/desk-0.png",\n      "x": 449,\n      "y": 246,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 1",\n      "file": "art/desk-1.png",\n      "x": 243,\n      "y": 119,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 2",\n      "file": "art/desk-2.png",\n      "x": 313,\n      "y": 119,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 3",\n      "file": "art/desk-3.png",\n      "x": 108,\n      "y": 254,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 4",\n      "file": "art/desk-4.png",\n      "x": 102,\n      "y": 368,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 5",\n      "file": "art/desk-5.png",\n      "x": 181,\n      "y": 368,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 6",\n      "file": "art/desk-6.png",\n      "x": 259,\n      "y": 368,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 7",\n      "file": "art/desk-7.png",\n      "x": 102,\n      "y": 432,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 8",\n      "file": "art/desk-8.png",\n      "x": 181,\n      "y": 432,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 9",\n      "file": "art/desk-9.png",\n      "x": 259,\n      "y": 432,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 10",\n      "file": "art/desk-10.png",\n      "x": 797,\n      "y": 246,\n      "depth": "sort",\n      "solid": false\n    }\n  ],\n  "stops": [\n    {\n      "name": "Skyline west",\n      "x": 12,\n      "y": 5,\n      "facing": "up"\n    },\n    {\n      "name": "Skyline east",\n      "x": 36,\n      "y": 5,\n      "facing": "up"\n    },\n    {\n      "name": "Crate plant",\n      "x": 14,\n      "y": 8,\n      "facing": "left"\n    },\n    {\n      "name": "Rack plant",\n      "x": 37,\n      "y": 7,\n      "facing": "right"\n    },\n    {\n      "name": "Corner plant",\n      "x": 5,\n      "y": 26,\n      "facing": "left"\n    },\n    {\n      "name": "Lounge plant",\n      "x": 58,\n      "y": 23,\n      "facing": "right"\n    },\n    {\n      "name": "Cryo tanks",\n      "x": 5,\n      "y": 10,\n      "facing": "up"\n    },\n    {\n      "name": "Cryo east",\n      "x": 8,\n      "y": 10,\n      "facing": "up"\n    },\n    {\n      "name": "Server rack west",\n      "x": 26,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "Server rack east",\n      "x": 34,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "Floor rack",\n      "x": 26,\n      "y": 25,\n      "facing": "left"\n    },\n    {\n      "name": "Cable run",\n      "x": 31,\n      "y": 10,\n      "facing": "down"\n    },\n    {\n      "name": "Bike bay",\n      "x": 47,\n      "y": 10,\n      "facing": "up"\n    },\n    {\n      "name": "Bike tail",\n      "x": 51,\n      "y": 11,\n      "facing": "up"\n    },\n    {\n      "name": "Tool cart",\n      "x": 45,\n      "y": 10,\n      "facing": "left"\n    },\n    {\n      "name": "Supply lockers",\n      "x": 56,\n      "y": 12,\n      "facing": "up"\n    },\n    {\n      "name": "Crate stack",\n      "x": 60,\n      "y": 12,\n      "facing": "up"\n    },\n    {\n      "name": "Wall terminal",\n      "x": 4,\n      "y": 15,\n      "facing": "left"\n    },\n    {\n      "name": "Net panels",\n      "x": 42,\n      "y": 18,\n      "facing": "up"\n    },\n    {\n      "name": "Vending kiosk",\n      "x": 38,\n      "y": 18,\n      "facing": "up"\n    },\n    {\n      "name": "Kiosk side",\n      "x": 39,\n      "y": 16,\n      "facing": "left"\n    },\n    {\n      "name": "Main aisle",\n      "x": 22,\n      "y": 20,\n      "facing": "down"\n    },\n    {\n      "name": "East aisle",\n      "x": 46,\n      "y": 21,\n      "facing": "down"\n    },\n    {\n      "name": "Lounge",\n      "x": 52,\n      "y": 27,\n      "facing": "right"\n    },\n    {\n      "name": "Lounge table",\n      "x": 55,\n      "y": 29,\n      "facing": "up"\n    },\n    {\n      "name": "Lounge sofa",\n      "x": 54,\n      "y": 25,\n      "facing": "down"\n    },\n    {\n      "name": "Sofa end",\n      "x": 56,\n      "y": 25,\n      "facing": "down"\n    },\n    {\n      "name": "Corner sofa",\n      "x": 59,\n      "y": 27,\n      "facing": "left"\n    }\n  ],\n  "moves": [\n    {\n      "id": "tuneBike",\n      "pose": "crouch",\n      "effect": "sparkle"\n    },\n    {\n      "id": "rackServer",\n      "pose": "reach",\n      "effect": "sparkle"\n    },\n    {\n      "id": "jackIn",\n      "pose": "use",\n      "effect": "sparkle"\n    },\n    {\n      "id": "checkCryo",\n      "pose": "read",\n      "effect": "bubbles"\n    },\n    {\n      "id": "stockCrates",\n      "pose": "reach"\n    },\n    {\n      "id": "patchCable",\n      "pose": "crouch",\n      "effect": "sparkle"\n    }\n  ],\n  "hangout": "Lounge",\n  "board": {\n    "x": 410,\n    "y": 84,\n    "w": 117,\n    "h": 13,\n    "askMe": {\n      "x": 538,\n      "y": 84,\n      "w": 34,\n      "h": 13\n    },\n    "stand": {\n      "x": 29,\n      "y": 9\n    }\n  },\n  "oneOnOne": {\n    "x": 46,\n    "y": 26,\n    "facing": "up"\n  },\n  "waitAt": {\n    "x": 34,\n    "y": 26,\n    "facing": "down"\n  },\n  "reportTo": {\n    "x": 27,\n    "y": 14\n  },\n  "work": {\n    "effect": "scroll",\n    "color": "#5EF2FF"\n  },\n  "burst": {\n    "kind": "sparks",\n    "colors": [\n      "#FF3EA5",\n      "#3FF0FF",\n      "#F7E04B",\n      "#B26BFF"\n    ]\n  }\n}';
const __vite_glob_0_8 = {url: new URL("theme-data/neon-district/map.json", import.meta.url).href};
const __vite_glob_0_9 = {url: new URL("theme-data/open-seas/lines.json", import.meta.url).href};
const __vite_glob_0_10 = '{\n  "format": 2,\n  "id": "open-seas",\n  "label": "Open Seas",\n  "base": "own",\n  "inspiredBy": "One Piece and seafaring adventure",\n  "detail": "rich",\n  "scene": {\n    "cell": 16,\n    "width": 64,\n    "height": 32\n  },\n  "tiles": [\n    {\n      "file": "art/floor.png",\n      "cell": 16\n    }\n  ],\n  "rooms": [\n    {\n      "name": "Office",\n      "kind": "desks",\n      "x": 5,\n      "y": 3,\n      "w": 51,\n      "h": 25\n    }\n  ],\n  "seats": [\n    {\n      "name": "Lead seat",\n      "x": 28,\n      "y": 12,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 1",\n      "x": 31,\n      "y": 12,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 2",\n      "x": 35,\n      "y": 12,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 3",\n      "x": 20,\n      "y": 8,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 4",\n      "x": 26,\n      "y": 8,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 5",\n      "x": 36,\n      "y": 8,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 6",\n      "x": 43,\n      "y": 8,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 7",\n      "x": 21,\n      "y": 23,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 8",\n      "x": 26,\n      "y": 23,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 9",\n      "x": 34,\n      "y": 24,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 10",\n      "x": 40,\n      "y": 24,\n      "facing": "up",\n      "room": "Office"\n    }\n  ],\n  "activities": [\n    {\n      "kind": "work",\n      "at": "Office",\n      "weight": 10\n    },\n    {\n      "kind": "chat",\n      "at": "Lounge rug",\n      "weight": 3,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "chat",\n      "at": "Lounge corner",\n      "weight": 2,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "coffee",\n      "at": "Galley stove",\n      "weight": 4,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "snack",\n      "at": "Galley barrel",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "sofa",\n      "at": "Lounge sofa",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "read",\n      "at": "Lounge shelf",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "read",\n      "at": "Chart shelf",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "plant",\n      "at": "Port plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Starboard plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Sick bay",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Fore deck",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "look",\n      "at": "Port rail",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "Starboard rail",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "Top rail",\n      "weight": 1,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "swabDeck",\n      "at": "Main deck",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "swabDeck",\n      "at": "Fore deck",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "spyglass",\n      "at": "Telescope",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "spyglass",\n      "at": "Sextant",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "hoistSail",\n      "at": "Main mast",\n      "weight": 2,\n      "secs": 10\n    },\n    {\n      "kind": "singShanty",\n      "at": "Bow",\n      "weight": 1,\n      "secs": 14\n    },\n    {\n      "kind": "countCargo",\n      "at": "Cargo barrels",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "countCargo",\n      "at": "Port barrels",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "studyChart",\n      "at": "Chart table west",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "studyChart",\n      "at": "Globe",\n      "weight": 1,\n      "secs": 12\n    },\n    {\n      "kind": "studyChart",\n      "at": "Armillary",\n      "weight": 1,\n      "secs": 12\n    }\n  ],\n  "dataShown": {\n    "tag": [\n      "name",\n      "status"\n    ],\n    "desk": [\n      "tool"\n    ],\n    "card": [\n      "role",\n      "engine",\n      "context",\n      "tokens"\n    ]\n  },\n  "colors": {\n    "background": "#18222D"\n  },\n  "inboxThinking": {\n    "fill": "#F1E9D5",\n    "ink": "#26313B",\n    "outline": "#26313B",\n    "shape": "panel",\n    "motion": "dots"\n  },\n  "cover": "art/cover.png",\n  "cast": {\n    "sheet": "art/cast.png",\n    "frameWidth": 48,\n    "frameHeight": 48,\n    "frames": 4,\n    "rows": [\n      "down",\n      "up",\n      "left",\n      "right",\n      "sitDown",\n      "sitUp",\n      "sitLeft",\n      "sitRight",\n      "workDown",\n      "workUp",\n      "workLeft",\n      "workRight",\n      "carryDown",\n      "carryUp",\n      "carryLeft",\n      "carryRight",\n      "stretch",\n      "drink",\n      "read",\n      "use",\n      "talk",\n      "cheer",\n      "nap",\n      "crouch",\n      "reach"\n    ],\n    "scale": 1.15,\n    "characters": [\n      {\n        "name": "Luffa",\n        "column": 0,\n        "avatar": "art/avatars/c0.png",\n        "headshot": "art/headshots/c0.png"\n      },\n      {\n        "name": "Roronoa Zorro",\n        "column": 4,\n        "avatar": "art/avatars/c1.png",\n        "headshot": "art/headshots/c1.png"\n      },\n      {\n        "name": "Nami Wave",\n        "column": 8,\n        "avatar": "art/avatars/c2.png",\n        "headshot": "art/headshots/c2.png"\n      },\n      {\n        "name": "Sanji Sizzle",\n        "column": 12,\n        "avatar": "art/avatars/c3.png",\n        "headshot": "art/headshots/c3.png"\n      },\n      {\n        "name": "Tony Chopperoo",\n        "column": 16,\n        "avatar": "art/avatars/c4.png",\n        "headshot": "art/headshots/c4.png"\n      },\n      {\n        "name": "Usopportunity",\n        "column": 20,\n        "avatar": "art/avatars/c5.png",\n        "headshot": "art/headshots/c5.png"\n      },\n      {\n        "name": "Nico Robbin",\n        "column": 24,\n        "avatar": "art/avatars/c6.png",\n        "headshot": "art/headshots/c6.png"\n      },\n      {\n        "name": "Frankly",\n        "column": 28,\n        "avatar": "art/avatars/c7.png",\n        "headshot": "art/headshots/c7.png"\n      },\n      {\n        "name": "Brook Note",\n        "column": 32,\n        "avatar": "art/avatars/c8.png",\n        "headshot": "art/headshots/c8.png"\n      },\n      {\n        "name": "Jimbay",\n        "column": 36,\n        "avatar": "art/avatars/c9.png",\n        "headshot": "art/headshots/c9.png"\n      }\n    ]\n  },\n  "orchestrator": {\n    "character": 0,\n    "seat": 0\n  },\n  "props": [\n    {\n      "name": "Chair 0",\n      "file": "art/chair-0.png",\n      "x": 433,\n      "y": 177,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 1",\n      "file": "art/chair-1.png",\n      "x": 491,\n      "y": 177,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 2",\n      "file": "art/chair-2.png",\n      "x": 548,\n      "y": 177,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 3",\n      "file": "art/chair-3.png",\n      "x": 314,\n      "y": 125,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 4",\n      "file": "art/chair-4.png",\n      "x": 409,\n      "y": 125,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 5",\n      "file": "art/chair-5.png",\n      "x": 567,\n      "y": 125,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 6",\n      "file": "art/chair-6.png",\n      "x": 689,\n      "y": 125,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 7",\n      "file": "art/chair-7.png",\n      "x": 328,\n      "y": 365,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 8",\n      "file": "art/chair-8.png",\n      "x": 421,\n      "y": 365,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 9",\n      "file": "art/chair-9.png",\n      "x": 547,\n      "y": 365,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 10",\n      "file": "art/chair-10.png",\n      "x": 637,\n      "y": 365,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 0",\n      "file": "art/desk-0.png",\n      "x": 419,\n      "y": 203,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 1",\n      "file": "art/desk-1.png",\n      "x": 289,\n      "y": 89,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 2",\n      "file": "art/desk-2.png",\n      "x": 373,\n      "y": 89,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 3",\n      "file": "art/desk-3.png",\n      "x": 547,\n      "y": 90,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 4",\n      "file": "art/desk-4.png",\n      "x": 661,\n      "y": 92,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 5",\n      "file": "art/desk-5.png",\n      "x": 296,\n      "y": 330,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 6",\n      "file": "art/desk-6.png",\n      "x": 391,\n      "y": 330,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 7",\n      "file": "art/desk-7.png",\n      "x": 515,\n      "y": 330,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 8",\n      "file": "art/desk-8.png",\n      "x": 612,\n      "y": 330,\n      "depth": "sort",\n      "solid": false\n    }\n  ],\n  "stops": [\n    {\n      "name": "Lounge sofa",\n      "x": 8,\n      "y": 10,\n      "facing": "down"\n    },\n    {\n      "name": "Lounge rug",\n      "x": 11,\n      "y": 11,\n      "facing": "up"\n    },\n    {\n      "name": "Lounge corner",\n      "x": 13,\n      "y": 10,\n      "facing": "left"\n    },\n    {\n      "name": "Lounge shelf",\n      "x": 13,\n      "y": 7,\n      "facing": "up"\n    },\n    {\n      "name": "Galley stove",\n      "x": 12,\n      "y": 18,\n      "facing": "down"\n    },\n    {\n      "name": "Galley barrel",\n      "x": 14,\n      "y": 18,\n      "facing": "down"\n    },\n    {\n      "name": "Telescope",\n      "x": 13,\n      "y": 17,\n      "facing": "up"\n    },\n    {\n      "name": "Armillary",\n      "x": 10,\n      "y": 17,\n      "facing": "up"\n    },\n    {\n      "name": "Chart shelf",\n      "x": 17,\n      "y": 15,\n      "facing": "down"\n    },\n    {\n      "name": "Chart table west",\n      "x": 23,\n      "y": 15,\n      "facing": "right"\n    },\n    {\n      "name": "Main mast",\n      "x": 28,\n      "y": 9,\n      "facing": "right"\n    },\n    {\n      "name": "Top rail",\n      "x": 29,\n      "y": 3,\n      "facing": "up"\n    },\n    {\n      "name": "Port plant",\n      "x": 24,\n      "y": 23,\n      "facing": "down"\n    },\n    {\n      "name": "Starboard plant",\n      "x": 37,\n      "y": 23,\n      "facing": "down"\n    },\n    {\n      "name": "Main deck",\n      "x": 30,\n      "y": 23,\n      "facing": "down"\n    },\n    {\n      "name": "Fore deck",\n      "x": 37,\n      "y": 10,\n      "facing": "down"\n    },\n    {\n      "name": "Port rail",\n      "x": 20,\n      "y": 27,\n      "facing": "down"\n    },\n    {\n      "name": "Starboard rail",\n      "x": 48,\n      "y": 27,\n      "facing": "down"\n    },\n    {\n      "name": "Bow",\n      "x": 55,\n      "y": 14,\n      "facing": "right"\n    },\n    {\n      "name": "Globe",\n      "x": 46,\n      "y": 10,\n      "facing": "down"\n    },\n    {\n      "name": "Sextant",\n      "x": 50,\n      "y": 10,\n      "facing": "down"\n    },\n    {\n      "name": "Cargo barrels",\n      "x": 52,\n      "y": 11,\n      "facing": "up"\n    },\n    {\n      "name": "Port barrels",\n      "x": 17,\n      "y": 23,\n      "facing": "down"\n    },\n    {\n      "name": "Sick bay",\n      "x": 44,\n      "y": 23,\n      "facing": "right"\n    }\n  ],\n  "moves": [\n    {\n      "id": "swabDeck",\n      "pose": "crouch",\n      "effect": "splash"\n    },\n    {\n      "id": "spyglass",\n      "pose": "use",\n      "effect": "sparkle"\n    },\n    {\n      "id": "hoistSail",\n      "pose": "reach"\n    },\n    {\n      "id": "singShanty",\n      "pose": "talk",\n      "effect": "notes"\n    },\n    {\n      "id": "countCargo",\n      "pose": "read",\n      "effect": "pages"\n    },\n    {\n      "id": "studyChart",\n      "pose": "read",\n      "effect": "sparkle"\n    }\n  ],\n  "hangout": "Lounge rug",\n  "board": {\n    "x": 454,\n    "y": 208,\n    "w": 94,\n    "h": 46,\n    "askMe": {\n      "x": 423,\n      "y": 207,\n      "w": 26,\n      "h": 47\n    },\n    "stand": {\n      "x": 33,\n      "y": 18\n    }\n  },\n  "oneOnOne": {\n    "x": 12,\n    "y": 9,\n    "facing": "left"\n  },\n  "waitAt": {\n    "x": 33,\n    "y": 26,\n    "facing": "down"\n  },\n  "reportTo": {\n    "x": 27,\n    "y": 12\n  },\n  "work": {\n    "effect": "pages",\n    "color": "#F3E3BF"\n  },\n  "burst": {\n    "kind": "coins",\n    "colors": [\n      "#F7D154",\n      "#E8A93B",\n      "#FFF1A8",\n      "#B8862B"\n    ]\n  }\n}';
const __vite_glob_0_11 = {url: new URL("theme-data/open-seas/map.json", import.meta.url).href};
const __vite_glob_0_12 = {url: new URL("theme-data/playroom/lines.json", import.meta.url).href};
const __vite_glob_0_13 = '{\n  "format": 2,\n  "id": "playroom",\n  "label": "Playroom",\n  "base": "own",\n  "inspiredBy": "Toy Story and living toys",\n  "detail": "rich",\n  "scene": {\n    "cell": 16,\n    "width": 64,\n    "height": 32\n  },\n  "tiles": [\n    {\n      "file": "art/floor.png",\n      "cell": 16\n    }\n  ],\n  "rooms": [\n    {\n      "name": "Office",\n      "kind": "desks",\n      "x": 1,\n      "y": 5,\n      "w": 62,\n      "h": 26\n    }\n  ],\n  "seats": [\n    {\n      "name": "Lead seat",\n      "x": 30,\n      "y": 13,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 1",\n      "x": 14,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 2",\n      "x": 17,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 3",\n      "x": 24,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 4",\n      "x": 26,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 5",\n      "x": 34,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 6",\n      "x": 36,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 7",\n      "x": 43,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 8",\n      "x": 46,\n      "y": 5,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 9",\n      "x": 18,\n      "y": 23,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 10",\n      "x": 21,\n      "y": 23,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 11",\n      "x": 29,\n      "y": 23,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 12",\n      "x": 32,\n      "y": 23,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 13",\n      "x": 40,\n      "y": 23,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 14",\n      "x": 43,\n      "y": 23,\n      "facing": "down",\n      "room": "Office"\n    }\n  ],\n  "activities": [\n    {\n      "kind": "work",\n      "at": "Office",\n      "weight": 10\n    },\n    {\n      "kind": "chat",\n      "at": "Road rug",\n      "weight": 3,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "chat",\n      "at": "Rug corner",\n      "weight": 2,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "coffee",\n      "at": "Snack bar",\n      "weight": 4,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "snack",\n      "at": "Snack bar stool",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "look",\n      "at": "Window",\n      "weight": 2,\n      "pose": "stand",\n      "effect": "sparkle",\n      "secs": 10\n    },\n    {\n      "kind": "sofa",\n      "at": "Bedside",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "read",\n      "at": "Book stack",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "play",\n      "at": "Star ball",\n      "weight": 2,\n      "pose": "reach",\n      "effect": "sparkle",\n      "secs": 10\n    },\n    {\n      "kind": "stretch",\n      "at": "Rug middle",\n      "weight": 2,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Rug trees",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "drumRoll",\n      "at": "Drum",\n      "weight": 1,\n      "pose": "use",\n      "effect": "notes",\n      "secs": 10\n    },\n    {\n      "kind": "clawGrab",\n      "at": "Claw machine",\n      "weight": 1,\n      "pose": "reach",\n      "effect": "sparkle",\n      "secs": 10\n    },\n    {\n      "kind": "spinTop",\n      "at": "Spinning top",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "sparkle",\n      "secs": 8\n    },\n    {\n      "kind": "playXylophone",\n      "at": "Xylophone",\n      "weight": 1,\n      "pose": "use",\n      "effect": "notes",\n      "secs": 10\n    },\n    {\n      "kind": "windTrain",\n      "at": "Toy train",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "steam",\n      "secs": 10\n    },\n    {\n      "kind": "shootMarble",\n      "at": "Marbles",\n      "weight": 1,\n      "pose": "crouch",\n      "effect": "sparkle",\n      "secs": 8\n    },\n    {\n      "kind": "flyKite",\n      "at": "Kite",\n      "weight": 1,\n      "pose": "reach",\n      "secs": 10\n    },\n    {\n      "kind": "monkeyChain",\n      "at": "Monkey barrel",\n      "weight": 1,\n      "pose": "reach",\n      "effect": "hearts",\n      "secs": 10\n    }\n  ],\n  "dataShown": {\n    "tag": [\n      "name",\n      "status"\n    ],\n    "desk": [\n      "tool"\n    ],\n    "card": [\n      "role",\n      "engine",\n      "context",\n      "tokens"\n    ]\n  },\n  "colors": {\n    "background": "#18222D"\n  },\n  "inboxThinking": {\n    "fill": "#F1E9D5",\n    "ink": "#26313B",\n    "outline": "#26313B",\n    "shape": "panel",\n    "motion": "dots"\n  },\n  "cover": "art/cover.png",\n  "cast": {\n    "sheet": "art/cast.png",\n    "frameWidth": 48,\n    "frameHeight": 48,\n    "frames": 4,\n    "characters": [\n      {\n        "name": "Buzz Lightgear",\n        "column": 0,\n        "avatar": "art/avatars/c0.png",\n        "headshot": "art/headshots/c0.png"\n      },\n      {\n        "name": "Woodrow",\n        "column": 4,\n        "avatar": "art/avatars/c1.png",\n        "headshot": "art/headshots/c1.png"\n      },\n      {\n        "name": "Major Crackers",\n        "column": 8,\n        "avatar": "art/avatars/c2.png",\n        "headshot": "art/headshots/c2.png"\n      },\n      {\n        "name": "Dolly Patch",\n        "column": 12,\n        "avatar": "art/avatars/c3.png",\n        "headshot": "art/headshots/c3.png"\n      },\n      {\n        "name": "Rexabyte",\n        "column": 16,\n        "avatar": "art/avatars/c4.png",\n        "headshot": "art/headshots/c4.png"\n      },\n      {\n        "name": "Hammlet",\n        "column": 20,\n        "avatar": "art/avatars/c5.png",\n        "headshot": "art/headshots/c5.png"\n      },\n      {\n        "name": "Motato",\n        "column": 24,\n        "avatar": "art/avatars/c6.png",\n        "headshot": "art/headshots/c6.png"\n      },\n      {\n        "name": "Bo Peepin",\n        "column": 28,\n        "avatar": "art/avatars/c7.png",\n        "headshot": "art/headshots/c7.png"\n      },\n      {\n        "name": "Sargeant Play",\n        "column": 32,\n        "avatar": "art/avatars/c8.png",\n        "headshot": "art/headshots/c8.png"\n      },\n      {\n        "name": "Buttercupcake",\n        "column": 36,\n        "avatar": "art/avatars/c9.png",\n        "headshot": "art/headshots/c9.png"\n      }\n    ],\n    "rows": [\n      "down",\n      "up",\n      "left",\n      "right",\n      "sitDown",\n      "sitUp",\n      "sitLeft",\n      "sitRight",\n      "workDown",\n      "workUp",\n      "workLeft",\n      "workRight",\n      "carryDown",\n      "carryUp",\n      "carryLeft",\n      "carryRight",\n      "stretch",\n      "drink",\n      "read",\n      "use",\n      "talk",\n      "cheer",\n      "nap",\n      "crouch",\n      "reach"\n    ],\n    "scale": 1.15\n  },\n  "orchestrator": {\n    "character": 0,\n    "seat": 0\n  },\n  "props": [\n    {\n      "name": "Chair 0",\n      "file": "art/chair-0.png",\n      "x": 473,\n      "y": 202,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 1",\n      "file": "art/chair-1.png",\n      "x": 224,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 2",\n      "file": "art/chair-2.png",\n      "x": 265,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 3",\n      "file": "art/chair-3.png",\n      "x": 380,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 4",\n      "file": "art/chair-4.png",\n      "x": 418,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 5",\n      "file": "art/chair-5.png",\n      "x": 535,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 6",\n      "file": "art/chair-6.png",\n      "x": 575,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 7",\n      "file": "art/chair-7.png",\n      "x": 692,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 8",\n      "file": "art/chair-8.png",\n      "x": 732,\n      "y": 72,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 9",\n      "file": "art/chair-9.png",\n      "x": 284,\n      "y": 359,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 10",\n      "file": "art/chair-10.png",\n      "x": 328,\n      "y": 359,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 11",\n      "file": "art/chair-11.png",\n      "x": 462,\n      "y": 359,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 12",\n      "file": "art/chair-12.png",\n      "x": 506,\n      "y": 359,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 13",\n      "file": "art/chair-13.png",\n      "x": 637,\n      "y": 360,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 14",\n      "file": "art/chair-14.png",\n      "x": 681,\n      "y": 359,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 0",\n      "file": "art/desk-0.png",\n      "x": 445,\n      "y": 224,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 1",\n      "file": "art/desk-1.png",\n      "x": 202,\n      "y": 95,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 2",\n      "file": "art/desk-2.png",\n      "x": 355,\n      "y": 95,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 3",\n      "file": "art/desk-3.png",\n      "x": 512,\n      "y": 95,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 4",\n      "file": "art/desk-4.png",\n      "x": 669,\n      "y": 95,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 5",\n      "file": "art/desk-5.png",\n      "x": 260,\n      "y": 380,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 6",\n      "file": "art/desk-6.png",\n      "x": 439,\n      "y": 380,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 7",\n      "file": "art/desk-7.png",\n      "x": 613,\n      "y": 380,\n      "depth": "sort",\n      "solid": false\n    }\n  ],\n  "stops": [\n    {\n      "name": "Window",\n      "x": 22,\n      "y": 5,\n      "facing": "up"\n    },\n    {\n      "name": "Bedside",\n      "x": 10,\n      "y": 8,\n      "facing": "left"\n    },\n    {\n      "name": "Spinning top",\n      "x": 20,\n      "y": 10,\n      "facing": "left"\n    },\n    {\n      "name": "Xylophone",\n      "x": 20,\n      "y": 22,\n      "facing": "left"\n    },\n    {\n      "name": "Drum",\n      "x": 48,\n      "y": 12,\n      "facing": "left"\n    },\n    {\n      "name": "Snack bar",\n      "x": 52,\n      "y": 11,\n      "facing": "up"\n    },\n    {\n      "name": "Snack bar stool",\n      "x": 55,\n      "y": 11,\n      "facing": "up"\n    },\n    {\n      "name": "Claw machine",\n      "x": 61,\n      "y": 11,\n      "facing": "up"\n    },\n    {\n      "name": "Book stack",\n      "x": 50,\n      "y": 16,\n      "facing": "left"\n    },\n    {\n      "name": "Road rug",\n      "x": 56,\n      "y": 15,\n      "facing": "down"\n    },\n    {\n      "name": "Rug corner",\n      "x": 54,\n      "y": 17,\n      "facing": "right"\n    },\n    {\n      "name": "Rug middle",\n      "x": 58,\n      "y": 13,\n      "facing": "down"\n    },\n    {\n      "name": "Star ball",\n      "x": 46,\n      "y": 20,\n      "facing": "left"\n    },\n    {\n      "name": "Monkey barrel",\n      "x": 60,\n      "y": 21,\n      "facing": "down"\n    },\n    {\n      "name": "Kite",\n      "x": 51,\n      "y": 26,\n      "facing": "left"\n    },\n    {\n      "name": "Toy train",\n      "x": 27,\n      "y": 28,\n      "facing": "left"\n    },\n    {\n      "name": "Marbles",\n      "x": 36,\n      "y": 29,\n      "facing": "right"\n    },\n    {\n      "name": "Rug trees",\n      "x": 59,\n      "y": 17,\n      "facing": "right"\n    }\n  ],\n  "moves": [\n    {\n      "id": "drumRoll",\n      "pose": "use",\n      "effect": "notes"\n    },\n    {\n      "id": "clawGrab",\n      "pose": "reach",\n      "effect": "sparkle"\n    },\n    {\n      "id": "spinTop",\n      "pose": "crouch",\n      "effect": "sparkle"\n    },\n    {\n      "id": "playXylophone",\n      "pose": "use",\n      "effect": "notes"\n    },\n    {\n      "id": "windTrain",\n      "pose": "crouch",\n      "effect": "steam"\n    },\n    {\n      "id": "shootMarble",\n      "pose": "crouch",\n      "effect": "sparkle"\n    },\n    {\n      "id": "flyKite",\n      "pose": "reach"\n    },\n    {\n      "id": "monkeyChain",\n      "pose": "reach",\n      "effect": "hearts"\n    }\n  ],\n  "hangout": "Road rug",\n  "board": {\n    "x": 504,\n    "y": 17,\n    "w": 95,\n    "h": 43,\n    "askMe": {\n      "x": 662,\n      "y": 16,\n      "w": 82,\n      "h": 36\n    },\n    "stand": {\n      "x": 32,\n      "y": 5\n    }\n  },\n  "oneOnOne": {\n    "x": 52,\n    "y": 20,\n    "facing": "down"\n  },\n  "waitAt": {\n    "x": 33,\n    "y": 29,\n    "facing": "down"\n  },\n  "reportTo": {\n    "x": 34,\n    "y": 14\n  },\n  "work": {\n    "effect": "glow",\n    "color": "#9BDDFF"\n  },\n  "burst": {\n    "kind": "stars",\n    "colors": [\n      "#FEBC01",\n      "#2250B2",\n      "#F93632",\n      "#FCF8F2"\n    ]\n  }\n}\n';
const __vite_glob_0_14 = {url: new URL("theme-data/playroom/map.json", import.meta.url).href};
const __vite_glob_0_15 = {url: new URL("theme-data/starhike/lines.json", import.meta.url).href};
const __vite_glob_0_28 = {url: new URL("theme-data/wizard-school/lines.json", import.meta.url).href};
const __vite_glob_0_29 = '{\n  "format": 2,\n  "id": "wizard-school",\n  "label": "Wizard School",\n  "base": "own",\n  "inspiredBy": "Harry Potter novels and magical boarding schools",\n  "detail": "rich",\n  "scene": {\n    "cell": 16,\n    "width": 64,\n    "height": 32\n  },\n  "tiles": [\n    {\n      "file": "art/floor.png",\n      "cell": 16\n    }\n  ],\n  "rooms": [\n    {\n      "name": "Office",\n      "kind": "desks",\n      "x": 1,\n      "y": 2,\n      "w": 62,\n      "h": 29\n    }\n  ],\n  "seats": [\n    {\n      "name": "Lead seat",\n      "x": 32,\n      "y": 8,\n      "facing": "down",\n      "room": "Office"\n    },\n    {\n      "name": "Station 1",\n      "x": 22,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 2",\n      "x": 25,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 3",\n      "x": 38,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 4",\n      "x": 41,\n      "y": 18,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 5",\n      "x": 22,\n      "y": 23,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 6",\n      "x": 25,\n      "y": 23,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 7",\n      "x": 38,\n      "y": 23,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 8",\n      "x": 41,\n      "y": 23,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 9",\n      "x": 22,\n      "y": 28,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 10",\n      "x": 25,\n      "y": 28,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 11",\n      "x": 38,\n      "y": 28,\n      "facing": "up",\n      "room": "Office"\n    },\n    {\n      "name": "Station 12",\n      "x": 41,\n      "y": 28,\n      "facing": "up",\n      "room": "Office"\n    }\n  ],\n  "activities": [\n    {\n      "kind": "work",\n      "at": "Office",\n      "weight": 10\n    },\n    {\n      "kind": "chat",\n      "at": "Common room",\n      "weight": 3,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "chat",\n      "at": "Tea table",\n      "weight": 2,\n      "pose": "talk",\n      "secs": 14\n    },\n    {\n      "kind": "coffee",\n      "at": "Tea table",\n      "weight": 4,\n      "pose": "drink",\n      "effect": "steam",\n      "secs": 12\n    },\n    {\n      "kind": "snack",\n      "at": "West potions",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "snack",\n      "at": "East potions",\n      "weight": 2,\n      "pose": "drink",\n      "effect": "hearts",\n      "secs": 10\n    },\n    {\n      "kind": "sofa",\n      "at": "West armchair",\n      "weight": 2,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Fireside armchair",\n      "weight": 1,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "East armchair",\n      "weight": 1,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "sofa",\n      "at": "Far armchair",\n      "weight": 1,\n      "pose": "nap",\n      "effect": "zzz",\n      "secs": 30\n    },\n    {\n      "kind": "read",\n      "at": "West stacks",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "read",\n      "at": "East stacks",\n      "weight": 2,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "read",\n      "at": "Star charts",\n      "weight": 1,\n      "pose": "read",\n      "effect": "pages",\n      "secs": 16\n    },\n    {\n      "kind": "plant",\n      "at": "West plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "East plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "plant",\n      "at": "Door plant",\n      "weight": 1,\n      "pose": "stand",\n      "effect": "splash",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Hall west",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "stretch",\n      "at": "Centre aisle",\n      "weight": 1,\n      "pose": "stretch",\n      "secs": 8\n    },\n    {\n      "kind": "look",\n      "at": "West window",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "look",\n      "at": "East window",\n      "weight": 2,\n      "pose": "stand",\n      "secs": 14\n    },\n    {\n      "kind": "castSpell",\n      "at": "Star rug west",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "castSpell",\n      "at": "Star rug east",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "brewPotion",\n      "at": "West cauldron",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "brewPotion",\n      "at": "East cauldron",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "shelveBooks",\n      "at": "West high shelf",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "shelveBooks",\n      "at": "East high shelf",\n      "weight": 1,\n      "secs": 10\n    },\n    {\n      "kind": "stargaze",\n      "at": "Telescope",\n      "weight": 2,\n      "secs": 14\n    },\n    {\n      "kind": "tuneOrrery",\n      "at": "Orrery",\n      "weight": 2,\n      "secs": 12\n    },\n    {\n      "kind": "readTeaLeaves",\n      "at": "Fortune table",\n      "weight": 1,\n      "secs": 12\n    }\n  ],\n  "dataShown": {\n    "tag": [\n      "name",\n      "status"\n    ],\n    "desk": [\n      "tool"\n    ],\n    "card": [\n      "role",\n      "engine",\n      "context",\n      "tokens"\n    ]\n  },\n  "colors": {\n    "background": "#18222D"\n  },\n  "inboxThinking": {\n    "fill": "#F1E9D5",\n    "ink": "#26313B",\n    "outline": "#26313B",\n    "shape": "panel",\n    "motion": "dots"\n  },\n  "cover": "art/cover.png",\n  "cast": {\n    "sheet": "art/cast.png",\n    "frameWidth": 48,\n    "frameHeight": 48,\n    "frames": 4,\n    "rows": [\n      "down",\n      "up",\n      "left",\n      "right",\n      "sitDown",\n      "sitUp",\n      "sitLeft",\n      "sitRight",\n      "workDown",\n      "workUp",\n      "workLeft",\n      "workRight",\n      "carryDown",\n      "carryUp",\n      "carryLeft",\n      "carryRight",\n      "stretch",\n      "drink",\n      "read",\n      "use",\n      "talk",\n      "cheer",\n      "nap",\n      "crouch",\n      "reach"\n    ],\n    "scale": 1.18,\n    "characters": [\n      {\n        "name": "Minerva McGonagiggle",\n        "column": 0,\n        "avatar": "art/avatars/c0.png",\n        "headshot": "art/headshots/c0.png"\n      },\n      {\n        "name": "Rubeus Hagridoodle",\n        "column": 4,\n        "avatar": "art/avatars/c1.png",\n        "headshot": "art/headshots/c1.png"\n      },\n      {\n        "name": "Ron Weaselly",\n        "column": 8,\n        "avatar": "art/avatars/c2.png",\n        "headshot": "art/headshots/c2.png"\n      },\n      {\n        "name": "Hermione Grangerine",\n        "column": 12,\n        "avatar": "art/avatars/c3.png",\n        "headshot": "art/headshots/c3.png"\n      },\n      {\n        "name": "Albus Fumbledore",\n        "column": 16,\n        "avatar": "art/avatars/c4.png",\n        "headshot": "art/headshots/c4.png"\n      },\n      {\n        "name": "Harry Plotter",\n        "column": 20,\n        "avatar": "art/avatars/c5.png",\n        "headshot": "art/headshots/c5.png"\n      },\n      {\n        "name": "Luna Lovegoodle",\n        "column": 24,\n        "avatar": "art/avatars/c6.png",\n        "headshot": "art/headshots/c6.png"\n      },\n      {\n        "name": "Draco Malfluff",\n        "column": 28,\n        "avatar": "art/avatars/c7.png",\n        "headshot": "art/headshots/c7.png"\n      },\n      {\n        "name": "Cho Changeling",\n        "column": 32,\n        "avatar": "art/avatars/c8.png",\n        "headshot": "art/headshots/c8.png"\n      },\n      {\n        "name": "Dobot",\n        "column": 36,\n        "avatar": "art/avatars/c9.png",\n        "headshot": "art/headshots/c9.png"\n      }\n    ]\n  },\n  "orchestrator": {\n    "character": 0,\n    "seat": 0\n  },\n  "props": [\n    {\n      "name": "Chair 0",\n      "file": "art/chair-0.png",\n      "x": 492,\n      "y": 104,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 1",\n      "file": "art/chair-1.png",\n      "x": 341,\n      "y": 260,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 2",\n      "file": "art/chair-2.png",\n      "x": 399,\n      "y": 260,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 3",\n      "file": "art/chair-3.png",\n      "x": 598,\n      "y": 260,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 4",\n      "file": "art/chair-4.png",\n      "x": 655,\n      "y": 260,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 5",\n      "file": "art/chair-5.png",\n      "x": 341,\n      "y": 340,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 6",\n      "file": "art/chair-6.png",\n      "x": 399,\n      "y": 340,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 7",\n      "file": "art/chair-7.png",\n      "x": 598,\n      "y": 340,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 8",\n      "file": "art/chair-8.png",\n      "x": 655,\n      "y": 340,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 9",\n      "file": "art/chair-9.png",\n      "x": 341,\n      "y": 420,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 10",\n      "file": "art/chair-10.png",\n      "x": 399,\n      "y": 420,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 11",\n      "file": "art/chair-11.png",\n      "x": 598,\n      "y": 420,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Chair 12",\n      "file": "art/chair-12.png",\n      "x": 655,\n      "y": 420,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 0",\n      "file": "art/desk-0.png",\n      "x": 418,\n      "y": 136,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 1",\n      "file": "art/desk-1.png",\n      "x": 302,\n      "y": 220,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 2",\n      "file": "art/desk-2.png",\n      "x": 559,\n      "y": 220,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 3",\n      "file": "art/desk-3.png",\n      "x": 302,\n      "y": 301,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 4",\n      "file": "art/desk-4.png",\n      "x": 559,\n      "y": 301,\n      "depth": "sort",\n      "solid": false\n    },\n    {\n      "name": "Desk 5",\n      "file": "art/desk-5.png",\n      "x": 302,\n      "y": 383,\n      "depth": "sort",\n      "solid": false\n    }\n  ],\n  "stops": [\n    {\n      "name": "West window",\n      "x": 23,\n      "y": 8,\n      "facing": "up"\n    },\n    {\n      "name": "East window",\n      "x": 39,\n      "y": 8,\n      "facing": "up"\n    },\n    {\n      "name": "West plant",\n      "x": 20,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "East plant",\n      "x": 44,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "Door plant",\n      "x": 29,\n      "y": 27,\n      "facing": "down"\n    },\n    {\n      "name": "Star rug west",\n      "x": 21,\n      "y": 11,\n      "facing": "down"\n    },\n    {\n      "name": "Star rug east",\n      "x": 40,\n      "y": 11,\n      "facing": "down"\n    },\n    {\n      "name": "Hall west",\n      "x": 17,\n      "y": 11,\n      "facing": "down"\n    },\n    {\n      "name": "Centre aisle",\n      "x": 31,\n      "y": 20,\n      "facing": "down"\n    },\n    {\n      "name": "West potions",\n      "x": 15,\n      "y": 13,\n      "facing": "left"\n    },\n    {\n      "name": "West cauldron",\n      "x": 15,\n      "y": 16,\n      "facing": "left"\n    },\n    {\n      "name": "East potions",\n      "x": 49,\n      "y": 13,\n      "facing": "right"\n    },\n    {\n      "name": "East cauldron",\n      "x": 49,\n      "y": 16,\n      "facing": "right"\n    },\n    {\n      "name": "West stacks",\n      "x": 15,\n      "y": 20,\n      "facing": "left"\n    },\n    {\n      "name": "West high shelf",\n      "x": 15,\n      "y": 24,\n      "facing": "left"\n    },\n    {\n      "name": "East stacks",\n      "x": 49,\n      "y": 20,\n      "facing": "right"\n    },\n    {\n      "name": "East high shelf",\n      "x": 49,\n      "y": 24,\n      "facing": "right"\n    },\n    {\n      "name": "Orrery",\n      "x": 7,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "Telescope",\n      "x": 55,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "Star charts",\n      "x": 53,\n      "y": 9,\n      "facing": "up"\n    },\n    {\n      "name": "Common room",\n      "x": 7,\n      "y": 29,\n      "facing": "up"\n    },\n    {\n      "name": "Tea table",\n      "x": 9,\n      "y": 29,\n      "facing": "left"\n    },\n    {\n      "name": "West armchair",\n      "x": 4,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "Fireside armchair",\n      "x": 11,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "East armchair",\n      "x": 53,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "Far armchair",\n      "x": 60,\n      "y": 28,\n      "facing": "down"\n    },\n    {\n      "name": "Fortune table",\n      "x": 55,\n      "y": 29,\n      "facing": "right"\n    }\n  ],\n  "moves": [\n    {\n      "id": "castSpell",\n      "pose": "use",\n      "effect": "sparkle"\n    },\n    {\n      "id": "brewPotion",\n      "pose": "crouch",\n      "effect": "bubbles"\n    },\n    {\n      "id": "shelveBooks",\n      "pose": "reach",\n      "effect": "pages"\n    },\n    {\n      "id": "stargaze",\n      "pose": "stand",\n      "effect": "sparkle"\n    },\n    {\n      "id": "tuneOrrery",\n      "pose": "reach",\n      "effect": "sparkle"\n    },\n    {\n      "id": "readTeaLeaves",\n      "pose": "drink",\n      "effect": "sparkle"\n    }\n  ],\n  "hangout": "Common room",\n  "board": {\n    "x": 229,\n    "y": 37,\n    "w": 35,\n    "h": 58,\n    "askMe": {\n      "x": 294,\n      "y": 38,\n      "w": 33,\n      "h": 50\n    },\n    "stand": {\n      "x": 15,\n      "y": 8\n    }\n  },\n  "oneOnOne": {\n    "x": 57,\n    "y": 29,\n    "facing": "up"\n  },\n  "waitAt": {\n    "x": 33,\n    "y": 27,\n    "facing": "down"\n  },\n  "reportTo": {\n    "x": 34,\n    "y": 8\n  },\n  "work": {\n    "effect": "sparks",\n    "color": "#FFD86B"\n  },\n  "burst": {\n    "kind": "stars",\n    "colors": [\n      "#F7D154",\n      "#B48CF2",\n      "#FFF1C1",\n      "#5FC9C2"\n    ]\n  }\n}';
const __vite_glob_0_30 = {url: new URL("theme-data/wizard-school/map.json", import.meta.url).href};
const __vite_glob_1_0 = new URL("theme-data/art/8fade69fe02d69a2c90d.png", import.meta.url).href;
const __vite_glob_1_1 = new URL("theme-data/art/7632922663637d8f7039.png", import.meta.url).href;
const __vite_glob_1_2 = new URL("theme-data/art/1273e3e48ed087bda56f.png", import.meta.url).href;
const __vite_glob_1_3 = new URL("theme-data/art/48ea14fc0992552f2701.png", import.meta.url).href;
const __vite_glob_1_4 = new URL("theme-data/art/30e82865cfd302482490.png", import.meta.url).href;
const __vite_glob_1_5 = new URL("theme-data/art/313e6b9aa900cf5c7bf8.png", import.meta.url).href;
const __vite_glob_1_6 = new URL("theme-data/art/9aa940d79dba42b846c9.png", import.meta.url).href;
const __vite_glob_1_7 = new URL("theme-data/art/ff60da5ddd3456c332ec.png", import.meta.url).href;
const __vite_glob_1_8 = new URL("theme-data/art/39902f7a1e921ddc8514.png", import.meta.url).href;
const __vite_glob_1_9 = new URL("theme-data/art/7c00ec18473981a20bfe.png", import.meta.url).href;
const __vite_glob_1_10 = "" + new URL("cast-iOXrXD4C.png", import.meta.url).href;
const __vite_glob_1_11 = "" + new URL("chair-0-Dqx37Uk9.png", import.meta.url).href;
const __vite_glob_1_12 = new URL("theme-data/art/d217d3621386a2e3a2e8.png", import.meta.url).href;
const __vite_glob_1_13 = new URL("theme-data/art/78d0ebfc87617eec09c7.png", import.meta.url).href;
const __vite_glob_1_14 = new URL("theme-data/art/470fc680863c5922af9a.png", import.meta.url).href;
const __vite_glob_1_15 = new URL("theme-data/art/f306c90bce9725e2edac.png", import.meta.url).href;
const __vite_glob_1_16 = new URL("theme-data/art/fb108e89631caf2d2009.png", import.meta.url).href;
const __vite_glob_1_17 = new URL("theme-data/art/8505f69c5a2a8b72ebfc.png", import.meta.url).href;
const __vite_glob_1_18 = new URL("theme-data/art/d81280f99443a512f1c4.png", import.meta.url).href;
const __vite_glob_1_19 = new URL("theme-data/art/b3c828d19e44406dd002.png", import.meta.url).href;
const __vite_glob_1_20 = new URL("theme-data/art/8aea3a60cf5a5e816a36.png", import.meta.url).href;
const __vite_glob_1_21 = new URL("theme-data/art/bcb16bd863ea65090ec4.png", import.meta.url).href;
const __vite_glob_1_22 = new URL("theme-data/art/99a8a1a10a82f8bbb2ed.png", import.meta.url).href;
const __vite_glob_1_23 = new URL("theme-data/art/c8eb606d4f4ce5f5f84f.png", import.meta.url).href;
const __vite_glob_1_24 = "" + new URL("cover-JB0wiq1H.png", import.meta.url).href;
const __vite_glob_1_25 = "" + new URL("desk-0-pZ50hAwk.png", import.meta.url).href;
const __vite_glob_1_26 = "" + new URL("desk-1-B7ygLjCb.png", import.meta.url).href;
const __vite_glob_1_27 = "" + new URL("desk-10-D81FrGbs.png", import.meta.url).href;
const __vite_glob_1_28 = "" + new URL("desk-11-CYuaGUe5.png", import.meta.url).href;
const __vite_glob_1_29 = "" + new URL("desk-2-BKyOasoS.png", import.meta.url).href;
const __vite_glob_1_30 = "" + new URL("desk-3-LcdoHEpa.png", import.meta.url).href;
const __vite_glob_1_31 = "" + new URL("desk-4-Dk3Flpou.png", import.meta.url).href;
const __vite_glob_1_32 = "" + new URL("desk-5-BOin-zJZ.png", import.meta.url).href;
const __vite_glob_1_33 = "" + new URL("desk-6-BKOPhFAD.png", import.meta.url).href;
const __vite_glob_1_34 = "" + new URL("desk-7-B4kOQesT.png", import.meta.url).href;
const __vite_glob_1_35 = "" + new URL("desk-8-Db9yj2l1.png", import.meta.url).href;
const __vite_glob_1_36 = "" + new URL("desk-9-CELafLS4.png", import.meta.url).href;
const __vite_glob_1_37 = "" + new URL("floor-BriQSm5-.png", import.meta.url).href;
const __vite_glob_1_38 = new URL("theme-data/art/e1d6b5150d99baafca02.png", import.meta.url).href;
const __vite_glob_1_39 = new URL("theme-data/art/28715afab45bdcc351f3.png", import.meta.url).href;
const __vite_glob_1_40 = new URL("theme-data/art/af1f9cb2bb2b4802684d.png", import.meta.url).href;
const __vite_glob_1_41 = new URL("theme-data/art/276bdb06e230efeddeab.png", import.meta.url).href;
const __vite_glob_1_42 = new URL("theme-data/art/0614b4d1cbec87b1b3f8.png", import.meta.url).href;
const __vite_glob_1_43 = new URL("theme-data/art/fe7b82968cce2c7fbfba.png", import.meta.url).href;
const __vite_glob_1_44 = new URL("theme-data/art/4b52f741018736a1cdad.png", import.meta.url).href;
const __vite_glob_1_45 = new URL("theme-data/art/6c3b5e9616650bac294d.png", import.meta.url).href;
const __vite_glob_1_46 = new URL("theme-data/art/0ffc35d0983edf8cfa1c.png", import.meta.url).href;
const __vite_glob_1_47 = new URL("theme-data/art/60bc293a3e2fe77e5cee.png", import.meta.url).href;
const __vite_glob_1_48 = new URL("theme-data/art/aaaf88e656537a93ff17.png", import.meta.url).href;
const __vite_glob_1_49 = new URL("theme-data/art/09a8af2561469e9e2092.png", import.meta.url).href;
const __vite_glob_1_50 = new URL("theme-data/art/f9dc17a43d088a44b580.png", import.meta.url).href;
const __vite_glob_1_51 = new URL("theme-data/art/4db627ddd43798c7048a.png", import.meta.url).href;
const __vite_glob_1_52 = new URL("theme-data/art/301a3a854d89d48ec5e6.png", import.meta.url).href;
const __vite_glob_1_53 = new URL("theme-data/art/c99f7574fa6c3afd7a92.png", import.meta.url).href;
const __vite_glob_1_54 = new URL("theme-data/art/6b0a518512de88b58d30.png", import.meta.url).href;
const __vite_glob_1_55 = new URL("theme-data/art/709e2ded4912ca4c8aad.png", import.meta.url).href;
const __vite_glob_1_56 = new URL("theme-data/art/25c06b280089fb3a171f.png", import.meta.url).href;
const __vite_glob_1_57 = new URL("theme-data/art/bdf7fd2c52773716330e.png", import.meta.url).href;
const __vite_glob_1_58 = "" + new URL("cast-DyX0oz_j.png", import.meta.url).href;
const __vite_glob_1_59 = new URL("theme-data/art/e5ec2e7e771f5e0f5fbe.png", import.meta.url).href;
const __vite_glob_1_60 = new URL("theme-data/art/257d12cf40979d3ca573.png", import.meta.url).href;
const __vite_glob_1_61 = new URL("theme-data/art/e6317d73dc2cd8bcd3a5.png", import.meta.url).href;
const __vite_glob_1_62 = new URL("theme-data/art/d65dadd767a4662f4596.png", import.meta.url).href;
const __vite_glob_1_63 = new URL("theme-data/art/3211ba4c4d38696d7159.png", import.meta.url).href;
const __vite_glob_1_64 = new URL("theme-data/art/86ef23d302891326934f.png", import.meta.url).href;
const __vite_glob_1_65 = new URL("theme-data/art/488b042e4cf71bccff03.png", import.meta.url).href;
const __vite_glob_1_66 = new URL("theme-data/art/57013ff34b6848b64399.png", import.meta.url).href;
const __vite_glob_1_67 = new URL("theme-data/art/2328d4b2463a0c191308.png", import.meta.url).href;
const __vite_glob_1_68 = new URL("theme-data/art/1e55186f6232820f73c7.png", import.meta.url).href;
const __vite_glob_1_69 = new URL("theme-data/art/1f136f1f07736525587c.png", import.meta.url).href;
const __vite_glob_1_70 = new URL("theme-data/art/1eca5dad8be4e1653386.png", import.meta.url).href;
const __vite_glob_1_71 = new URL("theme-data/art/cd138d0306a6bf48a77d.png", import.meta.url).href;
const __vite_glob_1_72 = new URL("theme-data/art/1701becc389afe927b3d.png", import.meta.url).href;
const __vite_glob_1_73 = new URL("theme-data/art/4937fb6b0bfa15cff38a.png", import.meta.url).href;
const __vite_glob_1_74 = new URL("theme-data/art/b87f3265080be6ca2c27.png", import.meta.url).href;
const __vite_glob_1_75 = "" + new URL("cover-BNVDAikx.png", import.meta.url).href;
const __vite_glob_1_76 = "" + new URL("desk-0-Dc2ra88R.png", import.meta.url).href;
const __vite_glob_1_77 = "" + new URL("desk-1-F2GFcVwS.png", import.meta.url).href;
const __vite_glob_1_78 = "" + new URL("desk-2-DlO07-yK.png", import.meta.url).href;
const __vite_glob_1_79 = "" + new URL("desk-3-BLCd6BdO.png", import.meta.url).href;
const __vite_glob_1_80 = "" + new URL("desk-4-B1XYpjy0.png", import.meta.url).href;
const __vite_glob_1_81 = "" + new URL("desk-5-CLMpC9dJ.png", import.meta.url).href;
const __vite_glob_1_82 = "" + new URL("desk-6-MsLBVhy6.png", import.meta.url).href;
const __vite_glob_1_83 = "" + new URL("desk-7-Bm2kOM7P.png", import.meta.url).href;
const __vite_glob_1_84 = "" + new URL("desk-8-DWdxnf9I.png", import.meta.url).href;
const __vite_glob_1_85 = "" + new URL("desk-9-D4gVs2xn.png", import.meta.url).href;
const __vite_glob_1_86 = "" + new URL("floor-JbCCgJ2i.png", import.meta.url).href;
const __vite_glob_1_87 = new URL("theme-data/art/426f024a2ab262b1ebea.png", import.meta.url).href;
const __vite_glob_1_88 = new URL("theme-data/art/4b3843c4ddab51958604.png", import.meta.url).href;
const __vite_glob_1_89 = new URL("theme-data/art/0da222ec3912783b8bc6.png", import.meta.url).href;
const __vite_glob_1_90 = new URL("theme-data/art/8f357bc637b424979ae4.png", import.meta.url).href;
const __vite_glob_1_91 = new URL("theme-data/art/3bd872d9583b0922691f.png", import.meta.url).href;
const __vite_glob_1_92 = new URL("theme-data/art/4651679e5029b00b0b9a.png", import.meta.url).href;
const __vite_glob_1_93 = new URL("theme-data/art/131bb94d177bc329ff0e.png", import.meta.url).href;
const __vite_glob_1_94 = new URL("theme-data/art/3e4a5e42351a4aa4dbe6.png", import.meta.url).href;
const __vite_glob_1_95 = new URL("theme-data/art/3fb2e30c51c35a7f2827.png", import.meta.url).href;
const __vite_glob_1_96 = new URL("theme-data/art/878604b61958324af82b.png", import.meta.url).href;
const __vite_glob_1_97 = new URL("theme-data/art/48c7392adc1cad03f832.png", import.meta.url).href;
const __vite_glob_1_98 = new URL("theme-data/art/0a651d0f49757d0f0700.png", import.meta.url).href;
const __vite_glob_1_99 = new URL("theme-data/art/c114995f217926903ab1.png", import.meta.url).href;
const __vite_glob_1_100 = new URL("theme-data/art/4f233defbade72b42719.png", import.meta.url).href;
const __vite_glob_1_101 = new URL("theme-data/art/6157671f1574ed32535e.png", import.meta.url).href;
const __vite_glob_1_102 = new URL("theme-data/art/8ecf9a20fc62691e99ec.png", import.meta.url).href;
const __vite_glob_1_103 = new URL("theme-data/art/7b0b47c69140a98c4135.png", import.meta.url).href;
const __vite_glob_1_104 = new URL("theme-data/art/c32f6cab9d2f2a9340bd.png", import.meta.url).href;
const __vite_glob_1_105 = new URL("theme-data/art/6ba2ce9b1692095481e3.png", import.meta.url).href;
const __vite_glob_1_106 = new URL("theme-data/art/2eeb3033c748e861f8c4.png", import.meta.url).href;
const __vite_glob_1_107 = "" + new URL("cast-D88i6SgE.png", import.meta.url).href;
const __vite_glob_1_108 = new URL("theme-data/art/9a13394c8a520ccc1f73.png", import.meta.url).href;
const __vite_glob_1_109 = new URL("theme-data/art/2fe8f34d6afca8f139f6.png", import.meta.url).href;
const __vite_glob_1_110 = new URL("theme-data/art/8a4cd13c114a7477b2cf.png", import.meta.url).href;
const __vite_glob_1_111 = new URL("theme-data/art/b6783f96e0999aa39ca9.png", import.meta.url).href;
const __vite_glob_1_112 = new URL("theme-data/art/5872dbe62865fb776782.png", import.meta.url).href;
const __vite_glob_1_113 = new URL("theme-data/art/db39ca31540f11623cde.png", import.meta.url).href;
const __vite_glob_1_114 = new URL("theme-data/art/31cfdb3f06b689b9f25e.png", import.meta.url).href;
const __vite_glob_1_115 = new URL("theme-data/art/c3f3140ef588f641b4a3.png", import.meta.url).href;
const __vite_glob_1_116 = new URL("theme-data/art/f4794bb990f9018f66f6.png", import.meta.url).href;
const __vite_glob_1_117 = new URL("theme-data/art/596dc73f13ec7be3d31c.png", import.meta.url).href;
const __vite_glob_1_118 = new URL("theme-data/art/f563129b572933db8b6d.png", import.meta.url).href;
const __vite_glob_1_119 = new URL("theme-data/art/8405a611924b6c179920.png", import.meta.url).href;
const __vite_glob_1_120 = new URL("theme-data/art/b9fae6bdc1ccc1ef5e99.png", import.meta.url).href;
const __vite_glob_1_121 = new URL("theme-data/art/259d43a5aa47ef74657a.png", import.meta.url).href;
const __vite_glob_1_122 = new URL("theme-data/art/d010bc6d72c73f796552.png", import.meta.url).href;
const __vite_glob_1_123 = new URL("theme-data/art/5b6dac874a29b9442aa2.png", import.meta.url).href;
const __vite_glob_1_124 = new URL("theme-data/art/bdca7b1593e956f65ede.png", import.meta.url).href;
const __vite_glob_1_125 = new URL("theme-data/art/36404ce2be2b76fb3b12.png", import.meta.url).href;
const __vite_glob_1_126 = new URL("theme-data/art/a5ca62d2186e6b511443.png", import.meta.url).href;
const __vite_glob_1_127 = new URL("theme-data/art/cf8ae6e0b602cfdd82f0.png", import.meta.url).href;
const __vite_glob_1_128 = new URL("theme-data/art/490bef744644845acd6c.png", import.meta.url).href;
const __vite_glob_1_129 = new URL("theme-data/art/3986e5fad7bedfb40ced.png", import.meta.url).href;
const __vite_glob_1_130 = new URL("theme-data/art/8e970095a3c585e628f3.png", import.meta.url).href;
const __vite_glob_1_131 = new URL("theme-data/art/bfd82351f1fd8367a86e.png", import.meta.url).href;
const __vite_glob_1_132 = new URL("theme-data/art/b35acc6bb9c270880ffd.png", import.meta.url).href;
const __vite_glob_1_133 = "" + new URL("cover-voRey70X.png", import.meta.url).href;
const __vite_glob_1_134 = "" + new URL("desk-0-BsJ5DbGy.png", import.meta.url).href;
const __vite_glob_1_135 = "" + new URL("desk-1-yN28PqzC.png", import.meta.url).href;
const __vite_glob_1_136 = "" + new URL("desk-10-04FQBUB3.png", import.meta.url).href;
const __vite_glob_1_137 = "" + new URL("desk-2-BYhUFHl9.png", import.meta.url).href;
const __vite_glob_1_138 = "" + new URL("desk-3-BtN50vPB.png", import.meta.url).href;
const __vite_glob_1_139 = "" + new URL("desk-4-DDiy1AWk.png", import.meta.url).href;
const __vite_glob_1_140 = "" + new URL("desk-5-Cv7PaCoo.png", import.meta.url).href;
const __vite_glob_1_141 = "" + new URL("desk-6-CGmtIRR9.png", import.meta.url).href;
const __vite_glob_1_142 = "" + new URL("desk-7-CoLyhkKW.png", import.meta.url).href;
const __vite_glob_1_143 = "" + new URL("desk-8-BQhlDXv2.png", import.meta.url).href;
const __vite_glob_1_144 = "" + new URL("desk-9-CK4zy4UH.png", import.meta.url).href;
const __vite_glob_1_145 = "" + new URL("floor-DGmI4lJB.png", import.meta.url).href;
const __vite_glob_1_146 = new URL("theme-data/art/1687667d7086922b63be.png", import.meta.url).href;
const __vite_glob_1_147 = new URL("theme-data/art/58e4c1483ddc594a73f7.png", import.meta.url).href;
const __vite_glob_1_148 = new URL("theme-data/art/f8fd79ea9b63719f35e2.png", import.meta.url).href;
const __vite_glob_1_149 = new URL("theme-data/art/d6f3573408717fdcde8e.png", import.meta.url).href;
const __vite_glob_1_150 = new URL("theme-data/art/2fb8c672dee6d746c9fc.png", import.meta.url).href;
const __vite_glob_1_151 = new URL("theme-data/art/fe8c8f0ab82fba8dd316.png", import.meta.url).href;
const __vite_glob_1_152 = new URL("theme-data/art/4b1a9e0f48f3ae5df401.png", import.meta.url).href;
const __vite_glob_1_153 = new URL("theme-data/art/e66fdd2a70e6444698ac.png", import.meta.url).href;
const __vite_glob_1_154 = new URL("theme-data/art/eeaf80b5c8a3ebbe0536.png", import.meta.url).href;
const __vite_glob_1_155 = new URL("theme-data/art/d5191d78b047ea242bc3.png", import.meta.url).href;
const __vite_glob_1_156 = new URL("theme-data/art/68c27bd3ec059c73dfb4.png", import.meta.url).href;
const __vite_glob_1_157 = new URL("theme-data/art/f7bdbe172eb75beb97bd.png", import.meta.url).href;
const __vite_glob_1_158 = new URL("theme-data/art/acc6bc039c67e901791b.png", import.meta.url).href;
const __vite_glob_1_159 = new URL("theme-data/art/b72dd24e92950d54ab0c.png", import.meta.url).href;
const __vite_glob_1_160 = new URL("theme-data/art/9923d27e249536400f8e.png", import.meta.url).href;
const __vite_glob_1_161 = new URL("theme-data/art/bca123e61c13449a770b.png", import.meta.url).href;
const __vite_glob_1_162 = new URL("theme-data/art/4e64ded3eb05a5d618ee.png", import.meta.url).href;
const __vite_glob_1_163 = new URL("theme-data/art/074a3479658fd37a3fa3.png", import.meta.url).href;
const __vite_glob_1_164 = new URL("theme-data/art/1a6730d6111aa414feb8.png", import.meta.url).href;
const __vite_glob_1_165 = new URL("theme-data/art/8a30f21b0fb1b37cb3c4.png", import.meta.url).href;
const __vite_glob_1_166 = "" + new URL("cast-mFOkcQgC.png", import.meta.url).href;
const __vite_glob_1_167 = new URL("theme-data/art/33e0d62ca4dfedc4a9ed.png", import.meta.url).href;
const __vite_glob_1_168 = new URL("theme-data/art/322d9f925080bd31cc4c.png", import.meta.url).href;
const __vite_glob_1_169 = new URL("theme-data/art/c1f66d4fc728c175ae1f.png", import.meta.url).href;
const __vite_glob_1_170 = new URL("theme-data/art/e8826508dcb50238a408.png", import.meta.url).href;
const __vite_glob_1_171 = new URL("theme-data/art/acd9fce2f49d96e54ac1.png", import.meta.url).href;
const __vite_glob_1_172 = new URL("theme-data/art/9999552b70201ead7de5.png", import.meta.url).href;
const __vite_glob_1_173 = new URL("theme-data/art/65be259f9b60c63d84ae.png", import.meta.url).href;
const __vite_glob_1_174 = new URL("theme-data/art/0f6565ca1a379a2c0b50.png", import.meta.url).href;
const __vite_glob_1_175 = new URL("theme-data/art/1fabf8857907d8e797a8.png", import.meta.url).href;
const __vite_glob_1_176 = new URL("theme-data/art/fa2a553f715d6bb1a388.png", import.meta.url).href;
const __vite_glob_1_177 = new URL("theme-data/art/a5acb389027cd422e5fa.png", import.meta.url).href;
const __vite_glob_1_178 = "" + new URL("cover-B7Qm-KDg.png", import.meta.url).href;
const __vite_glob_1_179 = "" + new URL("desk-0-BY6XciaD.png", import.meta.url).href;
const __vite_glob_1_180 = "" + new URL("desk-1-BbhHKQ_0.png", import.meta.url).href;
const __vite_glob_1_181 = "" + new URL("desk-2-B8UdcVn_.png", import.meta.url).href;
const __vite_glob_1_182 = "" + new URL("desk-3-CF98Xn5A.png", import.meta.url).href;
const __vite_glob_1_183 = "" + new URL("desk-4-D1HW75QL.png", import.meta.url).href;
const __vite_glob_1_184 = "" + new URL("desk-5-o5hSQTyT.png", import.meta.url).href;
const __vite_glob_1_185 = "" + new URL("desk-6-By6X1OXx.png", import.meta.url).href;
const __vite_glob_1_186 = "" + new URL("desk-7-DkIXpbw3.png", import.meta.url).href;
const __vite_glob_1_187 = "" + new URL("desk-8-CNIYof6r.png", import.meta.url).href;
const __vite_glob_1_188 = "" + new URL("floor-C9uQlGrZ.png", import.meta.url).href;
const __vite_glob_1_189 = new URL("theme-data/art/d87af5121a1b708fca4f.png", import.meta.url).href;
const __vite_glob_1_190 = new URL("theme-data/art/f15d103b9ac03aa20781.png", import.meta.url).href;
const __vite_glob_1_191 = new URL("theme-data/art/b1a629fc52e74f6ad0ec.png", import.meta.url).href;
const __vite_glob_1_192 = new URL("theme-data/art/5556c96dddc8b48a3ce9.png", import.meta.url).href;
const __vite_glob_1_193 = new URL("theme-data/art/10986e222c379baff2fc.png", import.meta.url).href;
const __vite_glob_1_194 = new URL("theme-data/art/e9e10e0cc83e561ce843.png", import.meta.url).href;
const __vite_glob_1_195 = new URL("theme-data/art/603fb53c051abe1c1162.png", import.meta.url).href;
const __vite_glob_1_196 = new URL("theme-data/art/38729abc29e7a2d2b28d.png", import.meta.url).href;
const __vite_glob_1_197 = new URL("theme-data/art/f74b4da17eb8f6bc7b1f.png", import.meta.url).href;
const __vite_glob_1_198 = new URL("theme-data/art/4f0d9f3bbaa11e6d7763.png", import.meta.url).href;
const __vite_glob_1_199 = new URL("theme-data/art/7ad6f3587aba557dc7f1.png", import.meta.url).href;
const __vite_glob_1_200 = new URL("theme-data/art/0048581ce2f4ec4eefd9.png", import.meta.url).href;
const __vite_glob_1_201 = new URL("theme-data/art/9b58e808e74459f414d3.png", import.meta.url).href;
const __vite_glob_1_202 = new URL("theme-data/art/ec558ff30081c0f174c8.png", import.meta.url).href;
const __vite_glob_1_203 = new URL("theme-data/art/d075c9e8b7acbe3b633d.png", import.meta.url).href;
const __vite_glob_1_204 = new URL("theme-data/art/7422dd321bf7c73b8652.png", import.meta.url).href;
const __vite_glob_1_205 = new URL("theme-data/art/7c972e72931d01e1a0cf.png", import.meta.url).href;
const __vite_glob_1_206 = new URL("theme-data/art/09e136489a875449d7f3.png", import.meta.url).href;
const __vite_glob_1_207 = new URL("theme-data/art/fd1d82cd355933c048ea.png", import.meta.url).href;
const __vite_glob_1_208 = new URL("theme-data/art/a1bd73e2332ce54712aa.png", import.meta.url).href;
const __vite_glob_1_209 = "" + new URL("cast-BrH_d9XF.png", import.meta.url).href;
const __vite_glob_1_210 = new URL("theme-data/art/18b56abdfddf9750fd89.png", import.meta.url).href;
const __vite_glob_1_211 = new URL("theme-data/art/34cb9ebe96b6862a2e5e.png", import.meta.url).href;
const __vite_glob_1_212 = new URL("theme-data/art/5a6b1da8fe7f0f11c092.png", import.meta.url).href;
const __vite_glob_1_213 = new URL("theme-data/art/7f8c13a291b2ed505f4e.png", import.meta.url).href;
const __vite_glob_1_214 = new URL("theme-data/art/7b0d786fa080c191771f.png", import.meta.url).href;
const __vite_glob_1_215 = new URL("theme-data/art/c3009609cd5c68086fb9.png", import.meta.url).href;
const __vite_glob_1_216 = new URL("theme-data/art/59f20aea7797ebdfce91.png", import.meta.url).href;
const __vite_glob_1_217 = new URL("theme-data/art/2f513d220cc96c26be89.png", import.meta.url).href;
const __vite_glob_1_218 = new URL("theme-data/art/b67c9f6971b9ec87bcb6.png", import.meta.url).href;
const __vite_glob_1_219 = new URL("theme-data/art/e341c21891022c36dc80.png", import.meta.url).href;
const __vite_glob_1_220 = new URL("theme-data/art/d935ac715470bf2c733a.png", import.meta.url).href;
const __vite_glob_1_221 = new URL("theme-data/art/37184f98e6a8d07b18c1.png", import.meta.url).href;
const __vite_glob_1_222 = new URL("theme-data/art/d2a42f89174ab7cc1125.png", import.meta.url).href;
const __vite_glob_1_223 = new URL("theme-data/art/d1039f69d0469e28adb1.png", import.meta.url).href;
const __vite_glob_1_224 = new URL("theme-data/art/85bc9ff40e4a2737ed42.png", import.meta.url).href;
const __vite_glob_1_225 = "" + new URL("cover-P1QyiQzr.png", import.meta.url).href;
const __vite_glob_1_226 = "" + new URL("desk-0-CgDzJ5u7.png", import.meta.url).href;
const __vite_glob_1_227 = "" + new URL("desk-1-D4cNry3m.png", import.meta.url).href;
const __vite_glob_1_228 = "" + new URL("desk-2-CKC-JuQy.png", import.meta.url).href;
const __vite_glob_1_229 = "" + new URL("desk-3-D3jooVdr.png", import.meta.url).href;
const __vite_glob_1_230 = "" + new URL("desk-4-DORm8rPc.png", import.meta.url).href;
const __vite_glob_1_231 = "" + new URL("desk-5-CuFLEs5L.png", import.meta.url).href;
const __vite_glob_1_232 = "" + new URL("desk-6-TB-OIPsU.png", import.meta.url).href;
const __vite_glob_1_233 = "" + new URL("desk-7-B4i0i5UN.png", import.meta.url).href;
const __vite_glob_1_234 = "" + new URL("floor-notoqc1F.png", import.meta.url).href;
const __vite_glob_1_235 = new URL("theme-data/art/925b0ac5db8f9ffad2ac.png", import.meta.url).href;
const __vite_glob_1_236 = new URL("theme-data/art/d87dea24a0bb806dd7f0.png", import.meta.url).href;
const __vite_glob_1_237 = new URL("theme-data/art/2ef6328c23ed221b0ebf.png", import.meta.url).href;
const __vite_glob_1_238 = "" + new URL("c3-CnzQ2lF2.png", import.meta.url).href;
const __vite_glob_1_239 = new URL("theme-data/art/a4ef42f078a0aaced0e6.png", import.meta.url).href;
const __vite_glob_1_240 = new URL("theme-data/art/abdf73c55fa869712554.png", import.meta.url).href;
const __vite_glob_1_241 = new URL("theme-data/art/58218bf91183fd037554.png", import.meta.url).href;
const __vite_glob_1_242 = new URL("theme-data/art/2262431d948161201186.png", import.meta.url).href;
const __vite_glob_1_243 = new URL("theme-data/art/e3a4479fb5dc2072b1d2.png", import.meta.url).href;
const __vite_glob_1_244 = new URL("theme-data/art/d337cc74a59e11cb8eec.png", import.meta.url).href;
const __vite_glob_1_245 = "" + new URL("bridge-decor-BVJg4vDk.png", import.meta.url).href;
const __vite_glob_1_246 = new URL("theme-data/art/445ee450fd8cad978cd8.png", import.meta.url).href;
const __vite_glob_1_247 = new URL("theme-data/art/bfe07463fccad4da4902.png", import.meta.url).href;
const __vite_glob_1_248 = new URL("theme-data/art/46cbfb3584e0f059bbd8.png", import.meta.url).href;
const __vite_glob_1_249 = "" + new URL("ship-deck-DvmxP1DY.png", import.meta.url).href;
const __vite_glob_1_250 = new URL("theme-data/art/816ae87efb01cd495fdb.png", import.meta.url).href;
const __vite_glob_1_251 = new URL("theme-data/art/1a7982ea28d57b4776d3.png", import.meta.url).href;
const __vite_glob_1_252 = new URL("theme-data/art/d5ef117b7aa76aafad27.png", import.meta.url).href;
const __vite_glob_1_253 = new URL("theme-data/art/751230f614e94856ce46.png", import.meta.url).href;
const __vite_glob_1_254 = new URL("theme-data/art/f7bf01bfda63b0cdcd74.png", import.meta.url).href;
const __vite_glob_1_255 = new URL("theme-data/art/13ccb0d30a13ea6abeee.png", import.meta.url).href;
const __vite_glob_1_256 = new URL("theme-data/art/fa653e67cdae5bdb59fa.png", import.meta.url).href;
const __vite_glob_1_257 = new URL("theme-data/art/4359e725de081caf89b2.png", import.meta.url).href;
const __vite_glob_1_258 = new URL("theme-data/art/a5e17f75273eae4bba27.png", import.meta.url).href;
const __vite_glob_1_259 = new URL("theme-data/art/68f6abd0275fd5a0f54f.png", import.meta.url).href;
const __vite_glob_1_260 = new URL("theme-data/art/f7823bd6bcadd8f5ccac.png", import.meta.url).href;
const __vite_glob_1_261 = new URL("theme-data/art/fc340502c9dda32271b2.png", import.meta.url).href;
const __vite_glob_1_262 = new URL("theme-data/art/d310efa791283525cbd3.png", import.meta.url).href;
const __vite_glob_1_263 = new URL("theme-data/art/581a2df7d0ffff9998da.png", import.meta.url).href;
const __vite_glob_1_264 = new URL("theme-data/art/aa53f2e32d741468c62f.png", import.meta.url).href;
const __vite_glob_1_265 = new URL("theme-data/art/de28c6d9d472efc8837d.png", import.meta.url).href;
const __vite_glob_1_266 = "" + new URL("cast-DCu8TgyC.png", import.meta.url).href;
const __vite_glob_1_267 = "" + new URL("chair-0-Cx9514v4.png", import.meta.url).href;
const __vite_glob_1_268 = new URL("theme-data/art/fab24ac2da8a0a875cff.png", import.meta.url).href;
const __vite_glob_1_269 = new URL("theme-data/art/2bc26abbdaa50adb1adc.png", import.meta.url).href;
const __vite_glob_1_270 = new URL("theme-data/art/0f48a96096e7f61b4df3.png", import.meta.url).href;
const __vite_glob_1_271 = new URL("theme-data/art/d20cf341a59adfc41fff.png", import.meta.url).href;
const __vite_glob_1_272 = new URL("theme-data/art/fcfd563cb7a07632ec9c.png", import.meta.url).href;
const __vite_glob_1_273 = new URL("theme-data/art/bf2b8b9bc6b7632d864c.png", import.meta.url).href;
const __vite_glob_1_274 = new URL("theme-data/art/66aa2ed8148c6871e99d.png", import.meta.url).href;
const __vite_glob_1_275 = new URL("theme-data/art/81d8f33ecacb5b7d9c55.png", import.meta.url).href;
const __vite_glob_1_276 = new URL("theme-data/art/3d397710d02c017efeb7.png", import.meta.url).href;
const __vite_glob_1_277 = new URL("theme-data/art/d9caf43d5734e09ea419.png", import.meta.url).href;
const __vite_glob_1_278 = new URL("theme-data/art/36c42cab0aef9b29a7c9.png", import.meta.url).href;
const __vite_glob_1_279 = new URL("theme-data/art/8cce055c52442d9afb49.png", import.meta.url).href;
const __vite_glob_1_280 = "" + new URL("cover-DdBB5d9U.png", import.meta.url).href;
const __vite_glob_1_281 = "" + new URL("desk-0-esK0MtfP.png", import.meta.url).href;
const __vite_glob_1_282 = "" + new URL("desk-1-D6qGjZlq.png", import.meta.url).href;
const __vite_glob_1_283 = "" + new URL("desk-2-B51nBLlR.png", import.meta.url).href;
const __vite_glob_1_284 = "" + new URL("desk-3-C6cbclsD.png", import.meta.url).href;
const __vite_glob_1_285 = "" + new URL("desk-4-LK8mETVr.png", import.meta.url).href;
const __vite_glob_1_286 = "" + new URL("desk-5-BvvqVLOz.png", import.meta.url).href;
const __vite_glob_1_287 = "" + new URL("floor-B5Qx_zjY.png", import.meta.url).href;
const __vite_glob_1_288 = new URL("theme-data/art/747bc95d279ac6ce73bf.png", import.meta.url).href;
const __vite_glob_1_289 = new URL("theme-data/art/95457751823563b5a449.png", import.meta.url).href;
const __vite_glob_1_290 = new URL("theme-data/art/16203c8c8e62e0964c5e.png", import.meta.url).href;
const __vite_glob_1_291 = new URL("theme-data/art/8a51abb342353e55ffcb.png", import.meta.url).href;
const __vite_glob_1_292 = new URL("theme-data/art/09601e57bb34a03a785a.png", import.meta.url).href;
const __vite_glob_1_293 = new URL("theme-data/art/0bb25be597290cb35d48.png", import.meta.url).href;
const __vite_glob_1_294 = new URL("theme-data/art/d2abed4c9f16832fb53e.png", import.meta.url).href;
const __vite_glob_1_295 = new URL("theme-data/art/7faadefc45a6a2579b54.png", import.meta.url).href;
const __vite_glob_1_296 = new URL("theme-data/art/76b20b1e1935f9e0631a.png", import.meta.url).href;
const __vite_glob_1_297 = new URL("theme-data/art/e217e10507e6a542af75.png", import.meta.url).href;
const OWN_MAP_CAPS = { layers: 8, doors: 16, tiles: 65535 };
const OWN_LINES_CAPS = { perMoment: 24, length: 60, exchanges: 48, exchangeLines: { min: 2, max: 4 } };
const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const isInt = (v, lo, hi) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const LAYER_NAME_RE = /^[A-Za-z0-9][A-Za-z0-9 _-]{0,39}$/;
const LANGUAGE_RE = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const UNSAFE_TEXT_RE = /[\p{Cc}؜‎‏‪-‮⁦-⁩]/u;
function parseOwnMap(raw, scene) {
  const no = (detail) => ({ ok: false, detail: `map.json: ${detail}` });
  const cells = scene.width * scene.height;
  if (!isObj(raw)) return no("not a JSON object");
  const extra = Object.keys(raw).find((k) => !["layers", "walk", "doors"].includes(k));
  if (extra !== void 0) return no(`"${extra}" is not part of the format`);
  if (!Array.isArray(raw.layers) || !raw.layers.length || raw.layers.length > OWN_MAP_CAPS.layers) return no(`"layers" must list 1 to ${OWN_MAP_CAPS.layers} layers`);
  const layers = [];
  for (const l of raw.layers) {
    if (!isObj(l) || Object.keys(l).some((k) => k !== "name" && k !== "data") || typeof l.name !== "string" || !LAYER_NAME_RE.test(l.name)) return no('a layer must be { name, data }, its name 1 to 40 letters, digits, spaces, "_" and "-"');
    if (layers.some((x) => x.name.toLowerCase() === l.name.toLowerCase())) return no(`two layers are named "${l.name}"`);
    if (!Array.isArray(l.data) || l.data.length !== cells || !l.data.every((v) => isInt(v, 0, OWN_MAP_CAPS.tiles))) return no(`the layer "${l.name}" must hold ${cells} whole numbers, one a cell (${scene.width} by ${scene.height}), 0 for none`);
    layers.push({ name: l.name, data: [...l.data] });
  }
  if (!Array.isArray(raw.walk) || raw.walk.length !== cells || !raw.walk.every((v) => v === 0 || v === 1)) return no(`"walk" must hold ${cells} numbers, 1 where people can walk and 0 where they cannot`);
  if (!Array.isArray(raw.doors) || !raw.doors.length || raw.doors.length > OWN_MAP_CAPS.doors) return no(`"doors" must list 1 to ${OWN_MAP_CAPS.doors} doors; the first is the entrance`);
  const doors = [];
  for (const d of raw.doors) {
    if (!isObj(d) || Object.keys(d).some((k) => k !== "x" && k !== "y") || !isInt(d.x, 0, scene.width - 1) || !isInt(d.y, 0, scene.height - 1)) return no("a door must be { x, y }, a cell inside the scene");
    if (doors.some((x) => x.x === d.x && x.y === d.y)) return no(`two doors are on the cell ${d.x}, ${d.y}`);
    doors.push({ x: d.x, y: d.y });
  }
  return { ok: true, value: { layers, walk: [...raw.walk], doors } };
}
const BRACE_RE = /\{[^{}]*\}|[{}]/g;
const PLACEHOLDER_SET = new Set(LINE_PLACEHOLDERS.map((p) => `{${p}}`));
function lineProblem(x) {
  if (typeof x !== "string" || x.trim().length === 0 || x.length > OWN_LINES_CAPS.length || UNSAFE_TEXT_RE.test(x)) return `a line that is empty, longer than ${OWN_LINES_CAPS.length} characters, or has a control or direction character`;
  const brace = (x.match(BRACE_RE) ?? []).find((b) => !PLACEHOLDER_SET.has(b));
  if (brace !== void 0) return `a line with "${brace.slice(0, 20)}"; the only placeholders are ${LINE_PLACEHOLDERS.map((p) => `{${p}}`).join(", ")}`;
  return null;
}
function parseOwnLines(raw, moves = []) {
  const no = (detail) => ({ ok: false, detail: `lines.json: ${detail}` });
  if (!isObj(raw)) return no("not a JSON object");
  const out = {};
  for (const [moment, byLanguage] of Object.entries(raw)) {
    if (moment === EXCHANGES_KEY) {
      const ex = parseOwnExchanges(byLanguage);
      if (!ex.ok) return { ok: false, detail: ex.detail };
      continue;
    }
    if (!LINE_MOMENTS.includes(moment) && !moves.includes(moment)) return no(`"${moment.slice(0, 40)}" is not a moment. The moments are ${LINE_MOMENTS.join(", ")}, and the ids of the theme's moves`);
    if (!isObj(byLanguage)) return no(`"${moment}" must map languages to lines`);
    out[moment] = {};
    for (const [language, lines] of Object.entries(byLanguage)) {
      if (!LANGUAGE_RE.test(language)) return no(`"${moment}" has a language that is not a language code: ${language.slice(0, 20)}`);
      if (!Array.isArray(lines) || lines.length > OWN_LINES_CAPS.perMoment) return no(`"${moment}.${language}" must list at most ${OWN_LINES_CAPS.perMoment} lines`);
      const wrong = lines.map(lineProblem).find((p) => p !== null);
      if (wrong) return no(`"${moment}.${language}" holds ${wrong}`);
      out[moment][language] = [...lines];
    }
  }
  return { ok: true, value: out };
}
function parseOwnLinesFile(raw, moves = []) {
  const lines = parseOwnLines(raw, moves);
  if (!lines.ok) return lines;
  const talks = parseOwnExchanges(raw[EXCHANGES_KEY]);
  return talks.ok ? { ok: true, value: { lines: lines.value, exchanges: talks.value } } : talks;
}
function parseOwnExchanges(raw) {
  const no = (detail) => ({ ok: false, detail: `lines.json: ${detail}` });
  if (raw === void 0) return { ok: true, value: {} };
  if (!isObj(raw)) return no(`"${EXCHANGES_KEY}" must map languages to talks`);
  const out = {};
  const { min, max } = OWN_LINES_CAPS.exchangeLines;
  for (const [language, talks] of Object.entries(raw)) {
    if (!LANGUAGE_RE.test(language)) return no(`"${EXCHANGES_KEY}" has a language that is not a language code: ${language.slice(0, 20)}`);
    if (!Array.isArray(talks) || talks.length > OWN_LINES_CAPS.exchanges) return no(`"${EXCHANGES_KEY}.${language}" must list at most ${OWN_LINES_CAPS.exchanges} talks`);
    for (const talk of talks) {
      if (!Array.isArray(talk) || talk.length < min || talk.length > max) return no(`"${EXCHANGES_KEY}.${language}" holds a talk that is not a list of ${min} to ${max} lines`);
      const wrong = talk.map(lineProblem).find((p) => p !== null);
      if (wrong) return no(`"${EXCHANGES_KEY}.${language}" holds ${wrong}`);
    }
    out[language] = talks.map((t) => [...t]);
  }
  return { ok: true, value: out };
}
function propFootCells(p, size, scene) {
  const c = scene.cell, y = Math.floor((p.y + size.height - 1) / c);
  if (y < 0 || y >= scene.height) return [];
  const out = [];
  for (let x = Math.floor(p.x / c); x <= Math.floor((p.x + size.width - 1) / c); x++) if (x >= 0 && x < scene.width) out.push([x, y]);
  return out;
}
function ownWalkGrid(m, map, sizeOf) {
  const grid = Uint8Array.from(map.walk);
  for (const p of m.props ?? []) {
    const size = p.solid ? sizeOf(p.file) : void 0;
    if (size) for (const [x, y] of propFootCells(p, size, m.scene)) grid[y * m.scene.width + x] = 0;
  }
  return grid;
}
const STEPS = [[0, -1], [0, 1], [-1, 0], [1, 0]];
function propStandCells(p, size, scene) {
  const foot = propFootCells(p, size, scene);
  if (!p.solid) return foot;
  const out = [];
  for (const [x, y] of foot) for (const [dx, dy] of STEPS) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < scene.width && ny < scene.height && !foot.some(([fx, fy]) => fx === nx && fy === ny)) out.push([nx, ny]);
  }
  return out;
}
const TEXT = /* @__PURE__ */ Object.assign({ "../../../../../themes/executive-wing/lines.json": __vite_glob_0_0, "../../../../../themes/executive-wing/manifest.json": __vite_glob_0_1, "../../../../../themes/executive-wing/map.json": __vite_glob_0_2, "../../../../../themes/hacker-house/lines.json": __vite_glob_0_3, "../../../../../themes/hacker-house/manifest.json": __vite_glob_0_4, "../../../../../themes/hacker-house/map.json": __vite_glob_0_5, "../../../../../themes/neon-district/lines.json": __vite_glob_0_6, "../../../../../themes/neon-district/manifest.json": __vite_glob_0_7, "../../../../../themes/neon-district/map.json": __vite_glob_0_8, "../../../../../themes/open-seas/lines.json": __vite_glob_0_9, "../../../../../themes/open-seas/manifest.json": __vite_glob_0_10, "../../../../../themes/open-seas/map.json": __vite_glob_0_11, "../../../../../themes/playroom/lines.json": __vite_glob_0_12, "../../../../../themes/playroom/manifest.json": __vite_glob_0_13, "../../../../../themes/playroom/map.json": __vite_glob_0_14, "../../../../../themes/starhike/lines.json": __vite_glob_0_15, "../../../../../themes/wizard-school/lines.json": __vite_glob_0_28, "../../../../../themes/wizard-school/manifest.json": __vite_glob_0_29, "../../../../../themes/wizard-school/map.json": __vite_glob_0_30 });
const ART = /* @__PURE__ */ Object.assign({ "../../../../../themes/executive-wing/art/avatars/c0.png": __vite_glob_1_0, "../../../../../themes/executive-wing/art/avatars/c1.png": __vite_glob_1_1, "../../../../../themes/executive-wing/art/avatars/c2.png": __vite_glob_1_2, "../../../../../themes/executive-wing/art/avatars/c3.png": __vite_glob_1_3, "../../../../../themes/executive-wing/art/avatars/c4.png": __vite_glob_1_4, "../../../../../themes/executive-wing/art/avatars/c5.png": __vite_glob_1_5, "../../../../../themes/executive-wing/art/avatars/c6.png": __vite_glob_1_6, "../../../../../themes/executive-wing/art/avatars/c7.png": __vite_glob_1_7, "../../../../../themes/executive-wing/art/avatars/c8.png": __vite_glob_1_8, "../../../../../themes/executive-wing/art/avatars/c9.png": __vite_glob_1_9, "../../../../../themes/executive-wing/art/cast.png": __vite_glob_1_10, "../../../../../themes/executive-wing/art/chair-0.png": __vite_glob_1_11, "../../../../../themes/executive-wing/art/chair-1.png": __vite_glob_1_12, "../../../../../themes/executive-wing/art/chair-10.png": __vite_glob_1_13, "../../../../../themes/executive-wing/art/chair-11.png": __vite_glob_1_14, "../../../../../themes/executive-wing/art/chair-12.png": __vite_glob_1_15, "../../../../../themes/executive-wing/art/chair-2.png": __vite_glob_1_16, "../../../../../themes/executive-wing/art/chair-3.png": __vite_glob_1_17, "../../../../../themes/executive-wing/art/chair-4.png": __vite_glob_1_18, "../../../../../themes/executive-wing/art/chair-5.png": __vite_glob_1_19, "../../../../../themes/executive-wing/art/chair-6.png": __vite_glob_1_20, "../../../../../themes/executive-wing/art/chair-7.png": __vite_glob_1_21, "../../../../../themes/executive-wing/art/chair-8.png": __vite_glob_1_22, "../../../../../themes/executive-wing/art/chair-9.png": __vite_glob_1_23, "../../../../../themes/executive-wing/art/cover.png": __vite_glob_1_24, "../../../../../themes/executive-wing/art/desk-0.png": __vite_glob_1_25, "../../../../../themes/executive-wing/art/desk-1.png": __vite_glob_1_26, "../../../../../themes/executive-wing/art/desk-10.png": __vite_glob_1_27, "../../../../../themes/executive-wing/art/desk-11.png": __vite_glob_1_28, "../../../../../themes/executive-wing/art/desk-2.png": __vite_glob_1_29, "../../../../../themes/executive-wing/art/desk-3.png": __vite_glob_1_30, "../../../../../themes/executive-wing/art/desk-4.png": __vite_glob_1_31, "../../../../../themes/executive-wing/art/desk-5.png": __vite_glob_1_32, "../../../../../themes/executive-wing/art/desk-6.png": __vite_glob_1_33, "../../../../../themes/executive-wing/art/desk-7.png": __vite_glob_1_34, "../../../../../themes/executive-wing/art/desk-8.png": __vite_glob_1_35, "../../../../../themes/executive-wing/art/desk-9.png": __vite_glob_1_36, "../../../../../themes/executive-wing/art/floor.png": __vite_glob_1_37, "../../../../../themes/executive-wing/art/headshots/c0.png": __vite_glob_1_38, "../../../../../themes/executive-wing/art/headshots/c1.png": __vite_glob_1_39, "../../../../../themes/executive-wing/art/headshots/c2.png": __vite_glob_1_40, "../../../../../themes/executive-wing/art/headshots/c3.png": __vite_glob_1_41, "../../../../../themes/executive-wing/art/headshots/c4.png": __vite_glob_1_42, "../../../../../themes/executive-wing/art/headshots/c5.png": __vite_glob_1_43, "../../../../../themes/executive-wing/art/headshots/c6.png": __vite_glob_1_44, "../../../../../themes/executive-wing/art/headshots/c7.png": __vite_glob_1_45, "../../../../../themes/executive-wing/art/headshots/c8.png": __vite_glob_1_46, "../../../../../themes/executive-wing/art/headshots/c9.png": __vite_glob_1_47, "../../../../../themes/hacker-house/art/avatars/c0.png": __vite_glob_1_48, "../../../../../themes/hacker-house/art/avatars/c1.png": __vite_glob_1_49, "../../../../../themes/hacker-house/art/avatars/c2.png": __vite_glob_1_50, "../../../../../themes/hacker-house/art/avatars/c3.png": __vite_glob_1_51, "../../../../../themes/hacker-house/art/avatars/c4.png": __vite_glob_1_52, "../../../../../themes/hacker-house/art/avatars/c5.png": __vite_glob_1_53, "../../../../../themes/hacker-house/art/avatars/c6.png": __vite_glob_1_54, "../../../../../themes/hacker-house/art/avatars/c7.png": __vite_glob_1_55, "../../../../../themes/hacker-house/art/avatars/c8.png": __vite_glob_1_56, "../../../../../themes/hacker-house/art/avatars/c9.png": __vite_glob_1_57, "../../../../../themes/hacker-house/art/cast.png": __vite_glob_1_58, "../../../../../themes/hacker-house/art/chair-0.png": __vite_glob_1_59, "../../../../../themes/hacker-house/art/chair-1.png": __vite_glob_1_60, "../../../../../themes/hacker-house/art/chair-10.png": __vite_glob_1_61, "../../../../../themes/hacker-house/art/chair-11.png": __vite_glob_1_62, "../../../../../themes/hacker-house/art/chair-12.png": __vite_glob_1_63, "../../../../../themes/hacker-house/art/chair-13.png": __vite_glob_1_64, "../../../../../themes/hacker-house/art/chair-14.png": __vite_glob_1_65, "../../../../../themes/hacker-house/art/chair-15.png": __vite_glob_1_66, "../../../../../themes/hacker-house/art/chair-2.png": __vite_glob_1_67, "../../../../../themes/hacker-house/art/chair-3.png": __vite_glob_1_68, "../../../../../themes/hacker-house/art/chair-4.png": __vite_glob_1_69, "../../../../../themes/hacker-house/art/chair-5.png": __vite_glob_1_70, "../../../../../themes/hacker-house/art/chair-6.png": __vite_glob_1_71, "../../../../../themes/hacker-house/art/chair-7.png": __vite_glob_1_72, "../../../../../themes/hacker-house/art/chair-8.png": __vite_glob_1_73, "../../../../../themes/hacker-house/art/chair-9.png": __vite_glob_1_74, "../../../../../themes/hacker-house/art/cover.png": __vite_glob_1_75, "../../../../../themes/hacker-house/art/desk-0.png": __vite_glob_1_76, "../../../../../themes/hacker-house/art/desk-1.png": __vite_glob_1_77, "../../../../../themes/hacker-house/art/desk-2.png": __vite_glob_1_78, "../../../../../themes/hacker-house/art/desk-3.png": __vite_glob_1_79, "../../../../../themes/hacker-house/art/desk-4.png": __vite_glob_1_80, "../../../../../themes/hacker-house/art/desk-5.png": __vite_glob_1_81, "../../../../../themes/hacker-house/art/desk-6.png": __vite_glob_1_82, "../../../../../themes/hacker-house/art/desk-7.png": __vite_glob_1_83, "../../../../../themes/hacker-house/art/desk-8.png": __vite_glob_1_84, "../../../../../themes/hacker-house/art/desk-9.png": __vite_glob_1_85, "../../../../../themes/hacker-house/art/floor.png": __vite_glob_1_86, "../../../../../themes/hacker-house/art/headshots/c0.png": __vite_glob_1_87, "../../../../../themes/hacker-house/art/headshots/c1.png": __vite_glob_1_88, "../../../../../themes/hacker-house/art/headshots/c2.png": __vite_glob_1_89, "../../../../../themes/hacker-house/art/headshots/c3.png": __vite_glob_1_90, "../../../../../themes/hacker-house/art/headshots/c4.png": __vite_glob_1_91, "../../../../../themes/hacker-house/art/headshots/c5.png": __vite_glob_1_92, "../../../../../themes/hacker-house/art/headshots/c6.png": __vite_glob_1_93, "../../../../../themes/hacker-house/art/headshots/c7.png": __vite_glob_1_94, "../../../../../themes/hacker-house/art/headshots/c8.png": __vite_glob_1_95, "../../../../../themes/hacker-house/art/headshots/c9.png": __vite_glob_1_96, "../../../../../themes/neon-district/art/avatars/c0.png": __vite_glob_1_97, "../../../../../themes/neon-district/art/avatars/c1.png": __vite_glob_1_98, "../../../../../themes/neon-district/art/avatars/c2.png": __vite_glob_1_99, "../../../../../themes/neon-district/art/avatars/c3.png": __vite_glob_1_100, "../../../../../themes/neon-district/art/avatars/c4.png": __vite_glob_1_101, "../../../../../themes/neon-district/art/avatars/c5.png": __vite_glob_1_102, "../../../../../themes/neon-district/art/avatars/c6.png": __vite_glob_1_103, "../../../../../themes/neon-district/art/avatars/c7.png": __vite_glob_1_104, "../../../../../themes/neon-district/art/avatars/c8.png": __vite_glob_1_105, "../../../../../themes/neon-district/art/avatars/c9.png": __vite_glob_1_106, "../../../../../themes/neon-district/art/cast.png": __vite_glob_1_107, "../../../../../themes/neon-district/art/chair-0.png": __vite_glob_1_108, "../../../../../themes/neon-district/art/chair-1.png": __vite_glob_1_109, "../../../../../themes/neon-district/art/chair-10.png": __vite_glob_1_110, "../../../../../themes/neon-district/art/chair-11.png": __vite_glob_1_111, "../../../../../themes/neon-district/art/chair-12.png": __vite_glob_1_112, "../../../../../themes/neon-district/art/chair-13.png": __vite_glob_1_113, "../../../../../themes/neon-district/art/chair-14.png": __vite_glob_1_114, "../../../../../themes/neon-district/art/chair-15.png": __vite_glob_1_115, "../../../../../themes/neon-district/art/chair-16.png": __vite_glob_1_116, "../../../../../themes/neon-district/art/chair-17.png": __vite_glob_1_117, "../../../../../themes/neon-district/art/chair-18.png": __vite_glob_1_118, "../../../../../themes/neon-district/art/chair-19.png": __vite_glob_1_119, "../../../../../themes/neon-district/art/chair-2.png": __vite_glob_1_120, "../../../../../themes/neon-district/art/chair-20.png": __vite_glob_1_121, "../../../../../themes/neon-district/art/chair-21.png": __vite_glob_1_122, "../../../../../themes/neon-district/art/chair-22.png": __vite_glob_1_123, "../../../../../themes/neon-district/art/chair-23.png": __vite_glob_1_124, "../../../../../themes/neon-district/art/chair-24.png": __vite_glob_1_125, "../../../../../themes/neon-district/art/chair-3.png": __vite_glob_1_126, "../../../../../themes/neon-district/art/chair-4.png": __vite_glob_1_127, "../../../../../themes/neon-district/art/chair-5.png": __vite_glob_1_128, "../../../../../themes/neon-district/art/chair-6.png": __vite_glob_1_129, "../../../../../themes/neon-district/art/chair-7.png": __vite_glob_1_130, "../../../../../themes/neon-district/art/chair-8.png": __vite_glob_1_131, "../../../../../themes/neon-district/art/chair-9.png": __vite_glob_1_132, "../../../../../themes/neon-district/art/cover.png": __vite_glob_1_133, "../../../../../themes/neon-district/art/desk-0.png": __vite_glob_1_134, "../../../../../themes/neon-district/art/desk-1.png": __vite_glob_1_135, "../../../../../themes/neon-district/art/desk-10.png": __vite_glob_1_136, "../../../../../themes/neon-district/art/desk-2.png": __vite_glob_1_137, "../../../../../themes/neon-district/art/desk-3.png": __vite_glob_1_138, "../../../../../themes/neon-district/art/desk-4.png": __vite_glob_1_139, "../../../../../themes/neon-district/art/desk-5.png": __vite_glob_1_140, "../../../../../themes/neon-district/art/desk-6.png": __vite_glob_1_141, "../../../../../themes/neon-district/art/desk-7.png": __vite_glob_1_142, "../../../../../themes/neon-district/art/desk-8.png": __vite_glob_1_143, "../../../../../themes/neon-district/art/desk-9.png": __vite_glob_1_144, "../../../../../themes/neon-district/art/floor.png": __vite_glob_1_145, "../../../../../themes/neon-district/art/headshots/c0.png": __vite_glob_1_146, "../../../../../themes/neon-district/art/headshots/c1.png": __vite_glob_1_147, "../../../../../themes/neon-district/art/headshots/c2.png": __vite_glob_1_148, "../../../../../themes/neon-district/art/headshots/c3.png": __vite_glob_1_149, "../../../../../themes/neon-district/art/headshots/c4.png": __vite_glob_1_150, "../../../../../themes/neon-district/art/headshots/c5.png": __vite_glob_1_151, "../../../../../themes/neon-district/art/headshots/c6.png": __vite_glob_1_152, "../../../../../themes/neon-district/art/headshots/c7.png": __vite_glob_1_153, "../../../../../themes/neon-district/art/headshots/c8.png": __vite_glob_1_154, "../../../../../themes/neon-district/art/headshots/c9.png": __vite_glob_1_155, "../../../../../themes/open-seas/art/avatars/c0.png": __vite_glob_1_156, "../../../../../themes/open-seas/art/avatars/c1.png": __vite_glob_1_157, "../../../../../themes/open-seas/art/avatars/c2.png": __vite_glob_1_158, "../../../../../themes/open-seas/art/avatars/c3.png": __vite_glob_1_159, "../../../../../themes/open-seas/art/avatars/c4.png": __vite_glob_1_160, "../../../../../themes/open-seas/art/avatars/c5.png": __vite_glob_1_161, "../../../../../themes/open-seas/art/avatars/c6.png": __vite_glob_1_162, "../../../../../themes/open-seas/art/avatars/c7.png": __vite_glob_1_163, "../../../../../themes/open-seas/art/avatars/c8.png": __vite_glob_1_164, "../../../../../themes/open-seas/art/avatars/c9.png": __vite_glob_1_165, "../../../../../themes/open-seas/art/cast.png": __vite_glob_1_166, "../../../../../themes/open-seas/art/chair-0.png": __vite_glob_1_167, "../../../../../themes/open-seas/art/chair-1.png": __vite_glob_1_168, "../../../../../themes/open-seas/art/chair-10.png": __vite_glob_1_169, "../../../../../themes/open-seas/art/chair-2.png": __vite_glob_1_170, "../../../../../themes/open-seas/art/chair-3.png": __vite_glob_1_171, "../../../../../themes/open-seas/art/chair-4.png": __vite_glob_1_172, "../../../../../themes/open-seas/art/chair-5.png": __vite_glob_1_173, "../../../../../themes/open-seas/art/chair-6.png": __vite_glob_1_174, "../../../../../themes/open-seas/art/chair-7.png": __vite_glob_1_175, "../../../../../themes/open-seas/art/chair-8.png": __vite_glob_1_176, "../../../../../themes/open-seas/art/chair-9.png": __vite_glob_1_177, "../../../../../themes/open-seas/art/cover.png": __vite_glob_1_178, "../../../../../themes/open-seas/art/desk-0.png": __vite_glob_1_179, "../../../../../themes/open-seas/art/desk-1.png": __vite_glob_1_180, "../../../../../themes/open-seas/art/desk-2.png": __vite_glob_1_181, "../../../../../themes/open-seas/art/desk-3.png": __vite_glob_1_182, "../../../../../themes/open-seas/art/desk-4.png": __vite_glob_1_183, "../../../../../themes/open-seas/art/desk-5.png": __vite_glob_1_184, "../../../../../themes/open-seas/art/desk-6.png": __vite_glob_1_185, "../../../../../themes/open-seas/art/desk-7.png": __vite_glob_1_186, "../../../../../themes/open-seas/art/desk-8.png": __vite_glob_1_187, "../../../../../themes/open-seas/art/floor.png": __vite_glob_1_188, "../../../../../themes/open-seas/art/headshots/c0.png": __vite_glob_1_189, "../../../../../themes/open-seas/art/headshots/c1.png": __vite_glob_1_190, "../../../../../themes/open-seas/art/headshots/c2.png": __vite_glob_1_191, "../../../../../themes/open-seas/art/headshots/c3.png": __vite_glob_1_192, "../../../../../themes/open-seas/art/headshots/c4.png": __vite_glob_1_193, "../../../../../themes/open-seas/art/headshots/c5.png": __vite_glob_1_194, "../../../../../themes/open-seas/art/headshots/c6.png": __vite_glob_1_195, "../../../../../themes/open-seas/art/headshots/c7.png": __vite_glob_1_196, "../../../../../themes/open-seas/art/headshots/c8.png": __vite_glob_1_197, "../../../../../themes/open-seas/art/headshots/c9.png": __vite_glob_1_198, "../../../../../themes/playroom/art/avatars/c0.png": __vite_glob_1_199, "../../../../../themes/playroom/art/avatars/c1.png": __vite_glob_1_200, "../../../../../themes/playroom/art/avatars/c2.png": __vite_glob_1_201, "../../../../../themes/playroom/art/avatars/c3.png": __vite_glob_1_202, "../../../../../themes/playroom/art/avatars/c4.png": __vite_glob_1_203, "../../../../../themes/playroom/art/avatars/c5.png": __vite_glob_1_204, "../../../../../themes/playroom/art/avatars/c6.png": __vite_glob_1_205, "../../../../../themes/playroom/art/avatars/c7.png": __vite_glob_1_206, "../../../../../themes/playroom/art/avatars/c8.png": __vite_glob_1_207, "../../../../../themes/playroom/art/avatars/c9.png": __vite_glob_1_208, "../../../../../themes/playroom/art/cast.png": __vite_glob_1_209, "../../../../../themes/playroom/art/chair-0.png": __vite_glob_1_210, "../../../../../themes/playroom/art/chair-1.png": __vite_glob_1_211, "../../../../../themes/playroom/art/chair-10.png": __vite_glob_1_212, "../../../../../themes/playroom/art/chair-11.png": __vite_glob_1_213, "../../../../../themes/playroom/art/chair-12.png": __vite_glob_1_214, "../../../../../themes/playroom/art/chair-13.png": __vite_glob_1_215, "../../../../../themes/playroom/art/chair-14.png": __vite_glob_1_216, "../../../../../themes/playroom/art/chair-2.png": __vite_glob_1_217, "../../../../../themes/playroom/art/chair-3.png": __vite_glob_1_218, "../../../../../themes/playroom/art/chair-4.png": __vite_glob_1_219, "../../../../../themes/playroom/art/chair-5.png": __vite_glob_1_220, "../../../../../themes/playroom/art/chair-6.png": __vite_glob_1_221, "../../../../../themes/playroom/art/chair-7.png": __vite_glob_1_222, "../../../../../themes/playroom/art/chair-8.png": __vite_glob_1_223, "../../../../../themes/playroom/art/chair-9.png": __vite_glob_1_224, "../../../../../themes/playroom/art/cover.png": __vite_glob_1_225, "../../../../../themes/playroom/art/desk-0.png": __vite_glob_1_226, "../../../../../themes/playroom/art/desk-1.png": __vite_glob_1_227, "../../../../../themes/playroom/art/desk-2.png": __vite_glob_1_228, "../../../../../themes/playroom/art/desk-3.png": __vite_glob_1_229, "../../../../../themes/playroom/art/desk-4.png": __vite_glob_1_230, "../../../../../themes/playroom/art/desk-5.png": __vite_glob_1_231, "../../../../../themes/playroom/art/desk-6.png": __vite_glob_1_232, "../../../../../themes/playroom/art/desk-7.png": __vite_glob_1_233, "../../../../../themes/playroom/art/floor.png": __vite_glob_1_234, "../../../../../themes/playroom/art/headshots/c0.png": __vite_glob_1_235, "../../../../../themes/playroom/art/headshots/c1.png": __vite_glob_1_236, "../../../../../themes/playroom/art/headshots/c2.png": __vite_glob_1_237, "../../../../../themes/playroom/art/headshots/c3.png": __vite_glob_1_238, "../../../../../themes/playroom/art/headshots/c4.png": __vite_glob_1_239, "../../../../../themes/playroom/art/headshots/c5.png": __vite_glob_1_240, "../../../../../themes/playroom/art/headshots/c6.png": __vite_glob_1_241, "../../../../../themes/playroom/art/headshots/c7.png": __vite_glob_1_242, "../../../../../themes/playroom/art/headshots/c8.png": __vite_glob_1_243, "../../../../../themes/playroom/art/headshots/c9.png": __vite_glob_1_244, "../../../../../themes/starhike/art/bridge-decor.png": __vite_glob_1_245, "../../../../../themes/starhike/art/bridge-floor.png": __vite_glob_1_246, "../../../../../themes/starhike/art/bridge-walls.png": __vite_glob_1_247, "../../../../../themes/starhike/art/crew.png": __vite_glob_1_248, "../../../../../themes/starhike/art/ship-deck.png": __vite_glob_1_249, "../../../../../themes/starhike/art/ship-props-32x32.png": __vite_glob_1_250, "../../../../../themes/starhike/art/ship-props-32x64.png": __vite_glob_1_251, "../../../../../themes/starhike/art/ship-props-64x128.png": __vite_glob_1_252, "../../../../../themes/starhike/art/ship-props-64x32.png": __vite_glob_1_253, "../../../../../themes/starhike/art/ship-props-64x48.png": __vite_glob_1_254, "../../../../../themes/starhike/art/ship-props-64x64.png": __vite_glob_1_255, "../../../../../themes/wizard-school/art/avatars/c0.png": __vite_glob_1_256, "../../../../../themes/wizard-school/art/avatars/c1.png": __vite_glob_1_257, "../../../../../themes/wizard-school/art/avatars/c2.png": __vite_glob_1_258, "../../../../../themes/wizard-school/art/avatars/c3.png": __vite_glob_1_259, "../../../../../themes/wizard-school/art/avatars/c4.png": __vite_glob_1_260, "../../../../../themes/wizard-school/art/avatars/c5.png": __vite_glob_1_261, "../../../../../themes/wizard-school/art/avatars/c6.png": __vite_glob_1_262, "../../../../../themes/wizard-school/art/avatars/c7.png": __vite_glob_1_263, "../../../../../themes/wizard-school/art/avatars/c8.png": __vite_glob_1_264, "../../../../../themes/wizard-school/art/avatars/c9.png": __vite_glob_1_265, "../../../../../themes/wizard-school/art/cast.png": __vite_glob_1_266, "../../../../../themes/wizard-school/art/chair-0.png": __vite_glob_1_267, "../../../../../themes/wizard-school/art/chair-1.png": __vite_glob_1_268, "../../../../../themes/wizard-school/art/chair-10.png": __vite_glob_1_269, "../../../../../themes/wizard-school/art/chair-11.png": __vite_glob_1_270, "../../../../../themes/wizard-school/art/chair-12.png": __vite_glob_1_271, "../../../../../themes/wizard-school/art/chair-2.png": __vite_glob_1_272, "../../../../../themes/wizard-school/art/chair-3.png": __vite_glob_1_273, "../../../../../themes/wizard-school/art/chair-4.png": __vite_glob_1_274, "../../../../../themes/wizard-school/art/chair-5.png": __vite_glob_1_275, "../../../../../themes/wizard-school/art/chair-6.png": __vite_glob_1_276, "../../../../../themes/wizard-school/art/chair-7.png": __vite_glob_1_277, "../../../../../themes/wizard-school/art/chair-8.png": __vite_glob_1_278, "../../../../../themes/wizard-school/art/chair-9.png": __vite_glob_1_279, "../../../../../themes/wizard-school/art/cover.png": __vite_glob_1_280, "../../../../../themes/wizard-school/art/desk-0.png": __vite_glob_1_281, "../../../../../themes/wizard-school/art/desk-1.png": __vite_glob_1_282, "../../../../../themes/wizard-school/art/desk-2.png": __vite_glob_1_283, "../../../../../themes/wizard-school/art/desk-3.png": __vite_glob_1_284, "../../../../../themes/wizard-school/art/desk-4.png": __vite_glob_1_285, "../../../../../themes/wizard-school/art/desk-5.png": __vite_glob_1_286, "../../../../../themes/wizard-school/art/floor.png": __vite_glob_1_287, "../../../../../themes/wizard-school/art/headshots/c0.png": __vite_glob_1_288, "../../../../../themes/wizard-school/art/headshots/c1.png": __vite_glob_1_289, "../../../../../themes/wizard-school/art/headshots/c2.png": __vite_glob_1_290, "../../../../../themes/wizard-school/art/headshots/c3.png": __vite_glob_1_291, "../../../../../themes/wizard-school/art/headshots/c4.png": __vite_glob_1_292, "../../../../../themes/wizard-school/art/headshots/c5.png": __vite_glob_1_293, "../../../../../themes/wizard-school/art/headshots/c6.png": __vite_glob_1_294, "../../../../../themes/wizard-school/art/headshots/c7.png": __vite_glob_1_295, "../../../../../themes/wizard-school/art/headshots/c8.png": __vite_glob_1_296, "../../../../../themes/wizard-school/art/headshots/c9.png": __vite_glob_1_297 });
const bundledTextRequests = new Map();
function loadBundledText(value) {
  if (!value?.url) return Promise.resolve(value);
  if (!bundledTextRequests.has(value.url)) {
    bundledTextRequests.set(value.url, fetch(value.url).then((response) => {
      if (!response.ok) throw new Error(`Theme resource unavailable (${response.status}).`);
      return response.text();
    }).catch((error) => {
      bundledTextRequests.delete(value.url);
      throw error;
    }));
  }
  return bundledTextRequests.get(value.url);
}
function bundledOwnManifest(id) {
  if (!isOwnBuiltInTheme(id)) return null;
  try {
    const parsed = parseThemeManifest(JSON.parse(TEXT[`../../../../../themes/${id}/manifest.json`]));
    if (!parsed.ok) return parsed;
    if (!isOwnManifest(parsed.manifest) || parsed.manifest.id !== id) {
      return refused("broken", "The bundled theme has the wrong identity.");
    }
    return { ok: true, manifest: { ...parsed.manifest, label: OWN_THEME_NAMES[id] } };
  } catch (error) {
    return refused("broken", `The bundled theme cannot be read: ${String(error)}`);
  }
}
async function bundledOwnTheme(id, manifest) {
  const prefix = `../../../../../themes/${id}/`;
  try {
    const [mapText, linesText] = await Promise.all(
      ["map.json", "lines.json"].map((name) => loadBundledText(TEXT[prefix + name]))
    );
    const map = parseOwnMap(JSON.parse(mapText), manifest.scene);
    if (!map.ok) return refused("broken", map.detail);
    const lines = parseOwnLinesFile(JSON.parse(linesText), (manifest.moves ?? []).map((x) => x.id));
    if (!lines.ok) return refused("broken", lines.detail);
    const pictures = Object.fromEntries(Object.entries(ART).filter(([path]) => path.startsWith(prefix)).map(([path, url]) => [path.slice(prefix.length), url]));
    const { exchanges } = lines.value;
    return { ok: true, manifest, map: map.value, lines: lines.value.lines, ...Object.keys(exchanges).length ? { exchanges } : {}, pictures };
  } catch (error) {
    return refused("broken", `The bundled theme cannot be read: ${String(error)}`);
  }
}
function bundledOwnEntries() {
  return OWN_OFFICE_THEMES.flatMap((id) => {
    const theme = bundledOwnManifest(id);
    return theme?.ok ? [{ id, label: theme.manifest.label, sceneKind: "stations", builtIn: true }] : [];
  });
}
function bundledOwnCover(id) {
  const theme = bundledOwnManifest(id);
  return theme?.ok && theme.manifest.cover ? ART[`../../../../../themes/${id}/${theme.manifest.cover}`] : void 0;
}
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function decodeEntities(s, at) {
  return s.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (m, e) => {
    if (e[0] === "#") {
      const code = e[1] === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      if (!Number.isFinite(code) || code < 0 || code > 1114111) throw new Error(`bad character reference ${m} near offset ${at}`);
      return String.fromCodePoint(code);
    }
    if (!(e in ENTITIES)) throw new Error(`unknown entity ${m} near offset ${at}`);
    return ENTITIES[e];
  });
}
const NAME = /[A-Za-z_:][-A-Za-z0-9_:.]*/y;
function parseXml(src) {
  let i = 0;
  const n = src.length;
  const fail = (msg) => {
    throw new Error(`${msg} at offset ${i}`);
  };
  const skipWs = () => {
    while (i < n && /\s/.test(src[i])) i++;
  };
  const readName = () => {
    NAME.lastIndex = i;
    const m = NAME.exec(src);
    if (!m) fail("expected a name");
    i += m[0].length;
    return m[0];
  };
  const stack = [];
  let root = null;
  if (src.charCodeAt(0) === 65279) i = 1;
  while (i < n) {
    if (src.startsWith("<?", i)) {
      const e = src.indexOf("?>", i + 2);
      if (e < 0) fail("unclosed processing instruction");
      i = e + 2;
    } else if (src.startsWith("<!--", i)) {
      const e = src.indexOf("-->", i + 4);
      if (e < 0) fail("unclosed comment");
      i = e + 3;
    } else if (src.startsWith("<![CDATA[", i)) {
      const e = src.indexOf("]]>", i + 9);
      if (e < 0) fail("unclosed CDATA");
      if (!stack.length) fail("CDATA outside the root element");
      stack[stack.length - 1].text += src.slice(i + 9, e);
      i = e + 3;
    } else if (src.startsWith("<!", i)) {
      const e = src.indexOf(">", i + 2);
      if (e < 0) fail("unclosed declaration");
      i = e + 1;
    } else if (src.startsWith("</", i)) {
      i += 2;
      const name = readName();
      skipWs();
      if (src[i] !== ">") fail(`expected > after </${name}`);
      i++;
      const top = stack.pop();
      if (!top || top.tag !== name) fail(`mismatched closing tag </${name}>`);
    } else if (src[i] === "<") {
      i++;
      const el = { tag: readName(), attrs: {}, children: [], text: "" };
      const parent = stack[stack.length - 1];
      if (parent) parent.children.push(el);
      else if (root) fail("more than one root element");
      else root = el;
      for (; ; ) {
        skipWs();
        if (src.startsWith("/>", i)) {
          i += 2;
          break;
        }
        if (src[i] === ">") {
          i++;
          stack.push(el);
          break;
        }
        if (i >= n) fail(`unclosed tag <${el.tag}>`);
        const an = readName();
        skipWs();
        if (src[i] !== "=") fail(`attribute ${an} has no value`);
        i++;
        skipWs();
        const q = src[i];
        if (q !== '"' && q !== "'") fail(`attribute ${an} is not quoted`);
        const e = src.indexOf(q, i + 1);
        if (e < 0) fail(`unclosed attribute ${an}`);
        el.attrs[an] = decodeEntities(src.slice(i + 1, e), i);
        i = e + 1;
      }
    } else {
      const e = src.indexOf("<", i);
      const end = e < 0 ? n : e;
      const raw = src.slice(i, end);
      if (stack.length) stack[stack.length - 1].text += decodeEntities(raw, i);
      else if (raw.trim()) fail("text outside the root element");
      i = end;
    }
  }
  if (stack.length) throw new Error(`unclosed element <${stack[stack.length - 1].tag}> at end of input`);
  if (!root) throw new Error("no root element");
  return root;
}
function childrenOf(el, tag) {
  return el.children.filter((c) => c.tag === tag);
}
function childOf(el, tag) {
  return el.children.find((c) => c.tag === tag);
}
const FLIP_H = 2147483648;
const FLIP_V = 1073741824;
const FLIP_D = 536870912;
const GID_MASK = 268435455;
function normPath(p) {
  const out = [];
  for (const seg of p.replace(/\\/g, "/").split("/")) {
    if (!seg || seg === ".") continue;
    if (seg === "..") out.pop();
    else out.push(seg);
  }
  return out.join("/").toLowerCase();
}
const dirOf = (p) => {
  const i = p.lastIndexOf("/");
  return i < 0 ? "" : p.slice(0, i);
};
const baseOf = (p) => p.replace(/\\/g, "/").split("/").pop().toLowerCase();
function resolveAsset(files, fromPath, rel) {
  const all = files.list().map((f) => [normPath(f), f]);
  const absolute = /^([a-zA-Z]:)?[\\/]/.test(rel);
  if (!absolute) {
    const want = normPath((dirOf(fromPath) ? dirOf(fromPath) + "/" : "") + rel);
    const hit = all.find(([k]) => k === want);
    if (hit) return hit[0];
  }
  const b = baseOf(rel);
  const named = all.filter(([k]) => baseOf(k) === b);
  return named.length === 1 ? named[0][0] : null;
}
const num = (v, d = 0) => v === null || v === void 0 || v === "" ? d : Number(v);
function xmlProps(el) {
  const out = {};
  const ps = el && childOf(el, "properties");
  if (ps) for (const p of childrenOf(ps, "property")) {
    const t = p.attrs.type || "string";
    let v = "value" in p.attrs ? p.attrs.value : p.text;
    if (t === "int" || t === "float") v = Number(v);
    else if (t === "bool") v = v === "true";
    out[p.attrs.name] = v;
  }
  return out;
}
function jsonProps(arr) {
  const o = {};
  if (Array.isArray(arr)) {
    for (const p of arr) if (p && typeof p.name === "string") o[p.name] = p.value;
  }
  return o;
}
function xmlObject(o) {
  const ob = {
    id: num(o.attrs.id),
    name: o.attrs.name || "",
    cls: o.attrs.class || o.attrs.type || "",
    x: num(o.attrs.x),
    y: num(o.attrs.y),
    width: num(o.attrs.width),
    height: num(o.attrs.height),
    rotation: num(o.attrs.rotation),
    gid: "gid" in o.attrs ? Number(o.attrs.gid) >>> 0 : 0,
    visible: o.attrs.visible !== "0",
    props: xmlProps(o),
    shape: "rect",
    points: null
  };
  for (const c of o.children) {
    if (c.tag === "point") ob.shape = "point";
    else if (c.tag === "ellipse") ob.shape = "ellipse";
    else if (c.tag === "polygon" || c.tag === "polyline") {
      ob.shape = c.tag;
      ob.points = (c.attrs.points || "").trim().split(/\s+/).filter(Boolean).map((pt) => pt.split(",").map(Number));
    }
  }
  return ob;
}
function jsonObject(o) {
  const poly = o.polygon || o.polyline || null;
  return {
    id: o.id ?? 0,
    name: o.name || "",
    cls: o.class || o.type || "",
    x: o.x ?? 0,
    y: o.y ?? 0,
    width: o.width || 0,
    height: o.height || 0,
    rotation: o.rotation || 0,
    gid: o.gid ? o.gid >>> 0 : 0,
    visible: o.visible !== false,
    props: jsonProps(o.properties),
    shape: o.point ? "point" : o.ellipse ? "ellipse" : o.polygon ? "polygon" : o.polyline ? "polyline" : "rect",
    points: poly ? poly.map((p) => [p.x, p.y]) : null
  };
}
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64bytes(t) {
  const s = t.replace(/[\s=]/g, "");
  if (/[^A-Za-z0-9+/]/.test(s)) throw new Error("bad base64 tile data");
  const out = new Uint8Array(Math.floor(s.length * 3 / 4));
  let o = 0, acc = 0, bits = 0;
  for (const ch of s) {
    acc = acc << 6 | B64.indexOf(ch);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o++] = acc >> bits & 255;
    }
  }
  return out.subarray(0, o);
}
function b64words(t) {
  const b = b64bytes(t), out = [];
  for (let i = 0; i + 3 < b.length; i += 4) out.push((b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24) >>> 0);
  return out;
}
function decodeData(el, layerName2, diags, enc = el.attrs.encoding, comp = el.attrs.compression) {
  if (!enc) return childrenOf(el, "tile").map((t) => Number(t.attrs.gid || 0) >>> 0);
  if (comp) {
    diags.push({ level: "error", message: `Tile layer "${layerName2}" uses ${comp} compression; theme packs need CSV or uncompressed base64 tile data.` });
    return [];
  }
  if (enc === "csv") return el.text.trim().split(/[\s,]+/).filter(Boolean).map((v) => {
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error(`bad CSV tile value "${v}" in layer "${layerName2}"`);
    return n >>> 0;
  });
  if (enc === "base64") return b64words(el.text);
  throw new Error(`unknown tile data encoding "${enc}" in layer "${layerName2}"`);
}
function imageRef(files, from, src, w, h, owner, diags) {
  if (!src) return null;
  const path = resolveAsset(files, from, src);
  if (!path) {
    diags.push({ level: "error", message: `Picture not found in the pack: "${src}" (used by ${owner}).` });
    return null;
  }
  return { path, w, h };
}
function parseTilesetXml(el, path, files, diags) {
  if (el.tag !== "tileset") throw new Error(`${path}: not a Tiled tileset`);
  const name = el.attrs.name || "";
  const ts = {
    firstgid: 0,
    name,
    tw: num(el.attrs.tilewidth),
    th: num(el.attrs.tileheight),
    columns: num(el.attrs.columns),
    margin: num(el.attrs.margin),
    spacing: num(el.attrs.spacing),
    tilecount: num(el.attrs.tilecount),
    align: el.attrs.objectalignment || "unspecified",
    offX: 0,
    offY: 0,
    image: null,
    tiles: /* @__PURE__ */ new Map(),
    source: path
  };
  for (const c of el.children) {
    if (c.tag === "tileoffset") {
      ts.offX = num(c.attrs.x);
      ts.offY = num(c.attrs.y);
    }
    if (c.tag === "image") ts.image = imageRef(files, path, c.attrs.source, num(c.attrs.width), num(c.attrs.height), `tileset "${name}"`, diags);
    if (c.tag === "tile") {
      const id = num(c.attrs.id);
      const t = { id, cls: c.attrs.type || c.attrs.class || "", props: xmlProps(c), image: null, rect: null, shapes: [] };
      if ("width" in c.attrs) t.rect = [num(c.attrs.x), num(c.attrs.y), num(c.attrs.width), num(c.attrs.height)];
      for (const cc of c.children) {
        if (cc.tag === "image") t.image = imageRef(files, path, cc.attrs.source, num(cc.attrs.width), num(cc.attrs.height), `tile ${id} of tileset "${name}"`, diags);
        if (cc.tag === "objectgroup") for (const o of childrenOf(cc, "object")) t.shapes.push(xmlObject(o));
      }
      ts.tiles.set(id, t);
    }
  }
  return ts;
}
function parseTilesetJson(j, path, files, diags) {
  const name = j.name || "";
  const ts = {
    firstgid: 0,
    name,
    tw: j.tilewidth,
    th: j.tileheight,
    columns: j.columns || 0,
    margin: j.margin || 0,
    spacing: j.spacing || 0,
    tilecount: j.tilecount || 0,
    align: j.objectalignment || "unspecified",
    offX: j.tileoffset ? j.tileoffset.x : 0,
    offY: j.tileoffset ? j.tileoffset.y : 0,
    image: j.image ? imageRef(files, path, j.image, j.imagewidth || 0, j.imageheight || 0, `tileset "${name}"`, diags) : null,
    tiles: /* @__PURE__ */ new Map(),
    source: path
  };
  for (const t of j.tiles || []) {
    ts.tiles.set(t.id, {
      id: t.id,
      cls: t.type || t.class || "",
      props: jsonProps(t.properties),
      image: t.image ? imageRef(files, path, t.image, t.imagewidth || 0, t.imageheight || 0, `tile ${t.id} of tileset "${name}"`, diags) : null,
      rect: t.width !== void 0 && t.image ? [t.x || 0, t.y || 0, t.width, t.height] : null,
      shapes: (t.objectgroup && t.objectgroup.objects || []).map(jsonObject)
    });
  }
  return ts;
}
function externalTileset(files, mapPath, src, firstgid, diags) {
  const tsPath = resolveAsset(files, mapPath, src);
  const text = tsPath ? files.text(tsPath) : null;
  if (!tsPath || text === null) {
    diags.push({ level: "error", message: `Tileset file not found in the pack: "${src}".` });
    return { firstgid, name: src, tw: 0, th: 0, columns: 0, margin: 0, spacing: 0, tilecount: 0, align: "unspecified", offX: 0, offY: 0, image: null, tiles: /* @__PURE__ */ new Map(), source: src, missing: true };
  }
  const ts = /\.(tsj|json)$/i.test(src) ? parseTilesetJson(JSON.parse(text), tsPath, files, diags) : parseTilesetXml(parseXml(text), tsPath, files, diags);
  ts.firstgid = firstgid;
  return ts;
}
function placeChunks(chunks) {
  if (!chunks.length) return { w: 0, h: 0, data: [], cx: 0, cy: 0, chunked: true, rects: [] };
  const x0 = Math.min(...chunks.map((c) => c.x)), y0 = Math.min(...chunks.map((c) => c.y));
  const w = Math.max(...chunks.map((c) => c.x + c.w)) - x0, h = Math.max(...chunks.map((c) => c.y + c.h)) - y0;
  const data = new Array(w * h).fill(0);
  for (const c of chunks) for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++) data[(c.y - y0 + y) * w + (c.x - x0 + x)] = (c.data[y * c.w + x] ?? 0) >>> 0;
  const rects = chunks.filter((c) => c.data.some((v) => v & GID_MASK)).map((c) => [c.x, c.y, c.x + c.w, c.y + c.h]);
  return { w, h, data, cx: x0, cy: y0, chunked: true, rects };
}
function normaliseInfinite(M) {
  const tl = M.layers.filter((l) => l.kind === "tile" && !!l.chunked);
  if (!tl.length) return;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const l of tl) for (const [a, b, c, d] of l.rects || []) {
    x0 = Math.min(x0, a);
    y0 = Math.min(y0, b);
    x1 = Math.max(x1, c);
    y1 = Math.max(y1, d);
  }
  if (x0 === Infinity) {
    x0 = 0;
    y0 = 0;
    x1 = M.width;
    y1 = M.height;
  }
  for (const l of M.layers) {
    l.ox -= x0 * M.tw;
    l.oy -= y0 * M.th;
    if (l.kind === "tile" && l.chunked) {
      l.ox += (l.cx ?? 0) * M.tw;
      l.oy += (l.cy ?? 0) * M.th;
    }
  }
  M.width = x1 - x0;
  M.height = y1 - y0;
}
function parseTmx(text, path, files, diags) {
  const m = parseXml(text);
  if (m.tag !== "map") throw new Error(`${path}: not a Tiled map`);
  const M = {
    path,
    orientation: m.attrs.orientation || "orthogonal",
    infinite: m.attrs.infinite === "1",
    width: num(m.attrs.width),
    height: num(m.attrs.height),
    tw: num(m.attrs.tilewidth),
    th: num(m.attrs.tileheight),
    props: xmlProps(m),
    tilesets: [],
    layers: []
  };
  for (const c of childrenOf(m, "tileset")) {
    const first = num(c.attrs.firstgid);
    if (c.attrs.source) M.tilesets.push(externalTileset(files, path, c.attrs.source, first, diags));
    else {
      const ts = parseTilesetXml(c, path, files, diags);
      ts.firstgid = first;
      M.tilesets.push(ts);
    }
  }
  const walk = (parent, gx, gy, gop, gvis) => {
    for (const c of parent.children) {
      const base = {
        name: c.attrs.name || "",
        visible: c.attrs.visible !== "0" && gvis,
        opacity: num(c.attrs.opacity, 1) * gop,
        ox: gx + num(c.attrs.offsetx),
        oy: gy + num(c.attrs.offsety),
        props: xmlProps(c)
      };
      if (c.tag === "layer") {
        const w = num(c.attrs.width), h = num(c.attrs.height);
        const d = childOf(c, "data");
        if (d && d.children.some((x) => x.tag === "chunk")) {
          const chunks = childrenOf(d, "chunk").map((ch) => ({
            x: num(ch.attrs.x),
            y: num(ch.attrs.y),
            w: num(ch.attrs.width),
            h: num(ch.attrs.height),
            data: decodeData(ch, base.name, diags, d.attrs.encoding, d.attrs.compression)
          }));
          M.layers.push({ ...base, kind: "tile", ...placeChunks(chunks) });
        } else {
          const data = d ? decodeData(d, base.name, diags) : [];
          if (data.length && data.length !== w * h) throw new Error(`layer "${base.name}" has ${data.length} tiles, expected ${w}×${h}`);
          M.layers.push({ ...base, kind: "tile", w, h, data });
        }
      } else if (c.tag === "objectgroup") {
        M.layers.push({ ...base, kind: "object", order: c.attrs.draworder || "topdown", objects: childrenOf(c, "object").map(xmlObject) });
      } else if (c.tag === "imagelayer") {
        const im = childOf(c, "image");
        M.layers.push({ ...base, kind: "image", src: im && im.attrs.source || null });
      } else if (c.tag === "group") walk(c, base.ox, base.oy, base.opacity, base.visible);
    }
  };
  walk(m, 0, 0, 1, true);
  normaliseInfinite(M);
  return M;
}
function parseTmj(j, path, files, diags) {
  if (!j || typeof j !== "object" || !Array.isArray(j.layers)) throw new Error(`${path}: not a Tiled JSON map`);
  const M = {
    path,
    orientation: j.orientation || "orthogonal",
    infinite: !!j.infinite,
    width: j.width,
    height: j.height,
    tw: j.tilewidth,
    th: j.tileheight,
    props: jsonProps(j.properties),
    tilesets: [],
    layers: []
  };
  for (const t of j.tilesets || []) {
    if (t.source) M.tilesets.push(externalTileset(files, path, t.source, t.firstgid, diags));
    else {
      const ts = parseTilesetJson(t, path, files, diags);
      ts.firstgid = t.firstgid;
      M.tilesets.push(ts);
    }
  }
  const walk = (arr, gx, gy, gop, gvis) => {
    for (const l of arr || []) {
      const base = {
        name: l.name || "",
        visible: l.visible !== false && gvis,
        opacity: (l.opacity ?? 1) * gop,
        ox: gx + (l.offsetx || 0),
        oy: gy + (l.offsety || 0),
        props: jsonProps(l.properties)
      };
      if (l.type === "tilelayer") {
        if (l.compression) {
          diags.push({ level: "error", message: `Tile layer "${base.name}" uses ${l.compression} compression; theme packs need CSV or uncompressed base64 tile data.` });
          M.layers.push({ ...base, kind: "tile", w: l.width || 0, h: l.height || 0, data: [] });
          continue;
        }
        const words = (d) => typeof d === "string" ? b64words(d) : (d || []).map((v) => v >>> 0);
        if (l.chunks) M.layers.push({ ...base, kind: "tile", ...placeChunks(l.chunks.map((c) => ({ x: c.x, y: c.y, w: c.width, h: c.height, data: words(c.data) }))) });
        else M.layers.push({ ...base, kind: "tile", w: l.width, h: l.height, data: words(l.data) });
      } else if (l.type === "objectgroup") M.layers.push({ ...base, kind: "object", order: l.draworder || "topdown", objects: (l.objects || []).map(jsonObject) });
      else if (l.type === "imagelayer") M.layers.push({ ...base, kind: "image", src: l.image || null });
      else if (l.type === "group") walk(l.layers, base.ox, base.oy, base.opacity, base.visible);
    }
  };
  walk(j.layers, 0, 0, 1, true);
  normaliseInfinite(M);
  return M;
}
function parseMap(files, path, diags) {
  const text = files.text(path);
  if (text === null) throw new Error(`map file not found in the pack: "${path}"`);
  const M = /\.tmx$/i.test(path) ? parseTmx(text, normPath(path), files, diags) : parseTmj(JSON.parse(text), normPath(path), files, diags);
  if (M.orientation !== "orthogonal") diags.push({ level: "error", message: `The map is ${M.orientation}; theme packs need an orthogonal map.` });
  if (!(M.width > 0 && M.height > 0 && M.tw > 0 && M.th > 0)) throw new Error(`${path}: the map has no size`);
  for (const l of M.layers) if (l.kind === "image" && l.src) {
    if (!resolveAsset(files, M.path, l.src)) diags.push({ level: "info", message: `Image layer "${l.name}" refers to "${l.src}", which is not in the pack (it is not drawn).` });
  }
  return M;
}
function tileFor(M, raw) {
  const gid = raw & GID_MASK;
  if (!gid) return null;
  let ts = null;
  for (const t2 of M.tilesets) if (t2.firstgid <= gid && (!ts || t2.firstgid > ts.firstgid)) ts = t2;
  if (!ts || ts.missing) return null;
  const id = gid - ts.firstgid;
  const t = ts.tiles.get(id);
  const flips = { h: !!(raw & FLIP_H), v: !!(raw & FLIP_V), d: !!(raw & FLIP_D) };
  if (t && t.image) {
    const [sx, sy, sw, sh] = t.rect || [0, 0, t.image.w, t.image.h];
    return { ts, tile: t, image: t.image, sx, sy, sw, sh, id, ...flips };
  }
  if (ts.image) {
    const cols = ts.columns || Math.max(1, Math.floor((ts.image.w - 2 * ts.margin + ts.spacing) / (ts.tw + ts.spacing)));
    return {
      ts,
      tile: t,
      image: ts.image,
      id,
      ...flips,
      sx: ts.margin + id % cols * (ts.tw + ts.spacing),
      sy: ts.margin + Math.floor(id / cols) * (ts.th + ts.spacing),
      sw: ts.tw,
      sh: ts.th
    };
  }
  return { ts, tile: t, image: null, sx: 0, sy: 0, sw: ts.tw, sh: ts.th, id, ...flips };
}
const ALIGN = {
  topleft: [0, 0],
  top: [0.5, 0],
  topright: [1, 0],
  left: [0, 0.5],
  center: [0.5, 0.5],
  right: [1, 0.5],
  bottomleft: [0, 1],
  bottom: [0.5, 1],
  bottomright: [1, 1]
};
function objBox(M, o) {
  const T = tileFor(M, o.gid);
  const a = ALIGN[T && T.ts.align || "unspecified"] || [0, 1];
  const w = o.width || (T ? T.sw : 0), h = o.height || (T ? T.sh : 0);
  return { T, x: o.x - a[0] * w, y: o.y - a[1] * h, w, h };
}
function blank(width, height) {
  return { width, height, data: new Uint8ClampedArray(width * height * 4) };
}
function blend(dst, i, r, g, b, a) {
  if (a <= 0) return;
  const d = dst.data, j = i * 4;
  if (a >= 255 || d[j + 3] === 0) {
    d[j] = r;
    d[j + 1] = g;
    d[j + 2] = b;
    d[j + 3] = a;
    return;
  }
  const sa = a / 255, da = d[j + 3] / 255, oa = sa + da * (1 - sa);
  d[j] = Math.round((r * sa + d[j] * da * (1 - sa)) / oa);
  d[j + 1] = Math.round((g * sa + d[j + 1] * da * (1 - sa)) / oa);
  d[j + 2] = Math.round((b * sa + d[j + 2] * da * (1 - sa)) / oa);
  d[j + 3] = Math.round(oa * 255);
}
function drawTile(dst, store, T, x, y, w, h, opacity = 1, rot) {
  if (!T || !T.image) return;
  const src = store.get(T.image.path);
  if (!src || w <= 0 || h <= 0) return;
  const cx = x + w / 2, cy = y + h / 2;
  const a = rot && rot.deg ? rot.deg * Math.PI / 180 : 0, ca = Math.cos(a), sa = Math.sin(a);
  let x0 = Math.floor(x), y0 = Math.floor(y), x1 = Math.ceil(x + w), y1 = Math.ceil(y + h);
  if (a) {
    const C = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => [rot.rx + (px - rot.rx) * ca - (py - rot.ry) * sa, rot.ry + (px - rot.rx) * sa + (py - rot.ry) * ca]);
    x0 = Math.floor(Math.min(...C.map((q) => q[0])));
    x1 = Math.ceil(Math.max(...C.map((q) => q[0])));
    y0 = Math.floor(Math.min(...C.map((q) => q[1])));
    y1 = Math.ceil(Math.max(...C.map((q) => q[1])));
  }
  x0 = Math.max(0, x0);
  y0 = Math.max(0, y0);
  x1 = Math.min(dst.width, x1);
  y1 = Math.min(dst.height, y1);
  const iw = T.d ? T.sh : T.sw, ih = T.d ? T.sw : T.sh;
  for (let py = y0; py < y1; py++) for (let px = x0; px < x1; px++) {
    let qx = px + 0.5, qy = py + 0.5;
    if (a) {
      const dx = qx - rot.rx, dy = qy - rot.ry;
      qx = rot.rx + dx * ca + dy * sa;
      qy = rot.ry - dx * sa + dy * ca;
    }
    let u = (qx - cx) * (iw / w), v = (qy - cy) * (ih / h);
    if (u < -iw / 2 || u >= iw / 2 || v < -ih / 2 || v >= ih / 2) continue;
    if (T.h) u = -u;
    if (T.v) v = -v;
    if (T.d) [u, v] = [v, u];
    const sx = Math.floor(u + T.sw / 2), sy = Math.floor(v + T.sh / 2);
    if (sx < 0 || sy < 0 || sx >= T.sw || sy >= T.sh) continue;
    const gx = T.sx + sx, gy = T.sy + sy;
    if (gx < 0 || gy < 0 || gx >= src.width || gy >= src.height) continue;
    const k = (gy * src.width + gx) * 4;
    const alpha = src.data[k + 3] * opacity;
    if (alpha > 0) blend(dst, py * dst.width + px, src.data[k], src.data[k + 1], src.data[k + 2], alpha);
  }
}
function tileCellBox(M, l, x, y, T) {
  const dw = T.d ? T.sh : T.sw, dh = T.d ? T.sw : T.sh;
  return [l.ox + x * M.tw + T.ts.offX, l.oy + (y + 1) * M.th - dh + T.ts.offY, dw, dh];
}
function drawTileLayer(dst, store, M, l, opacity = l.opacity, keep) {
  for (let y = 0; y < l.h; y++) for (let x = 0; x < l.w; x++) {
    const raw = l.data[y * l.w + x];
    if (!(raw & GID_MASK) || keep) continue;
    const T = tileFor(M, raw);
    if (!T) continue;
    const [bx, by, bw, bh] = tileCellBox(M, l, x, y, T);
    drawTile(dst, store, T, bx, by, bw, bh, opacity);
  }
}
function drawObject(dst, store, M, l, o, opacity = l.opacity) {
  const B = objBox(M, o);
  if (!B.T) return;
  drawTile(
    dst,
    store,
    { ...B.T, d: false },
    B.x + l.ox + B.T.ts.offX,
    B.y + l.oy + B.T.ts.offY,
    B.w,
    B.h,
    opacity,
    o.rotation ? { deg: o.rotation, rx: o.x + l.ox, ry: o.y + l.oy } : void 0
  );
}
function worldShape(o, dx, dy, layer) {
  return { shape: o.shape, x: o.x + layer.ox + dx, y: o.y + layer.oy + dy, w: o.width, h: o.height, pts: o.points, name: o.name, cls: o.cls };
}
function rotAbout(o, layer, x, y) {
  if (!o.rotation) return [x, y];
  const a = o.rotation * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), px = o.x + layer.ox, py = o.y + layer.oy;
  return [px + (x - px) * c - (y - py) * s, py + (x - px) * s + (y - py) * c];
}
function objCorners(o, B, layer) {
  const x0 = B.x + layer.ox + (B.T ? B.T.ts.offX : 0), y0 = B.y + layer.oy + (B.T ? B.T.ts.offY : 0);
  return [[x0, y0], [x0 + B.w, y0], [x0 + B.w, y0 + B.h], [x0, y0 + B.h]].map(([x, y]) => rotAbout(o, layer, x, y));
}
function footShape(s, B, sxs, sys, layer, o) {
  const T = B.T;
  const ox = B.x + layer.ox + T.ts.offX, oy = B.y + layer.oy + T.ts.offY;
  const fx = (x) => ox + (T.h ? B.w - x * sxs : x * sxs);
  const fy = (y) => oy + (T.v ? B.h - y * sys : y * sys);
  if (s.shape === "point") return { shape: "none", x: 0, y: 0, w: 0, h: 0 };
  let pts;
  if (s.points) pts = s.points.map(([px, py]) => [fx(s.x + px), fy(s.y + py)]);
  else {
    const xa = fx(s.x), xb = fx(s.x + s.width), ya = fy(s.y), yb = fy(s.y + s.height);
    const x = Math.min(xa, xb), y = Math.min(ya, yb), w = Math.abs(xb - xa), h = Math.abs(yb - ya);
    if (!o.rotation) return { shape: s.shape, x, y, w, h };
    pts = s.shape === "ellipse" ? Array.from({ length: 24 }, (_, k) => [x + w / 2 + w / 2 * Math.cos(k * Math.PI / 12), y + h / 2 + h / 2 * Math.sin(k * Math.PI / 12)]) : [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  }
  return { shape: s.shape === "polyline" ? "polyline" : "polygon", x: 0, y: 0, w: 0, h: 0, abs: pts.map(([x, y]) => rotAbout(o, layer, x, y)) };
}
function shapePoints(s) {
  return s.abs || (s.pts ? s.pts.map(([px, py]) => [s.x + px, s.y + py]) : null);
}
function inside(s, x, y) {
  if (s.shape === "rect") return x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h;
  if (s.shape === "ellipse") {
    const rx = s.w / 2, ry = s.h / 2;
    if (!rx || !ry) return false;
    const dx = (x - s.x - rx) / rx, dy = (y - s.y - ry) / ry;
    return dx * dx + dy * dy <= 1;
  }
  if (s.shape === "polygon") {
    const P = shapePoints(s);
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [xi, yi] = P[i], [xj, yj] = P[j];
      if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  return false;
}
const SPECIAL$1 = ["collision", "collision-shapes", "stations", "points", "zones"];
function roleOf(l) {
  const n = l.name.toLowerCase();
  if (l.kind === "image") return "image";
  if (SPECIAL$1.includes(n)) return n;
  if (n.startsWith("below")) return "below";
  if (n.startsWith("above")) return "above";
  if (n.startsWith("props")) return "sort";
  return l.kind === "tile" ? "below" : "sort-unknown";
}
function flatCover(C, l) {
  const { M, PW, PH } = C, li = M.layers.indexOf(l), a = new Uint8Array(PW * PH);
  M.layers.forEach((f, fi) => {
    if (fi <= li || !f.visible || f.kind !== "object" || !C.flatLayers.has(f)) return;
    for (const o of f.objects) if (o.gid && o.visible) {
      const p = blank(PW, PH);
      drawObject(p, C.store, M, f, o, 1);
      for (let i = 0; i < a.length; i++) if (p.data[i * 4 + 3] > a[i]) a[i] = p.data[i * 4 + 3];
    }
  });
  return a;
}
function rowPieces(C, l) {
  const hit = C.rowPieceCache.get(l);
  if (hit && hit.solid === C.solidBase) return hit;
  const { M, PW: W, PH: H } = C;
  const src = blank(W, H);
  for (let y = 0; y < l.h; y++) for (let x = 0; x < l.w; x++) {
    const raw = l.data[y * l.w + x];
    if (!(raw & GID_MASK)) continue;
    const T = tileFor(M, raw);
    if (!T) continue;
    const [bx, by, bw, bh] = tileCellBox(M, l, x, y, T);
    drawTile(src, C.store, T, bx, by, bw, bh, 1);
  }
  const d = src.data, floor = blank(W, H), foot = new Int32Array(W * H).fill(-1);
  const cover = flatCover(C, l);
  for (let i = 0; i < W * H; i++) if (cover[i] === 255) d[i * 4 + 3] = 0;
  const S = C.solidBase, solidAt = (x, y) => !!S && y >= 0 && y < H && !!S[y * W + x];
  const cols = Array.from({ length: W }, () => []);
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
    if (!d[(y * W + x) * 4 + 3]) continue;
    let y1 = y;
    while (y1 + 1 < H && d[((y1 + 1) * W + x) * 4 + 3]) y1++;
    let last = -1, under = false;
    for (let k = y; k <= y1; k++) if (solidAt(x, k)) last = k;
    for (let k = y1 + 1; k <= y1 + 3; k++) if (solidAt(x, k)) under = true;
    cols[x].push({ y0: y, y1, up: !S || under ? y1 : last < 0 ? -1 : Math.min(y1, last + 3) });
    y = y1;
  }
  for (let changed = true; changed; ) {
    changed = false;
    for (let x = 0; x < W; x++) for (const r of cols[x]) if (r.up < 0) {
      for (const n of [...cols[x - 1] || [], ...cols[x + 1] || []])
        if (n.up >= 0 && Math.abs(n.y0 - r.y0) <= 2 && n.up >= r.y0) {
          r.up = Math.min(r.y1, n.up);
          changed = true;
          break;
        }
    }
  }
  for (let x = 0; x < W; x++) for (const r of cols[x]) for (let k = r.y0; k <= r.y1; k++) {
    const i = k * W + x;
    if (k <= r.up && !cover[i]) foot[i] = r.up + 1;
    else for (let c4 = 0; c4 < 4; c4++) floor.data[i * 4 + c4] = d[i * 4 + c4];
  }
  const boxes = /* @__PURE__ */ new Map();
  for (let i = 0; i < W * H; i++) if (foot[i] >= 0) {
    const x = i % W, y = (i - x) / W, B = boxes.get(foot[i]);
    if (B) {
      B[0] = Math.min(B[0], x);
      B[1] = Math.min(B[1], y);
      B[2] = Math.max(B[2], x);
      B[3] = Math.max(B[3], y);
    } else boxes.set(foot[i], [x, y, x, y]);
  }
  const pieces = [];
  for (const [f, [x0, y0, x1, y1]] of boxes) {
    const w = x1 - x0 + 1, h = y1 - y0 + 1, px = blank(w, h);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x;
      if (foot[i] !== f) continue;
      const j = ((y - y0) * w + x - x0) * 4;
      for (let c4 = 0; c4 < 4; c4++) px.data[j + c4] = d[i * 4 + c4];
    }
    pieces.push({ foot: f, x: x0, y: y0, px });
  }
  const isFloor = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) isFloor[i] = floor.data[i * 4 + 3] ? 1 : 0;
  const out = { floor, pieces, footAt: foot, isFloor, solid: S };
  C.rowPieceCache.set(l, out);
  return out;
}
function objectSprite(store, M, l, o, B = objBox(M, o)) {
  if (!B.T) return null;
  const C = objCorners(o, B, l);
  const x0 = Math.floor(Math.min(...C.map((q) => q[0]))), x1 = Math.ceil(Math.max(...C.map((q) => q[0])));
  const y0 = Math.floor(Math.min(...C.map((q) => q[1]))), y1 = Math.ceil(Math.max(...C.map((q) => q[1])));
  if (x1 <= x0 || y1 <= y0) return null;
  const px = blank(x1 - x0, y1 - y0);
  drawTile(
    px,
    store,
    { ...B.T, d: false },
    B.x + l.ox + B.T.ts.offX - x0,
    B.y + l.oy + B.T.ts.offY - y0,
    B.w,
    B.h,
    1,
    o.rotation ? { deg: o.rotation, rx: o.x + l.ox - x0, ry: o.y + l.oy - y0 } : void 0
  );
  return { foot: y1, x: x0, y: y0, px };
}
function buildScenePlan(C) {
  const { M, store, PW, PH } = C;
  const below = blank(PW, PH), above = blank(PW, PH), sorted = [];
  M.layers.forEach((l, li) => {
    const r = roleOf(l);
    if (!l.visible || r === "image" || SPECIAL$1.includes(r)) return;
    if (l.kind === "tile") {
      if (C.rowLayers.has(l)) {
        const P = rowPieces(C, l);
        compose(below, P.floor, 0, 0, l.opacity);
        for (const q of P.pieces) sorted.push({ foot: q.foot, rank: li, x: q.x, y: q.y, px: q.px, opacity: l.opacity });
      } else drawTileLayer(r === "above" ? above : below, store, M, l, l.opacity);
      return;
    }
    if (l.kind !== "object") return;
    const bucket = r === "below" || C.flatLayers.has(l) ? "below" : r === "above" ? "above" : "sort";
    const objs = l.objects.filter((o) => o.gid && o.visible);
    const ord = l.order === "index" ? objs : [...objs].sort((a, b) => a.y - b.y);
    for (const o of ord) {
      const dp = String(o.props.depth || "").toLowerCase();
      const where = dp === "below" || dp === "above" || dp === "sort" ? dp : bucket;
      if (where === "below") {
        drawObject(below, store, M, l, o);
        continue;
      }
      if (where === "above") {
        drawObject(above, store, M, l, o);
        continue;
      }
      const B = objBox(M, o), Cn = objCorners(o, B, l), sp = objectSprite(store, M, l, o, B);
      const foot = Math.max(...Cn.map((p) => p[1])) + Number(o.props.sortOffset || 0);
      sorted.push({
        foot,
        rank: li,
        x: sp ? sp.x : 0,
        y: sp ? sp.y : 0,
        px: sp ? sp.px : null,
        opacity: l.opacity,
        chair: { x0: Math.min(...Cn.map((p) => p[0])), x1: Math.max(...Cn.map((p) => p[0])), top: B.y + l.oy, o, l, B }
      });
    }
  });
  return { below, above, sorted };
}
function compose(dst, src, dx, dy, opacity = 1) {
  for (let y = 0; y < src.height; y++) {
    const Y = y + dy;
    if (Y < 0 || Y >= dst.height) continue;
    for (let x = 0; x < src.width; x++) {
      const X = x + dx;
      if (X < 0 || X >= dst.width) continue;
      const k = (y * src.width + x) * 4, a = src.data[k + 3] * opacity;
      if (a <= 0) continue;
      const j = (Y * dst.width + X) * 4, d = dst.data;
      if (a >= 255 || d[j + 3] === 0) {
        d[j] = src.data[k];
        d[j + 1] = src.data[k + 1];
        d[j + 2] = src.data[k + 2];
        d[j + 3] = a;
        continue;
      }
      const sa = a / 255, da = d[j + 3] / 255, oa = sa + da * (1 - sa);
      for (let c = 0; c < 3; c++) d[j + c] = Math.round((src.data[k + c] * sa + d[j + c] * da * (1 - sa)) / oa);
      d[j + 3] = Math.round(oa * 255);
    }
  }
}
function chairOf(seat, items) {
  let best = null, bd = 16.5;
  for (const it of items) {
    const c = it.chair;
    if (!c) continue;
    const d = Math.hypot(Math.max(c.x0 - seat.x, 0, seat.x - c.x1), Math.max(c.top - seat.y, 0, seat.y - it.foot));
    if (d < bd || d === bd && best && Math.abs((c.x0 + c.x1) / 2 - seat.x) < Math.abs((best.chair.x0 + best.chair.x1) / 2 - seat.x)) {
      bd = d;
      best = it;
    }
  }
  return best;
}
function sideFit(store, B, frame, dir) {
  if (!B.T) return null;
  const w = Math.round(B.w), h = Math.round(B.h);
  if (w <= 0 || h <= 0) return null;
  const A = blank(w, h);
  drawTile(A, store, { ...B.T, d: false }, 0, 0, w, h, 1);
  let top = -1;
  for (let y = 0; y < h && top < 0; y++) for (let x = 0; x < w; x++) if (A.data[(y * w + x) * 4 + 3]) {
    top = y;
    break;
  }
  let bx0 = w, bx1 = -1;
  if (top >= 0) {
    for (let x = 0; x < w; x++) if (A.data[(top * w + x) * 4 + 3]) {
      bx0 = Math.min(bx0, x);
      bx1 = Math.max(bx1, x);
    }
  }
  const { sheet, sx, sy, fw, fh } = frame;
  let back = dir === "left" ? -1 : fw;
  for (let y = Math.max(0, fh - 10); y < fh; y++) for (let x = 0; x < fw; x++) {
    const gx = sx + x, gy = sy + y;
    if (gx < 0 || gy < 0 || gx >= sheet.width || gy >= sheet.height) continue;
    if (sheet.data[(gy * sheet.width + gx) * 4 + 3]) back = dir === "left" ? Math.max(back, x) : Math.min(back, x);
  }
  return top < 0 || back < 0 || back > fw - 1 ? null : dir === "left" ? bx0 - back : bx1 - back;
}
function seatPose(chair, dir, fw, fh, fit) {
  const c = chair.chair, top = c.top, cx = (c.x0 + c.x1) / 2, k = fh / 32;
  if (dir === "up") return { x: cx, y: top - 16 * k, behind: true };
  if (dir === "left" || dir === "right") return { x: fit == null ? cx + (dir === "left" ? -2 : 2) : c.x0 + fit + fw / 2, y: top - 8 * k, behind: false };
  return { x: cx, y: top - 6 * k, behind: false };
}
function personKey(y, chair, pose) {
  return chair && pose ? { foot: chair.foot, rank: chair.rank + (pose.behind ? -0.5 : 0.5) } : { foot: y, rank: 1e9 };
}
function ownChairKey(p, facing, chair, spot, step) {
  const c = chair?.chair;
  if (!c || !spot || facing !== "left" && facing !== "right") return null;
  const [ax, ay] = spot;
  if (!(ax >= c.x0 && ax <= c.x1 && ay >= c.top && ay <= chair.foot)) return null;
  const d = Math.hypot(p.x - ax, p.y - ay), end = p.path[p.path.length - 1];
  const arriving = !!end && Math.hypot(end[0] - ax, end[1] - ay) < 0.5;
  return d < 0.5 || arriving && d <= step ? { foot: chair.foot, rank: chair.rank + 0.5 } : null;
}
function byDepth(a, b) {
  return a.foot - b.foot || a.rank - b.rank;
}
const SPECIAL = ["collision", "collision-shapes", "stations", "points", "zones"];
function layerRole(layer) {
  const n = layer.name.toLowerCase();
  if (layer.kind === "image") return "image";
  if (SPECIAL.includes(n)) return n;
  if (n.startsWith("below")) return "below";
  if (n.startsWith("above")) return "above";
  if (n.startsWith("props")) return "sort";
  return layer.kind === "tile" ? "below" : "sort-unknown";
}
function lowerWall(l) {
  return l.kind === "tile" && /^wall/i.test(l.name.trim()) && /lower|front/i.test(l.name);
}
function pointsOnly(l) {
  return l.kind === "object" && l.objects.length > 0 && l.objects.every((o) => o.shape === "point");
}
function footBox(x, y) {
  const X = Math.round(x), Y = Math.round(y);
  return [X - 6, Y - 5, X + 6, Y + 1];
}
function footHits(S, x, y, excuse) {
  const [x0, y0, x1, y1] = footBox(x, y);
  if (x0 < 0 || y0 < 0 || x1 > S.PW || y1 > S.PH) return 1;
  const W1 = S.PW + 1, I = S.integ, n = I[y1 * W1 + x1] - I[y0 * W1 + x1] - I[y1 * W1 + x0] + I[y0 * W1 + x0];
  if (!n || !excuse || !excuse.length) return n;
  let m = 0;
  for (let y2 = y0; y2 < y1; y2++) for (let x2 = x0; x2 < x1; x2++) {
    const id = S.solid[y2 * S.PW + x2];
    if (id && (S.hard[id] || !excuse.includes(id))) m++;
  }
  return m;
}
function cellCentre(G, [x, y]) {
  return [(x + 0.5) * G.g, (y + 0.5) * G.g];
}
function analyseStationMap(M, store, opts) {
  const rep = [];
  const PW = M.width * M.tw, PH = M.height * M.th;
  const roles = M.layers.map((l) => ({ l, r: layerRole(l) }));
  if (M.infinite) rep.push({ level: "info", message: "The map is infinite; it is cropped to its placed chunks." });
  const sortedLayer = ({ l, r }) => l.visible && l.kind === "object" && (r === "sort" || r === "sort-unknown") && l.objects.some((o) => o.gid && o.visible);
  const firstObj = roles.findIndex(sortedLayer);
  const rowLayers = new Set(roles.filter(({ l, r }, i) => l.visible && l.kind === "tile" && r === "below" && (/rail/i.test(l.name) || lowerWall(l) || firstObj >= 0 && i > firstObj) && l.data.some((v) => v & GID_MASK)).map(({ l }) => l));
  const g = Number(M.props.walkGrid) || M.tw;
  const W = Math.ceil(PW / g), H = Math.ceil(PH / g);
  const wall = new Uint8Array(W * H);
  const col = roles.find((x) => x.r === "collision" && x.l.visible && x.l.kind === "tile");
  const cs = roles.find((x) => x.r === "collision-shapes" && x.l.visible && x.l.kind === "object");
  const colObj = roles.filter((x) => x.r === "collision" && x.l.visible && x.l.kind === "object");
  const shapes = [];
  for (const x of [cs, ...colObj]) if (x && x.l.kind === "object") {
    for (const o of x.l.objects) if (o.visible) shapes.push(worldShape(o, 0, 0, x.l));
  }
  const tileAt = (l, cx, cy) => {
    const tx = Math.floor((cx - l.ox) / M.tw), ty = Math.floor((cy - l.oy) / M.th);
    return tx >= 0 && ty >= 0 && tx < l.w && ty < l.h && !!(l.data[ty * l.w + tx] & GID_MASK);
  };
  for (let gy = 0; gy < H; gy++) for (let gx = 0; gx < W; gx++) {
    const cx = (gx + 0.5) * g, cy = (gy + 0.5) * g, i = gy * W + gx;
    if (col && tileAt(col.l, cx, cy)) wall[i] = 1;
    if (!wall[i] && shapes.some((s) => inside(s, cx, cy))) wall[i] = 1;
  }
  const floors = M.layers.filter((l) => l.kind === "tile" && l.visible && /^floor/i.test(l.name.trim()));
  const wallTiles = M.layers.filter((l) => l.kind === "tile" && l.visible && /^wall/i.test(l.name.trim()) && !lowerWall(l));
  if (floors.length || wallTiles.length) for (let i = 0; i < W * H; i++) {
    const cx = (i % W + 0.5) * g, cy = (Math.floor(i / W) + 0.5) * g;
    if (floors.length && !floors.some((l) => tileAt(l, cx, cy))) wall[i] = 1;
    if (wallTiles.some((l) => tileAt(l, cx, cy))) wall[i] = 1;
  }
  if (!col && !cs && !colObj.length && !floors.length && !wallTiles.length)
    rep.push({ level: "warn", message: "No collision layer, collision shapes, Floor or Walls layer: people can walk everywhere." });
  const touching = (bs) => {
    const seen = /* @__PURE__ */ new Set([0]), q = [0];
    while (q.length) {
      const a = bs[q.shift()];
      bs.forEach((b, j) => {
        if (!seen.has(j) && (a.y === b.y && Math.abs(a.x - b.x) === M.tw || a.x === b.x && Math.abs(a.y - b.y) === M.th)) {
          seen.add(j);
          q.push(j);
        }
      });
    }
    return seen.size === bs.length;
  };
  const flatLayers = new Set(roles.filter((x) => {
    if (!sortedLayer(x) || x.r !== "sort-unknown" || x.l.kind !== "object") return false;
    const l = x.l, os = l.objects.filter((o) => o.gid && o.visible), B0 = objBox(M, os[0]);
    return os.length > 1 && touching(os.map((o) => objBox(M, o))) && os.every((o) => {
      const B = objBox(M, o), x0 = B.x + l.ox, y0 = B.y + l.oy, gx = Math.floor((x0 + B.w / 2) / g), gy = Math.floor((y0 + B.h / 2) / g);
      return !o.rotation && !o.props.depth && B.w === M.tw && B.h === M.th && (B.x - B0.x) % M.tw === 0 && (B.y - B0.y) % M.th === 0 && gx >= 0 && gy >= 0 && gx < W && gy < H && (!wall[gy * W + gx] || floors.some((fl) => tileAt(fl, x0 + B.w / 2, y0 + B.h / 2)));
    });
  }).map(({ l }) => l));
  const spec = opts.stations;
  const stL = roles.find((x) => x.l.kind === "object" && x.l.name.trim().toLowerCase() === spec.layer.trim().toLowerCase())?.l;
  if (!stL) rep.push({ level: "error", message: `The map has no object layer named "${spec.layer}" (the manifest's stations layer).` });
  else if (!stL.visible && !pointsOnly(stL)) rep.push({ level: "warn", message: `The stations layer "${stL.name}" is hidden and holds more than points; it is read anyway.` });
  const eq = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const excluded = (n) => eq(n, spec.entrance) || (spec.exclude ?? []).some((e) => eq(e, n)) || (opts.coffee?.brew ?? []).some((e) => eq(e, n));
  const seatSpec = (n) => Object.entries(spec.seats ?? {}).find(([k]) => eq(k, n))?.[1];
  const stations = stL ? stL.objects.filter((o) => o.visible && o.shape === "point" && o.name && !excluded(o.name)).map((o) => {
    const ss = seatSpec(o.name), mapFacing = String(o.props.facing ?? "");
    const facing = ss?.facing ?? (FACINGS.includes(mapFacing) ? mapFacing : "down");
    const role = ss?.role ?? (typeof o.props.role === "string" ? o.props.role : void 0);
    return { name: o.name, x: o.x + stL.ox, y: o.y + stL.oy, facing, ...role ? { role } : {}, ...ss?.approach ? { approach: ss.approach } : {} };
  }) : [];
  const names = /* @__PURE__ */ new Map();
  for (const s of stations) {
    if (names.has(s.name.toLowerCase())) rep.push({ level: "error", message: `Two stations are named "${s.name}"; station names must be unique.` });
    names.set(s.name.toLowerCase(), s);
  }
  for (const n of spec.seatOrder) if (!names.has(n.toLowerCase())) rep.push({ level: "error", message: `seatOrder names "${n}", but the layer "${spec.layer}" has no such point.` });
  for (const s of stations) if (!spec.seatOrder.some((n) => eq(n, s.name))) rep.push({ level: "info", message: `Station "${s.name}" is not in seatOrder, so it is never assigned.` });
  const entObj = stL?.objects.find((o) => o.visible && eq(o.name, spec.entrance));
  let entrance = entObj && stL ? [entObj.x + stL.ox + (entObj.shape === "point" ? 0 : entObj.width / 2), entObj.y + stL.oy + (entObj.shape === "point" ? 0 : entObj.height / 2)] : null;
  if (stL && !entObj) rep.push({ level: "error", message: `The layer "${spec.layer}" has no entrance point named "${spec.entrance}".` });
  const solid = new Uint16Array(PW * PH), solidName = [""];
  const own = (name) => solidName.push(name) - 1;
  const fill = (id, x, y) => {
    if (x >= 0 && y >= 0 && x < PW && y < PH && !solid[y * PW + x]) solid[y * PW + x] = id;
  };
  const fillRect = (id, x0, y0, x1, y1) => {
    for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) fill(id, x, y);
  };
  const fillShape = (id, s) => {
    if (!s || s.shape === "none" || s.shape === "point") return;
    const P = shapePoints(s);
    if (s.shape === "polyline") {
      if (P) for (let i = 1; i < P.length; i++) {
        const [ax, ay] = P[i - 1], [bx, by] = P[i], n = Math.ceil(Math.hypot(bx - ax, by - ay)) + 1;
        for (let t = 0; t <= n; t++) fill(id, Math.floor(ax + (bx - ax) * t / n), Math.floor(ay + (by - ay) * t / n));
      }
      return;
    }
    const xs = P ? P.map((q) => q[0]) : [s.x, s.x + s.w], ys = P ? P.map((q) => q[1]) : [s.y, s.y + s.h];
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < Math.min(PH, Math.ceil(Math.max(...ys))); y++)
      for (let x = Math.max(0, Math.floor(Math.min(...xs))); x < Math.min(PW, Math.ceil(Math.max(...xs))); x++) if (inside(s, x + 0.5, y + 0.5)) fill(id, x, y);
  };
  const layerAlpha = (l) => {
    const p = blank(PW, PH);
    drawTileLayer(p, store, M, l, 1);
    return p.data;
  };
  const colId = col ? own(`collision tile layer "${col.l.name}"`) : 0;
  if (col) {
    for (let ty = 0; ty < M.height; ty++) for (let tx = 0; tx < M.width; tx++)
      if (tileAt(col.l, (tx + 0.5) * M.tw, (ty + 0.5) * M.th)) fillRect(colId, tx * M.tw, ty * M.th, (tx + 1) * M.tw, (ty + 1) * M.th);
  }
  wallTiles.forEach((l) => {
    const id = own(`the wall "${l.name}"`), d = layerAlpha(l);
    for (let i = 0; i < PW * PH; i++) if (d[i * 4 + 3]) fill(id, i % PW, (i - i % PW) / PW);
  });
  if (floors.length) {
    const id = own("the edge of the floor"), ds = floors.map(layerAlpha);
    for (let i = 0; i < PW * PH; i++) if (!ds.some((d) => d[i * 4 + 3])) fill(id, i % PW, (i - i % PW) / PW);
  }
  for (const s of shapes) fillShape(own(`collision shape${s.name ? ` "${s.name}"` : ""}`), s);
  const furniture = [];
  roles.forEach(({ l, r }) => {
    if (l.kind !== "object" || !l.visible || SPECIAL.includes(r) || flatLayers.has(l) || l === stL) return;
    for (const o of l.objects) {
      if (!o.gid || !o.visible) continue;
      const B = objBox(M, o), T = B.T;
      if (!T) continue;
      const C = objCorners(o, B, l);
      const x0 = Math.floor(Math.min(...C.map((q) => q[0]))), x1 = Math.ceil(Math.max(...C.map((q) => q[0])));
      const y0 = Math.floor(Math.min(...C.map((q) => q[1]))), y1 = Math.ceil(Math.max(...C.map((q) => q[1])));
      const id = own(`"${o.name || l.name}"`);
      if (T.tile && T.tile.shapes.length) {
        const sxs = B.w / (T.sw || 1), sys = B.h / (T.sh || 1);
        for (const s of T.tile.shapes) fillShape(id, footShape(s, B, sxs, sys, l, o));
      } else if ((r === "sort" || r === "sort-unknown") && T.image) {
        const p = blank(PW, PH);
        drawObject(p, store, M, l, o, 1);
        const mid = (y0 + y1) / 2;
        for (let y = Math.max(0, y0); y < Math.min(PH, y1); y++) for (let x = Math.max(0, x0); x < Math.min(PW, x1); x++)
          if (y >= mid && p.data[(y * PW + x) * 4 + 3] > 0) fill(id, x, y);
      } else continue;
      if (r === "sort" || r === "sort-unknown") furniture.push({ id, layer: l, x0, y0, x1, y1 });
    }
  });
  for (const l of rowLayers) if (!/rail/i.test(l.name) && !lowerWall(l)) {
    const id = own(`"${l.name}"`);
    for (let y = 0; y < l.h; y++) for (let x = 0; x < l.w; x++) {
      const raw = l.data[y * l.w + x];
      if (!(raw & GID_MASK)) continue;
      const T = tileFor(M, raw);
      if (!T || !T.image) continue;
      const [bx, by, bw, bh] = tileCellBox(M, l, x, y, T);
      const p = blank(PW, PH);
      drawTile(p, store, T, bx, by, bw, bh, 1);
      for (let py = Math.max(0, Math.floor(by)); py < Math.min(PH, Math.ceil(by + bh)); py++)
        for (let px = Math.max(0, Math.floor(bx)); px < Math.min(PW, Math.ceil(bx + bw)); px++) if (p.data[(py * PW + px) * 4 + 3]) fill(id, px, py);
    }
  }
  const solidBase = solid.slice();
  const partial = { M, store, PW, PH, solidBase, flatLayers, rowPieceCache: /* @__PURE__ */ new Map() };
  for (const l of rowLayers) if (/rail/i.test(l.name)) {
    const id = own(`the rail "${l.name}"`), P = rowPieces(partial, l);
    for (let i = 0; i < PW * PH; i++) if (P.footAt[i] >= 0) fill(id, i % PW, (i - i % PW) / PW);
  }
  const integ = new Uint32Array((PW + 1) * (PH + 1));
  for (let y = 0; y < PH; y++) for (let x = 0, row = 0; x < PW; x++) {
    row += solid[y * PW + x] ? 1 : 0;
    integ[(y + 1) * (PW + 1) + x + 1] = integ[y * (PW + 1) + x + 1] + row;
  }
  const hard = solidName.map((n) => /^collision/.test(n));
  const S = { PW, PH, integ, solid, hard };
  const seatZones = /* @__PURE__ */ new Map();
  const seatChair = /* @__PURE__ */ new Map();
  for (const s of stations) {
    let best = null, bd = 16.5;
    for (const f of furniture) {
      const d = Math.hypot(Math.max(f.x0 - s.x, 0, s.x - f.x1), Math.max(f.y0 - s.y, 0, s.y - f.y1));
      if (d < bd) {
        bd = d;
        best = f;
      }
    }
    const sq = [Math.floor(s.x / M.tw) * M.tw, Math.floor(s.y / M.th) * M.th];
    seatZones.set(s, [[sq[0], sq[1], sq[0] + M.tw, sq[1] + M.th], ...best ? [[best.x0, best.y0, best.x1, best.y1]] : []]);
    if (best) seatChair.set(s, best.id);
    if (col && tileAt(col.l, s.x, s.y) || shapes.some((sh) => inside(sh, s.x, s.y)))
      rep.push({ level: "error", message: `Station "${s.name}" stands inside a collision shape or tile; nobody can sit there.` });
  }
  const fg = opts.navigation?.walkGrid || Number(M.props.walkGrid) || 4, FW = Math.ceil(PW / fg), FH = Math.ceil(PH / fg);
  const G = { g: fg, W: FW, H: FH, open: new Uint8Array(FW * FH) };
  for (let i = 0; i < FW * FH; i++) G.open[i] = footHits(S, (i % FW + 0.5) * fg, (Math.floor(i / FW) + 0.5) * fg) ? 0 : 1;
  const fcell = (x, y) => [Math.floor(x / fg), Math.floor(y / fg)];
  let start = null;
  if (entrance) {
    const [x, y] = fcell(entrance[0], entrance[1]);
    if (x < 0 || y < 0 || x >= FW || y >= FH) {
      rep.push({ level: "error", message: `The entrance "${spec.entrance}" is outside the map.` });
      entrance = null;
    } else {
      start = [x, y];
      if (!G.open[y * FW + x]) {
        const seen = new Uint8Array(FW * FH), q = [[x, y]];
        seen[y * FW + x] = 1;
        let hit = null;
        while (q.length && !hit) {
          const [cx, cy] = q.shift();
          for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
            const nx = cx + dx, ny = cy + dy, k = ny * FW + nx;
            if (nx < 0 || ny < 0 || nx >= FW || ny >= FH || seen[k]) continue;
            seen[k] = 1;
            const [ex, ey] = cellCentre(G, [nx, ny]);
            if (G.open[k] && !footHits(S, ex - 3, ey) && !footHits(S, ex + 3, ey)) {
              hit = [nx, ny];
              break;
            }
            q.push([nx, ny]);
          }
        }
        if (hit) {
          start = hit;
          entrance = cellCentre(G, hit);
          rep.push({ level: "info", message: `The entrance stands on something solid; people arrive at the nearest clear spot (${Math.round(entrance[0])}, ${Math.round(entrance[1])}).` });
        } else {
          rep.push({ level: "error", message: "The entrance stands on something solid and no clear floor is near it." });
          start = null;
          entrance = null;
        }
      }
    }
  }
  const reach = new Uint8Array(FW * FH);
  const base = { G };
  if (start) {
    const q = [start];
    reach[start[1] * FW + start[0]] = 1;
    while (q.length) {
      const [x, y] = q.shift();
      for (const [nx, ny] of neighbours(base, x, y)) {
        const k = ny * FW + nx;
        if (!reach[k]) {
          reach[k] = 1;
          q.push([nx, ny]);
        }
      }
    }
  }
  const reachable = /* @__PURE__ */ new Set();
  const approach = /* @__PURE__ */ new Map();
  for (const s of stations) {
    const [x, y] = fcell(s.x, s.y);
    if (x < 0 || y < 0 || x >= FW || y >= FH) {
      rep.push({ level: "error", message: `Station "${s.name}" is outside the map.` });
      continue;
    }
    const ex = seatChair.has(s) ? [seatChair.get(s)] : [];
    const a = start && !footHits(S, s.x, s.y, ex) ? approachSpot({ S, G, reach }, s, ex) : null;
    if (a && s.approach && a.side !== s.approach) rep.push({ level: "warn", message: `Station "${s.name}": its approach side "${s.approach}" is not open floor; it is entered from the ${a.side}.` });
    if (a) {
      approach.set(s, a.at);
      reach[y * FW + x] = 1;
      reachable.add(s);
    } else rep.push({ level: "warn", message: `Station "${s.name}" cannot be reached from the entrance; it is never assigned.` });
  }
  const seatOrder = spec.seatOrder.map((n) => names.get(n.toLowerCase())).filter((s) => !!s && reachable.has(s));
  const captain = spec.captain ? seatOrder.find((s) => eq(s.name, spec.captain)) ?? null : null;
  const znL = roles.find((x) => x.l.kind === "object" && x.l.visible && x.l.name.trim().toLowerCase() === (opts.navigation?.zonesLayer ?? "zones").toLowerCase())?.l;
  const zones = znL ? znL.objects.map((o) => worldShape(o, 0, 0, znL)) : [];
  const wz = opts.navigation?.wanderZone;
  const wanderZone = wz ? zones.find((z) => eq(z.name || "", wz)) ?? null : null;
  if (wz && !wanderZone) rep.push({ level: "warn", message: `The wander zone "${wz}" is not in the zones layer; idle people wander anywhere they can reach.` });
  const brew = [];
  const mugSpots = /* @__PURE__ */ new Map();
  if (opts.coffee) {
    const spots = [];
    for (const n of opts.coffee.brew ?? []) {
      const o = stL?.objects.find((q) => q.visible && q.name && eq(q.name, n));
      if (!o || !stL) {
        rep.push({ level: "warn", message: `The coffee point "${n}" is not in the layer "${spec.layer}".` });
        continue;
      }
      spots.push([`point "${n}"`, [o.x + stL.ox + (o.shape === "point" ? 0 : o.width / 2), o.y + stL.oy + (o.shape === "point" ? 0 : o.height / 2)]]);
    }
    for (const p of opts.coffee.brewAt ?? []) spots.push([`spot (${p[0]}, ${p[1]})`, [p[0], p[1]]]);
    for (const [n, p] of spots) {
      const [x, y] = fcell(p[0], p[1]);
      let hit = null, hd = Infinity;
      for (let cy = y - 3; cy <= y + 3; cy++) for (let cx = x - 3; cx <= x + 3; cx++) {
        if (cx < 0 || cy < 0 || cx >= FW || cy >= FH || !reach[cy * FW + cx] || !G.open[cy * FW + cx]) continue;
        const d = (cx - x) ** 2 + (cy - y) ** 2;
        if (d < hd) {
          hd = d;
          hit = d ? cellCentre(G, [cx, cy]) : p;
        }
      }
      const fb = hit ? footBox(hit[0], hit[1]) : null;
      const onSeat = fb && [...seatZones].find(([, rects]) => rects.some(([a, b, c, d]) => fb[0] < c && fb[2] > a && fb[1] < d && fb[3] > b));
      if (!hit) rep.push({ level: "warn", message: `The coffee ${n} is not on open floor reachable from the entrance; it is not used.` });
      else if (onSeat) rep.push({ level: "warn", message: `The coffee ${n} is inside the seat zone of "${onSeat[0].name}"; it is not used.` });
      else brew.push(hit);
    }
    const ml = opts.coffee.mugLayer;
    const mL = ml ? roles.find((x) => x.l.kind === "object" && eq(x.l.name, ml))?.l : void 0;
    if (ml && !mL) rep.push({ level: "warn", message: `The mug layer "${ml}" is not in the map; mugs are not drawn.` });
    if (mL) for (const o of mL.objects) {
      const s = o.name ? names.get(o.name.trim().toLowerCase()) : void 0;
      if (s) mugSpots.set(s, [o.x + mL.ox, o.y + mL.oy]);
      else rep.push({ level: "info", message: `The mug point "${o.name}" names no station; it is not used.` });
    }
    for (const [n, p] of Object.entries(opts.coffee.mugs ?? {})) {
      const s = names.get(n.trim().toLowerCase());
      if (s) mugSpots.set(s, [p[0], p[1]]);
      else rep.push({ level: "info", message: `The coffee mug spot "${n}" names no station; it is not used.` });
    }
    if (!brew.length) rep.push({ level: "warn", message: "No usable coffee point: idle people only wander." });
  }
  return {
    M,
    roles,
    rowLayers,
    flatLayers,
    PW,
    PH,
    solid,
    solidBase,
    solidName,
    hard,
    integ,
    grid: G,
    stations,
    seatOrder,
    captain,
    seatZones,
    seatChair,
    approach,
    entrance,
    start,
    reach,
    zones,
    wanderZone,
    brew,
    mugSpots,
    rowPieceCache: partial.rowPieceCache,
    diagnostics: rep
  };
}
const STEP = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] };
function sideVector(f, side) {
  const [x, y] = STEP[f];
  return side === "front" ? [x, y] : side === "back" ? [-x, -y] : side === "left" ? [y, -x] : [-y, x];
}
function approachSpot(N, s, ex) {
  const G = N.G, order = ["front", "left", "right", "back"];
  for (const side of s.approach ? [s.approach, ...order.filter((o) => o !== s.approach)] : order) {
    const [dx, dy] = sideVector(s.facing, side);
    for (let k = 6; k <= 40; k += 2) {
      const at = [Math.round(s.x + dx * k), Math.round(s.y + dy * k)];
      const cx = Math.floor(at[0] / G.g), cy = Math.floor(at[1] / G.g);
      if (cx < 0 || cy < 0 || cx >= G.W || cy >= G.H) break;
      if (footHits(N.S, at[0], at[1]) || !N.reach[cy * G.W + cx] || !G.open[cy * G.W + cx]) continue;
      if (segClear(N.S, at, [s.x, s.y], ex)) return { side, at };
    }
  }
  return null;
}
function neighbours(N, x, y, zones) {
  const G = N.G;
  const ok = (a, b) => a >= 0 && b >= 0 && a < G.W && b < G.H && (!!G.open[b * G.W + a] || false);
  const out = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    if (!ok(x + dx, y + dy)) continue;
    if (dx && dy && (!ok(x + dx, y) || !ok(x, y + dy))) continue;
    out.push([x + dx, y + dy]);
  }
  return out;
}
function astar(N, s, t, zones) {
  const G = N.G, W = G.W, n = W * G.H, h = (x, y) => Math.hypot(x - t[0], y - t[1]);
  const gs = new Float64Array(n).fill(Infinity), came = new Int32Array(n).fill(-1), heap = [];
  const push = (f, k) => {
    heap.push([f, k]);
    let i = heap.length - 1;
    while (i) {
      const q = i - 1 >> 1;
      if (heap[q][0] <= heap[i][0]) break;
      [heap[q], heap[i]] = [heap[i], heap[q]];
      i = q;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (; ; ) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  const sk = s[1] * W + s[0];
  gs[sk] = 0;
  push(h(s[0], s[1]), sk);
  while (heap.length) {
    const [f, k] = pop(), x = k % W, y = (k - x) / W;
    if (f > gs[k] + h(x, y) + 1e-9) continue;
    if (x === t[0] && y === t[1]) {
      const path = [[x, y]];
      let c = k;
      while (came[c] >= 0) {
        c = came[c];
        path.unshift([c % W, (c - c % W) / W]);
      }
      return path;
    }
    for (const [nx, ny] of neighbours(N, x, y)) {
      const nk = ny * W + nx, ng = gs[k] + Math.hypot(nx - x, ny - y);
      if (ng < gs[nk]) {
        gs[nk] = ng;
        came[nk] = k;
        push(ng + h(nx, ny), nk);
      }
    }
  }
  return null;
}
function segClear(S, a, b, zones) {
  const n = Math.ceil(2 * Math.hypot(b[0] - a[0], b[1] - a[1]));
  const at = (t) => [Math.round(a[0] + (b[0] - a[0]) * t / (n || 1)), Math.round(a[1] + (b[1] - a[1]) * t / (n || 1))];
  let [px, py] = at(0);
  if (footHits(S, px, py, zones)) return false;
  for (let t = 1; t <= n; t++) {
    const [x, y] = at(t);
    if (footHits(S, x, y, zones) || x !== px && y !== py && (footHits(S, x, py, zones) || footHits(S, px, y, zones))) return false;
    px = x;
    py = y;
  }
  return true;
}
function route(SM, x, y, tx, ty, zones, exact) {
  const G = SM.grid, N = { G };
  const from = [Math.floor(x / G.g), Math.floor(y / G.g)], to = [Math.floor(tx / G.g), Math.floor(ty / G.g)];
  const path = astar(N, from, to);
  if (!path) return null;
  let pts = path.slice(1).map((c) => cellCentre(G, c));
  if (pts.length && !footHits(SM, x, y, zones) && !segClear(SM, [x, y], pts[0], zones)) {
    const cand = [];
    for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) {
      const c = [from[0] + dx, from[1] + dy];
      if (c[0] < 0 || c[1] < 0 || c[0] >= G.W || c[1] >= G.H || !G.open[c[1] * G.W + c[0]]) continue;
      const q = cellCentre(G, c);
      cand.push([Math.hypot(q[0] - x, q[1] - y), c, q]);
    }
    cand.sort((a, b) => a[0] - b[0]);
    let ok = false;
    for (const [, c, q] of cand) {
      if (!segClear(SM, [x, y], q, zones)) continue;
      const sub = astar(N, c, to);
      if (!sub) continue;
      pts = [q, ...sub.slice(1).map((k) => cellCentre(G, k))];
      ok = true;
      break;
    }
    if (!ok) return null;
  }
  if (exact && !footHits(SM, tx, ty, zones) && segClear(SM, pts.length ? pts[pts.length - 1] : [x, y], [tx, ty], zones)) pts.push([tx, ty]);
  const out = [];
  let cur = [x, y];
  for (let i = 0; i < pts.length; ) {
    let j = Math.min(pts.length - 1, i + 60);
    while (j > i && !segClear(SM, cur, pts[j], zones)) j--;
    out.push(pts[j]);
    cur = pts[j];
    i = j + 1;
  }
  return out;
}
function seatRoute(SM, x, y, s) {
  const a = SM.approach.get(s);
  if (!a) return null;
  const legs = route(SM, x, y, a[0], a[1], void 0, true);
  if (!legs) return null;
  const end = legs.length ? legs[legs.length - 1] : [x, y];
  if (end[0] !== a[0] || end[1] !== a[1]) legs.push(a);
  legs.push([s.x, s.y]);
  return legs;
}
function inSeatZone(SM, x, y) {
  const fb = footBox(x, y);
  for (const rects of SM.seatZones.values()) for (const [a, b, c, d] of rects) if (fb[0] < c && fb[2] > a && fb[1] < d && fb[3] > b) return true;
  return false;
}
function wanderTarget(SM, rand = Math.random) {
  const G = SM.grid;
  for (let k = 0; k < 200; k++) {
    const x = Math.floor(rand() * G.W), y = Math.floor(rand() * G.H), i = y * G.W + x;
    if (!G.open[i] || !SM.reach[i]) continue;
    const [cx, cy] = cellCentre(G, [x, y]);
    if (SM.wanderZone && !inside(SM.wanderZone, cx, cy)) continue;
    if (inSeatZone(SM, cx, cy)) continue;
    return [cx, cy];
  }
  return null;
}
const EXCHANGE_BEAT_MS = 2400;
const EXCHANGE_LINE_MS = 2400;
const EXCHANGE_HOLD_MS = 4 * EXCHANGE_BEAT_MS;
const BRIDGE_TALK_GAP_MS = [2e4, 4e4];
const PREFER_ROLES = 0.75;
const MAX_LINES = 4;
const plain = (s) => typeof s === "string" && s.trim() !== "" && !s.includes("{");
function readExchanges(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const item of raw) {
    const obj = Array.isArray(item) ? { lines: item } : item && typeof item === "object" ? item : null;
    const lines = obj && Array.isArray(obj.lines) ? obj.lines : null;
    if (!lines || lines.length < 2 || lines.length > MAX_LINES || !lines.every(plain)) continue;
    const roles = Array.isArray(obj.roles) && obj.roles.length === lines.length && obj.roles.every((r) => typeof r === "string" && r.trim() !== "") ? obj.roles.map((r) => r.trim().toLowerCase()) : void 0;
    out.push(roles ? { lines, roles } : { lines });
  }
  return out;
}
function hash$1(key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = h * 31 + key.charCodeAt(i) | 0;
  return h >>> 0;
}
function exchangeFit(ex, first, second, held) {
  if (!ex.roles) return 0;
  let score = 0;
  const played = /* @__PURE__ */ new Map();
  for (let j = 0; j < ex.lines.length; j++) {
    const who = j % 2 ? second : first, role = ex.roles[j];
    if (role === "crew") continue;
    if (role === who.role) {
      score++;
      continue;
    }
    if (who.role !== null || held.has(role)) return -1;
    if ((played.get(who.id) ?? role) !== role) return -1;
    played.set(who.id, role);
  }
  return score;
}
function exchangeSays(exchanges, a, b, held, key) {
  const fits = [];
  for (const ex of exchanges) {
    for (const [first, second] of [[a, b], [b, a]]) {
      const score = exchangeFit(ex, first, second, held);
      if (score >= 0) {
        fits.push({ ex, first, second, score });
        break;
      }
    }
  }
  if (!fits.length) return null;
  const named = fits.filter((f) => f.score > 0);
  const h = hash$1(key), pool = named.length && h % 4 !== 0 ? named : fits;
  const pick = pool[Math.floor(h / 4) % pool.length];
  return pick.ex.lines.map((text, j) => ({
    key: `${key}#${j}`,
    id: (j % 2 ? pick.second : pick.first).id,
    text,
    ttl: EXCHANGE_LINE_MS,
    delay: j * EXCHANGE_BEAT_MS
  }));
}
const NO_SAYS = Object.freeze([]);
class BridgeTalk {
  constructor(exchanges, held, rand) {
    this.exchanges = exchanges;
    this.held = held;
    this.rand = rand;
    this.wait = this.gap();
  }
  wait;
  n = 0;
  /** Who spoke in the last talk: they sit the next one out when others can talk. */
  last = /* @__PURE__ */ new Set();
  gap() {
    const [lo, hi] = BRIDGE_TALK_GAP_MS;
    return lo + this.rand() * (hi - lo);
  }
  /** The says of a talk that starts in this tick, if one does. It runs every frame, so `speakers`
   *  may be a function: it is called only when a talk is due. */
  tick(dt, speakers) {
    if (!this.exchanges.length || (this.wait -= dt) > 0) return NO_SAYS;
    this.wait = this.gap();
    const people = typeof speakers === "function" ? speakers() : speakers;
    if (people.length < 2) return NO_SAYS;
    const fresh = people.filter((p) => !this.last.has(p.id));
    const who = fresh.length >= 2 ? fresh : people;
    const pairs = [];
    for (let i = 0; i < who.length; i++) for (let j = i + 1; j < who.length; j++) pairs.push([who[i], who[j]]);
    const named = pairs.filter(([a2, b2]) => this.exchanges.some((ex) => exchangeFit(ex, a2, b2, this.held) > 0 || exchangeFit(ex, b2, a2, this.held) > 0));
    const pool = named.length && this.rand() < PREFER_ROLES ? named : pairs;
    const [a, b] = pool[Math.floor(this.rand() * pool.length)];
    this.last = /* @__PURE__ */ new Set([a.id, b.id]);
    return exchangeSays(this.exchanges, a, b, this.held, `bridge:${++this.n}:${a.id}:${b.id}`) ?? [];
  }
}
function seatRole(stations, name) {
  if (!name) return null;
  if (stations?.captain && stations.captain.toLowerCase() === name.toLowerCase()) return "captain";
  return stations?.seats?.[name]?.role?.toLowerCase() ?? null;
}
function stationRoles(stations) {
  const held = /* @__PURE__ */ new Set();
  if (stations?.captain) held.add("captain");
  for (const name of Object.keys(stations?.seats ?? {})) {
    const r = seatRole(stations, name);
    if (r) held.add(r);
  }
  return held;
}
function readPackLines(files, manifest) {
  const name = manifest.text?.lines;
  if (!name) return { lines: null, exchanges: [], diagnostics: [] };
  const warn = (message) => ({ lines: null, exchanges: [], diagnostics: [{ level: "warn", message }] });
  const path = resolveAsset(files, "", name);
  const src = path && normPath(path) === normPath(name) ? files.text(path) : null;
  if (src == null) return warn(`The lines file "${name}" is not in the pack; the generic lines are used.`);
  let raw;
  try {
    raw = JSON.parse(src);
  } catch {
    return warn(`The lines file "${name}" is not valid JSON; the generic lines are used.`);
  }
  const cats = raw && typeof raw === "object" ? raw.lines : void 0;
  if (!cats || typeof cats !== "object" || Array.isArray(cats)) return warn(`The lines file "${name}" has no "lines" object; the generic lines are used.`);
  const lines = {};
  for (const [k, v] of Object.entries(cats)) {
    if (!Array.isArray(v)) continue;
    const plain2 = v.filter((s) => typeof s === "string" && s.trim() !== "" && !s.includes("{"));
    if (plain2.length) lines[k] = plain2;
  }
  return { lines, exchanges: readExchanges(cats.exchanges), diagnostics: [] };
}
function hash(key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = h * 31 + key.charCodeAt(i) | 0;
  return h >>> 0;
}
function linePicker(lines) {
  if (!lines || !Object.keys(lines).length) return void 0;
  return (kinds, key) => {
    const pools = kinds.filter((k) => lines[k]?.length);
    if (!pools.length) return null;
    const h = hash(key), pool = lines[pools[h % pools.length]];
    return pool[Math.floor(h / pools.length) % pool.length];
  };
}
const hasError = (d) => d.some((x) => x.level === "error");
function readPack(files) {
  const diags = [];
  const src = files.text("theme.json");
  if (src == null) return { value: null, diagnostics: [{ level: "error", message: "The pack has no theme.json." }] };
  let raw;
  try {
    raw = JSON.parse(src);
  } catch (e) {
    return { value: null, diagnostics: [{ level: "error", message: `theme.json is not valid JSON: ${e instanceof Error ? e.message : String(e)}` }] };
  }
  const vm = validateManifest(raw);
  diags.push(...vm.diagnostics);
  const manifest = vm.manifest;
  if (!manifest) return { value: null, diagnostics: diags };
  if (manifest.id === OFFICE_THEME_ID) {
    diags.push({ level: "error", message: "A pack cannot replace the built-in office." });
    return { value: null, diagnostics: diags };
  }
  const mapPath = resolveAsset(files, "", manifest.map);
  if (!mapPath || normPath(mapPath) !== normPath(manifest.map)) {
    diags.push({ level: "error", message: `The map "${manifest.map}" is not in the pack.` });
    return { value: null, diagnostics: diags };
  }
  let map;
  try {
    map = parseMap(files, mapPath, diags);
  } catch (e) {
    diags.push({ level: "error", message: `The map "${manifest.map}" cannot be read: ${e instanceof Error ? e.message : String(e)}` });
    return { value: null, diagnostics: diags };
  }
  const sheet = resolveAsset(files, "", manifest.spriteRenderer.sheet);
  if (!sheet || normPath(sheet) !== normPath(manifest.spriteRenderer.sheet)) diags.push({ level: "error", message: `The sprite sheet "${manifest.spriteRenderer.sheet}" is not in the pack.` });
  const images = /* @__PURE__ */ new Set();
  for (const ts of map.tilesets) {
    if (ts.image) images.add(ts.image.path);
    for (const t of ts.tiles.values()) if (t.image) images.add(t.image.path);
  }
  if (sheet) images.add(sheet);
  if (hasError(diags)) return { value: null, diagnostics: diags };
  const read = readPackLines(files, manifest);
  diags.push(...read.diagnostics);
  return { value: { manifest, map, images: [...images], sheet, ...read.lines ? { lines: read.lines } : {}, ...read.exchanges.length ? { exchanges: read.exchanges } : {} }, diagnostics: diags };
}
function checkSheet(data, store) {
  const out = [];
  const S = store.get(data.sheet), R = data.manifest.spriteRenderer;
  if (!S) return [{ level: "error", message: `The sprite sheet "${R.sheet}" could not be decoded.` }];
  const rows = Math.floor(S.height / R.frameHeight), cols = Math.floor(S.width / R.frameWidth);
  if (cols < 1) out.push({ level: "error", message: `The sprite sheet is ${S.width} px wide, narrower than one ${R.frameWidth} px frame.` });
  for (const [k, r] of Object.entries(R.rows)) if (r >= rows)
    out.push({ level: "error", message: `spriteRenderer.rows.${k} is row ${r}, but the sheet has ${rows} rows of ${R.frameHeight} px.` });
  for (const b of data.manifest.builder?.bodies ?? []) if (b.column >= cols)
    out.push({ level: "error", message: `Body "${b.id}" uses sheet column ${b.column}, but the sheet has ${cols} columns of ${R.frameWidth} px.` });
  return out;
}
function finishPack(data, store, earlier = []) {
  const diags = [...earlier];
  for (const p of data.images) if (!store.has(p)) diags.push({ level: "error", message: `The picture "${p}" could not be decoded.` });
  diags.push(...checkSheet(data, store));
  if (hasError(diags)) return { value: null, diagnostics: diags };
  let scene;
  try {
    scene = analyseStationMap(data.map, store, { stations: data.manifest.stations, navigation: data.manifest.navigation, coffee: data.manifest.coffee });
  } catch (e) {
    diags.push({ level: "error", message: `The map could not be analysed: ${e instanceof Error ? e.message : String(e)}` });
    return { value: null, diagnostics: diags };
  }
  diags.push(...scene.diagnostics);
  if (hasError(diags)) return { value: null, diagnostics: diags };
  if (!scene.seatOrder.length) {
    diags.push({ level: "error", message: "No station in seatOrder can be reached; the scene has nowhere to seat anyone." });
    return { value: null, diagnostics: diags };
  }
  return { value: { ...data, scene, store, diagnostics: diags }, diagnostics: diags };
}
function catalogue(sources) {
  const packs2 = [], rejected = [];
  for (const { dir, files } of [...sources].sort((a, b) => a.dir.localeCompare(b.dir))) {
    const src = files.text("theme.json");
    let raw = null, diags = [];
    try {
      raw = src == null ? null : JSON.parse(src);
    } catch {
      diags = [{ level: "error", message: "theme.json is not valid JSON." }];
    }
    const vm = diags.length ? { manifest: null, diagnostics: diags } : validateManifest(raw, dir);
    const m = vm.manifest;
    if (!m) {
      rejected.push({ dir, diagnostics: vm.diagnostics });
      continue;
    }
    if (packs2.some((p) => p.id === m.id)) {
      rejected.push({ dir, diagnostics: [{ level: "error", message: `${dir}/theme.json: the id "${m.id}" is already used by another pack.` }] });
      continue;
    }
    packs2.push({ id: m.id, label: m.label, sceneKind: m.sceneKind, dir, spriteRenderer: m.spriteRenderer, ...m.inboxThinking ? { inboxThinking: m.inboxThinking } : {}, ...m.builder ? { builder: m.builder } : {}, ...m.projectDefaults ? { projectDefaults: m.projectDefaults } : {}, ...m.credit ? { credit: m.credit } : {} });
  }
  return { packs: packs2, rejected };
}
function memoryFiles(entries) {
  const keys = Object.keys(entries);
  const byNorm = new Map(keys.map((k) => [normPath(k), k]));
  return {
    list: () => keys,
    text: (p) => {
      const k = byNorm.get(normPath(p));
      return k === void 0 ? null : entries[k];
    }
  };
}
const __vite_glob_0_16 = {url: new URL("theme-data/starhike/map/bridge-decor.tsx", import.meta.url).href};
const __vite_glob_0_17 = {url: new URL("theme-data/starhike/map/bridge-floor.tsx", import.meta.url).href};
const __vite_glob_0_18 = {url: new URL("theme-data/starhike/map/bridge-walls.tsx", import.meta.url).href};
const __vite_glob_0_19 = {url: new URL("theme-data/starhike/map/ship-deck.tsx", import.meta.url).href};
const __vite_glob_0_20 = {url: new URL("theme-data/starhike/map/ship-props-32x32.tsx", import.meta.url).href};
const __vite_glob_0_21 = {url: new URL("theme-data/starhike/map/ship-props-32x64.tsx", import.meta.url).href};
const __vite_glob_0_22 = {url: new URL("theme-data/starhike/map/ship-props-64x128.tsx", import.meta.url).href};
const __vite_glob_0_23 = {url: new URL("theme-data/starhike/map/ship-props-64x32.tsx", import.meta.url).href};
const __vite_glob_0_24 = {url: new URL("theme-data/starhike/map/ship-props-64x48.tsx", import.meta.url).href};
const __vite_glob_0_25 = {url: new URL("theme-data/starhike/map/ship-props-64x64.tsx", import.meta.url).href};
const __vite_glob_0_26 = {url: new URL("theme-data/starhike/map/star-hike-bridge.tmx", import.meta.url).href};
const __vite_glob_0_27 = '{\n "$comment": "Star Hike pack. Data only: the map, art and crew lines of the stations floor. The bridge and crew: artwork by Prozzta, https://github.com/Prozzta/guppyos, under LICENSE-ARTWORK.md. The engine room, science lab, sick bay and lower deck around it are drawn in the same style for this app.",\n "schema": 1,\n "id": "starhike",\n "label": "Star Hike",\n "credit": {\n  "text": "Artwork by Prozzta",\n  "url": "https://github.com/Prozzta/guppyos"\n },\n "sceneKind": "stations",\n "map": "map/star-hike-bridge.tmx",\n "inboxThinking": {\n  "fill": "#14161B",\n  "ink": "#BFF3EC",\n  "outline": "#2FC4B2",\n  "shape": "panel",\n  "motion": "scan",\n  "lines": {\n   "en": [\n    "running the analysis",\n    "scanning…",\n    "calculating, Captain",\n    "computing a solution",\n    "processing at full speed",\n    "rerouting the pipeline",\n    "checking the readings",\n    "compiling the data"\n   ]\n  }\n },\n "palette": {\n  "background": "#14161b"\n },\n "stations": {\n  "layer": "Stuff",\n  "entrance": "Spawn",\n  "captain": "Captain",\n  "seatOrder": [\n   "Captain",\n   "Helm",\n   "Nav",\n   "Chair1",\n   "Chair2",\n   "Chair3",\n   "Chair4",\n   "Chair5",\n   "Chair6",\n   "Eng1",\n   "Eng2",\n   "Eng3",\n   "Sci1",\n   "Sci2",\n   "Med1",\n   "Mess1",\n   "Mess2",\n   "Mess3",\n   "Mess4",\n   "Mess5",\n   "Mess6",\n   "Mess7",\n   "Mess8",\n   "Mess9",\n   "Mess10",\n   "Mess11",\n   "Mess12",\n   "Lounge1",\n   "Lounge2",\n   "Lounge3",\n   "Lounge4"\n  ],\n  "seats": {\n   "Captain": {\n    "facing": "down",\n    "role": "command",\n    "approach": "front"\n   },\n   "Helm": {\n    "facing": "down",\n    "role": "helm",\n    "approach": "back"\n   },\n   "Nav": {\n    "facing": "down",\n    "role": "navigation",\n    "approach": "back"\n   },\n   "Chair1": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Chair2": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Chair3": {\n    "facing": "left",\n    "approach": "back"\n   },\n   "Chair4": {\n    "facing": "left",\n    "approach": "back"\n   },\n   "Chair5": {\n    "facing": "right",\n    "approach": "back"\n   },\n   "Chair6": {\n    "facing": "right",\n    "approach": "back"\n   },\n   "Eng1": {\n    "facing": "up",\n    "role": "engineering",\n    "approach": "back"\n   },\n   "Eng2": {\n    "facing": "up",\n    "role": "engineering",\n    "approach": "back"\n   },\n   "Eng3": {\n    "facing": "up",\n    "role": "engineering",\n    "approach": "back"\n   },\n   "Sci1": {\n    "facing": "up",\n    "role": "science",\n    "approach": "back"\n   },\n   "Sci2": {\n    "facing": "up",\n    "role": "science",\n    "approach": "back"\n   },\n   "Med1": {\n    "facing": "up",\n    "role": "medical",\n    "approach": "back"\n   },\n   "Mess1": {\n    "facing": "down",\n    "approach": "back"\n   },\n   "Mess2": {\n    "facing": "down",\n    "approach": "back"\n   },\n   "Mess3": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Mess4": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Mess5": {\n    "facing": "down",\n    "approach": "back"\n   },\n   "Mess6": {\n    "facing": "down",\n    "approach": "back"\n   },\n   "Mess7": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Mess8": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Mess9": {\n    "facing": "down",\n    "approach": "back"\n   },\n   "Mess10": {\n    "facing": "down",\n    "approach": "back"\n   },\n   "Mess11": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Mess12": {\n    "facing": "up",\n    "approach": "back"\n   },\n   "Lounge1": {\n    "facing": "down",\n    "approach": "front"\n   },\n   "Lounge2": {\n    "facing": "down",\n    "approach": "front"\n   },\n   "Lounge3": {\n    "facing": "up",\n    "approach": "front"\n   },\n   "Lounge4": {\n    "facing": "up",\n    "approach": "front"\n   }\n  }\n },\n "navigation": {\n  "walkGrid": 4\n },\n "spriteRenderer": {\n  "kind": "sheet",\n  "sheet": "art/crew.png",\n  "frameWidth": 32,\n  "frameHeight": 32,\n  "rows": {\n   "down": 0,\n   "up": 1,\n   "left": 4,\n   "right": 6,\n   "sitDown": 2,\n   "sitUp": 3,\n   "sitLeft": 5,\n   "sitRight": 7\n  }\n },\n "assets": {\n  "license": "Prozzta artwork licence (LICENSE-ARTWORK.md in this pack): use and edit in any project; do not resell or redistribute the art itself; credit required.",\n  "attribution": "Artwork by Prozzta",\n  "attributionUrl": "https://github.com/Prozzta/guppyos"\n },\n "uiTokens": {\n  "light": {\n   "cream-50": "#F2F3F8",\n   "cream-100": "#E8EAF1",\n   "cream-200": "#DADDE8",\n   "cream-300": "#C5C7DD",\n   "paper-100": "#F8F9FC",\n   "paper-200": "#E3E6EE",\n   "ink-900": "#1B1A2A",\n   "ink-700": "#34374D",\n   "ink-500": "#565C72",\n   "ink-300": "#7E849A",\n   "ink-100": "#CDD1DD",\n   "on-accent": "#1B1A2A",\n   "lemon": "#E3A91A",\n   "lemon-light": "#F7E7AE",\n   "lemon-strong": "#A87406",\n   "status-idle": "#9A9FB0",\n   "status-working": "#A87A06",\n   "status-typing": "#C98F12",\n   "status-looping": "#E0761E",\n   "select": "#F9E39A",\n   "select-strong": "#E3A91A",\n   "select-line": "rgba(227, 169, 26, 0.10)",\n   "hatch": "rgba(136, 163, 188, 0.22)",\n   "hatch-strong": "rgba(136, 163, 188, 0.40)",\n   "track": "#DADDE8",\n   "term-yellow": "#8F6200",\n   "term-yellow-bright": "#A87406",\n   "warn": "#8F6200",\n   "warn-light": "#F7E7AE",\n   "warn-mark": "#8F6200",\n   "amber-light": "#F7E7AE"\n  },\n  "dark": {\n   "cream-50": "#15151E",\n   "cream-100": "#1B1B26",\n   "cream-200": "#242433",\n   "cream-300": "#2F3042",\n   "paper-100": "#181822",\n   "paper-200": "#20202D",\n   "ink-900": "#DCDEE6",\n   "ink-700": "#B2B6C3",\n   "ink-500": "#9399AA",\n   "ink-300": "#7A8094",\n   "ink-100": "#3A3C4F",\n   "on-accent": "#15151E",\n   "lemon": "#F2BE3A",\n   "lemon-light": "#3A3017",\n   "lemon-strong": "#F2BE3A",\n   "status-idle": "#6E7284",\n   "status-working": "#F2BE3A",\n   "status-typing": "#D9A52E",\n   "status-looping": "#F08A3A",\n   "select": "#3E3826",\n   "select-strong": "#F2BE3A",\n   "select-line": "rgba(242, 190, 58, 0.10)",\n   "hatch": "rgba(136, 163, 188, 0.07)",\n   "hatch-strong": "rgba(136, 163, 188, 0.12)",\n   "track": "#242433",\n   "term-yellow": "#F2BE3A",\n   "term-yellow-bright": "#FFD541",\n   "warn": "#F2BE3A",\n   "warn-light": "#3A3017",\n   "warn-mark": "#F2BE3A",\n   "amber-light": "#3A3017"\n  }\n },\n "builder": {\n  "outline": "#242234",\n  "eyes": "#ffffff",\n  "swatches": {\n   "skin": {\n    "porcelain": "#fbe3d3",\n    "fair": "#fad6b8",\n    "light": "#eebf93",\n    "medium": "#c98e62",\n    "tan": "#a86b44",\n    "brown": "#8a5638",\n    "deep": "#7b4d34"\n   },\n   "shirt": {\n    "slate": "#56657a",\n    "teal": "#2a8a87",\n    "violet": "#6a55a8",\n    "moss": "#5f8a3c"\n   },\n   "hair": {\n    "black": "#1f1d1d",\n    "brown": "#71413b",\n    "blonde": "#e3c070",\n    "red": "#b0442a",\n    "grey": "#8d8d93",\n    "white": "#ececec"\n   }\n  },\n  "customColours": true,\n  "bodies": [\n   {\n    "id": "crop",\n    "label": "Short crop",\n    "column": 0,\n    "parts": {\n     "skin": {\n      "main": "#fad6b8",\n      "shades": [\n       "#fad6b8",\n       "#f5a097",\n       "#e86a73"\n      ]\n     },\n     "shirt": {\n      "main": "#56657a",\n      "shades": [\n       "#56657a"\n      ]\n     },\n     "hair": {\n      "main": "#242234",\n      "byShape": true\n     }\n    },\n    "portrait": {\n     "crop": [\n      7,\n      4,\n      18,\n      28\n     ]\n    }\n   },\n   {\n    "id": "side-part",\n    "label": "Side part",\n    "column": 2,\n    "parts": {\n     "skin": {\n      "main": "#fad6b8",\n      "shades": [\n       "#fad6b8",\n       "#f5a097",\n       "#e86a73"\n      ]\n     },\n     "shirt": {\n      "main": "#56657a",\n      "shades": [\n       "#56657a"\n      ]\n     },\n     "hair": {\n      "main": "#71413b",\n      "shades": [\n       "#71413b",\n       "#bb7547"\n      ]\n     }\n    },\n    "portrait": {\n     "crop": [\n      7,\n      4,\n      18,\n      28\n     ]\n    }\n   },\n   {\n    "id": "top-bun",\n    "label": "Top bun",\n    "column": 1,\n    "parts": {\n     "skin": {\n      "main": "#fad6b8",\n      "shades": [\n       "#fad6b8",\n       "#f5a097",\n       "#e86a73"\n      ]\n     },\n     "shirt": {\n      "main": "#56657a",\n      "shades": [\n       "#56657a"\n      ]\n     },\n     "hair": {\n      "main": "#71413b",\n      "shades": [\n       "#71413b",\n       "#bb7547"\n      ]\n     }\n    },\n    "portrait": {\n     "crop": [\n      7,\n      1,\n      18,\n      28\n     ]\n    }\n   }\n  ],\n  "presets": [\n   {\n    "id": "perk",\n    "label": "Cpt Perk",\n    "bodyId": "side-part",\n    "colors": {\n     "skin": "#fad6b8",\n     "shirt": "#2a8a87",\n     "hair": "#71413b"\n    }\n   },\n   {\n    "id": "spark",\n    "label": "Spark",\n    "bodyId": "crop",\n    "colors": {\n     "skin": "#fbe3d3",\n     "shirt": "#6a55a8",\n     "hair": "#1f1d1d"\n    }\n   },\n   {\n    "id": "mckay",\n    "label": "McKay",\n    "bodyId": "side-part",\n    "colors": {\n     "skin": "#fad6b8",\n     "shirt": "#6a55a8",\n     "hair": "#8d8d93"\n    }\n   },\n   {\n    "id": "uzura",\n    "label": "Uzura",\n    "bodyId": "top-bun",\n    "colors": {\n     "skin": "#7b4d34",\n     "shirt": "#5f8a3c",\n     "hair": "#1f1d1d"\n    }\n   },\n   {\n    "id": "chekowski",\n    "label": "Chekowski",\n    "bodyId": "side-part",\n    "colors": {\n     "skin": "#fbe3d3",\n     "shirt": "#56657a",\n     "hair": "#1f1d1d"\n    },\n    "seat": "Nav"\n   },\n   {\n    "id": "hulu",\n    "label": "Hulu",\n    "bodyId": "side-part",\n    "colors": {\n     "skin": "#c98e62",\n     "shirt": "#56657a",\n     "hair": "#1f1d1d"\n    },\n    "seat": "Helm"\n   },\n   {\n    "id": "spott",\n    "label": "Spott",\n    "bodyId": "side-part",\n    "colors": {\n     "skin": "#fad6b8",\n     "shirt": "#5f8a3c",\n     "hair": "#b0442a"\n    }\n   },\n   {\n    "id": "nurse-chep",\n    "label": "Nurse Chep",\n    "bodyId": "top-bun",\n    "colors": {\n     "skin": "#fbe3d3",\n     "shirt": "#6a55a8",\n     "hair": "#e3c070"\n    }\n   },\n   {\n    "id": "yeman-band",\n    "label": "Yeman Band",\n    "bodyId": "top-bun",\n    "colors": {\n     "skin": "#eebf93",\n     "shirt": "#56657a",\n     "hair": "#71413b"\n    }\n   }\n  ],\n  "defaults": {\n   "bodyId": "side-part"\n  },\n  "sample": {\n   "bodyId": "side-part",\n   "colors": {\n    "skin": "#fad6b8",\n    "shirt": "#2a8a87",\n    "hair": "#71413b"\n   },\n   "presetId": "perk"\n  }\n },\n "projectDefaults": {\n  "orchestrator": {\n   "appearance": {\n    "bodyId": "side-part",\n    "colors": {\n     "skin": "#fad6b8",\n     "shirt": "#2a8a87",\n     "hair": "#71413b"\n    },\n    "presetId": "perk"\n   }\n  }\n },\n "coffee": {\n  "brewAt": [\n   [\n    76,\n    430\n   ],\n   [\n    92,\n    430\n   ]\n  ],\n  "mugs": {\n   "Captain": [\n    474,\n    176\n   ],\n   "Helm": [\n    436,\n    233\n   ],\n   "Nav": [\n    468,\n    233\n   ],\n   "Chair1": [\n    385,\n    123\n   ],\n   "Chair2": [\n    446,\n    110\n   ],\n   "Chair3": [\n    345,\n    180\n   ],\n   "Chair4": [\n    345,\n    259\n   ],\n   "Chair5": [\n    578,\n    186\n   ],\n   "Chair6": [\n    578,\n    263\n   ],\n   "Eng1": [\n    186,\n    188\n   ],\n   "Eng2": [\n    258,\n    188\n   ],\n   "Eng3": [\n    186,\n    288\n   ],\n   "Sci1": [\n    698,\n    188\n   ],\n   "Sci2": [\n    770,\n    188\n   ],\n   "Med1": [\n    850,\n    288\n   ],\n   "Mess1": [\n    76,\n    486\n   ],\n   "Mess2": [\n    108,\n    486\n   ],\n   "Mess3": [\n    76,\n    502\n   ],\n   "Mess4": [\n    108,\n    502\n   ],\n   "Mess5": [\n    164,\n    486\n   ],\n   "Mess6": [\n    196,\n    486\n   ],\n   "Mess7": [\n    164,\n    502\n   ],\n   "Mess8": [\n    196,\n    502\n   ],\n   "Mess9": [\n    316,\n    486\n   ],\n   "Mess10": [\n    348,\n    486\n   ],\n   "Mess11": [\n    316,\n    502\n   ],\n   "Mess12": [\n    348,\n    502\n   ],\n   "Lounge1": [\n    752,\n    506\n   ],\n   "Lounge2": [\n    784,\n    506\n   ],\n   "Lounge3": [\n    752,\n    506\n   ],\n   "Lounge4": [\n    784,\n    506\n   ]\n  },\n  "cooldown": [\n   180,\n   300\n  ]\n },\n "text": {\n  "lines": "lines.json"\n }\n}\n';
const TEXTS = /* @__PURE__ */ Object.assign({ "../../../../../themes/executive-wing/lines.json": __vite_glob_0_0, "../../../../../themes/executive-wing/manifest.json": __vite_glob_0_1, "../../../../../themes/executive-wing/map.json": __vite_glob_0_2, "../../../../../themes/hacker-house/lines.json": __vite_glob_0_3, "../../../../../themes/hacker-house/manifest.json": __vite_glob_0_4, "../../../../../themes/hacker-house/map.json": __vite_glob_0_5, "../../../../../themes/neon-district/lines.json": __vite_glob_0_6, "../../../../../themes/neon-district/manifest.json": __vite_glob_0_7, "../../../../../themes/neon-district/map.json": __vite_glob_0_8, "../../../../../themes/open-seas/lines.json": __vite_glob_0_9, "../../../../../themes/open-seas/manifest.json": __vite_glob_0_10, "../../../../../themes/open-seas/map.json": __vite_glob_0_11, "../../../../../themes/playroom/lines.json": __vite_glob_0_12, "../../../../../themes/playroom/manifest.json": __vite_glob_0_13, "../../../../../themes/playroom/map.json": __vite_glob_0_14, "../../../../../themes/starhike/lines.json": __vite_glob_0_15, "../../../../../themes/starhike/map/bridge-decor.tsx": __vite_glob_0_16, "../../../../../themes/starhike/map/bridge-floor.tsx": __vite_glob_0_17, "../../../../../themes/starhike/map/bridge-walls.tsx": __vite_glob_0_18, "../../../../../themes/starhike/map/ship-deck.tsx": __vite_glob_0_19, "../../../../../themes/starhike/map/ship-props-32x32.tsx": __vite_glob_0_20, "../../../../../themes/starhike/map/ship-props-32x64.tsx": __vite_glob_0_21, "../../../../../themes/starhike/map/ship-props-64x128.tsx": __vite_glob_0_22, "../../../../../themes/starhike/map/ship-props-64x32.tsx": __vite_glob_0_23, "../../../../../themes/starhike/map/ship-props-64x48.tsx": __vite_glob_0_24, "../../../../../themes/starhike/map/ship-props-64x64.tsx": __vite_glob_0_25, "../../../../../themes/starhike/map/star-hike-bridge.tmx": __vite_glob_0_26, "../../../../../themes/starhike/theme.json": __vite_glob_0_27, "../../../../../themes/wizard-school/lines.json": __vite_glob_0_28, "../../../../../themes/wizard-school/manifest.json": __vite_glob_0_29, "../../../../../themes/wizard-school/map.json": __vite_glob_0_30 });
const PICTURES = /* @__PURE__ */ Object.assign({ "../../../../../themes/executive-wing/art/avatars/c0.png": __vite_glob_1_0, "../../../../../themes/executive-wing/art/avatars/c1.png": __vite_glob_1_1, "../../../../../themes/executive-wing/art/avatars/c2.png": __vite_glob_1_2, "../../../../../themes/executive-wing/art/avatars/c3.png": __vite_glob_1_3, "../../../../../themes/executive-wing/art/avatars/c4.png": __vite_glob_1_4, "../../../../../themes/executive-wing/art/avatars/c5.png": __vite_glob_1_5, "../../../../../themes/executive-wing/art/avatars/c6.png": __vite_glob_1_6, "../../../../../themes/executive-wing/art/avatars/c7.png": __vite_glob_1_7, "../../../../../themes/executive-wing/art/avatars/c8.png": __vite_glob_1_8, "../../../../../themes/executive-wing/art/avatars/c9.png": __vite_glob_1_9, "../../../../../themes/executive-wing/art/cast.png": __vite_glob_1_10, "../../../../../themes/executive-wing/art/chair-0.png": __vite_glob_1_11, "../../../../../themes/executive-wing/art/chair-1.png": __vite_glob_1_12, "../../../../../themes/executive-wing/art/chair-10.png": __vite_glob_1_13, "../../../../../themes/executive-wing/art/chair-11.png": __vite_glob_1_14, "../../../../../themes/executive-wing/art/chair-12.png": __vite_glob_1_15, "../../../../../themes/executive-wing/art/chair-2.png": __vite_glob_1_16, "../../../../../themes/executive-wing/art/chair-3.png": __vite_glob_1_17, "../../../../../themes/executive-wing/art/chair-4.png": __vite_glob_1_18, "../../../../../themes/executive-wing/art/chair-5.png": __vite_glob_1_19, "../../../../../themes/executive-wing/art/chair-6.png": __vite_glob_1_20, "../../../../../themes/executive-wing/art/chair-7.png": __vite_glob_1_21, "../../../../../themes/executive-wing/art/chair-8.png": __vite_glob_1_22, "../../../../../themes/executive-wing/art/chair-9.png": __vite_glob_1_23, "../../../../../themes/executive-wing/art/cover.png": __vite_glob_1_24, "../../../../../themes/executive-wing/art/desk-0.png": __vite_glob_1_25, "../../../../../themes/executive-wing/art/desk-1.png": __vite_glob_1_26, "../../../../../themes/executive-wing/art/desk-10.png": __vite_glob_1_27, "../../../../../themes/executive-wing/art/desk-11.png": __vite_glob_1_28, "../../../../../themes/executive-wing/art/desk-2.png": __vite_glob_1_29, "../../../../../themes/executive-wing/art/desk-3.png": __vite_glob_1_30, "../../../../../themes/executive-wing/art/desk-4.png": __vite_glob_1_31, "../../../../../themes/executive-wing/art/desk-5.png": __vite_glob_1_32, "../../../../../themes/executive-wing/art/desk-6.png": __vite_glob_1_33, "../../../../../themes/executive-wing/art/desk-7.png": __vite_glob_1_34, "../../../../../themes/executive-wing/art/desk-8.png": __vite_glob_1_35, "../../../../../themes/executive-wing/art/desk-9.png": __vite_glob_1_36, "../../../../../themes/executive-wing/art/floor.png": __vite_glob_1_37, "../../../../../themes/executive-wing/art/headshots/c0.png": __vite_glob_1_38, "../../../../../themes/executive-wing/art/headshots/c1.png": __vite_glob_1_39, "../../../../../themes/executive-wing/art/headshots/c2.png": __vite_glob_1_40, "../../../../../themes/executive-wing/art/headshots/c3.png": __vite_glob_1_41, "../../../../../themes/executive-wing/art/headshots/c4.png": __vite_glob_1_42, "../../../../../themes/executive-wing/art/headshots/c5.png": __vite_glob_1_43, "../../../../../themes/executive-wing/art/headshots/c6.png": __vite_glob_1_44, "../../../../../themes/executive-wing/art/headshots/c7.png": __vite_glob_1_45, "../../../../../themes/executive-wing/art/headshots/c8.png": __vite_glob_1_46, "../../../../../themes/executive-wing/art/headshots/c9.png": __vite_glob_1_47, "../../../../../themes/hacker-house/art/avatars/c0.png": __vite_glob_1_48, "../../../../../themes/hacker-house/art/avatars/c1.png": __vite_glob_1_49, "../../../../../themes/hacker-house/art/avatars/c2.png": __vite_glob_1_50, "../../../../../themes/hacker-house/art/avatars/c3.png": __vite_glob_1_51, "../../../../../themes/hacker-house/art/avatars/c4.png": __vite_glob_1_52, "../../../../../themes/hacker-house/art/avatars/c5.png": __vite_glob_1_53, "../../../../../themes/hacker-house/art/avatars/c6.png": __vite_glob_1_54, "../../../../../themes/hacker-house/art/avatars/c7.png": __vite_glob_1_55, "../../../../../themes/hacker-house/art/avatars/c8.png": __vite_glob_1_56, "../../../../../themes/hacker-house/art/avatars/c9.png": __vite_glob_1_57, "../../../../../themes/hacker-house/art/cast.png": __vite_glob_1_58, "../../../../../themes/hacker-house/art/chair-0.png": __vite_glob_1_59, "../../../../../themes/hacker-house/art/chair-1.png": __vite_glob_1_60, "../../../../../themes/hacker-house/art/chair-10.png": __vite_glob_1_61, "../../../../../themes/hacker-house/art/chair-11.png": __vite_glob_1_62, "../../../../../themes/hacker-house/art/chair-12.png": __vite_glob_1_63, "../../../../../themes/hacker-house/art/chair-13.png": __vite_glob_1_64, "../../../../../themes/hacker-house/art/chair-14.png": __vite_glob_1_65, "../../../../../themes/hacker-house/art/chair-15.png": __vite_glob_1_66, "../../../../../themes/hacker-house/art/chair-2.png": __vite_glob_1_67, "../../../../../themes/hacker-house/art/chair-3.png": __vite_glob_1_68, "../../../../../themes/hacker-house/art/chair-4.png": __vite_glob_1_69, "../../../../../themes/hacker-house/art/chair-5.png": __vite_glob_1_70, "../../../../../themes/hacker-house/art/chair-6.png": __vite_glob_1_71, "../../../../../themes/hacker-house/art/chair-7.png": __vite_glob_1_72, "../../../../../themes/hacker-house/art/chair-8.png": __vite_glob_1_73, "../../../../../themes/hacker-house/art/chair-9.png": __vite_glob_1_74, "../../../../../themes/hacker-house/art/cover.png": __vite_glob_1_75, "../../../../../themes/hacker-house/art/desk-0.png": __vite_glob_1_76, "../../../../../themes/hacker-house/art/desk-1.png": __vite_glob_1_77, "../../../../../themes/hacker-house/art/desk-2.png": __vite_glob_1_78, "../../../../../themes/hacker-house/art/desk-3.png": __vite_glob_1_79, "../../../../../themes/hacker-house/art/desk-4.png": __vite_glob_1_80, "../../../../../themes/hacker-house/art/desk-5.png": __vite_glob_1_81, "../../../../../themes/hacker-house/art/desk-6.png": __vite_glob_1_82, "../../../../../themes/hacker-house/art/desk-7.png": __vite_glob_1_83, "../../../../../themes/hacker-house/art/desk-8.png": __vite_glob_1_84, "../../../../../themes/hacker-house/art/desk-9.png": __vite_glob_1_85, "../../../../../themes/hacker-house/art/floor.png": __vite_glob_1_86, "../../../../../themes/hacker-house/art/headshots/c0.png": __vite_glob_1_87, "../../../../../themes/hacker-house/art/headshots/c1.png": __vite_glob_1_88, "../../../../../themes/hacker-house/art/headshots/c2.png": __vite_glob_1_89, "../../../../../themes/hacker-house/art/headshots/c3.png": __vite_glob_1_90, "../../../../../themes/hacker-house/art/headshots/c4.png": __vite_glob_1_91, "../../../../../themes/hacker-house/art/headshots/c5.png": __vite_glob_1_92, "../../../../../themes/hacker-house/art/headshots/c6.png": __vite_glob_1_93, "../../../../../themes/hacker-house/art/headshots/c7.png": __vite_glob_1_94, "../../../../../themes/hacker-house/art/headshots/c8.png": __vite_glob_1_95, "../../../../../themes/hacker-house/art/headshots/c9.png": __vite_glob_1_96, "../../../../../themes/neon-district/art/avatars/c0.png": __vite_glob_1_97, "../../../../../themes/neon-district/art/avatars/c1.png": __vite_glob_1_98, "../../../../../themes/neon-district/art/avatars/c2.png": __vite_glob_1_99, "../../../../../themes/neon-district/art/avatars/c3.png": __vite_glob_1_100, "../../../../../themes/neon-district/art/avatars/c4.png": __vite_glob_1_101, "../../../../../themes/neon-district/art/avatars/c5.png": __vite_glob_1_102, "../../../../../themes/neon-district/art/avatars/c6.png": __vite_glob_1_103, "../../../../../themes/neon-district/art/avatars/c7.png": __vite_glob_1_104, "../../../../../themes/neon-district/art/avatars/c8.png": __vite_glob_1_105, "../../../../../themes/neon-district/art/avatars/c9.png": __vite_glob_1_106, "../../../../../themes/neon-district/art/cast.png": __vite_glob_1_107, "../../../../../themes/neon-district/art/chair-0.png": __vite_glob_1_108, "../../../../../themes/neon-district/art/chair-1.png": __vite_glob_1_109, "../../../../../themes/neon-district/art/chair-10.png": __vite_glob_1_110, "../../../../../themes/neon-district/art/chair-11.png": __vite_glob_1_111, "../../../../../themes/neon-district/art/chair-12.png": __vite_glob_1_112, "../../../../../themes/neon-district/art/chair-13.png": __vite_glob_1_113, "../../../../../themes/neon-district/art/chair-14.png": __vite_glob_1_114, "../../../../../themes/neon-district/art/chair-15.png": __vite_glob_1_115, "../../../../../themes/neon-district/art/chair-16.png": __vite_glob_1_116, "../../../../../themes/neon-district/art/chair-17.png": __vite_glob_1_117, "../../../../../themes/neon-district/art/chair-18.png": __vite_glob_1_118, "../../../../../themes/neon-district/art/chair-19.png": __vite_glob_1_119, "../../../../../themes/neon-district/art/chair-2.png": __vite_glob_1_120, "../../../../../themes/neon-district/art/chair-20.png": __vite_glob_1_121, "../../../../../themes/neon-district/art/chair-21.png": __vite_glob_1_122, "../../../../../themes/neon-district/art/chair-22.png": __vite_glob_1_123, "../../../../../themes/neon-district/art/chair-23.png": __vite_glob_1_124, "../../../../../themes/neon-district/art/chair-24.png": __vite_glob_1_125, "../../../../../themes/neon-district/art/chair-3.png": __vite_glob_1_126, "../../../../../themes/neon-district/art/chair-4.png": __vite_glob_1_127, "../../../../../themes/neon-district/art/chair-5.png": __vite_glob_1_128, "../../../../../themes/neon-district/art/chair-6.png": __vite_glob_1_129, "../../../../../themes/neon-district/art/chair-7.png": __vite_glob_1_130, "../../../../../themes/neon-district/art/chair-8.png": __vite_glob_1_131, "../../../../../themes/neon-district/art/chair-9.png": __vite_glob_1_132, "../../../../../themes/neon-district/art/cover.png": __vite_glob_1_133, "../../../../../themes/neon-district/art/desk-0.png": __vite_glob_1_134, "../../../../../themes/neon-district/art/desk-1.png": __vite_glob_1_135, "../../../../../themes/neon-district/art/desk-10.png": __vite_glob_1_136, "../../../../../themes/neon-district/art/desk-2.png": __vite_glob_1_137, "../../../../../themes/neon-district/art/desk-3.png": __vite_glob_1_138, "../../../../../themes/neon-district/art/desk-4.png": __vite_glob_1_139, "../../../../../themes/neon-district/art/desk-5.png": __vite_glob_1_140, "../../../../../themes/neon-district/art/desk-6.png": __vite_glob_1_141, "../../../../../themes/neon-district/art/desk-7.png": __vite_glob_1_142, "../../../../../themes/neon-district/art/desk-8.png": __vite_glob_1_143, "../../../../../themes/neon-district/art/desk-9.png": __vite_glob_1_144, "../../../../../themes/neon-district/art/floor.png": __vite_glob_1_145, "../../../../../themes/neon-district/art/headshots/c0.png": __vite_glob_1_146, "../../../../../themes/neon-district/art/headshots/c1.png": __vite_glob_1_147, "../../../../../themes/neon-district/art/headshots/c2.png": __vite_glob_1_148, "../../../../../themes/neon-district/art/headshots/c3.png": __vite_glob_1_149, "../../../../../themes/neon-district/art/headshots/c4.png": __vite_glob_1_150, "../../../../../themes/neon-district/art/headshots/c5.png": __vite_glob_1_151, "../../../../../themes/neon-district/art/headshots/c6.png": __vite_glob_1_152, "../../../../../themes/neon-district/art/headshots/c7.png": __vite_glob_1_153, "../../../../../themes/neon-district/art/headshots/c8.png": __vite_glob_1_154, "../../../../../themes/neon-district/art/headshots/c9.png": __vite_glob_1_155, "../../../../../themes/open-seas/art/avatars/c0.png": __vite_glob_1_156, "../../../../../themes/open-seas/art/avatars/c1.png": __vite_glob_1_157, "../../../../../themes/open-seas/art/avatars/c2.png": __vite_glob_1_158, "../../../../../themes/open-seas/art/avatars/c3.png": __vite_glob_1_159, "../../../../../themes/open-seas/art/avatars/c4.png": __vite_glob_1_160, "../../../../../themes/open-seas/art/avatars/c5.png": __vite_glob_1_161, "../../../../../themes/open-seas/art/avatars/c6.png": __vite_glob_1_162, "../../../../../themes/open-seas/art/avatars/c7.png": __vite_glob_1_163, "../../../../../themes/open-seas/art/avatars/c8.png": __vite_glob_1_164, "../../../../../themes/open-seas/art/avatars/c9.png": __vite_glob_1_165, "../../../../../themes/open-seas/art/cast.png": __vite_glob_1_166, "../../../../../themes/open-seas/art/chair-0.png": __vite_glob_1_167, "../../../../../themes/open-seas/art/chair-1.png": __vite_glob_1_168, "../../../../../themes/open-seas/art/chair-10.png": __vite_glob_1_169, "../../../../../themes/open-seas/art/chair-2.png": __vite_glob_1_170, "../../../../../themes/open-seas/art/chair-3.png": __vite_glob_1_171, "../../../../../themes/open-seas/art/chair-4.png": __vite_glob_1_172, "../../../../../themes/open-seas/art/chair-5.png": __vite_glob_1_173, "../../../../../themes/open-seas/art/chair-6.png": __vite_glob_1_174, "../../../../../themes/open-seas/art/chair-7.png": __vite_glob_1_175, "../../../../../themes/open-seas/art/chair-8.png": __vite_glob_1_176, "../../../../../themes/open-seas/art/chair-9.png": __vite_glob_1_177, "../../../../../themes/open-seas/art/cover.png": __vite_glob_1_178, "../../../../../themes/open-seas/art/desk-0.png": __vite_glob_1_179, "../../../../../themes/open-seas/art/desk-1.png": __vite_glob_1_180, "../../../../../themes/open-seas/art/desk-2.png": __vite_glob_1_181, "../../../../../themes/open-seas/art/desk-3.png": __vite_glob_1_182, "../../../../../themes/open-seas/art/desk-4.png": __vite_glob_1_183, "../../../../../themes/open-seas/art/desk-5.png": __vite_glob_1_184, "../../../../../themes/open-seas/art/desk-6.png": __vite_glob_1_185, "../../../../../themes/open-seas/art/desk-7.png": __vite_glob_1_186, "../../../../../themes/open-seas/art/desk-8.png": __vite_glob_1_187, "../../../../../themes/open-seas/art/floor.png": __vite_glob_1_188, "../../../../../themes/open-seas/art/headshots/c0.png": __vite_glob_1_189, "../../../../../themes/open-seas/art/headshots/c1.png": __vite_glob_1_190, "../../../../../themes/open-seas/art/headshots/c2.png": __vite_glob_1_191, "../../../../../themes/open-seas/art/headshots/c3.png": __vite_glob_1_192, "../../../../../themes/open-seas/art/headshots/c4.png": __vite_glob_1_193, "../../../../../themes/open-seas/art/headshots/c5.png": __vite_glob_1_194, "../../../../../themes/open-seas/art/headshots/c6.png": __vite_glob_1_195, "../../../../../themes/open-seas/art/headshots/c7.png": __vite_glob_1_196, "../../../../../themes/open-seas/art/headshots/c8.png": __vite_glob_1_197, "../../../../../themes/open-seas/art/headshots/c9.png": __vite_glob_1_198, "../../../../../themes/playroom/art/avatars/c0.png": __vite_glob_1_199, "../../../../../themes/playroom/art/avatars/c1.png": __vite_glob_1_200, "../../../../../themes/playroom/art/avatars/c2.png": __vite_glob_1_201, "../../../../../themes/playroom/art/avatars/c3.png": __vite_glob_1_202, "../../../../../themes/playroom/art/avatars/c4.png": __vite_glob_1_203, "../../../../../themes/playroom/art/avatars/c5.png": __vite_glob_1_204, "../../../../../themes/playroom/art/avatars/c6.png": __vite_glob_1_205, "../../../../../themes/playroom/art/avatars/c7.png": __vite_glob_1_206, "../../../../../themes/playroom/art/avatars/c8.png": __vite_glob_1_207, "../../../../../themes/playroom/art/avatars/c9.png": __vite_glob_1_208, "../../../../../themes/playroom/art/cast.png": __vite_glob_1_209, "../../../../../themes/playroom/art/chair-0.png": __vite_glob_1_210, "../../../../../themes/playroom/art/chair-1.png": __vite_glob_1_211, "../../../../../themes/playroom/art/chair-10.png": __vite_glob_1_212, "../../../../../themes/playroom/art/chair-11.png": __vite_glob_1_213, "../../../../../themes/playroom/art/chair-12.png": __vite_glob_1_214, "../../../../../themes/playroom/art/chair-13.png": __vite_glob_1_215, "../../../../../themes/playroom/art/chair-14.png": __vite_glob_1_216, "../../../../../themes/playroom/art/chair-2.png": __vite_glob_1_217, "../../../../../themes/playroom/art/chair-3.png": __vite_glob_1_218, "../../../../../themes/playroom/art/chair-4.png": __vite_glob_1_219, "../../../../../themes/playroom/art/chair-5.png": __vite_glob_1_220, "../../../../../themes/playroom/art/chair-6.png": __vite_glob_1_221, "../../../../../themes/playroom/art/chair-7.png": __vite_glob_1_222, "../../../../../themes/playroom/art/chair-8.png": __vite_glob_1_223, "../../../../../themes/playroom/art/chair-9.png": __vite_glob_1_224, "../../../../../themes/playroom/art/cover.png": __vite_glob_1_225, "../../../../../themes/playroom/art/desk-0.png": __vite_glob_1_226, "../../../../../themes/playroom/art/desk-1.png": __vite_glob_1_227, "../../../../../themes/playroom/art/desk-2.png": __vite_glob_1_228, "../../../../../themes/playroom/art/desk-3.png": __vite_glob_1_229, "../../../../../themes/playroom/art/desk-4.png": __vite_glob_1_230, "../../../../../themes/playroom/art/desk-5.png": __vite_glob_1_231, "../../../../../themes/playroom/art/desk-6.png": __vite_glob_1_232, "../../../../../themes/playroom/art/desk-7.png": __vite_glob_1_233, "../../../../../themes/playroom/art/floor.png": __vite_glob_1_234, "../../../../../themes/playroom/art/headshots/c0.png": __vite_glob_1_235, "../../../../../themes/playroom/art/headshots/c1.png": __vite_glob_1_236, "../../../../../themes/playroom/art/headshots/c2.png": __vite_glob_1_237, "../../../../../themes/playroom/art/headshots/c3.png": __vite_glob_1_238, "../../../../../themes/playroom/art/headshots/c4.png": __vite_glob_1_239, "../../../../../themes/playroom/art/headshots/c5.png": __vite_glob_1_240, "../../../../../themes/playroom/art/headshots/c6.png": __vite_glob_1_241, "../../../../../themes/playroom/art/headshots/c7.png": __vite_glob_1_242, "../../../../../themes/playroom/art/headshots/c8.png": __vite_glob_1_243, "../../../../../themes/playroom/art/headshots/c9.png": __vite_glob_1_244, "../../../../../themes/starhike/art/bridge-decor.png": __vite_glob_1_245, "../../../../../themes/starhike/art/bridge-floor.png": __vite_glob_1_246, "../../../../../themes/starhike/art/bridge-walls.png": __vite_glob_1_247, "../../../../../themes/starhike/art/crew.png": __vite_glob_1_248, "../../../../../themes/starhike/art/ship-deck.png": __vite_glob_1_249, "../../../../../themes/starhike/art/ship-props-32x32.png": __vite_glob_1_250, "../../../../../themes/starhike/art/ship-props-32x64.png": __vite_glob_1_251, "../../../../../themes/starhike/art/ship-props-64x128.png": __vite_glob_1_252, "../../../../../themes/starhike/art/ship-props-64x32.png": __vite_glob_1_253, "../../../../../themes/starhike/art/ship-props-64x48.png": __vite_glob_1_254, "../../../../../themes/starhike/art/ship-props-64x64.png": __vite_glob_1_255, "../../../../../themes/wizard-school/art/avatars/c0.png": __vite_glob_1_256, "../../../../../themes/wizard-school/art/avatars/c1.png": __vite_glob_1_257, "../../../../../themes/wizard-school/art/avatars/c2.png": __vite_glob_1_258, "../../../../../themes/wizard-school/art/avatars/c3.png": __vite_glob_1_259, "../../../../../themes/wizard-school/art/avatars/c4.png": __vite_glob_1_260, "../../../../../themes/wizard-school/art/avatars/c5.png": __vite_glob_1_261, "../../../../../themes/wizard-school/art/avatars/c6.png": __vite_glob_1_262, "../../../../../themes/wizard-school/art/avatars/c7.png": __vite_glob_1_263, "../../../../../themes/wizard-school/art/avatars/c8.png": __vite_glob_1_264, "../../../../../themes/wizard-school/art/avatars/c9.png": __vite_glob_1_265, "../../../../../themes/wizard-school/art/cast.png": __vite_glob_1_266, "../../../../../themes/wizard-school/art/chair-0.png": __vite_glob_1_267, "../../../../../themes/wizard-school/art/chair-1.png": __vite_glob_1_268, "../../../../../themes/wizard-school/art/chair-10.png": __vite_glob_1_269, "../../../../../themes/wizard-school/art/chair-11.png": __vite_glob_1_270, "../../../../../themes/wizard-school/art/chair-12.png": __vite_glob_1_271, "../../../../../themes/wizard-school/art/chair-2.png": __vite_glob_1_272, "../../../../../themes/wizard-school/art/chair-3.png": __vite_glob_1_273, "../../../../../themes/wizard-school/art/chair-4.png": __vite_glob_1_274, "../../../../../themes/wizard-school/art/chair-5.png": __vite_glob_1_275, "../../../../../themes/wizard-school/art/chair-6.png": __vite_glob_1_276, "../../../../../themes/wizard-school/art/chair-7.png": __vite_glob_1_277, "../../../../../themes/wizard-school/art/chair-8.png": __vite_glob_1_278, "../../../../../themes/wizard-school/art/chair-9.png": __vite_glob_1_279, "../../../../../themes/wizard-school/art/cover.png": __vite_glob_1_280, "../../../../../themes/wizard-school/art/desk-0.png": __vite_glob_1_281, "../../../../../themes/wizard-school/art/desk-1.png": __vite_glob_1_282, "../../../../../themes/wizard-school/art/desk-2.png": __vite_glob_1_283, "../../../../../themes/wizard-school/art/desk-3.png": __vite_glob_1_284, "../../../../../themes/wizard-school/art/desk-4.png": __vite_glob_1_285, "../../../../../themes/wizard-school/art/desk-5.png": __vite_glob_1_286, "../../../../../themes/wizard-school/art/floor.png": __vite_glob_1_287, "../../../../../themes/wizard-school/art/headshots/c0.png": __vite_glob_1_288, "../../../../../themes/wizard-school/art/headshots/c1.png": __vite_glob_1_289, "../../../../../themes/wizard-school/art/headshots/c2.png": __vite_glob_1_290, "../../../../../themes/wizard-school/art/headshots/c3.png": __vite_glob_1_291, "../../../../../themes/wizard-school/art/headshots/c4.png": __vite_glob_1_292, "../../../../../themes/wizard-school/art/headshots/c5.png": __vite_glob_1_293, "../../../../../themes/wizard-school/art/headshots/c6.png": __vite_glob_1_294, "../../../../../themes/wizard-school/art/headshots/c7.png": __vite_glob_1_295, "../../../../../themes/wizard-school/art/headshots/c8.png": __vite_glob_1_296, "../../../../../themes/wizard-school/art/headshots/c9.png": __vite_glob_1_297 });
const split = (key) => {
  const m = /\/themes\/([^/]+)\/(.+)$/.exec(key.replace(/\\/g, "/"));
  return m ? [m[1], m[2]] : null;
};
function collect() {
  const texts = /* @__PURE__ */ new Map();
  const pics = /* @__PURE__ */ new Map();
  for (const [k, v] of Object.entries(TEXTS)) {
    const s = split(k);
    if (!s) continue;
    if (!texts.has(s[0])) texts.set(s[0], {});
    texts.get(s[0])[s[1]] = v;
  }
  for (const [k, url] of Object.entries(PICTURES)) {
    const s = split(k);
    if (!s) continue;
    if (!texts.has(s[0])) texts.set(s[0], {});
    texts.get(s[0])[s[1]] = null;
    if (!pics.has(s[0])) pics.set(s[0], /* @__PURE__ */ new Map());
    pics.get(s[0]).set(normPath(s[1]), url);
  }
  const out = /* @__PURE__ */ new Map();
  for (const [dir, entries] of texts) if ("theme.json" in entries)
    out.set(dir, { dir, entries, files: memoryFiles(entries), pictures: pics.get(dir) ?? /* @__PURE__ */ new Map() });
  return out;
}
let cache = null;
function bundledPacks() {
  return cache ??= collect();
}
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
const isObject = (o, ref) => typeof ref === "number" ? o.id === ref : o.name === ref;
function seatOrderFor(stations, seats) {
  if (!seats) return stations.seatOrder;
  const known = seats.flatMap((s) => stations.seatOrder.filter((n) => same(n, s)));
  if (!known.length) return stations.seatOrder;
  const unique = known.filter((n, i) => known.indexOf(n) === i);
  const captain = stations.captain ? stations.seatOrder.find((n) => same(n, stations.captain)) : void 0;
  return captain && !unique.includes(captain) ? [captain, ...unique] : captain ? [captain, ...unique.filter((n) => n !== captain)] : unique;
}
function applyLayoutToMap(M, layout) {
  if (!layout) return;
  const objectLayer2 = (name) => M.layers.find((l) => l.kind === "object" && l.name === name);
  for (const h of layout.hide ?? []) {
    const l = objectLayer2(h.layer);
    if (l) l.objects = l.objects.filter((o) => !isObject(o, h.object));
  }
  for (const m of layout.move ?? []) {
    const o = objectLayer2(m.layer)?.objects.find((x) => isObject(x, m.object));
    if (o) {
      o.x = m.x;
      o.y = m.y;
    }
  }
  for (const t of layout.tiles ?? []) for (const name of t.layers) {
    const l = M.layers.find((x) => x.kind === "tile" && x.name === name);
    if (l?.kind === "tile" && !l.chunked) moveCells(l.data, l.w, l.h, t);
  }
}
const LAYER_OF = { below: "below-theme", sort: "props-theme", above: "above-theme" };
function addImagesToMap(M, images, paths, sizes) {
  if (!images.length) return;
  const firstgid = M.tilesets.reduce((n, t) => Math.max(n, t.firstgid + Math.max(t.tilecount, 1)), 1);
  const ts = {
    firstgid,
    name: "theme-images",
    tw: 0,
    th: 0,
    columns: 0,
    margin: 0,
    spacing: 0,
    tilecount: images.length,
    align: "unspecified",
    offX: 0,
    offY: 0,
    image: null,
    tiles: /* @__PURE__ */ new Map(),
    source: "theme-images"
  };
  const layers = /* @__PURE__ */ new Map();
  let nextId = 1 + M.layers.reduce((n, l) => l.kind === "object" ? l.objects.reduce((m, o) => Math.max(m, o.id), n) : n, 0);
  images.forEach((img, i) => {
    const { width, height } = sizes[i];
    ts.tw = Math.max(ts.tw, width);
    ts.th = Math.max(ts.th, height);
    ts.tiles.set(i, { id: i, cls: "", props: {}, image: { path: paths[i], w: width, h: height }, rect: null, shapes: [] });
    const name = LAYER_OF[img.depth];
    let l = layers.get(name);
    if (!l) {
      l = { kind: "object", name, visible: true, opacity: 1, ox: 0, oy: 0, props: {}, order: "topdown", objects: [] };
      layers.set(name, l);
    }
    const o = { id: nextId++, name: "", cls: "", x: img.x, y: img.y + height, width, height, rotation: 0, gid: firstgid + i, visible: true, props: {}, shape: "rect", points: null };
    l.objects.push(o);
  });
  M.tilesets.push(ts);
  M.layers.push(...[...layers.values()]);
}
function applyLayoutToOfficeMap(map, layout) {
  if (!layout) return map;
  for (const m of layout.move ?? []) {
    const o = map.layers.find((l) => l.type === "objectgroup" && l.name === m.layer)?.objects?.find((x) => isObject(x, m.object));
    if (o) {
      o.x = m.x;
      o.y = m.y;
    }
  }
  for (const h of layout.hide ?? []) {
    if (h.layer === "spawn-points" || h.layer === "zones") continue;
    const l = map.layers.find((x) => x.type === "objectgroup" && x.name === h.layer);
    if (l?.objects) l.objects = l.objects.filter((o) => !isObject(o, h.object));
  }
  for (const t of layout.tiles ?? []) for (const name of t.layers) {
    const l = map.layers.find((x) => x.type === "tilelayer" && x.name === name);
    if (l?.data) moveCells(l.data, map.width, map.height, t);
  }
  return map;
}
function officeSeatsFor(primary, seats) {
  if (!seats) return [...primary];
  const known = seats.filter((s, i) => primary.includes(s) && seats.indexOf(s) === i);
  if (!known.length) return [...primary];
  return [primary[0], ...known.filter((s) => s !== primary[0])];
}
const ACTIVITY_LINES = {
  work: [],
  mail: [],
  wander: ["idle"],
  chat: ["gossip", "cheer"],
  coffee: ["coffee", "brewing", "refill", "washing", "noCleanMugs"],
  break: ["breakCoffee", "breakVending", "breakSnack", "breakTable"],
  water: ["water"],
  window: ["window"],
  fridge: ["fridge"],
  shelf: ["shelf"],
  bin: ["bin"],
  board: ["pinTask", "takeTask", "archiveTask"],
  cheer: ["cheer"],
  // The idle kinds of a simulation are under a moment of their own name.
  plant: ["plant"],
  read: ["read"],
  sofa: ["sofa"],
  stretch: ["stretch"],
  look: ["look"],
  play: ["play"],
  phone: ["phone"],
  snack: ["snack"]
};
const STOPS = /* @__PURE__ */ new Set(["wander", "break", "water", "window", "fridge", "shelf", "bin", "board", "plant", "read", "sofa", "stretch", "look", "play", "phone", "snack"]);
function ownActivityPlan(m, sizes) {
  const c = m.scene.cell, acts = m.activities ?? [];
  const cellBox = ([x, y]) => [x * c, y * c, (x + 1) * c, (y + 1) * c];
  const boxesAt = (at) => {
    const room = m.rooms?.find((r) => r.name.toLowerCase() === at.toLowerCase());
    if (room) return [[room.x * c, room.y * c, (room.x + room.w) * c, (room.y + room.h) * c]];
    const prop = m.props?.find((p) => p.name !== void 0 && p.name.toLowerCase() === at.toLowerCase());
    const size = prop ? sizes.get(prop.file) : void 0;
    return prop && size ? propStandCells(prop, size, m.scene).map(cellBox) : [];
  };
  const places = [], brewAt = [];
  for (const a of acts) {
    const boxes = boxesAt(a.at);
    if (!boxes.length) continue;
    if (a.kind === "coffee") {
      const [x0, y0, x1, y1] = boxes[0];
      brewAt.push([Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2)]);
    } else if (STOPS.has(a.kind)) places.push({ kind: a.kind, weight: Math.max(0, a.weight), boxes });
  }
  return { places: places.filter((p) => p.weight > 0), brewAt, chat: acts.some((a) => a.kind === "chat"), cheer: acts.some((a) => a.kind === "cheer") };
}
function ownStopPicker(SM, places) {
  const G = SM.grid;
  const usable = [];
  for (const p of places) {
    const cells = [];
    for (const [x0, y0, x1, y1] of p.boxes) {
      for (let y = Math.max(0, Math.floor(y0 / G.g)); y < Math.min(G.H, Math.ceil(y1 / G.g)); y++)
        for (let x = Math.max(0, Math.floor(x0 / G.g)); x < Math.min(G.W, Math.ceil(x1 / G.g)); x++) {
          const i = y * G.W + x;
          if (G.open[i] && SM.reach[i]) cells.push(i);
        }
    }
    if (cells.length) usable.push({ kind: p.kind, weight: p.weight, cells });
  }
  const total = usable.reduce((s, p) => s + p.weight, 0);
  return (rand) => {
    if (!usable.length) return null;
    let r = rand() * total, p = usable[usable.length - 1];
    for (const u of usable) {
      if ((r -= u.weight) < 0) {
        p = u;
        break;
      }
    }
    const i = p.cells[Math.floor(rand() * p.cells.length) % p.cells.length];
    return { at: [(i % G.W + 0.5) * G.g, (Math.floor(i / G.W) + 0.5) * G.g], kind: p.kind };
  };
}
function ownPackLines(lines, language) {
  const lang = language.trim(), main = lang.split("-")[0].toLowerCase();
  const out = {};
  for (const [moment, byLanguage] of Object.entries(lines)) {
    const exact = Object.keys(byLanguage).find((k) => k.toLowerCase() === lang.toLowerCase());
    const pick = exact && byLanguage[exact] || byLanguage[main] || byLanguage.en;
    if (pick?.length) out[moment] = pick;
  }
  return out;
}
const DEFAULT_VISIT_SECS = 10;
function visitMoments(kind, older) {
  if (IDLE_KINDS.includes(kind)) return [kind, "idle"];
  const had = (older[kind] ?? []).filter((m) => m !== kind && m !== "idle");
  return [kind, ...had, "idle"];
}
function hasSimulation(m) {
  return !!(m.stops?.length || m.moves?.length || m.hangout || m.board || m.oneOnOne || m.waitAt || m.reportTo || m.work || m.burst || m.cast?.rows);
}
function faceToward(from, to) {
  const near = to.reduce((b, c) => Math.hypot(c[0] - from[0], c[1] - from[1]) < Math.hypot(b[0] - from[0], b[1] - from[1]) ? c : b, to[0]);
  const dx = near[0] - from[0], dy = near[1] - from[1];
  return Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up";
}
function simPlan(m, sizes, older) {
  if (!hasSimulation(m)) return null;
  const c = m.scene.cell, mid = (x) => x * c + c / 2;
  const same2 = (a, b2) => a.toLowerCase() === b2.toLowerCase();
  const stopSpot = (s) => ({ name: s.name, at: [mid(s.x), mid(s.y)], facing: s.facing });
  const stopsIn = (room) => {
    const r = m.rooms?.find((x) => same2(x.name, room));
    return (m.stops ?? []).filter((s) => s.room ? same2(s.room, room) : !!r && s.x >= r.x && s.x < r.x + r.w && s.y >= r.y && s.y < r.y + r.h).map(stopSpot);
  };
  const spotsAt = (at) => {
    const stop = m.stops?.find((s) => same2(s.name, at));
    if (stop) return [stopSpot(stop)];
    const prop = m.props?.find((p) => p.name !== void 0 && same2(p.name, at));
    const size = prop ? sizes.get(prop.file) : void 0;
    if (prop && size) {
      const foot = propStandCells({ ...prop, solid: false }, size, m.scene);
      return propStandCells(prop, size, m.scene).map(([x, y], i) => ({ name: `${prop.name} ${i}`, at: [mid(x), mid(y)], facing: prop.solid ? faceToward([x, y], foot) : "down" }));
    }
    return stopsIn(at);
  };
  const hangout = m.hangout ? spotsAt(m.hangout) : [];
  const hangoutNames = new Set(hangout.map((s) => s.name.toLowerCase()));
  const visits = [];
  for (const a of m.activities ?? []) {
    if (a.kind === "work" || a.kind === "chat" || a.kind === "cheer" || a.kind === "mail" || a.weight <= 0) continue;
    const spots = spotsAt(a.at);
    if (!spots.length) continue;
    const move = m.moves?.find((x) => x.id === a.kind);
    visits.push({
      kind: a.kind,
      moments: visitMoments(a.kind, older),
      pose: (a.pose ?? move?.pose ?? null) === "stand" ? null : a.pose ?? move?.pose ?? null,
      effect: a.effect ?? move?.effect ?? null,
      secs: a.secs ?? DEFAULT_VISIT_SECS,
      weight: a.weight,
      spots,
      hangout: spots.some((s) => hangoutNames.has(s.name.toLowerCase()))
    });
  }
  if (hangout.length && !visits.some((v) => v.hangout)) visits.push({ kind: "chat", moments: ["chat", "gossip", "idle"], pose: null, effect: null, secs: DEFAULT_VISIT_SECS, weight: 2, spots: hangout, hangout: true });
  const spot = (s, name) => s ? { name, at: [mid(s.x), mid(s.y)], facing: s.facing } : null;
  const b = m.board;
  return {
    visits,
    hangout,
    board: b ? { rect: { x: b.x, y: b.y, w: b.w, h: b.h }, askMe: b.askMe ?? null, stand: b.stand ? { name: "board", at: [mid(b.stand.x), mid(b.stand.y)], facing: "up" } : null } : null,
    oneOnOne: spot(m.oneOnOne, "oneOnOne"),
    waitAt: spot(m.waitAt, "waitAt"),
    reportTo: m.reportTo ? [mid(m.reportTo.x), mid(m.reportTo.y)] : null,
    work: m.work ?? null,
    burst: m.burst ?? null
  };
}
const SPREAD = [[0, 0], [1, 0], [-1, 0], [2, 0], [-2, 0], [0, 1], [1, 1], [-1, 1], [0, -1], [1, -1], [-1, -1], [3, 0], [-3, 0], [2, 1], [-2, 1]];
function spreadSpot(SM, at, cell, k) {
  const G = SM.grid, ok = [];
  for (const [dx, dy] of SPREAD) {
    const x = at[0] + dx * cell, y = at[1] + dy * cell, gx = Math.floor(x / G.g), gy = Math.floor(y / G.g), i = gy * G.W + gx;
    if (gx >= 0 && gy >= 0 && gx < G.W && gy < G.H && G.open[i] && SM.reach[i]) ok.push([x, y]);
  }
  return ok.length ? ok[k % ok.length] : [at[0], at[1]];
}
function pickVisit(visits, rand, taken, near) {
  const open = visits.map((v) => ({ v, spots: v.spots.filter((s) => !taken.has(s.name)) })).filter((x) => x.spots.length && x.v.weight > 0);
  if (!open.length) return null;
  const total = open.reduce((n, x) => n + x.v.weight, 0);
  let r = rand() * total, pick = open[open.length - 1];
  for (const x of open) if ((r -= x.v.weight) < 0) {
    pick = x;
    break;
  }
  const social = pick.v.hangout && near ? pick.spots.filter(near) : [];
  const pool = social.length && rand() < 0.6 ? social : pick.spots;
  const spot = pool[Math.min(pool.length - 1, Math.floor(rand() * pool.length))];
  const ms = Math.round(pick.v.secs * 1e3 * (0.85 + rand() * 0.3));
  return { visit: pick.v, spot, ms };
}
function safeAgent(a) {
  return {
    id: a.id,
    name: a.name,
    isGod: !!a.isGod,
    status: a.status,
    carrying: a.carrying,
    currentStation: a.currentStation,
    contextTokens: a.contextTokens,
    contextLimit: a.contextLimit,
    provider: a.provider,
    model: a.model,
    onHold: !!a.onHold
  };
}
const SLOT_CHARS = { tag: 22, desk: 26, card: 40 };
const TASK_TITLE_CHARS = 40;
const TOOL_ICONS = {
  Read: "📖",
  Edit: "✏️",
  Write: "📝",
  Bash: "⌨️",
  WebFetch: "🌐",
  WebSearch: "🔎",
  Grep: "🔍",
  Glob: "🗂️",
  TodoWrite: "☑️",
  MCP: "🔌"
};
const STATION_ICONS = {
  shelf: "📚",
  terminal: "💻",
  web: "🌐",
  board: "📌",
  mailbox: "📬",
  mcp: "🔌",
  desk: "🪑"
};
function slotFields(shown) {
  if (!shown) return { tag: ["name"], desk: [], card: [] };
  const pick = (slot) => [...new Set((shown[slot] ?? []).filter((f) => SAFE_FIELDS.includes(f)))].slice(0, DATA_SLOTS[slot]);
  return { tag: pick("tag"), desk: pick("desk"), card: pick("card") };
}
const cut = (s, n) => {
  const chars = [...s.replace(/\s+/g, " ").trim()];
  return chars.length <= n ? chars.join("") : `${chars.slice(0, Math.max(1, n - 1)).join("")}…`;
};
function fieldText(field, a, f, w) {
  switch (field) {
    case "name":
      return a.name || null;
    case "character":
      return f.character || null;
    case "role":
      return a.isGod ? w.lead : w.member;
    case "status":
      return w.status(a.status);
    case "tool":
      return a.carrying ? TOOL_ICONS[a.carrying] ?? null : null;
    case "station":
      return a.currentStation ? STATION_ICONS[a.currentStation] ?? null : null;
    case "context":
      if (!a.contextLimit || a.contextTokens === void 0) return null;
      return w.context(Math.min(100, Math.round(a.contextTokens / a.contextLimit * 100)));
    case "tokens":
      return f.tokens === void 0 ? null : w.tokens(f.tokens);
    case "cost":
      return f.usd !== void 0 ? w.cost(f.usd) : null;
    case "engine":
      return [a.provider, a.model].filter(Boolean).join(" ") || null;
    case "taskTitle":
      return f.taskTitle ? cut(f.taskTitle, TASK_TITLE_CHARS) : null;
    case "unread":
      return f.unread ? String(f.unread) : null;
    case "onHold":
      return a.onHold ? w.onHold : null;
    case "timeInStatus":
      return f.statusSince === void 0 ? null : w.minutes(Math.max(0, Math.floor((f.now - f.statusSince) / 6e4)));
    default:
      return null;
  }
}
function slotLines(slot, fields, a, f, w) {
  const out = [];
  for (const field of fields) {
    const text = fieldText(field, a, f, w);
    if (text === null) continue;
    out.push(cut(slot === "card" ? `${w.label(field)}: ${text}` : text, SLOT_CHARS[slot]));
  }
  return out;
}
const OWN_ENTRANCE = "the entrance of this office, where people come in";
const OWN_STATIONS_LAYER = "stations";
const OWN_DEFAULT_BACKGROUND = "#14161b";
const ROWS = Object.fromEntries(CAST_ROWS.map((r, i) => [r, i]));
const ownPicturePath = (file) => normPath(`own/${file}`);
const PROP_LAYER = { below: "below-props", sort: "props", above: "above-props" };
const layerName = (name) => /^above/i.test(name) ? `above ${name}` : `below ${name}`;
const objectLayer = (name, objects) => ({ kind: "object", name, visible: true, opacity: 1, ox: 0, oy: 0, props: {}, order: "topdown", objects });
const point = (id, name, x, y) => ({ id, name, cls: "", x, y, width: 0, height: 0, rotation: 0, gid: 0, visible: true, props: {}, shape: "point", points: null });
function ownPackData(themeId, m0, map, sizes, lines, standIn, exchanges) {
  const diags = [];
  const fail = (message) => ({ value: null, diagnostics: [...diags, { level: "error", message }] });
  const m = capped(m0, diags);
  const S = m.scene, c = S.cell, cells = S.width * S.height;
  if (map.layers.some((l) => l.data.length !== cells) || map.walk.length !== cells || !map.doors.length) return fail("The floor plan does not fit the scene.");
  const cast = m.cast && sizes.has(m.cast.sheet) ? m.cast : null;
  if (!cast && !standIn) return fail(m.cast ? `The cast sheet "${m.cast.sheet}" could not be decoded.` : "The theme has no cast yet, so nobody can be drawn on it.");
  if (m.cast && !cast) diags.push({ level: "warn", message: `The cast sheet "${m.cast.sheet}" could not be decoded; the app's own figures stand in.` });
  const tilesets = [];
  let firstgid = 1;
  for (const t of m.tiles) {
    const size = sizes.get(t.file);
    if (!size) return fail(`The tile sheet "${t.file}" could not be decoded.`);
    const columns = Math.floor(size.width / t.cell), tilecount = columns * Math.floor(size.height / t.cell);
    tilesets.push({ firstgid, name: t.file, tw: t.cell, th: t.cell, columns, margin: 0, spacing: 0, tilecount, align: "unspecified", offX: 0, offY: 0, image: { path: ownPicturePath(t.file), w: size.width, h: size.height }, tiles: /* @__PURE__ */ new Map(), source: t.file });
    firstgid += tilecount;
  }
  const layers = map.layers.map((l) => ({ kind: "tile", name: layerName(l.name), visible: true, opacity: 1, ox: 0, oy: 0, props: {}, w: S.width, h: S.height, data: [...l.data] }));
  const grid = ownWalkGrid(m, map, (f) => sizes.get(f));
  layers.push({ kind: "tile", name: "collision", visible: true, opacity: 1, ox: 0, oy: 0, props: {}, w: S.width, h: S.height, data: Array.from(grid, (open) => open ? 0 : 1) });
  let nextId = 1;
  const props = m.props ?? [];
  if (props.length) {
    const ts = { firstgid, name: "props", tw: 0, th: 0, columns: 0, margin: 0, spacing: 0, tilecount: props.length, align: "unspecified", offX: 0, offY: 0, image: null, tiles: /* @__PURE__ */ new Map(), source: "props" };
    const byDepth2 = /* @__PURE__ */ new Map();
    props.forEach((p, i) => {
      const size = sizes.get(p.file);
      if (!size) return;
      ts.tw = Math.max(ts.tw, size.width);
      ts.th = Math.max(ts.th, size.height);
      ts.tiles.set(i, { id: i, cls: "", props: {}, image: { path: ownPicturePath(p.file), w: size.width, h: size.height }, rect: null, shapes: [point(0, "", 0, 0)] });
      const name = PROP_LAYER[p.depth];
      if (!byDepth2.has(name)) byDepth2.set(name, []);
      byDepth2.get(name).push({ id: nextId++, name: p.name ?? "", cls: "", x: p.x, y: p.y + size.height, width: size.width, height: size.height, rotation: 0, gid: firstgid + i, visible: true, props: {}, shape: "rect", points: null });
    });
    if (props.some((p) => !sizes.has(p.file))) diags.push({ level: "warn", message: "A prop picture could not be decoded; it is left out." });
    tilesets.push(ts);
    for (const depth of ["below", "sort", "above"]) {
      const objs = byDepth2.get(PROP_LAYER[depth]);
      if (objs) layers.push(objectLayer(PROP_LAYER[depth], objs));
    }
  }
  const mid = (x) => x * c + c / 2;
  const entrance = map.doors[0];
  layers.push(objectLayer(OWN_STATIONS_LAYER, [
    ...m.seats.map((s) => point(nextId++, s.name, mid(s.x), mid(s.y))),
    point(nextId++, OWN_ENTRANCE, mid(entrance.x), mid(entrance.y))
  ]));
  const M = { path: "map.json", orientation: "orthogonal", infinite: false, width: S.width, height: S.height, tw: c, th: c, props: {}, tilesets, layers };
  const bodies = cast ? cast.characters.map((ch, i) => ({ id: `c${i}`, label: ch.name, column: ch.column, ...ch.avatar ? { avatar: ownPicturePath(ch.avatar) } : {}, ...ch.headshot ? { headshot: ownPicturePath(ch.headshot) } : {} })) : [];
  const sprite = cast ? {
    kind: "sheet",
    sheet: ownPicturePath(cast.sheet),
    frameWidth: cast.frameWidth,
    frameHeight: cast.frameHeight,
    rows: { ...ROWS },
    frames: Math.min(cast.frames, OWN_CAPS.frames),
    ...cast.rows ? { poses: Object.fromEntries(cast.rows.map((r, i) => [r, i])) } : {},
    ...cast.scale !== void 0 ? { scale: cast.scale } : {}
  } : { ...standIn.spriteRenderer, sheet: standIn.sheet };
  const builder = cast ? { customColours: false, bodies, defaults: { bodyId: bodies[0].id } } : standIn.builder;
  const plan = ownActivityPlan(m, sizes);
  const manifest = {
    schema: 1,
    id: themeId,
    label: m.label,
    sceneKind: "stations",
    map: "map.json",
    palette: { background: m.colors?.background ?? OWN_DEFAULT_BACKGROUND },
    stations: { layer: OWN_STATIONS_LAYER, entrance: OWN_ENTRANCE, captain: m.seats[m.orchestrator?.seat ?? 0].name, seatOrder: m.seats.map((s) => s.name), seats: Object.fromEntries(m.seats.map((s) => [s.name, { facing: s.facing }])) },
    navigation: { walkGrid: 4 },
    spriteRenderer: sprite,
    builder,
    ...cast ? { projectDefaults: { orchestrator: {
      name: cast.characters[m.orchestrator?.character ?? 0].name,
      appearance: { bodyId: bodies[m.orchestrator?.character ?? 0].id }
    } } } : {},
    ...m.credit ? { credit: m.credit } : {},
    ...m.inboxThinking ? { inboxThinking: m.inboxThinking } : {},
    ...plan.brewAt.length ? { coffee: { brewAt: plan.brewAt } } : {}
  };
  const images = [.../* @__PURE__ */ new Set([...tilesets.flatMap((t) => t.image ? [t.image.path] : [...t.tiles.values()].flatMap((x) => x.image ? [x.image.path] : [])), manifest.spriteRenderer.sheet])];
  const sim = simPlan(m, sizes, ACTIVITY_LINES);
  return {
    value: {
      manifest,
      map: M,
      images,
      sheet: manifest.spriteRenderer.sheet,
      ownPlan: plan,
      ownData: slotFields(m.dataShown),
      ...cast ? {} : { castStandIn: true },
      ...lines && Object.keys(lines).length ? { ownLines: lines } : {},
      ...exchanges && Object.keys(exchanges).length ? { ownExchanges: exchanges } : {},
      ...sim ? { ownSim: sim } : {},
      ...m.view ? { ownView: { x: m.view.x * c, y: m.view.y * c, w: m.view.w * c, h: m.view.h * c } } : {}
    },
    diagnostics: diags
  };
}
function capped(m, diags) {
  const over = (what, n, cap) => {
    if (n > cap) diags.push({ level: "warn", message: `The theme has ${n} ${what}; the floor draws the first ${cap}.` });
  };
  over("seats", m.seats.length, OWN_CAPS.seats);
  over("props", m.props?.length ?? 0, OWN_CAPS.props);
  over("characters", m.cast?.characters.length ?? 0, OWN_CAPS.characters);
  return {
    ...m,
    seats: m.seats.slice(0, OWN_CAPS.seats),
    ...m.props ? { props: m.props.slice(0, OWN_CAPS.props) } : {},
    ...m.cast ? { cast: { ...m.cast, characters: m.cast.characters.slice(0, OWN_CAPS.characters) } } : {}
  };
}
let packs = null;
function summaries() {
  if (!packs) {
    const res = catalogue([...bundledPacks().values()]);
    for (const r of res.rejected) console.warn(`[themes] pack "${r.dir}" is not usable:
` + r.diagnostics.map((d) => `  ${d.level}: ${d.message}`).join("\n"));
    packs = res.packs;
  }
  return packs;
}
let listedSaved = [];
function setSavedThemes(themes) {
  listedSaved = themes.map((t) => ({ id: t.id, label: t.label, sceneKind: t.base === "office" ? "office" : "stations", builtIn: false }));
}
let readSaved = null;
function setSavedThemeReader(read) {
  readSaved = read;
}
function listThemes() {
  return [
    { id: OFFICE_THEME_ID, label: OFFICE_THEME_NAME, sceneKind: "office", builtIn: true },
    ...summaries().map((p) => ({ id: p.id, label: p.label, sceneKind: p.sceneKind, builtIn: false })),
    ...bundledOwnEntries(),
    ...listedSaved
  ];
}
const packIdOf = (id) => officeThemeBaseOf(id) ?? id;
function isStationPack(id) {
  return isOwnBuiltInTheme(id) || officeThemeBaseOf(id) === "own" || summaries().some((p) => p.id === packIdOf(id) && p.sceneKind === "stations");
}
function themeProjectDefaults(id) {
  const own = bundledOwnManifest(id);
  if (own?.ok && own.manifest.cast) {
    const i = own.manifest.orchestrator?.character ?? 0;
    return { orchestrator: { name: own.manifest.cast.characters[i].name, appearance: { bodyId: `c${i}` } } };
  }
  return summaries().find((p) => p.id === packIdOf(id))?.projectDefaults ?? null;
}
function packInboxThinking(id) {
  const own = bundledOwnManifest(id);
  return own?.ok ? own.manifest.inboxThinking ?? null : summaries().find((p) => p.id === id)?.inboxThinking ?? null;
}
function packCredit(id) {
  return summaries().find((p) => p.id === packIdOf(id))?.credit ?? null;
}
function themeBuilder(id) {
  return summaries().find((p) => p.id === packIdOf(id))?.builder ?? null;
}
async function decodeOnce(url) {
  const img = new Image();
  img.src = url;
  await img.decode();
  const bmp = await createImageBitmap(img, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  // Decoding only reads pixels back once. Avoid a GPU upload for each
  // sheet and release the scratch surface on failed decodes as well.
  let cv;
  try {
    cv = new OffscreenCanvas(bmp.width, bmp.height);
    const g = cv.getContext("2d", { willReadFrequently: true });
    if (!g) throw new Error("no 2d context");
    g.drawImage(bmp, 0, 0);
    const d = g.getImageData(0, 0, cv.width, cv.height);
    return { width: d.width, height: d.height, data: d.data };
  } finally {
    bmp.close();
    if (cv) cv.width = 0;
  }
}
const DECODE_AT_ONCE = 8;
let decoding = 0;
const decodeQueue = [];
async function decode(url) {
  if (decoding < DECODE_AT_ONCE) decoding++;
  else await new Promise((go) => decodeQueue.push(go));
  try {
    try {
      return await decodeOnce(url);
    } catch {
      return await decodeOnce(url);
    }
  } finally {
    const next = decodeQueue.shift();
    if (next) next();
    else decoding--;
  }
}
const looksCache = /* @__PURE__ */ new Map();
function loadThemeLooks(themeId) {
  const id = officeThemeBaseOf(themeId) === "own" ? themeId : packIdOf(themeId);
  let p = looksCache.get(id);
  if (!p) {
    p = (async () => {
      if (isOwnBuiltInTheme(id) || officeThemeBaseOf(id) === "own") {
        const { pack } = await loadStationPack(id);
        if (!pack) return null;
        const sprite = pack.manifest.spriteRenderer;
        const sheet = pack.store.get(pack.sheet);
        return sheet ? { themeId: id, label: pack.manifest.label, builder: pack.manifest.builder, sprite, columns: Math.max(1, Math.floor(sheet.width / sprite.frameWidth)), sheet, avatars: pack.store, orchestratorSeed: pack.manifest.projectDefaults?.orchestrator?.appearance } : null;
      }
      const s = summaries().find((x) => x.id === id);
      const url = s ? bundledPacks().get(s.dir)?.pictures.get(normPath(s.spriteRenderer.sheet)) : void 0;
      if (!s || !url) return null;
      try {
        const sheet = await decode(url);
        return { themeId: s.id, label: s.label, builder: s.builder, sprite: s.spriteRenderer, columns: Math.max(1, Math.floor(sheet.width / s.spriteRenderer.frameWidth)), sheet };
      } catch (e) {
        console.warn(`[themes] the sprite sheet of "${id}" could not be decoded:`, e);
        return null;
      }
    })();
    looksCache.set(id, p);
    const mine = p;
    void mine.then((looks) => {
      if (!looks && looksCache.get(id) === mine) looksCache.delete(id);
    }, () => {
      if (looksCache.get(id) === mine) looksCache.delete(id);
    });
  }
  return p;
}
async function loadStationPack(id) {
  const own = bundledOwnManifest(id);
  if (own) return ownPackOf(id, own.ok ? await bundledOwnTheme(id, own.manifest) : own);
  if (officeThemeBaseOf(id) === "own") return loadOwnPack(id);
  const s = summaries().find((p) => p.id === packIdOf(id));
  const src = s ? bundledPacks().get(s.dir) : void 0;
  if (!s || !src) return { pack: null, diagnostics: [{ level: "error", message: `No bundled theme pack has the id "${id}".` }] };
  const overlay = officeThemeBaseOf(id) && readSaved ? await readSaved(id) : null;
  if (overlay && !overlay.ok) return { pack: null, diagnostics: [{ level: "error", message: `${overlay.refusal}: ${overlay.detail}` }] };
  let entries;
  try {
    entries = Object.fromEntries(await Promise.all(Object.entries(src.entries).map(async ([path, entry]) =>
      [path, await loadBundledText(entry)]
    )));
  } catch (error) {
    return { pack: null, diagnostics: [{ level: "error", message: String(error) }] };
  }
  const read = readPack(memoryFiles(entries));
  if (!read.value) return { pack: null, diagnostics: read.diagnostics };
  const store = /* @__PURE__ */ new Map();
  await Promise.all(read.value.images.map(async (p) => {
    const url = src.pictures.get(p);
    if (!url) return;
    try {
      store.set(p, await decode(url));
    } catch {
    }
  }));
  if (overlay?.ok) {
    const { manifest: m, pictures } = overlay;
    const data = read.value;
    if (m.colors) {
      for (const [path, px] of store) if (path !== data.sheet) recolorPixels(px.data, m.colors);
      if (m.colors.background) data.manifest.palette.background = m.colors.background;
    }
    applyLayoutToMap(data.map, m.layout);
    data.manifest.stations.seatOrder = seatOrderFor(data.manifest.stations, m.layout?.seats);
    const images = m.images ?? [];
    const paths = images.map((img) => `theme-images/${normPath(img.file)}`);
    try {
      const decoded = await Promise.all(images.map((img) => decode(pictures[img.file])));
      decoded.forEach((px, i) => store.set(paths[i], px));
      addImagesToMap(data.map, images, paths, decoded);
      data.images.push(...paths);
    } catch (e) {
      return { pack: null, diagnostics: [{ level: "error", message: `A picture of the theme could not be decoded: ${e instanceof Error ? e.message : String(e)}` }] };
    }
  }
  const done = finishPack(read.value, store, read.diagnostics);
  return { pack: done.value, diagnostics: done.diagnostics };
}
const STAND_IN_SHEET = "app/stand-in-cast.png";
async function castStandIn(store) {
  const s = summaries().find((p) => !!p.builder?.bodies?.length && p.sceneKind === "stations");
  const url = s ? bundledPacks().get(s.dir)?.pictures.get(normPath(s.spriteRenderer.sheet)) : void 0;
  if (!s?.builder || !url) return void 0;
  try {
    store.set(STAND_IN_SHEET, await decode(url));
  } catch {
    return void 0;
  }
  return { sheet: STAND_IN_SHEET, spriteRenderer: s.spriteRenderer, builder: s.builder };
}
async function loadOwnPack(id) {
  if (!readSaved) return { pack: null, diagnostics: [{ level: "error", message: "Saved themes cannot be read yet." }] };
  return ownPackOf(id, await readSaved(id));
}
async function ownPackOf(id, files) {
  if (!files.ok) return { pack: null, diagnostics: [{ level: "error", message: `${files.refusal}: ${files.detail}` }] };
  if (!isOwnManifest(files.manifest) || !files.map) return { pack: null, diagnostics: [{ level: "error", message: "The theme has no floor plan." }] };
  const m = files.manifest;
  const store = /* @__PURE__ */ new Map();
  const sizes = /* @__PURE__ */ new Map();
  await Promise.all(Object.entries(files.pictures).filter(([file]) => file !== m.cover).map(async ([file, url]) => {
    try {
      const px = await decode(url);
      store.set(ownPicturePath(file), px);
      sizes.set(file, { width: px.width, height: px.height });
    } catch (e) {
      console.warn(`[themes] a picture of "${id}" could not be decoded: ${file}`, e);
    }
  }));
  const standIn = !m.cast || !sizes.has(m.cast.sheet) ? await castStandIn(store) : void 0;
  const read = ownPackData(id, m, files.map, sizes, files.lines, standIn, files.exchanges);
  if (!read.value) return { pack: null, diagnostics: read.diagnostics };
  const done = finishPack(read.value, store, read.diagnostics);
  return { pack: done.value, diagnostics: done.diagnostics };
}
const themeCatalog = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  isStationPack,
  listThemes,
  loadStationPack,
  loadThemeLooks,
  ownPackOf,
  packCredit,
  packInboxThinking,
  setSavedThemeReader,
  setSavedThemes,
  themeBuilder,
  themeProjectDefaults
}, Symbol.toStringTag, { value: "Module" }));
export {
  ACTIVITY_LINES as A,
  BridgeTalk as B,
  seatRoute as C,
  setSavedThemeReader as D,
  EXCHANGE_HOLD_MS as E,
  setSavedThemes as F,
  shapePoints as G,
  sideFit as H,
  slotLines as I,
  spreadSpot as J,
  stationRoles as K,
  themeCatalog as L,
  wanderTarget as M,
  worldShape as N,
  applyLayoutToOfficeMap as a,
  blank as b,
  buildScenePlan as c,
  bundledOwnCover as d,
  bundledOwnManifest as e,
  byDepth as f,
  cellCentre as g,
  chairOf as h,
  exchangeSays as i,
  inside as j,
  isStationPack as k,
  linePicker as l,
  listThemes as m,
  loadStationPack as n,
  officeSeatsFor as o,
  ownChairKey as p,
  ownPackLines as q,
  ownPackOf as r,
  ownStopPicker as s,
  packInboxThinking as t,
  personKey as u,
  pickVisit as v,
  route as w,
  safeAgent as x,
  seatPose as y,
  seatRole as z
};
