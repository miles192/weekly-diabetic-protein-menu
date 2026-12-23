/**
 * 7-Day High-Protein UK Menu (Freshness-Ordered Quick Lunches Edition) & Tesco Weekend Shopping List
 * Tailored for 1 person · 105–119g protein/day · Free of fish, shellfish, cheese & boiled eggs
 * Ordered for a weekend Tesco shop: shortest-lived herbs, veg & fresh meats Mon–Wed; frozen meats thawed Thu–Sun
 */

const MEAL_SLOTS = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    defaultTime: '08:00',
    windowLabel: '05:00 – 11:29',
    startHour: 5,
    startMinute: 0,
    endHour: 11,
    endMinute: 29
  },
  {
    id: 'lunch',
    label: 'Quick Lunch',
    defaultTime: '12:30',
    windowLabel: '11:30 – 14:59',
    startHour: 11,
    startMinute: 30,
    endHour: 14,
    endMinute: 59
  },
  {
    id: 'snack',
    label: 'Protein Snack',
    defaultTime: '16:00',
    windowLabel: '15:00 – 17:59',
    startHour: 15,
    startMinute: 0,
    endHour: 17,
    endMinute: 59
  },
  {
    id: 'dinner',
    label: 'Dinner',
    defaultTime: '19:00',
    windowLabel: '18:00 – 04:59',
    startHour: 18,
    startMinute: 0,
    endHour: 23,
    endMinute: 59
  }
];

