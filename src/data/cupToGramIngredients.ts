export type IngredientFaq = { q: string; a: string };
export type CupToGramIngredient = { slug:string; name:string; nameKo:string; category:string; categoryKo:string; gPerCup:number; method:string; methodKo:string; aliases:string[]; note:string; noteKo:string; sourceName:string; sourceUrl:string; sourceChecked:string; range:[number,number]; faq:IngredientFaq[]; related:string[] };

// Only the 12 source-verified live ingredients are included. Draft records remain unpublished.
export const cupToGramIngredients: CupToGramIngredient[] = [
  {
    "slug": "all-purpose-flour",
    "name": "All-Purpose Flour",
    "nameKo": "중력분",
    "category": "flour",
    "categoryKo": "밀가루",
    "gPerCup": 120,
    "method": "spooned and leveled",
    "methodKo": "가볍게 떠서 윗면을 평평하게",
    "aliases": [
      "plain flour",
      "AP flour"
    ],
    "note": "All-purpose flour can compact in its bag. Fluff it first, spoon it gently into a dry measuring cup, then level the top without tapping or pressing. Scooping directly with the cup often adds more flour than a recipe expects. A kitchen scale gives more repeatable results for baking. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "밀가루를 먼저 가볍게 풀어준 뒤 계량컵에 숟가락으로 담고 윗면을 평평하게 정리하세요. 계량컵으로 봉지에서 바로 퍼내면 밀가루가 눌려 더 무거워질 수 있습니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      115,
      135
    ],
    "faq": [
      {
        "q": "How many grams are in 1 US cup of all-purpose flour?",
        "a": "CupToGram uses about 120 g for one US cup when the flour is spooned into the cup and leveled. Scooping directly from the bag can pack in more flour, so this estimate depends on the stated method."
      },
      {
        "q": "Should I scoop flour straight from the bag?",
        "a": "It is better to loosen the flour first, spoon it into a dry cup, and level the top without tapping. Scooping with the cup can compact the flour and make the measurement heavier."
      },
      {
        "q": "Can I use this conversion for every flour?",
        "a": "No. Cake flour, whole-wheat flour, almond flour, and other types have different textures and reference weights. Select the exact flour named in the recipe."
      }
    ],
    "related": [
      "bread-flour",
      "granulated-sugar",
      "brown-sugar"
    ]
  },
  {
    "slug": "bread-flour",
    "name": "Bread Flour",
    "nameKo": "강력분",
    "category": "flour",
    "categoryKo": "밀가루",
    "gPerCup": 120,
    "method": "spooned and leveled",
    "methodKo": "가볍게 떠서 윗면을 평평하게",
    "aliases": [
      "strong flour"
    ],
    "note": "Bread flour is a higher-protein wheat flour used for chewy loaves and pizza dough. Spoon it into the measuring cup and level it rather than packing it down. Milling and storage can change how much fits in a cup, so use the weight in your recipe when available. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "강력분은 빵과 피자 도우에 주로 사용합니다. 계량컵에 눌러 담지 말고 숟가락으로 옮겨 담은 뒤 윗면을 평평하게 정리하세요.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      117,
      137
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of bread flour?",
        "a": "The current reference is about 120 g per US cup when spooned and leveled. Use the gram weight in your recipe if it gives one, because milling and measuring technique can change the result."
      },
      {
        "q": "Can I measure bread flour by scooping?",
        "a": "Scooping directly from the bag may compact the flour. For a more consistent volume measure, loosen it, spoon it into the cup, and level the excess."
      },
      {
        "q": "Is bread flour the same as all-purpose flour by weight?",
        "a": "Their reference cup weights may be similar, but the flours have different protein characteristics and are not interchangeable in every recipe. Follow the recipe’s specified flour type."
      }
    ],
    "related": [
      "all-purpose-flour",
      "granulated-sugar",
      "brown-sugar"
    ]
  },
  {
    "slug": "granulated-sugar",
    "name": "Granulated Sugar",
    "nameKo": "백설탕",
    "category": "sugar",
    "categoryKo": "설탕",
    "gPerCup": 198,
    "method": "level",
    "methodKo": "윗면을 평평하게",
    "aliases": [
      "white sugar"
    ],
    "note": "Granulated sugar generally settles more consistently than flour, but crystal size and cup shape still matter. Fill a dry measuring cup and level it without pressing the sugar down. For large batches or precise baking ratios, weighing the sugar is the most repeatable approach. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "마른 계량컵에 설탕을 담고 눌러 다지지 않은 상태에서 윗면을 평평하게 정리하세요. 설탕 결정 크기와 계량컵에 따라 실제 무게는 달라질 수 있습니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      184,
      216
    ],
    "faq": [
      {
        "q": "How many grams are in 1 cup of granulated sugar?",
        "a": "CupToGram’s reference is about 198 g per US cup. Fill a dry measuring cup and level the top without pressing the sugar down."
      },
      {
        "q": "Should granulated sugar be packed into the cup?",
        "a": "Usually it should be leveled rather than packed unless the recipe says otherwise. Pressing or shaking the cup can change how much sugar fits."
      },
      {
        "q": "Can I use this weight for brown or powdered sugar?",
        "a": "No. Brown sugar is often measured packed, while powdered sugar is much lighter by volume. Choose the specific sugar page for the recipe ingredient."
      }
    ],
    "related": [
      "brown-sugar",
      "powdered-sugar",
      "honey"
    ]
  },
  {
    "slug": "brown-sugar",
    "name": "Brown Sugar",
    "nameKo": "갈색 설탕",
    "category": "sugar",
    "categoryKo": "설탕",
    "gPerCup": 213,
    "method": "packed",
    "methodKo": "눌러 담기",
    "aliases": [
      "light brown sugar",
      "dark brown sugar"
    ],
    "note": "Brown sugar is commonly measured packed because its moist crystals hold their shape. Press it into the cup if your recipe says firmly packed, unless the recipe specifies a loose measure. Moisture level and whether the sugar is light or dark can change the final weight. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "갈색 설탕은 레시피에서 단단히 눌러 담으라고 지정하는 경우가 많습니다. 수분 함량과 누르는 정도에 따라 무게가 달라질 수 있습니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      196,
      230
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of brown sugar?",
        "a": "The reference shown here is about 213 g per US cup when packed. Moisture and how firmly it is packed can change the weight."
      },
      {
        "q": "What does packed brown sugar mean?",
        "a": "Press the brown sugar into the measuring cup so it holds the cup’s shape when turned out, if the recipe calls for packed sugar. Do not assume packed and loose measurements are equivalent."
      },
      {
        "q": "Can light and dark brown sugar weigh differently?",
        "a": "They can differ with moisture, product formulation, and packing. Use the exact recipe instruction and weigh the ingredient when repeatability matters."
      }
    ],
    "related": [
      "granulated-sugar",
      "powdered-sugar",
      "honey"
    ]
  },
  {
    "slug": "powdered-sugar",
    "name": "Powdered Sugar",
    "nameKo": "슈가파우더",
    "category": "sugar",
    "categoryKo": "설탕",
    "gPerCup": 113,
    "method": "unsifted and level",
    "methodKo": "체에 내리지 않고 평평하게",
    "aliases": [
      "icing sugar",
      "confectioners sugar"
    ],
    "note": "Powdered sugar is finely milled and may contain anti-caking starch. Sifting loosens it and changes how much fits in a cup, so follow the recipe's sifted or unsifted instruction. Weighing is the most consistent option when exact proportions matter. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "슈가파우더는 체에 내리면 부피가 달라집니다. 레시피에서 체에 내리기 전인지 후인지 확인하고, 별도 지시가 없다면 가볍게 담아 윗면을 정리하세요.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      110,
      130
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of powdered sugar?",
        "a": "The reference on this page is about 113 g per US cup, measured unsifted and leveled. Sifting changes how loosely the powder sits in the cup."
      },
      {
        "q": "Should powdered sugar be sifted before measuring?",
        "a": "Follow the recipe wording. '1 cup sifted powdered sugar' generally means sift first and then measure; '1 cup powdered sugar, sifted' may mean measure before sifting."
      },
      {
        "q": "Can powdered sugar replace granulated sugar cup for cup?",
        "a": "Not reliably. Their textures, weights, and effects on a recipe differ. Use the type and amount specified by the recipe."
      }
    ],
    "related": [
      "granulated-sugar",
      "all-purpose-flour",
      "cornstarch"
    ]
  },
  {
    "slug": "butter",
    "name": "Butter",
    "nameKo": "버터",
    "category": "dairy",
    "categoryKo": "유제품",
    "gPerCup": 227,
    "method": "wrapper marks or scale",
    "methodKo": "포장지 눈금 또는 저울 사용",
    "aliases": [
      "salted butter",
      "unsalted butter"
    ],
    "note": "Butter has a relatively consistent weight and many US wrappers mark tablespoons and cup fractions. One US cup is commonly treated as two standard sticks, about 227 grams. If a recipe specifies melted butter, follow whether the amount is measured before or after melting. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "미국식 버터는 일반적으로 1컵이 약 227g이며 포장지에 큰술 단위 눈금이 표시된 경우가 많습니다. 녹인 버터인지 고체 버터인지 레시피의 지시를 확인하세요.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      209,
      245
    ],
    "faq": [
      {
        "q": "How many grams are in 1 US cup of butter?",
        "a": "The reference is about 227 g per US cup, commonly equivalent to two standard US sticks. Package sizes and markings can differ by country."
      },
      {
        "q": "Is melted butter measured before or after melting?",
        "a": "Follow the recipe wording. A recipe may mean a measured amount of solid butter that is then melted, or a measured volume of melted butter; those instructions should not be assumed identical."
      },
      {
        "q": "What is the easiest way to measure butter?",
        "a": "Use the package’s tablespoon or cup markings when available, or weigh it on a kitchen scale. A scale is especially helpful when the recipe gives grams."
      }
    ],
    "related": [
      "milk",
      "all-purpose-flour",
      "honey"
    ]
  },
  {
    "slug": "honey",
    "name": "Honey",
    "nameKo": "꿀",
    "category": "sweeteners",
    "categoryKo": "감미료",
    "gPerCup": 336,
    "method": "level",
    "methodKo": "윗면을 평평하게",
    "aliases": [
      "pure honey"
    ],
    "note": "Honey is much denser than water, so a cup weighs substantially more than a cup of water. Density varies with temperature and water content. Lightly coat the measuring cup to help honey release, and weigh it when precision matters. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "꿀은 물보다 밀도가 높아 같은 부피라도 무게가 더 나갑니다. 계량컵에 얇게 오일을 바르면 꿀을 덜 남기고 옮길 수 있습니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      313,
      367
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of honey?",
        "a": "CupToGram’s reference is about 336 g per US cup. Honey is denser than water, so it weighs substantially more than the same volume of water."
      },
      {
        "q": "How can I stop honey sticking to the measuring cup?",
        "a": "A lightly coated measuring cup or spoon can help honey release. For a repeatable amount, weighing the honey is often easier than judging the volume after it sticks to the utensil."
      },
      {
        "q": "Can I use the honey conversion for maple syrup?",
        "a": "Not automatically. Honey and maple syrup have different densities and product characteristics. Use the matching ingredient page and check its verification status."
      }
    ],
    "related": [
      "granulated-sugar",
      "milk",
      "all-purpose-flour"
    ]
  },
  {
    "slug": "milk",
    "name": "Milk",
    "nameKo": "우유",
    "category": "dairy",
    "categoryKo": "유제품",
    "gPerCup": 227,
    "method": "liquid measuring cup",
    "methodKo": "액체 계량컵 사용",
    "aliases": [
      "whole milk"
    ],
    "note": "Milk weighs slightly more than the same volume of water because it contains dissolved sugars, proteins, fat, and minerals. Use a liquid measuring jug on a level surface and read the line at eye level. Fat content and product formulation can cause small differences. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "우유는 액체 계량컵을 평평한 곳에 놓고 눈높이에서 눈금을 읽어 측정하세요. 지방 함량과 제품 구성에 따라 무게가 조금씩 달라질 수 있습니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      225,
      265
    ],
    "faq": [
      {
        "q": "How many grams are in a US cup of milk?",
        "a": "The reference is about 227 g per US cup. The exact mass can vary slightly with fat content and product formulation."
      },
      {
        "q": "Should milk be measured in a dry or liquid cup?",
        "a": "Use a liquid measuring jug on a level surface and read the line at eye level. For the most repeatable gram amount, weigh the milk if your recipe provides a weight."
      },
      {
        "q": "Is 1 ml of milk exactly 1 gram?",
        "a": "Not exactly. Milliliters measure volume and grams measure mass; milk is slightly different from water and can vary by formulation."
      }
    ],
    "related": [
      "butter",
      "honey",
      "all-purpose-flour"
    ]
  },
  {
    "slug": "cocoa-powder",
    "name": "Cocoa Powder",
    "nameKo": "코코아 파우더",
    "category": "baking",
    "categoryKo": "베이킹 재료",
    "gPerCup": 84,
    "method": "spooned and leveled",
    "methodKo": "가볍게 떠서 윗면을 평평하게",
    "aliases": [
      "unsweetened cocoa"
    ],
    "note": "Cocoa powder is light and can compact during storage. Fluff it, spoon it into the measuring cup, and level the surface rather than dipping the cup into the container. Natural and Dutch-process cocoa may differ, so use recipe-specific values when available. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "코코아 파우더는 보관 중 눌릴 수 있으므로 가볍게 풀어준 뒤 숟가락으로 담고 윗면을 평평하게 정리하세요.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      78,
      92
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of cocoa powder?",
        "a": "The reference shown is about 84 g per US cup when spooned and leveled. Cocoa powder can settle or compact, so the method matters."
      },
      {
        "q": "Should cocoa powder be packed into the cup?",
        "a": "Generally, spoon it gently into a dry measuring cup and level it unless your recipe specifies another method. Avoid pressing it down."
      },
      {
        "q": "Can cocoa powder be measured like flour?",
        "a": "The same spoon-and-level approach can help, but cocoa powder has its own reference weight. Do not use the flour conversion factor for cocoa."
      }
    ],
    "related": [
      "all-purpose-flour",
      "powdered-sugar",
      "granulated-sugar"
    ]
  },
  {
    "slug": "rolled-oats",
    "name": "Rolled Oats",
    "nameKo": "귀리 플레이크",
    "category": "grains",
    "categoryKo": "곡류",
    "gPerCup": 89,
    "method": "level",
    "methodKo": "윗면을 평평하게",
    "aliases": [
      "old-fashioned oats"
    ],
    "note": "Rolled oats contain air spaces between flakes, so cup weight depends on flake size and how the cup is filled. Pour them in loosely and level the top without shaking or pressing them down. Quick oats and steel-cut oats should not automatically use this value. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "귀리 플레이크는 컵에 느슨하게 담고 흔들거나 누르지 않은 상태에서 윗면을 정리하세요. 퀵오트나 스틸컷 오트는 같은 무게를 적용하면 안 됩니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      83,
      97
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of rolled oats?",
        "a": "The reference is about 89 g per US cup for old-fashioned or rolled oats. Oat shape, brand, and whether the cup is shaken or compressed can affect the result."
      },
      {
        "q": "Should rolled oats be pressed into the cup?",
        "a": "Usually no. Add them to the cup without deliberately compressing them, then level the top. Weighing is more repeatable for baking."
      },
      {
        "q": "Can I use this value for oat flour or cooked oats?",
        "a": "No. Ground oat flour and cooked oats have different volume-to-weight relationships. Match the ingredient form in the recipe."
      }
    ],
    "related": [
      "white-rice",
      "all-purpose-flour",
      "granulated-sugar"
    ]
  },
  {
    "slug": "white-rice",
    "name": "White Rice (Uncooked)",
    "nameKo": "백미(생쌀)",
    "category": "grains",
    "categoryKo": "곡류",
    "gPerCup": 198,
    "method": "dry and leveled",
    "methodKo": "마른 상태로 담아 평평하게",
    "aliases": [
      "uncooked white rice"
    ],
    "note": "Measure uncooked white rice before adding water. The King Arthur Baking ingredient-weight chart lists 1/2 US cup of dry long-grain rice at 99 g, equivalent to about 198 g per US cup. Rice variety, grain length, and how it settles can affect the actual weight. Fill a dry cup and level the surface without pressing the grains. Do not use this value for cooked rice, which contains absorbed water.",
    "noteKo": "쌀은 물을 넣기 전 마른 상태로 계량하세요. 이 값은 생쌀 기준이며 밥을 지은 쌀에는 적용되지 않습니다.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      190,
      205
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of uncooked white rice?",
        "a": "CupToGram uses about 198 g per US cup as a reference estimate, calculated from the King Arthur Baking chart’s 99 g per 1/2 cup of dry long-grain rice. Other rice varieties may differ, so weigh the rice when precision matters."
      },
      {
        "q": "Does the conversion apply to cooked rice?",
        "a": "No. Cooking adds water and changes the weight and volume. This entry is for uncooked dry rice only; do not use it for cooked rice."
      },
      {
        "q": "How should I measure uncooked rice?",
        "a": "Use a dry US cup, fill it without pressing the grains, and level the surface. Check the rice type specified by your recipe; weighing the dry rice gives the most repeatable result."
      }
    ],
    "related": [
      "rolled-oats",
      "all-purpose-flour",
      "cornstarch"
    ]
  },
  {
    "slug": "cornstarch",
    "name": "Cornstarch",
    "nameKo": "옥수수 전분",
    "category": "baking",
    "categoryKo": "베이킹 재료",
    "gPerCup": 112,
    "method": "spooned and leveled",
    "methodKo": "가볍게 떠서 윗면을 평평하게",
    "aliases": [
      "corn starch",
      "US cornflour"
    ],
    "note": "Cornstarch is a fine powder that can compact in its container. Stir it gently, spoon it into a cup, and level it without pressing. In some regions cornflour means a different product, so confirm the package is pure corn starch. Reference weight checked against the King Arthur Baking ingredient weight chart; actual weight can still vary with product and measuring technique.",
    "noteKo": "옥수수 전분은 용기 안에서 눌릴 수 있으므로 가볍게 저어준 뒤 숟가락으로 담고 눌러 다지지 않은 상태에서 윗면을 정리하세요.",
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
    "range": [
      118,
      138
    ],
    "faq": [
      {
        "q": "How many grams are in a cup of cornstarch?",
        "a": "The reference is about 112 g per US cup when spooned and leveled. Fine starch can compact, so avoid scooping and pressing it into the cup."
      },
      {
        "q": "Is cornstarch the same as cornflour?",
        "a": "Terminology varies by country. In US usage, cornstarch is the fine starch used for thickening; in some other regions, 'cornflour' may mean a different milled corn product. Check the recipe and package."
      },
      {
        "q": "Can cornstarch be measured like all-purpose flour?",
        "a": "The spoon-and-level technique can help, but cornstarch has a different reference weight. Use the cornstarch conversion rather than the flour value."
      }
    ],
    "related": [
      "cocoa-powder",
      "all-purpose-flour",
      "powdered-sugar"
    ]
  }
];
