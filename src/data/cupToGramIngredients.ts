export type CupToGramIngredient = { slug:string; name:string; nameKo:string; category:string; categoryKo:string; gPerCup:number; method:string; methodKo:string; aliases:string[]; note:string; noteKo:string; sourceName:string; sourceUrl:string; sourceChecked:string };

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
    "noteKo": "밀가루를 먼저 가볍게 풀어준 뒤 계량컵에 숟가락으로 담고 윗면을 평평하게 정리하세요. 계량컵으로 봉지에서 바로 퍼내면 밀가루가 눌려 더 무거워질 수 있습니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "강력분은 빵과 피자 도우에 주로 사용합니다. 계량컵에 눌러 담지 말고 숟가락으로 옮겨 담은 뒤 윗면을 평평하게 정리하세요."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "마른 계량컵에 설탕을 담고 눌러 다지지 않은 상태에서 윗면을 평평하게 정리하세요. 설탕 결정 크기와 계량컵에 따라 실제 무게는 달라질 수 있습니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "갈색 설탕은 레시피에서 단단히 눌러 담으라고 지정하는 경우가 많습니다. 수분 함량과 누르는 정도에 따라 무게가 달라질 수 있습니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "슈가파우더는 체에 내리면 부피가 달라집니다. 레시피에서 체에 내리기 전인지 후인지 확인하고, 별도 지시가 없다면 가볍게 담아 윗면을 정리하세요."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "미국식 버터는 일반적으로 1컵이 약 227g이며 포장지에 큰술 단위 눈금이 표시된 경우가 많습니다. 녹인 버터인지 고체 버터인지 레시피의 지시를 확인하세요."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "꿀은 물보다 밀도가 높아 같은 부피라도 무게가 더 나갑니다. 계량컵에 얇게 오일을 바르면 꿀을 덜 남기고 옮길 수 있습니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "우유는 액체 계량컵을 평평한 곳에 놓고 눈높이에서 눈금을 읽어 측정하세요. 지방 함량과 제품 구성에 따라 무게가 조금씩 달라질 수 있습니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "코코아 파우더는 보관 중 눌릴 수 있으므로 가볍게 풀어준 뒤 숟가락으로 담고 윗면을 평평하게 정리하세요."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "귀리 플레이크는 컵에 느슨하게 담고 흔들거나 누르지 않은 상태에서 윗면을 정리하세요. 퀵오트나 스틸컷 오트는 같은 무게를 적용하면 안 됩니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "쌀은 물을 넣기 전 마른 상태로 계량하세요. 이 값은 생쌀 기준이며 밥을 지은 쌀에는 적용되지 않습니다."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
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
    "noteKo": "옥수수 전분은 용기 안에서 눌릴 수 있으므로 가볍게 저어준 뒤 숟가락으로 담고 눌러 다지지 않은 상태에서 윗면을 정리하세요."
    "sourceName": "King Arthur Baking Ingredient Weight Chart",
    "sourceUrl": "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
    "sourceChecked": "2026-10-18",
  }
];