const WEEKLY_MENU = [
  {
    id: 'monday',
    short: 'Mon',
    name: 'Monday',
    jsDay: 1,
    defrostReminder: null,
    meals: {
      breakfast: {
        title: 'Anda Bhurji on Dark Rye Toast',
        protein: 23,
        prepTime: '10 mins',
        servings: '1 person',
        summary: '3 eggs scrambled with onion, tomato, green chilli, turmeric & cumin on 1 slice seeded/dark rye toast.',
        ingredients: [
          '3 large eggs',
          '½ small onion, finely diced',
          '1 medium tomato, finely chopped',
          '½ fresh green chilli, finely sliced (optional)',
          '½ tsp ground turmeric',
          '½ tsp ground cumin',
          '1 slice seeded or dark rye bread (e.g. Burgen Soya & Linseed)',
          'Low-cal spray oil (or 1 tsp olive oil)',
          'Pinch of salt, black pepper & fresh coriander (optional)'
        ],
        steps: [
          'Crack the 3 eggs into a small bowl, add a pinch of salt and black pepper, and whisk lightly with a fork.',
          'Spray a non-stick frying pan with low-cal spray oil over medium heat. Add the diced onion and green chilli and sauté for 2–3 minutes until softened.',
          'Stir in the turmeric and ground cumin for 30 seconds until fragrant, then add the chopped tomato and cook for 2 minutes until softened.',
          'Pop your slice of seeded or dark rye bread into the toaster.',
          'Pour the whisked eggs into the pan. Let them sit for 20 seconds, then gently fold and stir continuously over medium-low heat for 2–3 minutes until softly scrambled and cooked through.',
          'Spoon the warm Anda Bhurji onto the rye toast, scatter over fresh coriander if using, and serve immediately.'
        ],
        tip: 'Paired with tonight\'s chicken curry so your fresh coriander and green chilli are used on Day 1 while crisp and fragrant.'
      },
      lunch: {
        title: '5-Min Chicken & Chickpea Bowl',
        protein: 38,
        prepTime: '5 mins',
        servings: '1 person',
        summary: '150g pre-cooked chicken breast slices, mixed leaves, cucumber, cherry tomatoes, 3 tbsp chickpeas, lemon & olive oil.',
        ingredients: [
          '150g pre-cooked chicken breast slices (plain or roast)',
          '2 generous handfuls mixed salad leaves',
          '¼ cucumber, sliced into half-moons',
          '6–8 cherry tomatoes, halved',
          '3 tbsp tinned chickpeas, drained and rinsed',
          'Juice of ½ fresh lemon',
          '1 tsp extra-virgin olive oil',
          'Pinch of black pepper & dried oregano'
        ],
        steps: [
          'Place the mixed salad leaves in a large shallow bowl as the base.',
          'Top with the sliced cucumber, halved cherry tomatoes, and rinsed chickpeas.',
          'Arrange the 150g pre-cooked chicken breast slices over the salad (warm them in the microwave for 45 seconds first if you prefer them hot).',
          'Drizzle with the olive oil and squeeze over the fresh lemon juice. Finish with black pepper and a pinch of dried oregano, then toss lightly before eating.'
        ],
        tip: 'Drain and store the remaining tinned chickpeas in an airtight tub in the fridge for up to 3 days, or freeze in portions.'
      },
      snack: {
        title: 'Skyr & Berries',
        protein: 18,
        prepTime: '2 mins',
        servings: '1 person',
        summary: '200g plain Skyr or 0% Greek yogurt topped with fresh raspberries or mixed berries.',
        ingredients: [
          '200g plain Skyr or 0% fat Greek yogurt',
          '1 handful (60–80g) fresh raspberries or mixed berries'
        ],
        steps: [
          'Spoon 200g of plain Skyr or 0% Greek yogurt into a bowl.',
          'Top with the fresh berries and enjoy chilled.'
        ],
        tip: 'Eating fresh raspberries on Monday and Tuesday ensures they stay plump before softening.'
      },
      dinner: {
        title: 'Mild Chicken & Spinach Curry',
        protein: 38,
        prepTime: '22 mins',
        servings: '1 person',
        summary: 'Diced chicken breast simmered in chopped tomatoes, reduced-fat coconut milk, mild curry spices & spinach over cauliflower rice.',
        ingredients: [
          '200g chicken breast fillet, diced into bite-sized pieces',
          '½ medium onion, finely diced',
          '2 cloves garlic & 1 small piece fresh ginger, grated',
          '1½ tsp mild curry powder + ½ tsp garam masala + ½ tsp turmeric',
          '½ tin (200g) chopped tomatoes',
          '100ml reduced-fat coconut milk',
          '2 generous handfuls fresh spinach',
          '1 microwave pouch cauliflower rice (or ½ head grated cauliflower)',
          'Low-cal spray oil, salt, pepper & optional fresh coriander'
        ],
        steps: [
          'Heat a deep frying pan or saucepan over medium heat with low-cal spray oil. Sauté the diced onion for 4 minutes until soft.',
          'Add the grated garlic, ginger, mild curry powder, garam masala, and turmeric. Stir for 1 minute until aromatic.',
          'Add the diced chicken breast and toss for 3–4 minutes until sealed and coated in the spices.',
          'Pour in the chopped tomatoes and reduced-fat coconut milk. Bring to a gentle simmer, then cook uncovered for 10–12 minutes, stirring occasionally, until the chicken is cooked through and the sauce thickens.',
          'Meanwhile, microwave the cauliflower rice pouch according to pack instructions (usually 2 minutes)—or dry-fry grated fresh cauliflower in a pan for 4–5 minutes until tender.',
          'Stir the fresh spinach into the simmering curry for 1 minute until wilted. Taste and season with salt and pepper, then spoon over the hot cauliflower rice and top with fresh coriander if using.'
        ],
        tip: 'Uses the first raw chicken breast and finishes your fresh coriander on Day 1. Keep the remaining chicken fillet chilled for Wednesday\'s dinner.'
      }
    }
  },
  {
    id: 'tuesday',
    short: 'Tue',
    name: 'Tuesday',
    jsDay: 2,
    defrostReminder: null,
    meals: {
      breakfast: {
        title: 'Skyr & Berry Bowl',
        protein: 24,
        prepTime: '3 mins',
        servings: '1 person',
        summary: '200g plain Skyr, 1 tbsp ground flaxseed, cinnamon, fresh raspberries and 10 almonds.',
        ingredients: [
          '200g plain Skyr',
          '1 tbsp ground (milled) flaxseed',
          '½ tsp ground cinnamon',
          '1 handful (70g) fresh raspberries',
          '10 unsalted almonds, whole or roughly chopped'
        ],
        steps: [
          'Spoon the 200g plain Skyr into a breakfast bowl.',
          'Stir in the ground flaxseed and cinnamon until evenly swirled through the yogurt.',
          'Top with the fresh raspberries and scatter over the almonds for crunch.'
        ],
        tip: 'Finishes your fresh raspberries while they are still firm; Saturday\'s smoothie uses frozen berries.'
      },
      lunch: {
        title: 'Open-Faced Ham & Avocado Rye',
        protein: 26,
        prepTime: '5 mins',
        servings: '1 person',
        summary: '1 slice dark rye or Burgen bread, ½ mashed avocado, 4–5 slices thick-cut lean ham, mustard & cherry tomatoes.',
        ingredients: [
          '1 slice dark rye or Burgen Soya & Linseed bread',
          '½ ripe avocado (avocado #1)',
          '4–5 slices (~120–150g) thick-cut lean ham',
          '1 tsp wholegrain or English mustard',
          '6–8 cherry tomatoes, halved',
          'Squeeze of lemon juice & black pepper'
        ],
        steps: [
          'Toast the slice of dark rye or Burgen bread until crisp.',
          'Mash the ½ avocado in a small bowl with a squeeze of lemon juice and a pinch of black pepper.',
          'Spread the mashed avocado evenly over the warm toast, then dot lightly with wholegrain or English mustard.',
          'Fold the thick-cut lean ham slices on top and serve with the halved cherry tomatoes on the side.'
        ],
        tip: 'Keep the other half of avocado #1 with the stone in, brushed with lemon juice and wrapped tightly, for tomorrow\'s (Wednesday) turkey rye lunch.'
      },
      snack: {
        title: 'Cooked Poultry & Cucumber Sticks',
        protein: 18,
        prepTime: '2 mins',
        servings: '1 person',
        summary: 'Sliced cooked chicken or turkey breast paired with crisp cucumber sticks.',
        ingredients: [
          '80–90g sliced cooked chicken or turkey breast',
          '⅓ cucumber, cut into crunchy batons',
          'Optional: pinch of black pepper or light dip of mustard'
        ],
        steps: [
          'Slice the cucumber into finger-length sticks.',
          'Plate alongside the cooked chicken or turkey slices and season lightly with cracked black pepper.'
        ],
        tip: 'Uses up fresh pre-cooked poultry and cucumber early in the week while crisp.'
      },
      dinner: {
        title: 'Lean Beef Stir-Fry',
        protein: 38,
        prepTime: '18 mins',
        servings: '1 person',
        summary: '5% beef mince or rump strips with mangetout, peppers, pak choi, ginger, garlic & reduced-salt soy sauce.',
        ingredients: [
          '200–250g lean beef mince (5% fat) or trimmed rump steak strips',
          '80g mangetout, trimmed',
          '1 red or yellow pepper, thinly sliced',
          '1 head pak choi, leaves separated and stems sliced',
          '2 cloves garlic, finely grated or minced',
          '1 thumb-sized piece fresh ginger, finely grated',
          '1½ tbsp reduced-salt soy sauce',
          'Low-cal spray oil & pinch of black pepper'
        ],
        steps: [
          'Prep all vegetables first (slice the pepper, trim the mangetout, separate pak choi stems from leaves, and grate garlic and ginger) so the stir-fry moves quickly.',
          'Heat a wok or large frying pan over high heat and spray with oil. Add the lean beef mince (or rump strips) and sear for 4–5 minutes, breaking up mince with a wooden spoon until browned.',
          'Add the sliced pepper, mangetout, and white pak choi stems. Stir-fry over high heat for 3 minutes until tender-crisp.',
          'Add the grated garlic, ginger, and green pak choi leaves. Toss for 1 minute until fragrant and the leaves begin to wilt.',
          'Pour in the reduced-salt soy sauce (plus 1 tbsp water if needed to loosen), toss everything together for 30 seconds, and serve hot in a deep bowl.'
        ],
        tip: 'Beef mince, pak choi, and mangetout have the shortest fridge life—eating them on Tuesday avoids any waste or freezing.'
      }
    }
  },
  {
    id: 'wednesday',
    short: 'Wed',
    name: 'Wednesday',
    jsDay: 3,
    defrostReminder: {
      title: 'Defrost Tonight (Move to Fridge)',
      text: 'Move your frozen lean turkey mince (for Thu dinner & Fri breakfast) and 1 pack of sliced cooked turkey breast (for Thu lunch) to the fridge this evening to thaw overnight.'
    },
    meals: {
      breakfast: {
        title: 'Mushroom & Spinach Scramble',
        protein: 21,
        prepTime: '10 mins',
        servings: '1 person',
        summary: '3 eggs pan-scrambled with garlic mushrooms and wilted spinach.',
        ingredients: [
          '3 large eggs',
          '100g mushrooms, sliced',
          '1 clove garlic, finely chopped',
          '2 generous handfuls fresh spinach',
          'Low-cal spray oil (or 1 tsp olive oil)',
          'Salt & freshly cracked black pepper'
        ],
        steps: [
          'Whisk the 3 eggs in a small bowl with a pinch of salt and black pepper.',
          'Heat a non-stick frying pan over medium-high heat with low-cal spray oil. Sauté the sliced mushrooms for 4–5 minutes until browned and their moisture has evaporated.',
          'Add the garlic and cook for 30 seconds, then add the fresh spinach and toss for 1 minute until wilted.',
          'Lower the heat to medium-low, pour in the whisked eggs, and stir gently with a spatula for 2–3 minutes until softly set and folded through the mushrooms and spinach.',
          'Serve hot with an extra twist of black pepper.'
        ],
        tip: 'Uses your first punnet of mushrooms while fresh; store the second punnet in a paper bag in the fridge for Friday\'s stir-fry.'
      },
      lunch: {
        title: 'Open-Faced Turkey, Tomato & Avocado Rye',
        protein: 28,
        prepTime: '5 mins',
        servings: '1 person',
        summary: '1 slice toasted Burgen/rye bread, ½ avocado, 4–5 slices cooked turkey breast, sliced tomatoes & rocket.',
        ingredients: [
          '1 slice Burgen Soya & Linseed or dark rye bread',
          '½ ripe avocado (second half of avocado #1)',
          '4–5 slices (~120g) cooked turkey breast (fridge pack)',
          '1 medium tomato, sliced',
          '1 small handful rocket',
          'Squeeze of lemon juice & freshly cracked black pepper'
        ],
        steps: [
          'Toast the slice of Burgen or dark rye bread until crisp.',
          'Layer the mashed or sliced ½ avocado onto the toast with a squeeze of lemon juice and black pepper.',
          'Top with the sliced medium tomato, folded cooked turkey breast slices, and a tuft of peppery rocket.'
        ],
        tip: 'Finishes avocado #1 within 24 hours and uses your fresh cooked turkey pack and rocket by midweek.'
      },
      snack: {
        title: 'Skyr, Apple & Cinnamon',
        protein: 18,
        prepTime: '3 mins',
        servings: '1 person',
        summary: 'Plain Skyr with half a sliced apple or pear and a dusting of cinnamon.',
        ingredients: [
          '200g plain Skyr',
          '½ crisp apple or ripe pear, thinly sliced',
          '½ tsp ground cinnamon'
        ],
        steps: [
          'Spoon the 200g plain Skyr into a bowl.',
          'Arrange the thinly sliced apple or pear on top and dust generously with ground cinnamon.'
        ],
        tip: 'Keep the other half of the apple sealed with a brush of lemon juice or enjoy it as an extra fruit snack.'
      },
      dinner: {
        title: 'Lemon & Herb Chicken Breast',
        protein: 38,
        prepTime: '20 mins',
        servings: '1 person',
        summary: 'Grilled chicken breast with steamed tenderstem broccoli and a small portion of crushed new potatoes.',
        ingredients: [
          '1 large chicken breast fillet (~200–220g)',
          '120g small new potatoes, halved',
          '100g tenderstem broccoli',
          'Juice & zest of ½ lemon',
          '1 tsp dried oregano',
          '1 tsp extra-virgin olive oil (or low-cal spray oil)',
          'Salt & freshly cracked black pepper'
        ],
        steps: [
          'Place the halved new potatoes in a saucepan of lightly salted boiling water and simmer for 12–14 minutes until fork-tender.',
          'Meanwhile, flatten the thicker part of the chicken breast slightly with the palm of your hand so it cooks evenly. Rub with lemon zest, dried oregano, salt, pepper, and a spritz of oil.',
          'Heat a griddle pan, frying pan, or grill to medium-high. Cook the chicken breast for 5–6 minutes per side until golden and cooked through with no pink remaining (75°C internal). Rest on a warm plate for 2 minutes.',
          'During the last 4 minutes of the potatoes boiling, place the tenderstem broccoli in a steamer basket over the pan (or microwave in a covered bowl with 1 tbsp water for 2–3 minutes) until bright green and tender-crisp.',
          'Drain the potatoes, return to the warm pan, lightly crush with the back of a fork, and drizzle with 1 tsp olive oil and a squeeze of lemon juice.',
          'Serve the rested chicken breast alongside the crushed new potatoes and tenderstem broccoli with an extra squeeze of lemon.'
        ],
        tip: 'Finishes your fresh raw chicken fillet pack within 3 days of the weekend shop—no freezing needed for raw chicken.'
      }
    }
  },
  {
    id: 'thursday',
    short: 'Thu',
    name: 'Thursday',
    jsDay: 4,
    defrostReminder: {
      title: 'Defrost Tonight (Move to Fridge)',
      text: 'Move your frozen pork tenderloin fillet (for Fri & Sat dinners) and 2–3 frozen packs of pre-cooked chicken (for Fri–Sun lunches) to the fridge this evening to thaw overnight.'
    },
    meals: {
      breakfast: {
        title: 'Protein Oats',
        protein: 30,
        prepTime: '7 mins',
        servings: '1 person',
        summary: '40g rolled oats cooked with milk/water, 1 scoop vanilla or unflavoured protein powder and 1 tbsp chia seeds.',
        ingredients: [
          '40g rolled porridge oats',
          '200ml unsweetened almond milk (or semi-skimmed milk / water)',
          '1 scoop (25–30g) vanilla or unflavoured whey/plant protein powder',
          '1 tbsp chia seeds',
          'Optional: pinch of cinnamon'
        ],
        steps: [
          'Combine the rolled oats, chia seeds, and milk/water in a small saucepan (or microwave-safe bowl).',
          'Cook on the hob over medium heat for 4–5 minutes, stirring frequently (or microwave for 2–2½ minutes, stirring halfway), until creamy.',
          'Remove from the heat and let the porridge cool for 1 minute—this prevents the protein powder from clumping.',
          'Stir in the scoop of protein powder thoroughly, adding a splash more milk if you prefer a looser consistency. Dust with cinnamon if liked and serve.'
        ],
        tip: 'Always stir protein powder in off the heat after a 60-second pause so it blends smoothly.'
      },
      lunch: {
        title: 'Upgraded Turkey & Lentil Soup',
        protein: 36,
        prepTime: '5 mins',
        servings: '1 person',
        summary: 'Low-sugar lentil or chicken soup microwaved with 130g thawed sliced cooked turkey breast and a handful of spinach.',
        ingredients: [
          '1 carton or tin (300–400g) low-sugar lentil or chicken soup',
          '130g sliced cooked turkey breast (thawed overnight), roughly torn',
          '1 large handful fresh spinach',
          'Freshly ground black pepper'
        ],
        steps: [
          'Pour the low-sugar lentil or chicken soup into a deep microwave-safe bowl.',
          'Stir in the torn cooked turkey breast slices so they are submerged in the soup.',
          'Cover loosely and microwave on high for 2–3 minutes, stirring halfway through, until piping hot.',
          'Immediately stir the fresh spinach into the hot soup—the residual heat will wilt it in 30 seconds. Finish with black pepper and serve.'
        ],
        tip: 'Uses the second pack of cooked turkey breast that you moved to the fridge last night.'
      },
      snack: {
        title: 'Hummus, Veg Batons & Edamame',
        protein: 12,
        prepTime: '3 mins',
        servings: '1 person',
        summary: '2 tbsp hummus with carrot & pepper batons plus a handful of roasted edamame.',
        ingredients: [
          '2 tbsp hummus',
          '1 medium carrot, peeled and cut into batons',
          '½ red or yellow pepper, sliced into strips',
          '1 handful (~25–30g) lightly salted roasted edamame beans'
        ],
        steps: [
          'Spoon 2 tablespoons of hummus into a small dip bowl.',
          'Arrange the carrot batons and pepper strips alongside for dipping, with the crunchy roasted edamame on the side.'
        ],
        tip: 'Keep the hummus sealed in the fridge until Thursday so it stays fresh; carrots and peppers last well all week.'
      },
      dinner: {
        title: 'Turkey Mince & Courgette Stir-Fry',
        protein: 38,
        prepTime: '18 mins',
        servings: '1 person',
        summary: 'Thawed lean turkey mince cooked with courgette ribbons, red pepper, edamame beans, garlic, ginger & soy sauce.',
        ingredients: [
          '200g lean turkey mince (2–5% fat, thawed overnight)',
          '1 medium courgette, shaved into ribbons with a veg peeler (or half-moons)',
          '1 red pepper, thinly sliced',
          '60g frozen shelled edamame beans',
          '2 cloves garlic, minced',
          '1 thumb-sized piece fresh ginger, finely grated',
          '1½ tbsp reduced-salt soy sauce',
          'Low-cal spray oil & black pepper'
        ],
        steps: [
          'Use a vegetable peeler to shave the courgette into long ribbons (stopping at the seedy core). Slice the red pepper and mince the garlic and ginger.',
          'Heat a large frying pan or wok over medium-high heat with low-cal spray oil. Add 200g of the thawed turkey mince and cook for 5–6 minutes, breaking it up until cooked through and lightly browned.',
          'Add the sliced red pepper, frozen edamame beans, garlic, and ginger. Stir-fry for 3 minutes until the pepper softens and the edamame are heated through.',
          'Toss in the courgette ribbons and reduced-salt soy sauce. Cook for just 1–2 minutes until the courgette ribbons are tender but still vibrant and not soggy.',
          'Season with black pepper and serve immediately.'
        ],
        tip: 'Keep the remaining 120g of thawed turkey mince covered in the fridge for tomorrow morning\'s (Friday) Spiced Turkey & Egg Hash.'
      }
    }
  },
  {
    id: 'friday',
    short: 'Fri',
    name: 'Friday',
    jsDay: 5,
    defrostReminder: null,
    meals: {
      breakfast: {
        title: 'Spiced Turkey & Egg Hash',
        protein: 32,
        prepTime: '14 mins',
        servings: '1 person',
        summary: '120g lean turkey mince fried with diced peppers, onions & smoked paprika, topped with a pan-scrambled egg.',
        ingredients: [
          '120g lean turkey mince (remaining half of Thursday\'s thawed pack)',
          '½ red or yellow pepper, finely diced',
          '½ small onion, finely diced',
          '1 tsp smoked paprika',
          '1 large egg',
          'Low-cal spray oil',
          'Salt & black pepper'
        ],
        steps: [
          'Heat a non-stick frying pan over medium-high heat with low-cal spray oil. Add the diced onion and pepper and sauté for 3–4 minutes until softened.',
          'Add the 120g lean turkey mince and smoked paprika. Fry for 5–6 minutes, breaking the mince up with a spatula until browned and fully cooked through. Season with salt and black pepper.',
          'Push the spiced turkey hash to one side of the pan and lower the heat to medium-low.',
          'Crack the egg into the clear side of the pan (or whisk it in a mug first), scramble gently for 1–2 minutes until just set, then pile the turkey hash into a warm bowl and top with the scrambled egg.'
        ],
        tip: 'Uses up the rest of Thursday\'s thawed turkey mince within 24 hours—safe, fresh, and zero waste.'
      },
      lunch: {
        title: 'Spiced Chicken Fajita Plate',
        protein: 36,
        prepTime: '10 mins',
        servings: '1 person',
        summary: '150g thawed pre-cooked chicken strips pan-tossed with sliced pepper, onion & smoked paprika/cumin, topped with salsa & ½ avocado.',
        ingredients: [
          '150g pre-cooked chicken breast strips (thawed overnight)',
          '1 red or yellow pepper, thinly sliced',
          '½ medium onion (or red onion), thinly sliced',
          '1 tsp smoked paprika',
          '½ tsp ground cumin',
          '2–3 tbsp tomato salsa',
          '½ ripe avocado (avocado #2, bought firm on the weekend)',
          'Low-cal spray oil & squeeze of lemon/lime'
        ],
        steps: [
          'Heat a frying pan over medium-high heat with a light spritz of spray oil. Add the sliced pepper and onion and fry for 4–5 minutes until softened and lightly charred at the edges.',
          'Add the 150g pre-cooked chicken strips, smoked paprika, and ground cumin. Toss over medium heat for 2–3 minutes with a splash of water (1 tbsp) so the spices coat the chicken evenly and everything is piping hot.',
          'Transfer to a plate and top with spoonfuls of tomato salsa and the sliced ½ avocado.',
          'Finish with a squeeze of lemon if liked and serve immediately.'
        ],
        tip: 'Pick 1 firm/unripe avocado at the weekend so avocado #2 ripens right on cue for Friday\'s fajita plate.'
      },
      snack: {
        title: 'Plain Kefir or Skyr Pot',
        protein: 15,
        prepTime: '1 min',
        servings: '1 person',
        summary: '200ml plain kefir or a plain Skyr pot for gut-friendly afternoon protein.',
        ingredients: [
          '200ml plain kefir (or 150–170g plain Skyr pot)'
        ],
        steps: [
          'Shake the kefir bottle gently, pour 200ml into a chilled glass (or grab a Skyr pot), and enjoy.'
        ],
        tip: 'Sealed kefir and Skyr have long chilled shelf lives, making them ideal for later in the week.'
      },
      dinner: {
        title: 'Lean Pork & Veg Stir-Fry',
        protein: 35,
        prepTime: '16 mins',
        servings: '1 person',
        summary: 'Thinly sliced thawed pork tenderloin tossed with mushrooms, broccoli, garlic & reduced-salt soy sauce.',
        ingredients: [
          '200g pork tenderloin fillet (first half of thawed pack), thinly sliced across the grain',
          '120g broccoli or tenderstem broccoli, cut into bite-sized florets',
          '100g mushrooms, sliced (2nd punnet)',
          '2 cloves garlic, finely minced',
          '1½ tbsp reduced-salt soy sauce',
          'Low-cal spray oil & pinch of black pepper',
          'Optional: 1 tbsp water to help steam the broccoli'
        ],
        steps: [
          'Thinly slice the pork tenderloin across the grain so it cooks quickly and stays tender. Cut the broccoli into small florets and slice the mushrooms.',
          'Heat a wok or large frying pan over high heat with low-cal spray oil. Sear the sliced pork for 3–4 minutes until browned and cooked through, then briefly transfer to a plate.',
          'Add the broccoli florets and mushrooms to the hot pan with 1 tbsp water and stir-fry for 4 minutes until the broccoli is tender-crisp and the mushrooms are golden.',
          'Add the minced garlic and return the pork (plus any resting juices) to the pan. Pour in the reduced-salt soy sauce and toss over high heat for 1 minute until everything is coated and glossy.',
          'Finish with freshly cracked black pepper and serve hot.'
        ],
        tip: 'Uses the first half of your thawed pork tenderloin and finishes your mushrooms by Day 5. Keep the second half of the pork chilled for Saturday\'s dinner.'
      }
    }
  },
  {
    id: 'saturday',
    short: 'Sat',
    name: 'Saturday',
    jsDay: 6,
    defrostReminder: {
      title: 'Defrost Tonight (Move to Fridge)',
      text: 'Move your frozen lean sirloin or fillet steak (for Sunday dinner) from the freezer to the fridge this evening to thaw overnight.'
    },
    meals: {
      breakfast: {
        title: 'Berry Protein Smoothie',
        protein: 32,
        prepTime: '3 mins',
        servings: '1 person',
        summary: '1 scoop protein powder, 150ml unsweetened almond milk, 100g Skyr, frozen berries & 1 tbsp milled flax.',
        ingredients: [
          '1 scoop (25–30g) vanilla or unflavoured protein powder',
          '150ml unsweetened almond milk (plus a splash of cold water if needed)',
          '100g plain Skyr',
          '80–100g frozen mixed berries or raspberries',
          '1 tbsp milled (ground) flaxseed'
        ],
        steps: [
          'Pour the 150ml unsweetened almond milk into your blender first so the powders don\'t stick to the blades.',
          'Add the plain Skyr, protein powder, frozen berries, and milled flaxseed.',
          'Blend on high for 30–45 seconds until thick, cold, and completely smooth. Add a splash of cold water if you prefer it thinner, then pour into a tall glass.'
        ],
        tip: 'Uses frozen berries from the freezer—no need to keep fresh berries all the way to Saturday.'
      },
      lunch: {
        title: 'Microwave Puy Lentil & Chicken Bowl',
        protein: 38,
        prepTime: '7 mins',
        servings: '1 person',
        summary: '1 pouch cooked puy lentils (90 sec), 150g thawed pre-cooked chicken slices, handful of spinach & balsamic drizzle.',
        ingredients: [
          '1 microwave pouch (250g) cooked puy lentils',
          '150g pre-cooked chicken breast slices (thawed from Thu evening)',
          '1 large handful fresh spinach (from unopened 2nd/3rd bag)',
          '1 tbsp balsamic vinegar',
          '1 tsp extra-virgin olive oil (optional)',
          'Freshly cracked black pepper'
        ],
        steps: [
          'Squeeze the pouch of cooked puy lentils to loosen the grains, tear a 2cm vent at the top, and microwave for 90 seconds (or per pack instructions).',
          'Place the fresh spinach in the bottom of a bowl and tip the hot puy lentils straight on top so the heat gently wilts the leaves.',
          'Arrange the 150g pre-cooked chicken slices on top (or warm them with the lentils for 30 seconds).',
          'Drizzle with balsamic vinegar (and optional olive oil), season with black pepper, and toss lightly to combine.'
        ],
        tip: 'Puy lentils are cupboard-stable and pair with your thawed pre-cooked chicken for an effortless weekend lunch.'
      },
      snack: {
        title: 'Unsalted Almonds or Pumpkin Seeds',
        protein: 7,
        prepTime: '1 min',
        servings: '1 person',
        summary: 'A small handful (25g) of unsalted almonds or pumpkin seeds.',
        ingredients: [
          '25g unsalted almonds or pumpkin seeds (approx. 1 small handful / 20 almonds)'
        ],
        steps: [
          'Measure out a 25g handful into a small ramekin or snack pot and enjoy.'
        ],
        tip: 'Cupboard-stable snack—great for Saturday when you\'re out doing your next Tesco shop.'
      },
      dinner: {
        title: 'Pork Tenderloin & Greens',
        protein: 42,
        prepTime: '25 mins',
        servings: '1 person',
        summary: 'Seared pork fillet medallions with roasted cauliflower, green beans & light mustard-stock jus.',
        ingredients: [
          '200g pork tenderloin fillet (second half of Thu-thawed pack), sliced into 2cm medallions',
          '180g cauliflower florets (half a small head)',
          '100g green beans, trimmed',
          '1 tsp wholegrain or English mustard',
          '80ml light chicken or vegetable stock (or hot water + pinch of stock)',
          'Low-cal spray oil or 1 tsp olive oil',
          'Salt, black pepper & pinch of dried oregano'
        ],
        steps: [
          'Preheat the oven to 200°C fan (220°C / Gas 7) or air fryer to 190°C. Toss the cauliflower florets with spray oil, oregano, salt, and pepper, and roast for 18–20 minutes (12–14 mins in an air fryer) until golden at the edges.',
          'Season the pork tenderloin medallions with salt and black pepper. Heat a frying pan over medium-high heat with a light spritz of oil.',
          'Sear the pork medallions for 3 minutes per side until golden and cooked through (no pink juices). Transfer to a warm plate and cover loosely to rest for 3 minutes.',
          'Meanwhile, steam or boil the trimmed green beans for 4 minutes until tender-crisp, then drain.',
          'In the same frying pan over low heat, pour in the 80ml stock and whisk in the 1 tsp mustard, scraping up the savoury browned bits from the pan. Simmer for 1–2 minutes until slightly reduced into a glossy light jus.',
          'Plate the rested pork medallions with the roasted cauliflower and green beans, and spoon the warm mustard-stock jus over the pork.'
        ],
        tip: 'Finishes your thawed pork tenderloin within 48 hours, paired with hardy veg (cauliflower & green beans) that stay crisp all week.'
      }
    }
  },
  {
    id: 'sunday',
    short: 'Sun',
    name: 'Sunday',
    jsDay: 0,
    defrostReminder: null,
    meals: {
      breakfast: {
        title: 'High-Protein Yogurt & Nut Bowl',
        protein: 25,
        prepTime: '3 mins',
        servings: '1 person',
        summary: '200g 0% Greek yogurt, 1 tbsp peanut butter, 1 tbsp chia seeds and half a sliced apple.',
        ingredients: [
          '200g 0% fat Greek yogurt (or plain Skyr)',
          '1 tbsp smooth or crunchy peanut butter (no added sugar/palm oil)',
          '1 tbsp chia seeds',
          '½ crisp apple, thinly sliced',
          'Optional: pinch of cinnamon'
        ],
        steps: [
          'Spoon the 200g 0% Greek yogurt into a bowl.',
          'Swirl through the peanut butter and sprinkle over the chia seeds.',
          'Top with the sliced apple (and an optional pinch of cinnamon) and serve.'
        ],
        tip: 'Apples, yogurt, peanut butter, and chia seeds all keep effortlessly through to Sunday.'
      },
      lunch: {
        title: 'Upgraded Chicken & Vegetable Soup',
        protein: 36,
        prepTime: '5 mins',
        servings: '1 person',
        summary: 'Low-sugar chicken soup microwaved with 130g pre-cooked chicken strips & a pinch of black pepper.',
        ingredients: [
          '1 carton or tin (300–400g) low-sugar chicken & vegetable soup',
          '130g pre-cooked chicken breast strips (final thawed pack)',
          'Generous pinch of freshly cracked black pepper',
          'Optional: small handful of fresh spinach'
        ],
        steps: [
          'Pour the chicken soup into a deep microwave-safe bowl and stir in the 130g pre-cooked chicken strips.',
          'Cover loosely and microwave on high for 2–3 minutes, stirring halfway, until piping hot.',
          'Stir in optional spinach to wilt, finish with freshly cracked black pepper, and serve.'
        ],
        tip: 'Finishes your last thawed pre-cooked chicken pack with a cupboard soup—zero salad waste on Day 7.'
      },
      snack: {
        title: 'Roasted Edamame or Broad Beans',
        protein: 12,
        prepTime: '1 min',
        servings: '1 person',
        summary: 'A handful of lightly salted roasted edamame or broad beans.',
        ingredients: [
          '1 handful (~25–30g) lightly salted roasted edamame or broad beans'
        ],
        steps: [
          'Pour a 25–30g handful into a small bowl and enjoy as a savoury crunchy snack.'
        ],
        tip: 'Look in Tesco\'s Free From, Healthier Snacking, or Nut aisles for roasted edamame / fava bean snack packs.'
      },
      dinner: {
        title: 'Lean Steak & Salad',
        protein: 42,
        prepTime: '15 mins',
        servings: '1 person',
        summary: 'Grilled sirloin or fillet steak (thawed overnight, trimmed of fat) with rocket, blistered cherry tomatoes & garlic green beans.',
        ingredients: [
          '1 lean sirloin or fillet steak (~180–200g, thawed overnight), visible fat trimmed',
          '2 generous handfuls fresh rocket (keep 2nd bag unopened until Sunday)',
          '100g cherry tomatoes, kept whole',
          '100g green beans, trimmed',
          '1 clove garlic, thinly sliced',
          '1 tsp extra-virgin olive oil (plus spray oil)',
          'Squeeze of lemon or splash of balsamic vinegar',
          'Sea salt & coarsely cracked black pepper'
        ],
        steps: [
          'Take the thawed steak out of the fridge 15 minutes before cooking, pat dry with kitchen paper, trim excess fat, and season generously on both sides with salt and black pepper.',
          'Steam or boil the green beans for 3–4 minutes until bright green and tender-crisp, then drain.',
          'Heat a heavy griddle or frying pan over high heat until smoking hot. Spritz lightly with oil and sear the steak for 2½–3 minutes per side for medium-rare (or 4 minutes per side for medium). Transfer to a warm board and rest for 5 minutes.',
          'In the same pan over medium heat, toss the whole cherry tomatoes, drained green beans, and sliced garlic for 2 minutes until the tomatoes blister and the garlic smells fragrant.',
          'Pile the rocket onto a plate, dress with 1 tsp olive oil and a splash of balsamic or lemon, add the garlic green beans and blistered tomatoes, and slice the rested steak neatly on top.'
        ],
        tip: 'Resting the steak for a full 5 minutes keeps the juices inside. If you shop on Saturday, you can also pick up fresh rocket for Sunday!'
      }
    }
  }
];

