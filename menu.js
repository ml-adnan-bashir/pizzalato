/* Prices are PKR. A per-size add-on price uses the same order as variants. */
(() => {
  const menu = [];
  const add = (id, name, cat, desc, variants, art, config = {}) => {
    menu.push({ id, name, cat, desc, variants, art, ...config });
  };
  const serving = (price, label = 'Regular') => [[label, price]];
  const deal = (id, name, desc, price, art, choices = []) =>
    add(id, name, 'Deals', desc, serving(price, 'Deal'), art, {choices});

  const flavours = ['Chicken Tikka', 'Chicken Fajita', 'Cheese Lover', 'Veggie Lover'];
  const flavour = (label = 'Pizza flavour') => ({label, options:flavours});
  deal('double-treat', 'Double Treat', 'Two medium pizzas, four pieces of garlic bread and a chilled 1.5 L Coca-Cola.', 2699, 'double-treat', [flavour('First pizza'), flavour('Second pizza')]);
  deal('family-deal', 'Family Deal', 'An XL pizza, four chicken patty burgers, large fries, four pieces of garlic bread and a 1.5 L Coca-Cola.', 4499, 'family-deal', [flavour()]);
  deal('small-pizza-feast', 'Small Pizza Feast', 'One small pizza, two pieces of garlic bread and a chilled 345 ml Coca-Cola.', 699, 'pizza-feast', [flavour()]);
  deal('medium-pizza-feast', 'Medium Pizza Feast', 'One medium pizza, two pieces of garlic bread and two 345 ml bottles of Coca-Cola.', 1549, 'pizza-feast', [flavour()]);
  deal('large-pizza-feast', 'Large Pizza Feast', 'One large pizza, six pieces of garlic bread and a 1.5 L Coca-Cola.', 2099, 'pizza-feast', [flavour()]);
  deal('burger-feast-1', 'Burger Feast for One', 'A crunchy chicken burger, regular fries and a 345 ml Coca-Cola.', 549, 'burger-feast');
  deal('burger-feast-2', 'Burger Feast for Two', 'Two crunchy chicken burgers, regular fries and two 345 ml bottles of Coca-Cola.', 949, 'burger-feast');
  deal('burger-feast-3', 'Triple Burger Feast', 'Three burgers, large fries and a 1.5 L Coca-Cola.', 1849, 'burger-feast', ['First burger', 'Second burger', 'Third burger'].map(label => ({label, options:['Crunchy Chicken', 'Special Zingalato']})));
  add('platter-treat', 'Platter Treat', 'Deals', 'Oven-baked wings, fries, garlic bread, chicken spin rolls and signature dip.', [['Small',799],['Regular',1099]], 'platter', {
    variantDescriptions: [
      'Four wings, regular fries, two pieces of garlic bread, two spin rolls and one dip.',
      'Six wings, regular fries, four pieces of garlic bread, four spin rolls and two dips.'
    ]
  });

  const sizes = [['Small',599],['Medium',1399],['Large',1899],['XL',2499]];
  const pizzaExtras = [['Extra cheese',[150,250,350,550]],['Extra chicken',[50,100,150,350]],['Signature dip',60]];
  const pizza = (id, name, family, desc, art) =>
    add(id, name, 'Pizzas', desc, sizes, art, {family, addons:pizzaExtras});
  pizza('chicken-tikka', 'Chicken Tikka', 'Classic Legend', 'Spiced chicken tikka, onions and melted cheese over pizza sauce.', 'tikka');
  pizza('chicken-fajita', 'Chicken Fajita', 'Classic Legend', 'Sizzling fajita chicken with peppers, onions and cheese.', 'pizza');
  pizza('cheese-lover', 'Cheese Lover', 'Classic Legend', 'Layers of melted cheese over our signature pizza sauce.', 'cheese');
  pizza('veggie-lover', 'Veggie Lover', 'Classic Legend', 'Onions, capsicum, tomatoes, olives and mushrooms over cheese.', 'veggie');
  pizza('beef-pepperoni', 'Beef Pepperoni', 'Classic Supreme', 'Beef pepperoni, rich pizza sauce and bubbling cheese.', 'pepperoni');
  pizza('bbq-chicken', 'BBQ Chicken', 'Classic Supreme', 'Smoky barbecue chicken, onions and melted mozzarella.', 'bbq');
  pizza('saucy-ranch', 'Saucy Ranch', 'Classic Supreme', 'Chicken, mushrooms, onions, capsicum and olives with a creamy ranch finish.', 'pizza');
  pizza('ringo-kabab', 'Ringo Kabab', 'Classic Supreme', 'Seekh kabab chunks, onions and melted cheese.', 'tikka');
  pizza('creamy-melt', 'Creamy Melt', 'Classic Supreme', 'Chicken, onions and capsicum finished with our creamy signature sauce.', 'cheese');
  pizza('seekh-kabab', 'Seekh Kabab', 'Classic Supreme', 'Desi-style seekh kababs, crisp vegetables and cheese.', 'tikka');
  pizza('fajita-sicilion', 'Fajita Sicilion', 'Classic Supreme', 'Spicy fajita chicken, cheese, jalapeños and vegetables.', 'pizza');
  pizza('malai-boti', 'Malai Boti', 'Classic Supreme', 'Malai boti chicken, cheese and vegetables with our special sauce.', 'bbq');

  add('matka-pizza', 'Matka Pizza', 'Pizzas', 'Clay-pot pizza baked with melting cheese and bold spices.', [['Half kg',900],['Full kg',1700]], 'matka', {family:'Specialty'});
  add('crown-crust', 'Crown Crust', 'Pizzas', 'Chicken boti, cheese, onions, tomatoes, capsicum and olives on a crown crust.', [['Medium',1449],['Large',1949]], 'crust', {family:'Specialty', addons:[['Extra cheese',[250,350]],['Extra chicken',[100,150]],['Signature dip',60]]});
  add('stuffed-crust', 'Ultimate Stuffed Crust', 'Pizzas', 'A premium pizza with bold desi flavours and a filled crust.', [['Medium',1699],['Large',2299]], 'crust', {family:'Specialty', choices:[{label:'Crust filling', options:['Cheese', 'Seekh kabab']}], addons:[['Extra cheese',[250,350]],['Extra chicken',[100,150]],['Signature dip',60]]});

  const burger = (id, name, desc, price) =>
    add(id, name, 'Burgers', desc, serving(price, 'Burger'), 'burger', {addons:[['Sliced cheese',180],['Jalapeños',50]]});
  burger('special-zingalato', 'Special Zingalato', 'Crispy chicken stacked in a sesame bun with signature sauce.', 649);
  burger('chicken-patty', 'Chicken Patty', 'Chicken patty, crisp lettuce and creamy sauce in a soft bun.', 349);
  burger('crunchy-chicken', 'Crunchy Chicken', 'A crunchy chicken fillet with lettuce and mayo.', 399);
  burger('double-stacker', 'Double Stacker', 'Two crunchy chicken layers with lettuce, cheese and sauce.', 649);
  burger('chicken-boti', 'Chicken Boti', 'Tender chicken boti, fresh lettuce and a creamy finish.', 449);
  burger('grilled-chicken', 'Grilled Chicken', 'Grilled chicken with lettuce, tomato and sauce.', 499);

  add('oven-baked-wings', 'Oven Baked Wings', 'Starters', 'Oven-baked chicken wings with a mildly spiced glaze.', [['4 pieces',399],['6 pieces',499]], 'wings');
  add('chicken-spin-rolls', 'Chicken Spin Rolls', 'Starters', 'Crisp rolls stuffed with spiced chicken and herbs.', serving(499,'4 pieces'), 'rolls');
  add('garlic-bread', 'Garlic Bread', 'Starters', 'Golden garlic toast with a soft centre and crisp edges.', [['2 pieces',150],['4 pieces',249],['6 pieces',399]], 'garlic');
  add('garlic-bread-supreme', 'Garlic Bread Supreme', 'Starters', 'Garlic toast baked with a generous layer of cheese.', [['2 pieces',299],['4 pieces',349],['6 pieces',499]], 'garlic');

  add('alfredo-pasta', 'Alfredo Pasta', 'Pasta & Wraps', 'Grilled chicken and pasta in a rich, creamy Alfredo sauce.', serving(949), 'pasta');
  add('chicken-crunchy-pasta', 'Chicken Crunchy Pasta', 'Pasta & Wraps', 'Macaroni in white sauce topped with crunchy chicken.', serving(859), 'pasta');
  add('chicken-roll-paratha', 'Chicken Roll Paratha', 'Pasta & Wraps', 'A soft paratha wrapped around tender chicken and sauce.', [['Classic',299],['With cheese',349]], 'wrap');
  add('chicken-shawarma', 'Chicken Shawarma', 'Pasta & Wraps', 'Spiced chicken, creamy sauce and fresh vegetables in a soft wrap.', [['Arabic',249],['Chicken cheese',299]], 'wrap');

  add('fried-chicken', 'Fried Chicken', 'Sides', 'Golden, crunchy pieces of fried chicken.', [['1 piece',299],['3 pieces',749]], 'chicken');
  add('chicken-nuggets', 'Chicken Nuggets', 'Sides', 'Bite-sized chicken nuggets in a crisp coating.', [['6 pieces',299],['12 pieces',549]], 'nuggets');
  add('crispy-wings', 'Crispy Wings', 'Sides', 'Spiced, crunchy chicken wings.', [['6 pieces',599],['12 pieces',999]], 'wings');
  add('plain-fries', 'Plain Fries', 'Sides', 'Golden fries, lightly salted.', [['Regular',99],['Large',299]], 'fries');
  add('masala-fries', 'Masala Fries', 'Sides', 'Crispy fries tossed with masala seasoning.', [['Regular',99],['Large',299]], 'fries');
  add('garlic-mayo-fries', 'Garlic Mayo Fries', 'Sides', 'Golden fries finished with creamy garlic mayo.', [['Regular',150],['Large',399]], 'fries');
  add('loaded-fries', 'Loaded Fries', 'Sides', 'A generous serving of fries finished with savoury toppings and sauce.', serving(599,'Loaded'), 'fries');
  add('signature-dip', 'Signature Dip', 'Sides', 'A portion of Pizzalato’s signature dipping sauce.', serving(60,'One dip'), 'dip', {photo:'signature-dip'});

  const bottled = [['345 ml',99],['1.5 L',299]];
  add('coca-cola', 'Coca-Cola', 'Drinks', 'Chilled Coca-Cola Original Taste.', bottled, 'coca-cola');
  add('water', 'Water', 'Drinks', 'Bottled drinking water.', [['Small',99],['Large',199]], 'water');

  add('double-delight', 'Double Delight', 'Deals', 'Two pizzas, twice the happiness. Choose a size and a flavour for each pizza.', [['2 small pizzas',999],['2 medium pizzas',1999],['2 large pizzas',2999]], 'pizza', {photo:'delight', choices:[flavour('First pizza'),flavour('Second pizza')], badge:'Double delight'});
  add('midnight-pizza', 'Midnight Pizza', 'Deals', 'Your late-night pizza fix, from 10:30 PM until closing.', [['Small',449],['Medium',999],['Large',1549]], 'pizza', {photo:'midnight', choices:[flavour()], inquiryOnly:true, note:'Available from 10:30 PM until closing. Ask the restaurant about tonight’s availability.', badge:'After 10:30 PM'});
  add('pizzalato-express', 'Pizzalato Express', 'Deals', 'A one-metre pizza for 6–8 people: three flavours, 36 slices and three dipping sauces.', [['One-metre pizza',2999]], 'pizza', {photo:'express', choices:[flavour('First flavour'),flavour('Second flavour'),flavour('Third flavour')], inquiryOnly:true, note:'Dine-in only. Ask the restaurant about availability.', badge:'Dine-in only'});
  deal('new-year-patty', 'Patty Burger Deal', 'One patty burger, fries and a regular Coca-Cola.', 350, 'burger');
  deal('new-year-zinger', 'Zinger Burger Deal', 'One zinger burger, fries and a regular Coca-Cola.', 550, 'burger');
  deal('new-year-two-patty', 'Two Patty Burgers', 'Two patty burgers and a regular Coca-Cola.', 600, 'burger');
  deal('new-year-two-zinger', 'Two Zinger Burgers', 'Two zinger burgers and a regular Coca-Cola.', 800, 'burger');
  const dealPhotos = {'double-treat':'double','family-deal':'family','small-pizza-feast':'small','medium-pizza-feast':'medium','large-pizza-feast':'large','burger-feast-1':'burger','burger-feast-2':'burger','burger-feast-3':'burger','platter-treat':'wings','new-year-patty':'patty','new-year-zinger':'burger','new-year-two-patty':'patty','new-year-two-zinger':'burger'};
  // Product photographs from this restaurant's verified Foodpanda menu.
  const originalPhotoIds = new Set([
    'oven-baked-wings','chicken-spin-rolls','garlic-bread','garlic-bread-supreme',
    'special-zingalato','chicken-patty','crunchy-chicken','double-stacker',
    'chicken-boti','grilled-chicken','matka-pizza','crown-crust',
    'chicken-tikka','chicken-fajita','cheese-lover','veggie-lover',
    'beef-pepperoni','bbq-chicken','saucy-ranch','ringo-kabab',
    'creamy-melt','fajita-sicilion','malai-boti','alfredo-pasta',
    'chicken-crunchy-pasta','chicken-roll-paratha','fried-chicken','chicken-nuggets',
    'crispy-wings','plain-fries','masala-fries','garlic-mayo-fries',
    'loaded-fries',
  ]);
  const variantPhotos = {
    'coca-cola':['coke-small','coke-large'],
    'chicken-roll-paratha':['original-chicken-roll-paratha','original-chicken-roll-paratha-cheese'],
    'chicken-shawarma':['original-arabic-chicken-shawarma','original-chicken-cheese-shawarma']
  };
  const drinks = {
    'family-deal':'1.5 L', 'double-treat':'1.5 L', 'small-pizza-feast':'345 ml',
    'medium-pizza-feast':'2 × 345 ml', 'large-pizza-feast':'1.5 L',
    'burger-feast-1':'345 ml', 'burger-feast-2':'2 × 345 ml', 'burger-feast-3':'1.5 L'
  };
  for (const item of menu) {
    const drink = drinks[item.id] || (item.id.startsWith('new-year-') ? 'Regular' : '');
    if (drink) item.drink = drink;
    if (dealPhotos[item.id]) item.photo = dealPhotos[item.id];
    if (originalPhotoIds.has(item.id)) item.photo = 'original-' + item.id;
    if (item.id === 'seekh-kabab') item.photo = 'original-seekh-kabab-pizza';
    if (variantPhotos[item.id]) {
      item.variantPhotos = variantPhotos[item.id];
      item.photo = item.variantPhotos[0];
    }
    if (item.id.startsWith('new-year-')) item.badge = 'New Year deal';
  }
  window.MENU = menu;
})();

