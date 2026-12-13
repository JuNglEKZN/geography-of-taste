const RECIPES = [
  {
    "id": "1-1",
    "name": "Соловки",
    "ingredients": "черника 200 г, ежевика 100 г, пищевые лепестки василька 0,3 г, мёд 20 г",
    "method": "А; василёк на последние 12 ч.",
    "taste": "Тёмная ягодная, мягкая, цветочная.",
    "base": "Джин",
    "alternatives": [
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "черника",
        "amount": 200,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "ежевика",
        "amount": 100,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевые лепестки василька",
        "amount": 0.3,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 20,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "1-2",
    "name": "Кижи",
    "ingredients": "голубика 300 г, пищевая лаванда 0,2 г, сушёные цветки бузины пищевого качества 0,5 г, мёд 20 г",
    "method": "А; цветы на последние 6–12 ч. Не использовать сырые ягоды бузины.",
    "taste": "Нежная ягодно-цветочная.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "голубика",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевая лаванда",
        "amount": 0.2,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "сушёные цветки бузины пищевого качества",
        "amount": 0.5,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 20,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "1-3",
    "name": "Северное сияние",
    "ingredients": "клюква 300 г, чабрец 0,5 г, мята 2 листа, мёд 35 г",
    "method": "А; чабрец и мяту на последние 12 ч. Мята вместо чистого ментола.",
    "taste": "Кислая, травяная, прохладная.",
    "base": "Джин",
    "alternatives": [
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "клюква",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "чабрец",
        "amount": 0.5,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мята",
        "amount": 2,
        "max": null,
        "unit": "лист",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 35,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "1-4",
    "name": "Лесной царь",
    "ingredients": "чёрная смородина 300 г, пищевой лист смородины 1 г, мёд 25 г",
    "method": "А; лист на 24 ч. Вместо пихты — необязательная щепотка пищевого розмарина на 3 ч.",
    "taste": "Насыщенная лесная, смолистый оттенок.",
    "base": "Джин",
    "alternatives": [
      "Водка",
      "Коньяк"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "чёрная смородина",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевой лист смородины",
        "amount": 1,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "1-5",
    "name": "Черничный сырник",
    "ingredients": "черника 300 г, мёд 20 г; на 50 мл готовой основы — маскарпоне 10 г, сливки 15 мл",
    "method": "А, затем В: взбить порцию с молочными продуктами непосредственно перед подачей.",
    "taste": "Сливочно-ягодная, десертная.",
    "base": "Водка",
    "alternatives": [
      "Белый ром"
    ],
    "category": "Десертная",
    "reference": 500,
    "items": [
      {
        "name": "черника",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 20,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "маскарпоне",
        "amount": 10,
        "max": null,
        "unit": "г",
        "portion": true
      },
      {
        "name": "сливки",
        "amount": 15,
        "max": null,
        "unit": "мл",
        "portion": true
      }
    ]
  },
  {
    "id": "1-6",
    "name": "Царская ягода",
    "ingredients": "морошка 300 г, карельский мёд 25 г, иван-чай 1 г",
    "method": "А; чай на последние 6–12 ч.",
    "taste": "Медовая, мягкая, чайная.",
    "base": "Водка",
    "alternatives": [],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "морошка",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "карельский мёд",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "иван-чай",
        "amount": 1,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "2-1",
    "name": "Леший",
    "ingredients": "брусника 300 г, мёд 35 г, чабрец 0,5 г",
    "method": "А; траву на 12 ч. Чабрец — домашняя замена саган-дайля, безопасность которого в спиртовом экстракте не подтверждена.",
    "taste": "Терпкая, лесная.",
    "base": "Джин",
    "alternatives": [
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "брусника",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 35,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "чабрец",
        "amount": 0.5,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "2-2",
    "name": "Дикоросы",
    "ingredients": "жимолость съедобная 180 г, земляника 120 г, мёд 15 г",
    "method": "А; по желанию 450 мл водки + 50 мл красного вермута.",
    "taste": "Ягодная с винным оттенком.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "жимолость съедобная",
        "amount": 180,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "земляника",
        "amount": 120,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 15,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "2-3",
    "name": "Медвежья ягода",
    "ingredients": "клюква 150 г, брусника 150 г, пищевой розмарин 0,3 г, мёд 35 г",
    "method": "А; розмарин на 3–6 ч вместо сосновых шишек неизвестного происхождения.",
    "taste": "Кисло-терпкая, хвойный акцент.",
    "base": "Джин",
    "alternatives": [
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "клюква",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "брусника",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевой розмарин",
        "amount": 0.3,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 35,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "2-4",
    "name": "Белуха",
    "ingredients": "облепиха 220 г, мандарин без косточек 80 г, алтайский мёд 30 г",
    "method": "А; облепиху размять, после фильтрации дать масляному слою отстояться.",
    "taste": "Яркая, цитрусовая.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Смешанная",
    "reference": 500,
    "items": [
      {
        "name": "облепиха",
        "amount": 220,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мандарин без косточек",
        "amount": 80,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "алтайский мёд",
        "amount": 30,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "2-5",
    "name": "Алтайская ласточка",
    "ingredients": "вишня без косточек 300 г, шалфей пищевой 0,3 г, мёд 20 г",
    "method": "А; шалфей на 6 ч. По желанию вместо 500 мл рома: 400 мл тёмного рома + 100 мл вермута.",
    "taste": "Вишнёвая, пряная.",
    "base": "Тёмный ром",
    "alternatives": [
      "Коньяк",
      "Виски",
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "вишня без косточек",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "шалфей пищевой",
        "amount": 0.3,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 20,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "2-6",
    "name": "Завалинка",
    "ingredients": "ирга 170 г, слива без косточек 130 г, мёд 15 г",
    "method": "А; по желанию 450 мл водки + 50 мл вермута.",
    "taste": "Мягкая, сливово-винная.",
    "base": "Водка",
    "alternatives": [
      "Джин",
      "Коньяк"
    ],
    "category": "Смешанная",
    "reference": 500,
    "items": [
      {
        "name": "ирга",
        "amount": 170,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "слива без косточек",
        "amount": 130,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 15,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "3-1",
    "name": "Банная",
    "ingredients": "клюква 250 г, хрен 50 г, укроп 3 г, семена горчицы 1 г, мёд 15 г",
    "method": "Б; 24–48 ч, пробовать аромат после первых 12 ч.",
    "taste": "Острая, кислая, закусочная.",
    "base": "Водка",
    "alternatives": [],
    "category": "Гастрономическая",
    "reference": 500,
    "items": [
      {
        "name": "клюква",
        "amount": 250,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "хрен",
        "amount": 50,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "укроп",
        "amount": 3,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "семена горчицы",
        "amount": 1,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 15,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "3-2",
    "name": "Лимонный пирог",
    "ingredients": "лимон 300 г (мякоть без косточек, немного цедры), мёд 30 г; 15 мл готового яичного ликёра «Адвокат» на 50 мл основы",
    "method": "Б; 2–3 дня, затем В: добавить готовый ликёр при подаче.",
    "taste": "Лимонно-кремовая.",
    "base": "Водка",
    "alternatives": [],
    "category": "Десертная",
    "reference": 500,
    "items": [
      {
        "name": "лимон (мякоть без косточек, немного цедры)",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 30,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "готового яичного ликёра «Адвокат»",
        "amount": 15,
        "max": null,
        "unit": "мл",
        "portion": true
      }
    ]
  },
  {
    "id": "3-3",
    "name": "Красна девица",
    "ingredients": "малина 180 г, красная смородина 120 г, мёд 25 г",
    "method": "А.",
    "taste": "Ароматная кисло-сладкая.",
    "base": "Джин",
    "alternatives": [
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "малина",
        "amount": 180,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "красная смородина",
        "amount": 120,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "3-4",
    "name": "Красный бархат",
    "ingredients": "красная смородина 300 г, натуральная ваниль 1/4 стручка, мёд 30 г",
    "method": "А; ваниль на последние 24–48 ч.",
    "taste": "Кислая ягода с ванильным финишем.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "красная смородина",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "натуральная ваниль",
        "amount": 0.25,
        "max": null,
        "unit": "стручок",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 30,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "3-5",
    "name": "Русская печь",
    "ingredients": "бородинский хлеб 60 г, тмин 1 г, кориандр 1 г, мёд 5–10 г",
    "method": "Б; подсушить хлеб, настаивать 12–24 ч, тщательно фильтровать. 300 г хлеба не требуется.",
    "taste": "Хлебная, пряная, сухая.",
    "base": "Водка",
    "alternatives": [],
    "category": "Хлебная",
    "reference": 500,
    "items": [
      {
        "name": "бородинский хлеб",
        "amount": 60,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "тмин",
        "amount": 1,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "кориандр",
        "amount": 1,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 5,
        "max": 10,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "3-6",
    "name": "Антоновские яблоки",
    "ingredients": "зелёное яблоко 300 г без сердцевины, липовый мёд 25 г, пищевая ромашка 0,5 г",
    "method": "А; ромашка на последние 6–12 ч.",
    "taste": "Свежее яблоко, цветочный мёд.",
    "base": "Водка",
    "alternatives": [
      "Коньяк",
      "Виски"
    ],
    "category": "Фруктовая",
    "reference": 500,
    "items": [
      {
        "name": "зелёное яблоко без сердцевины",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "липовый мёд",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевая ромашка",
        "amount": 0.5,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "4-1",
    "name": "Лакомка",
    "ingredients": "малина 300 г, мёд 15 г; на 50 мл основы — пломбир 15 г, сливки 10 мл, фисташковая паста 5 г",
    "method": "А, затем В: взбить непосредственно перед подачей.",
    "taste": "Малиново-фисташковый десерт.",
    "base": "Белый ром",
    "alternatives": [
      "Водка"
    ],
    "category": "Десертная",
    "reference": 500,
    "items": [
      {
        "name": "малина",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 15,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пломбир",
        "amount": 15,
        "max": null,
        "unit": "г",
        "portion": true
      },
      {
        "name": "сливки",
        "amount": 10,
        "max": null,
        "unit": "мл",
        "portion": true
      },
      {
        "name": "фисташковая паста",
        "amount": 5,
        "max": null,
        "unit": "г",
        "portion": true
      }
    ]
  },
  {
    "id": "4-2",
    "name": "Казачья песня",
    "ingredients": "черноплодная рябина 150 г, черешня без косточек 150 г, мёд 25 г, обжаренный пищевой цикорий 1 г",
    "method": "А; цикорий на 6 ч вместо табака.",
    "taste": "Терпкая, тёмная, жареный оттенок.",
    "base": "Тёмный ром",
    "alternatives": [
      "Коньяк",
      "Виски",
      "Водка"
    ],
    "category": "Ягодная",
    "reference": 500,
    "items": [
      {
        "name": "черноплодная рябина",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "черешня без косточек",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "обжаренный пищевой цикорий",
        "amount": 1,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "4-3",
    "name": "Кубанский борщ",
    "ingredients": "на 50 мл водки: охлаждённый говяжий бульон 25 мл, свежая зажарка для борща 10 г",
    "method": "В; перемешать и процедить перед подачей. Мёд не нужен. Не готовить всю партию заранее.",
    "taste": "Солёная, овощная, мясная.",
    "base": "Водка",
    "alternatives": [],
    "category": "Гастрономическая",
    "reference": 50,
    "items": [
      {
        "name": "охлаждённый говяжий бульон",
        "amount": 25,
        "max": null,
        "unit": "мл",
        "portion": false
      },
      {
        "name": "свежая зажарка для борща",
        "amount": 10,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "4-4",
    "name": "Лето на Доне",
    "ingredients": "персик 260 г без косточки, курага 40 г, кардамон 2 коробочки, мёд 10 г",
    "method": "А; кардамон на последние 12 ч.",
    "taste": "Мягкая, фруктовая, пряная.",
    "base": "Водка",
    "alternatives": [
      "Коньяк",
      "Тёмный ром"
    ],
    "category": "Фруктовая",
    "reference": 500,
    "items": [
      {
        "name": "персик без косточки",
        "amount": 260,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "курага",
        "amount": 40,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "кардамон",
        "amount": 2,
        "max": null,
        "unit": "коробочка",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 10,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "4-5",
    "name": "Клубничный свекольник",
    "ingredients": "клубника 220 г, запечённая свёкла 80 г, мёд 10 г",
    "method": "Б; 2–3 дня; по желанию 450 мл водки + 50 мл вермута.",
    "taste": "Землистая, сладковато-ягодная.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Овощная",
    "reference": 500,
    "items": [
      {
        "name": "клубника",
        "amount": 220,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "запечённая свёкла",
        "amount": 80,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 10,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "4-6",
    "name": "Барышня-крестьянка",
    "ingredients": "стручковый горох 280 г, щавель 20 г, мёд 5 г по желанию",
    "method": "Б; горох бланшировать и остудить, щавель вымыть. Настаивать 12–24 ч.",
    "taste": "Зелёная, травяная, кисловатая.",
    "base": "Водка",
    "alternatives": [],
    "category": "Овощная",
    "reference": 500,
    "items": [
      {
        "name": "стручковый горох",
        "amount": 280,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "щавель",
        "amount": 20,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд по желанию",
        "amount": 5,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "5-1",
    "name": "Лечо",
    "ingredients": "болгарский перец 300 г, аджика 3 г, яблочный уксус 5 мл, мёд 5 г по желанию",
    "method": "Б; перец запечь без масла и остудить; 24–48 ч. Уксус и аджику добавить после фильтрации.",
    "taste": "Овощная, пикантная.",
    "base": "Водка",
    "alternatives": [],
    "category": "Овощная",
    "reference": 500,
    "items": [
      {
        "name": "болгарский перец",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "аджика",
        "amount": 3,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "яблочный уксус",
        "amount": 5,
        "max": null,
        "unit": "мл",
        "portion": false
      },
      {
        "name": "мёд по желанию",
        "amount": 5,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "5-2",
    "name": "Дзадзики",
    "ingredients": "на 50 мл водки: греческий йогурт 25 г, укроп 0,5 г, мята 1 лист, чеснок 0,2 г",
    "method": "В; смешать порцию перед подачей. Мёд не нужен.",
    "taste": "Кремовая, чесночно-мятная.",
    "base": "Водка",
    "alternatives": [],
    "category": "Гастрономическая",
    "reference": 50,
    "items": [
      {
        "name": "греческий йогурт",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "укроп",
        "amount": 0.5,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мята",
        "amount": 1,
        "max": null,
        "unit": "лист",
        "portion": false
      },
      {
        "name": "чеснок",
        "amount": 0.2,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "5-3",
    "name": "Натахтари",
    "ingredients": "крыжовник 150 г, фейхоа 150 г, мёд 25 г",
    "method": "А; фейхоа нарезать, использовать спелую мякоть.",
    "taste": "Свежая, зелёно-фруктовая.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Смешанная",
    "reference": 500,
    "items": [
      {
        "name": "крыжовник",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "фейхоа",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 25,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "5-4",
    "name": "Гранатовое ожерелье",
    "ingredients": "гранатовые зёрна 300 г, пищевая перилла 1 лист, наршараб 10 г, мёд 10 г",
    "method": "А; перилла на 6 ч, наршараб после фильтрации.",
    "taste": "Терпкая, кисло-сладкая.",
    "base": "Джин",
    "alternatives": [
      "Водка"
    ],
    "category": "Фруктовая",
    "reference": 500,
    "items": [
      {
        "name": "гранатовые зёрна",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевая перилла",
        "amount": 1,
        "max": null,
        "unit": "лист",
        "portion": false
      },
      {
        "name": "наршараб",
        "amount": 10,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 10,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "5-5",
    "name": "Кавказское долголетие",
    "ingredients": "айва 150 г, крыжовник 150 г, пищевой жасмин 0,3 г, мёд 30 г",
    "method": "А; айву нарезать без семян, жасмин на 6 ч. Название не означает пользу для здоровья.",
    "taste": "Айвовая, цветочная.",
    "base": "Водка",
    "alternatives": [
      "Джин"
    ],
    "category": "Смешанная",
    "reference": 500,
    "items": [
      {
        "name": "айва",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "крыжовник",
        "amount": 150,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "пищевой жасмин",
        "amount": 0.3,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 30,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "5-6",
    "name": "Аджарская лимончелло",
    "ingredients": "мандарин 220 г, лимон 80 г (мякоть без косточек и немного цедры), мёд 30 г",
    "method": "Б; 2–3 дня; для хвойного оттенка — 0,3 г пищевого розмарина на 3 ч вместо неизвестной хвои. Это цитрусовая настойка по мотивам лимончелло, не классический ликёр.",
    "taste": "Цитрусовая, ароматная.",
    "base": "Водка",
    "alternatives": [],
    "category": "Цитрусовая",
    "reference": 500,
    "items": [
      {
        "name": "мандарин",
        "amount": 220,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "лимон (мякоть без косточек и немного цедры)",
        "amount": 80,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "мёд",
        "amount": 30,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "6-1",
    "name": "Печёное яблоко",
    "ingredients": "антоновские яблоки 300 г (вес до запекания, без сердцевины), липовый мёд 15 г, корица 0,5 г",
    "method": "А; яблоки нарезать дольками, запечь при 180 °C 20–25 минут без сахара, полностью остудить. Залить основой, корицу добавить на последние 12 ч; мёд после фильтрации.",
    "taste": "Мягкая, печёно-яблочная, карамельно-пряная.",
    "base": "Коньяк",
    "alternatives": [
      "Виски",
      "Тёмный ром",
      "Водка"
    ],
    "category": "Фруктовая",
    "reference": 500,
    "items": [
      {
        "name": "антоновские яблоки (вес до запекания, без сердцевины)",
        "amount": 300,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "липовый мёд",
        "amount": 15,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "корица",
        "amount": 0.5,
        "max": null,
        "unit": "г",
        "portion": false
      }
    ]
  },
  {
    "id": "custom-24eb036d-f267-42cd-b914-04b5c16c98db",
    "name": "Advocaat - Адвокат",
    "base": "Коньяк",
    "category": "Другая",
    "alternatives": [],
    "reference": 500,
    "items": [
      {
        "name": "Яичные желтки",
        "amount": 18,
        "max": null,
        "unit": "шт.",
        "portion": false
      },
      {
        "name": "Сахар",
        "amount": 400,
        "max": null,
        "unit": "г",
        "portion": true
      },
      {
        "name": "Ванильный сахар",
        "amount": 2,
        "max": null,
        "unit": "щепотка",
        "portion": true
      },
      {
        "name": "Молоко",
        "amount": 400,
        "max": null,
        "unit": "мл",
        "portion": false
      }
    ],
    "method": "1. Взбейте желтки с обычным и ванильным сахаром до пышной светлой массы.\n2. Поставьте миску на водяную баню и прогрейте смесь при постоянном помешивании, не доводя до кипения, чтобы желтки загустели и пастеризовались, но не свернулись.\n3. Снимите с бани, слегка остудите и тонкой струйкой влейте молоко и бренди, перемешивая до однородности.\n4. Перелейте в чистую бутылку и уберите в холодильник минимум на 3-4 дня.",
    "taste": "",
    "ingredients": "Яичные желтки 18 шт., Сахар 400 г, Ванильный сахар 2 щепотка, Молоко 400 мл",
    "deleted": true
  },
  {
    "id": "custom-7a058afd-f164-4f83-9644-c56d29cbf0f6",
    "name": "Ликёр \"Адвокат\"",
    "base": "Коньяк",
    "category": "Другая",
    "alternatives": [],
    "reference": 250,
    "items": [
      {
        "name": "Яичные желтки",
        "amount": 9,
        "max": null,
        "unit": "шт.",
        "portion": false
      },
      {
        "name": "Сахар",
        "amount": 200,
        "max": null,
        "unit": "г",
        "portion": false
      },
      {
        "name": "Молоко или сливки 10%",
        "amount": 200,
        "max": null,
        "unit": "мл",
        "portion": false
      }
    ],
    "method": "Взбить желтки с сахаром до белого цвета. Поставить на водяную баню и нагревать, постоянно помешивая. В нагревания добавить молоко и коньяк. Дать отстояться в холоде 3-4 дня.",
    "taste": "",
    "ingredients": "Яичные желтки 9 шт., Сахар 200 г, Молоко или сливки 10% 200 мл"
  }
];