/**
 * Tesco UK Weekend Shopping List
 * Organized in typical Tesco supermarket walking order (Produce -> Bakery -> Deli -> Fresh Meat -> Dairy -> Cupboard -> Frozen)
 * Includes explicit (Freeze till {day}) notes for items stored in the freezer until needed
 */
const TESCO_SHOPPING_AISLES = [
  {
    id: 'produce',
    aisleNum: 'Aisle 1',
    name: 'Fresh Fruit & Veg',
    items: [
      { id: 'mixed-leaves', name: 'Mixed salad leaves & rocket', qty: '2–3 bags', meals: 'Mon lunch, Wed lunch & Sun dinner (keep last bag sealed)' },
      { id: 'cucumber', name: 'Cucumber', qty: '1–2', meals: 'Mon lunch & Tue snack' },
      { id: 'cherry-tomatoes', name: 'Cherry tomatoes', qty: '2 punnets', meals: 'Mon & Tue lunches, Sun dinner' },
      { id: 'medium-tomatoes', name: 'Medium tomatoes', qty: '2–3', meals: 'Mon breakfast (Anda Bhurji) & Wed lunch' },
      { id: 'peppers', name: 'Peppers (red / yellow)', qty: '5', meals: 'Tue & Thu dinners, Thu snack, Fri breakfast & lunch' },
      { id: 'courgettes', name: 'Courgettes', qty: '2', meals: 'Thu dinner' },
      { id: 'broccoli', name: 'Broccoli / tenderstem broccoli', qty: '2–3 packs', meals: 'Wed & Fri dinners' },
      { id: 'green-beans', name: 'Green beans or mangetout', qty: '2 packs', meals: 'Tue (mangetout), Sat & Sun (green beans) dinners' },
      { id: 'pak-choi', name: 'Pak choi', qty: '1 pack', meals: 'Tue dinner (eat early while crisp)' },
      { id: 'spinach', name: 'Fresh spinach', qty: '2–3 bags', meals: 'Mon curry, Wed scramble, Thu & Sat lunches (keep last bag sealed)' },
      { id: 'cauliflower', name: 'Cauliflower (or 2 pouches cauliflower rice)', qty: '1 head / 2 pouches', meals: 'Mon curry & Sat dinner' },
      { id: 'mushrooms', name: 'Mushrooms', qty: '2 punnets', meals: 'Wed breakfast & Fri dinner (store 2nd punnet in paper bag)' },
      { id: 'onions', name: 'Onions & red onions', qty: '1 bag (4–5 mixed)', meals: 'Mon breakfast & curry, Fri breakfast & lunch' },
      { id: 'garlic-ginger', name: 'Garlic bulb & fresh ginger root', qty: '1 each', meals: 'Mon curry, Tue/Thu/Fri stir-fries, Wed scramble, Sun steak' },
      { id: 'avocados', name: 'Avocados (1 ripe + 1 firm)', qty: '2', meals: 'Ripe for Tue–Wed lunches; firm for Fri fajita lunch' },
      { id: 'lemons', name: 'Lemons', qty: '2–3', meals: 'Mon lunch, Wed dinner & dressings' },
      { id: 'new-potatoes', name: 'Small new potatoes', qty: '1 small bag', meals: 'Wed dinner' },
      { id: 'carrots', name: 'Carrots', qty: '1 small bag', meals: 'Thu hummus snack' },
      { id: 'berries', name: 'Fresh raspberries (for Mon–Tue)', qty: '1–2 packs', meals: 'Mon snack & Tue breakfast (use frozen for Sat smoothie)' },
      { id: 'apples-pears', name: 'Apples or pears', qty: '3–4', meals: 'Wed snack & Sun breakfast' },
      { id: 'chilli-coriander', name: 'Fresh green chilli & coriander', qty: '1 small pack each', meals: 'Mon breakfast & Mon curry (used fresh on Day 1)', optional: true }
    ]
  },
  {
    id: 'bakery',
    aisleNum: 'Aisle 2',
    name: 'Bakery',
    items: [
      { id: 'rye-bread', name: 'Burgen Soya & Linseed or dark rye bread', qty: '1 loaf', meals: 'Mon breakfast, Tue & Wed lunches', freezeNote: 'Freeze half till next week (or toast from frozen)' }
    ]
  },
  {
    id: 'deli',
    aisleNum: 'Aisle 3',
    name: 'Chilled Deli & Cooked Meats',
    items: [
      { id: 'cooked-chicken', name: 'Pre-cooked chicken breast slices/strips (plain or roast)', qty: '4–5 packs (~600–700g)', meals: 'Keep 2 packs chilled for Mon–Tue; Fri–Sun lunches', freezeNote: 'Freeze 2–3 packs till Thu' },
      { id: 'cooked-turkey', name: 'Sliced cooked turkey breast', qty: '2 packs (~250–300g)', meals: 'Keep 1 pack chilled for Wed lunch; Thu lunch', freezeNote: 'Freeze 1 pack till Wed' },
      { id: 'lean-ham', name: 'Thick-cut lean ham', qty: '1 pack (~150g)', meals: 'Tue lunch (eat fresh early in week)' },
      { id: 'hummus', name: 'Hummus', qty: '1 small pot', meals: 'Thu snack (keep sealed till Thu)' }
    ]
  },
  {
    id: 'fresh-meat',
    aisleNum: 'Aisle 4',
    name: 'Fresh Meat & Poultry',
    items: [
      { id: 'raw-chicken', name: 'Chicken breast fillets', qty: '2–3 fillets (~450g)', meals: 'Mon curry & Wed dinner (no freezing needed)' },
      { id: 'beef-mince', name: 'Lean beef mince (5% fat) or rump steak strips', qty: '1 pack (250–300g)', meals: 'Tue dinner (eat fresh within 2 days)' },
      { id: 'turkey-mince', name: 'Lean turkey mince (2–5% fat)', qty: '1 pack (400–500g)', meals: 'Thu dinner & Fri breakfast', freezeNote: 'Freeze till Wed' },
      { id: 'pork-tenderloin', name: 'Pork tenderloin fillet', qty: '1–2 small fillets (~400–500g)', meals: 'Fri & Sat dinners', freezeNote: 'Freeze till Thu' },
      { id: 'lean-steak', name: 'Lean sirloin or fillet steak', qty: '1 steak (~180–200g)', meals: 'Sun dinner', freezeNote: 'Freeze till Sat', optional: true }
    ]
  },
  {
    id: 'dairy',
    aisleNum: 'Aisle 5',
    name: 'Dairy, Eggs & Chilled Drinks',
    items: [
      { id: 'eggs', name: 'Eggs (free-range)', qty: '1 dozen', meals: 'Mon, Wed & Fri breakfasts' },
      { id: 'skyr-yogurt', name: 'Plain Skyr or 0% fat Greek yogurt', qty: '2–3 large tubs (450–500g)', meals: 'Daily breakfasts & snacks' },
      { id: 'almond-milk', name: 'Unsweetened almond milk (or semi-skimmed)', qty: '1 litre', meals: 'Thu oats & Sat smoothie' },
      { id: 'kefir', name: 'Plain kefir', qty: '1 bottle', meals: 'Fri snack', optional: true }
    ]
  },
  {
    id: 'tinned-soups',
    aisleNum: 'Aisle 6',
    name: 'Soups, Tinned & World Foods',
    items: [
      { id: 'low-sugar-soup', name: 'Low-sugar lentil or chicken soup', qty: '2 cartons / tins', meals: 'Thu & Sun lunches' },
      { id: 'puy-lentils', name: 'Cooked puy lentils (microwave pouch)', qty: '1 pouch', meals: 'Sat lunch' },
      { id: 'chickpeas', name: 'Tinned chickpeas', qty: '1 tin', meals: 'Mon lunch' },
      { id: 'chopped-tomatoes', name: 'Tinned chopped tomatoes', qty: '1–2 tins', meals: 'Mon curry' },
      { id: 'coconut-milk', name: 'Reduced-fat coconut milk', qty: '1 tin', meals: 'Mon curry' },
      { id: 'tomato-salsa', name: 'Tomato salsa', qty: '1 jar', meals: 'Fri fajita lunch' }
    ]
  },
  {
    id: 'cereals-nuts',
    aisleNum: 'Aisle 7',
    name: 'Cereals, Nuts, Seeds & Health',
    items: [
      { id: 'rolled-oats', name: 'Rolled porridge oats', qty: '1 bag', meals: 'Thu breakfast' },
      { id: 'flax-chia', name: 'Ground flaxseed & chia seeds', qty: '1 small bag each', meals: 'Tue, Thu, Sat & Sun breakfasts' },
      { id: 'almonds-seeds', name: 'Unsalted almonds or pumpkin seeds', qty: '1 small bag', meals: 'Tue breakfast & Sat snack' },
      { id: 'peanut-butter', name: 'Peanut butter (no added sugar / palm oil)', qty: '1 jar', meals: 'Sun breakfast' },
      { id: 'roasted-edamame', name: 'Roasted edamame or broad bean snacks', qty: '1 bag / multipack', meals: 'Thu & Sun snacks' },
      { id: 'protein-powder', name: 'Whey or plant protein powder (vanilla/unflavoured)', qty: '1 tub', meals: 'Thu oats & Sat smoothie', optional: true }
    ]
  },
  {
    id: 'condiments-spices',
    aisleNum: 'Aisle 8',
    name: 'Condiments, Oils & Spices',
    items: [
      { id: 'condiments', name: 'Reduced-salt soy sauce, balsamic vinegar, wholegrain/English mustard', qty: 'Check cupboard', meals: 'Stir-fries, lunches & pork jus' },
      { id: 'oils', name: 'Extra-virgin olive oil & low-cal spray oil', qty: 'Check cupboard', meals: 'Daily cooking & dressings' },
      { id: 'spices', name: 'Turmeric, cumin, smoked paprika, mild curry powder, garam masala, oregano, cinnamon, black pepper', qty: 'Check cupboard', meals: 'Seasonings across the week' }
    ]
  },
  {
    id: 'frozen',
    aisleNum: 'Aisle 9',
    name: 'Frozen',
    items: [
      { id: 'frozen-edamame', name: 'Frozen shelled edamame beans', qty: '1 bag', meals: 'Thu stir-fry dinner' },
      { id: 'frozen-berries', name: 'Frozen mixed berries or raspberries', qty: '1 bag', meals: 'Sat breakfast smoothie (keeps all week)' }
    ]
  }
];
