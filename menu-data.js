// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "pizzeria-campino",
  "brandName": "Pizzeria Campino Varberg",
  "brandShort": "Campino Varberg",
  "city": "Varberg",
  "address": "Bäckgatan 10",
  "zipCity": "432 44 Varberg",
  "phone": "0340-102 25",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "I ugnen",
  "weekData": [
    {
      "day": "Mån",
      "rev": 7900,
      "ord": 29
    },
    {
      "day": "Tis",
      "rev": 8600,
      "ord": 32
    },
    {
      "day": "Ons",
      "rev": 9500,
      "ord": 35
    },
    {
      "day": "Tor",
      "rev": 10800,
      "ord": 40
    },
    {
      "day": "Fre",
      "rev": 18200,
      "ord": 66
    },
    {
      "day": "Lör",
      "rev": 20400,
      "ord": 74
    },
    {
      "day": "Sön",
      "rev": 15100,
      "ord": 55
    }
  ],
  "baseBestSellers": [
    {
      "name": "39 - Varbergs special",
      "cat": "Klassiska Pizzor",
      "img": "assets/images/pizza-kebab.jpg",
      "sold": 128,
      "rev": 19200
    },
    {
      "name": "1 - Capricciosa",
      "cat": "Klassiska Pizzor",
      "img": "assets/images/pizza-artisan.jpg",
      "sold": 114,
      "rev": 15390
    },
    {
      "name": "45 - Don Tommaso",
      "cat": "Mozzarella-pizzor",
      "img": "assets/images/pizza-mozz.jpg",
      "sold": 82,
      "rev": 13940
    },
    {
      "name": "Kebabtallrik",
      "cat": "Kebab",
      "img": "assets/images/kebabtallrik.jpg",
      "sold": 91,
      "rev": 13650
    },
    {
      "name": "48 - Chévre Bianco",
      "cat": "Mozzarella-pizzor",
      "img": "assets/images/pizza-gourmet.jpg",
      "sold": 64,
      "rev": 10240
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–13:30",
      "label": "Lunch",
      "orders": 26,
      "pct": 43
    },
    {
      "hour": "16:30–18:00",
      "label": "Tidig kväll",
      "orders": 43,
      "pct": 72
    },
    {
      "hour": "18:00–20:30",
      "label": "Kvällsrush",
      "orders": 60,
      "pct": 100
    }
  ],
  "defaultSettings": {
    "name": "Pizzeria Campino Varberg",
    "address": "Bäckgatan 10",
    "zipCity": "432 44 Varberg",
    "phone": "0340-102 25",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "15–20 min",
    "orderType": "Avhämtning · Bäckgatan 10",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Pizzeria Campino Varberg! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Bäckgatan 10, Varberg. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Henrik Johansson",
      "phone": "070-621 33 14",
      "tid": "18:04",
      "pickupTime": "18:20",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 310,
      "status": "cooking",
      "elapsedSec": 280,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "39 - Varbergs special",
          "price": 150,
          "mods": [
            "Normal storlek"
          ]
        },
        {
          "qty": 1,
          "name": "44 - Pollo Pesto",
          "price": 160,
          "mods": [
            "Normal storlek"
          ]
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Sofia Karlsson",
      "phone": "073-901 22 47",
      "tid": "18:10",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 155,
      "status": "new",
      "elapsedSec": 55,
      "note": "Glutenfri botten tack",
      "items": [
        {
          "qty": 1,
          "name": "1 - Capricciosa",
          "price": 155,
          "mods": [
            "Glutenfri botten"
          ]
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag–Torsdag",
      "time": "11:00–21:00",
      "note": ""
    },
    {
      "day": "Fredag–Lördag",
      "time": "11:00–22:00",
      "note": ""
    },
    {
      "day": "Söndag",
      "time": "12:00–21:00",
      "note": ""
    }
  ],
  "defaultCatering": [
    {
      "title": "Varbergs BoIS Ungdom — Pizza",
      "meta": "20 dec · 35 personer · Varberg",
      "phone": "070-511 08 20",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "pizzor",
    "label": "Klassiska Pizzor (1–43)",
    "desc": "Inkl. tomat & ost. Varbergs Special, Blecko, Campino & fler · Glutenfri botten +20:-.",
    "optGroup": "campino_pizza",
    "items": [
      {
        "id": "cp-1-capricciosa",
        "name": "1 - Capricciosa",
        "price": 135,
        "desc": "Tomat,ost,skinka,champinjoner",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-2-milano",
        "name": "2 - Milano",
        "price": 125,
        "desc": "Tomat,ost,skinka",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "cp-3-margarita",
        "name": "3 - Margarita",
        "price": 115,
        "desc": "Tomat,ost",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "cp-4-capri",
        "name": "4 - Capri",
        "price": 145,
        "desc": "Tomat,ost,skinka,räkor",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "cp-5-cecilia",
        "name": "5 - Cecilia",
        "price": 125,
        "desc": "Tomat,ost,champinjoner",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-6-calzone",
        "name": "6 - Calzone",
        "price": 135,
        "desc": "Tomat,ost,skinka,inbakad",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "cp-7-palermo",
        "name": "7 - Palermo",
        "price": 135,
        "desc": "Tomat,ost,köttfärs,lök",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-8-pescatore",
        "name": "8 - Pescatore",
        "price": 130,
        "desc": "Tomat,ost,tonfisk,champinjoner,paprika",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "cp-9-roma",
        "name": "9 - Roma",
        "price": 145,
        "desc": "Tomat, ost, räkor, tonfisk",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-10-marinara",
        "name": "10 - Marinara",
        "price": 145,
        "desc": "Tomat, ost, räkor, musslor",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "cp-11-genova",
        "name": "11 - Genova",
        "price": 135,
        "desc": "Tomat, ost, bacon, vit ost, körsbärtomater, ruccola, vitlök",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-12-amigo",
        "name": "12 - Amigo",
        "price": 140,
        "desc": "Tomat, ost, köttfärssås, champinjoner, paprika",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-13-blecko",
        "name": "13 - Blecko",
        "price": 145,
        "desc": "Tomat, ost, champinjoner, räkor",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-14-salamino",
        "name": "14 - Salamino",
        "price": 145,
        "desc": "Tomat, ost, salami, svarta oliver, lök, vitlök",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "cp-15-mamma-mia",
        "name": "15 - Mamma Mia",
        "price": 150,
        "desc": "Tomat,ost,salami,bacon,paprika,pepperoni,vitlök",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "cp-16-marco-polo",
        "name": "16 - Marco Polo",
        "price": 145,
        "desc": "Tomat, ost, soltorkade tomater, svarta oliver, vit ost, vitlök, ruccola",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-17-hawaii",
        "name": "17 - Hawaii",
        "price": 135,
        "desc": "Tomat, ost, skinka, ananas",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-18-tropicana",
        "name": "18 - Tropicana",
        "price": 150,
        "desc": "Tomat, ost, kyckling, banan, curry, jordnötter",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-19-afrikana",
        "name": "19 - Afrikana",
        "price": 140,
        "desc": "Tomat, ost, ananas, banan, curry",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "cp-20-napoli",
        "name": "20 - Napoli",
        "price": 145,
        "desc": "Tomat, ost, champinjoner, skinka, bacon, lök",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "cp-21-campino",
        "name": "21 - Campino",
        "price": 150,
        "desc": "Tomat, ost, skinka, räkor, ananas",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-22-quattro-stagione",
        "name": "22 - Quattro Stagione",
        "price": 150,
        "desc": "Tomat, ost, skinka, räkor, champinjoner, musslor",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-23-jamaika",
        "name": "23 - Jamaika",
        "price": 150,
        "desc": "Tomat, ost, skinka, räkor, champinjoner",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "cp-24-vegetarina",
        "name": "24 - Vegetarina",
        "price": 145,
        "desc": "Tomat, ost, lök, paprika, champinjoner, ananas, kronärtskocka",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-25-mexikana",
        "name": "25 - Mexikana",
        "price": 150,
        "desc": "Tomat, ost, köttfärssås, salsa, jalapenos, tacokrydda, lök.",
        "img": "assets/images/pizza-mex.jpg"
      },
      {
        "id": "cp-26-azteka",
        "name": "26 - Azteka",
        "price": 150,
        "desc": "Tomat, ost, kyckling, salsa, tacokrydda, lök, jalapeno",
        "img": "assets/images/pizza-mex.jpg"
      },
      {
        "id": "cp-27-ciao-ciao",
        "name": "27 - Ciao Ciao",
        "price": 150,
        "desc": "Tomat, ost, lök, fläskfilé, vitlök, champinjoner (inbakad)",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "cp-28-emilia",
        "name": "28 - Emilia",
        "price": 150,
        "desc": "Tomat, ost, skinka, räkor, champinjoner, tonfisk",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-29-frutti-di-mare",
        "name": "29 - Frutti di mare",
        "price": 155,
        "desc": "Tomat, ost, musslor, krabbfish, tonfisk, räkor, kräftstjärtar, färsk vitlök",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-30-la-maffia",
        "name": "30 - La Maffia",
        "price": 150,
        "desc": "Tomat,ost,skinka,champinjoner,fläskfilé,bearnaisesås",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-31-tre-kronor",
        "name": "31 - Tre Kronor",
        "price": 150,
        "desc": "Tomat, ost, gorgonzola, lök, champinjoner, oxfilé",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-32-bari",
        "name": "32 - Bari",
        "price": 140,
        "desc": "Tomat, ost,salami",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "cp-33-torino",
        "name": "33 - Torino",
        "price": 150,
        "desc": "Tomat, ost, kyckling, kebabsås",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "cp-34-philip-special",
        "name": "34 - Philip special",
        "price": 150,
        "desc": "Tomat, ost, oxfilé, lök, champinjoner, körsbärstomater",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "cp-35-matcho",
        "name": "35 - Matcho",
        "price": 150,
        "desc": "Tomat, ost, köttfärssås, bacon, lök, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-36-chuck-special",
        "name": "36 - Chuck special",
        "price": 155,
        "desc": "Tomat, ost, kebabkött, köttfärssås, bacon, pepperoni",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "cp-37-gorby",
        "name": "37 - Gorby",
        "price": 150,
        "desc": "Tomat, ost, champinjoner, kebabkött, rå lök, kebabsås",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "cp-38-kebabpizza",
        "name": "38 - Kebabpizza",
        "price": 150,
        "desc": "Tomat, ost, kebabkött, kebabsås",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "cp-39-varbergs-special",
        "name": "39 - Varbergs special",
        "price": 150,
        "desc": "Tomat, ost, skinka, kebabkött, kebabsås, rå lök",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "cp-40-boro",
        "name": "40 - Boro",
        "price": 150,
        "desc": "Tomat, ost, skinka, ananas, kebabkött, kebabsås",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "cp-41-victoria",
        "name": "41 - Victoria",
        "price": 150,
        "desc": "Tomat, ost, oxfilé, champinjoner, bearnaisesås",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-42-kyckling-pizza",
        "name": "42 - Kyckling pizza",
        "price": 150,
        "desc": "Tomat, ost, kyckling, champinjoner, lök, jordnötter",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "cp-43-costini",
        "name": "43 - Costini",
        "price": 160,
        "desc": "Tomat, ost, fläskfilé, oxfilé, champinjoner, vitlök körsbärstomater, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg"
      }
    ]
  },
  {
    "id": "mozzarella",
    "label": "Mozzarella-pizzor (44–52)",
    "desc": "Handgräddade med färsk mozzarella, rucola, pesto, chèvre eller parmaskinka.",
    "optGroup": "campino_pizza",
    "items": [
      {
        "id": "cp-44-pollo-pesto",
        "name": "44 - Pollo Pesto",
        "price": 160,
        "desc": "Tomat, mozzarella, kyckling, champinjoner, pesto, soltorkade tomater, ruccola",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-45-don-tommaso",
        "name": "45 - Don Tommaso",
        "price": 170,
        "desc": "Tomat, mozzarella, vitlöksmarinerade kräftstjärtar, räkor, creme fraiche, rödlök, färsk dill, svartpeppar",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-46-ruccola",
        "name": "46 - Ruccola",
        "price": 160,
        "desc": "Tomat, mozzarella, körsbärstomater, creme fraiche, kronärtskocka, soltorkade tomater, oliver, ruccola, svartpeppar, vitlök",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "cp-47-quattro-formaggi",
        "name": "47 - Quattro formaggi",
        "price": 160,
        "desc": "Tomat, mozzarella, gorgonzola, chèvre, parmesan",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "cp-48-chevre-bianco",
        "name": "48 - Chévre Bianco",
        "price": 160,
        "desc": "(Ingen tomtatsås), créme fraische, mozzarella, chévreost, valnötter, ruccola, honung",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-49-figaro",
        "name": "49 - Figaro",
        "price": 160,
        "desc": "Tomat, ost, mozzarella, salami, svarta oliver, ruccola, soltorkade tomater",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "cp-50-monte-carlo",
        "name": "50 - Monte Carlo",
        "price": 170,
        "desc": "Tomat, mozzarella, oxfilé, bacon, parmesan, kösbärtomater, vitlök, ruccola, rå lök",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "cp-51-san-remo",
        "name": "51 - San Remo",
        "price": 160,
        "desc": "Tomat, mozzarella, parmaskinka, soltorkade tomater, ruccola",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "cp-52-parma-parma",
        "name": "52 - Parma Parma",
        "price": 160,
        "desc": "Tomat, mozzarella, parmaskinka, ruccola, parmesan, körsbärstomater",
        "img": "assets/images/pizza-mozz.jpg"
      }
    ]
  },
  {
    "id": "kebab",
    "label": "Kebab, Kyckling & Falafel",
    "desc": "Rullar, tallrikar, bröd och spröda nuggets.",
    "optGroup": "kebab",
    "items": [
      {
        "id": "cp-kebab-med-brod",
        "name": "Kebab med bröd",
        "price": 145,
        "desc": "Kebabkött, sallad, kebabsås.",
        "img": "assets/images/kebab-brod.jpg"
      },
      {
        "id": "cp-kebabrulle",
        "name": "Kebabrulle",
        "price": 150,
        "desc": "Kebabkött, sallad, kebabsås i nybakat bröd.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "cp-kycklingrulle",
        "name": "Kycklingrulle",
        "price": 150,
        "desc": "Kyckling, sallad, kebabsås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "cp-kebabtallrik",
        "name": "Kebabtallrik",
        "price": 150,
        "desc": "Kebabkött, sallad, pommes, kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "cp-kyckling-med-brod",
        "name": "Kyckling med bröd",
        "price": 145,
        "desc": "Kyckling, sallad, kebabsås.",
        "img": "assets/images/kebab-brod.jpg"
      },
      {
        "id": "cp-kycklingtallrik",
        "name": "Kycklingtallrik",
        "price": 150,
        "desc": "Kyckling, sallad, pommes, kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "cp-veg-rulle",
        "name": "Veg. rulle",
        "price": 120,
        "desc": "Sallad, lök, ost, champinjoner, ananas, kebabsås.",
        "img": "assets/images/falafel.jpg"
      },
      {
        "id": "cp-falafelrulle",
        "name": "Falafelrulle",
        "price": 115,
        "desc": "Falafel, sallad, fefferoni, sås.",
        "img": "assets/images/falafel.jpg"
      },
      {
        "id": "cp-falafeltallrik",
        "name": "Falafeltallrik",
        "price": 120,
        "desc": "Pommes, sallad, falafel, fefferoni, sås.",
        "img": "assets/images/falafel.jpg"
      },
      {
        "id": "cp-nuggets-4-8-bitar",
        "name": "Nuggets (4 / 8 bitar)",
        "price": 85,
        "desc": "Pommes, sallad, tomat, gurka & dressing (8 bitar 105:-).",
        "img": "assets/images/chicken-box.jpg"
      }
    ]
  },
  {
    "id": "sallad-dryck",
    "label": "Sallad & Dryck",
    "desc": "Mixa din egen sallad med 5 valfria ingredienser samt kyld dryck 20:-.",
    "optGroup": "sallad",
    "items": [
      {
        "id": "cp-mixa-din-egen-sallad-kebab-kyckling-rakor",
        "name": "Mixa din egen sallad (Kebab / Kyckling / Räkor)",
        "price": 150,
        "desc": "Sallad, tomat, gurka & bröd ingår + 5 valfria ingredienser.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "cp-lask-33-cl",
        "name": "Läsk 33 cl",
        "price": 20,
        "desc": "Välj smak vid beställning eller hämtning.",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "campino_pizza": [
    {
      "label": "Storlek & Botten",
      "type": "radio",
      "choices": [
        {
          "label": "Normal storlek",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Familjepizza",
          "price": 180
        },
        {
          "label": "Glutenfri botten",
          "price": 20
        }
      ]
    },
    {
      "label": "Extra tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Vitlökssås i bägare",
          "price": 15
        },
        {
          "label": "Bearnaisesås",
          "price": 15
        },
        {
          "label": "Kebabsås mild / stark",
          "price": 15
        },
        {
          "label": "Extra mozzarellaost",
          "price": 20
        },
        {
          "label": "Pizzasallad",
          "price": 20
        }
      ]
    }
  ],
  "kebab": [
    {
      "label": "Val av sås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild sås",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Blandad sås (mild + stark)",
          "price": 0
        },
        {
          "label": "Vitlökssås",
          "price": 0
        },
        {
          "label": "Stark sås",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fårost / fetaost",
          "price": 15
        },
        {
          "label": "Extra kött",
          "price": 30
        },
        {
          "label": "Peperoni & feferoni extra",
          "price": 10
        }
      ]
    }
  ],
  "sallad": [
    {
      "label": "Välj dressing (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Vitlöksdressing",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Kebabsås mild",
          "price": 0
        },
        {
          "label": "Rhode Island",
          "price": 0
        },
        {
          "label": "Olivolja & vinäger",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Nybakat bröd (extra)",
          "price": 15
        },
        {
          "label": "Fetaost",
          "price": 15
        }
      ]
    }
  ]
};
