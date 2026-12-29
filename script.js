// show the page in English as soon as everything below has loaded
document.addEventListener("DOMContentLoaded", () => setLanguage("en"));

const texts = {
  en: {
    menu: "Menu", story: "Our story", call: "Call us!",
    home_title: "Nepali home cooking", home_hours_title: "Opening times",
    home_mon_sat: "Monday - Saturday", home_sun_holidays: "Sunday & Holidays",
    home_menu_btn: "See the menu", home_location_btn: "Come visit us at Innstraße 81",
    story_heading: "Our Story",
    story_tagline: "From the Himalayas to the Alps — a piece of home in Innsbruck.",
    story_p1: "We are two sisters who care deeply about good food, warm hospitality, and our Nepali roots. Both of us are mothers, and we run Mountain Nepal with independence and heart to help support and grow our family.",
    story_p2: "Before building our life here, we had restaurant experience in India. After moving in 2017, we have been slowly and steadily growing our business in Innsbruck — with our husbands also working their own jobs alongside family life, including one husband who drives a bus.",
    story_p3: "Every dish we serve is shaped by where we come from and the family effort behind it. Thank you for being part of our journey and letting us share our kitchen and culture with you.",
    story_closing: "Cooked from the heart, served with love. We are glad you are here!",
    menu_title: "Menu", menu_subtitle: "Fine Nepali cuisine from the Himalayas to the Alps",
    tab_all: "All", tab_starters: "Soups & Starters", tab_momos_thali: "Momos & Thali",
    tab_mains: "Mains & Grill", tab_sides_desserts: "Sides & Desserts", tab_drinks: "Drinks",
    cat_soups: "Soups", cat_starters: "Starters", cat_momos: "Momos", cat_thali: "Thali – Nepali Specialty",
    cat_veg: "Vegetarian (vegan option available · Served with rice & naan)",
    cat_chicken: "Chicken (Served with rice & naan)", cat_lamb: "Lamb (Served with rice & naan)",
    cat_fish: "Fish (Served with rice & naan)", cat_grill: "Mix Grill", cat_sides: "Sides",
    cat_desserts: "Desserts", cat_non_alc: "Non-Alcoholic", cat_beer: "Beer",
    cat_white_wine: "White Wines", cat_red_wine: "Red Wines", cat_aperitif: "Aperitifs",
    cat_spirits: "Spirits & Schnaps", cat_hot: "Hot Drinks"
  },
  de: {
    menu: "Speisekarte", story: "Unsere Geschichte", call: "Rufen Sie uns an!",
    home_title: "Nepalesische Hausmannskost", home_hours_title: "Öffnungszeiten",
    home_mon_sat: "Montag - Samstag", home_sun_holidays: "Sonntag & Feiertage",
    home_menu_btn: "Zur Speisekarte", home_location_btn: "Besuchen Sie uns in der Innstraße 81",
    story_heading: "Unsere Geschichte",
    story_tagline: "Vom Himalaya in die Alpen – ein Stück Heimat in Innsbruck.",
    story_p1: "Wir sind zwei Schwestern mit viel Leidenschaft für gutes Essen, herzliche Gastfreundschaft und unsere nepalesische Heimat. Wir sind beide Mütter und führen Mountain Nepal eigenständig und mit Herzblut, um unsere Familie zu unterstützen und gemeinsam aufzubauen.",
    story_p2: "Schon in Indien hatten wir Restaurant-Erfahrung. Nach unserem Umzug im Jahr 2017 bauen wir unser Geschäft in Innsbruck Schritt für Schritt auf – während auch unsere Ehemänner ihren eigenen Berufen nachgehen, darunter einer als Busfahrer.",
    story_p3: "In jedem Gericht stecken unsere Herkunft und der gemeinsame Einsatz unserer Familie. Danke, dass Sie Teil unseres Weges sind und unsere Küche und Kultur erleben.",
    story_closing: "Von Herzen gekocht – mit Liebe serviert. Schön, dass Sie da sind!",
    menu_title: "Speisekarte", menu_subtitle: "Feine nepalesische Küche vom Himalaya bis in die Alpen",
    tab_all: "Alle", tab_starters: "Suppen & Vorspeisen", tab_momos_thali: "Momos & Thali",
    tab_mains: "Hauptspeisen & Grill", tab_sides_desserts: "Beilagen & Desserts", tab_drinks: "Getränke",
    cat_soups: "Suppen", cat_starters: "Vorspeisen", cat_momos: "Momos", cat_thali: "Thali – Nepalesische Spezialität",
    cat_veg: "Vegetarisch (auch vegan möglich · Serviert mit Reis & Naan)",
    cat_chicken: "Chicken (Serviert mit Reis & Naan)", cat_lamb: "Lamm (Serviert mit Reis & Naan)",
    cat_fish: "Fisch (Serviert mit Reis & Naan)", cat_grill: "Mix Grill", cat_sides: "Beilagen",
    cat_desserts: "Desserts", cat_non_alc: "Alkoholfrei", cat_beer: "Bier",
    cat_white_wine: "Weißweine", cat_red_wine: "Rotweine", cat_aperitif: "Aperitif",
    cat_spirits: "Spirituosen & Schnaps", cat_hot: "Heiße Getränke"
  }
};

// THE MENU. each dish: [name, price, allergens, description]
// "English|Deutsch" when the two differ, one text when they are the same
const menu = {
  "starters": {
    soups: [
      ["Wai-Wai soup (veg / non-veg)|Wai-Wai Suppe (Veg / Non-Veg)", "€5,50 / €5,90", "AF", "Hearty Wai-Wai noodle soup with vegetables or chicken and Nepali spices.|Kräftige Wai-Wai-Nudelsuppe mit Gemüse oder Hühnerfleisch und nepalesischen Gewürzen."],
      ["Lentil soup|Linsensuppe", "€4,90", "G", "Creamy lentil soup, refined with aromatic spices.|Cremige Linsensuppe, verfeinert mit aromatischen Gewürzen."]
    ],
    starters: [
      ["Momo / Veg-Momo / Mix-Momo (4 pcs)|Momo / Veg-Momo / Mix-Momo (4 Stk.)", "€6,00", "A F", "Steamed dumplings filled with minced meat or vegetables, served with tomato chutney.|Gedämpfte Teigtaschen mit Hackfleisch- oder Gemüsefüllung, serviert mit Tomaten-Chutney."],
      ["Samosa (2 pcs)|Samosa (2 Stk.)", "€6,50", "A", "Crispy fried pastries filled with potatoes and peas, served with tamarind sauce.|Knusprig frittierte Teigtaschen, gefüllt mit Kartoffeln und Erbsen, serviert mit Tamarindensauce."],
      ["Veg-Pakauda / Chicken Pakauda", "€6,50 / €6,90", "", "Crispy fried vegetable or chicken pieces in chickpea-flour batter, served with dip.|Knusprig frittierte Gemüse- oder Hähnchenstücke im Kichererbsenteig, serviert mit Dip."],
      ["Sausage Aalu", "€6,90", "", "Grilled sausages on skewers with spiced potatoes and chutney.|Gegrillte Würstchen am Spieß und würzige Kartoffeln mit Chutney."],
      ["Cucumber salad|Gurkensalat", "€4,90", "G", "Spicy cucumber salad with peanuts, crispy lentil chips and lime.|Würziger Gurkensalat mit Erdnüssen, knusprigen Linsenchips und Limetten."],
      ["Mixed salad|Gemischter Salat", "€4,90", "G", "Mixed salad with homemade dressing.|Gemischter Salat mit hausgemachtem Dressing."],
      ["Mountain Nepal starter platter for 2 – vegetarian|Mountain-Nepal-Vorspeisenplatte für 2 – Vegetarisch", "€13,50", "A G", "Vegetable momos, samosas, vegetable pakoras and salad served with dips.|Veg-Momos, Samosas, Veg-Pakaudas und Salat mit Dips serviert."],
      ["Mountain Nepal starter platter for 2 – non-vegetarian|Mountain-Nepal-Vorspeisenplatte für 2 – Nicht vegetarisch", "€14,50", "A G", "Momos, samosas, chicken pakora and salad served with dips.|Momos, Samosas, Chicken-Pakauda und Salat mit Dips serviert."]
    ]
  },
  "momos-thali": {
    momos: [
      ["Veg Momos (10 pcs)|Veg Momos (10 Stk.)", "€13,90", "A F", "Steamed dumplings filled with vegetables and tomato chutney.|Gedämpfte Teigtaschen mit Gemüsefüllung / Tomaten-Chutney."],
      ["Momos (10 pcs)|Momos (10 Stk.)", "€14,90", "A F", "Steamed dumplings filled with minced meat and tomato chutney.|Gedämpfte Teigtaschen mit Hackfleischfüllung / Tomaten-Chutney."],
      ["Mix Momos", "€15,50", "AF", "Mixed momos (5 vegetarian / 5 meat momos).|Momos gemischt (5 VEG / 5 Fleisch Momos)."],
      ["Veg Momo Chilli (medium spicy)|Veg Momo Chilli (mittelscharf)", "€16,90", "AF", "Fried vegetable momos with onions, bell peppers and tomatoes in spicy tomato-chilli sauce with garlic.|Frittierte Veg Momo mit Zwiebeln, Paprika und Tomaten in würziger Tomaten-Chillisauce mit Knoblauch."],
      ["Momo Chilli (medium spicy)|Momo Chilli (mittelscharf)", "€16,90", "AF", "Fried meat momos with onions, bell peppers and tomatoes in spicy tomato-chilli sauce with garlic.|Frittierte Fleisch Momos mit Zwiebeln, Paprika und Tomaten in würziger Tomaten-Chillisauce mit Knoblauch."]
    ],
    thali: [
      ["Veg Thali (vegan option available)|Veg Thali (auch vegan möglich)", "€17,90", "A G", "Traditional Nepali meal with lentils, vegetables, spinach with cream cheese cubes, raita, rice, naan and gulab jamun.|Traditionelles Nationalgericht mit Linsen, Gemüse, Spinat mit Frischkäsewürfeln, Raita, Reis, Naan und Gulab Jamun."],
      ["Chicken Thali", "€18,90", "A G", "Traditional Nepali meal with lentils, vegetables, chicken, raita, rice, naan and gulab jamun.|Traditionelles Nationalgericht mit Linsen, Gemüse, Chicken, Raita, Reis, Naan und Gulab Jamun."],
      ["Lamb Thali|Lamm Thali", "€19,90", "AG", "Traditional Nepali meal with lentils, vegetables, lamb, raita, rice, naan and gulab jamun.|Traditionelles Nationalgericht mit Linsen, Gemüse, Lamm, Raita, Reis, Naan und Gulab Jamun."]
    ]
  },
  "mains": {
    veg: [
      ["Mix Veg", "€13,90", "", "Mixed vegetables in a mildly spiced tomato and ginger sauce.|Gemischtes Gemüse in einer fein gewürzten Tomaten-Ingwer-Sauce."],
      ["Saag Paneer", "€13,90", "G", "Homemade fresh cheese in a flavourful spinach sauce.|Hausgemachter Frischkäse in einer würzigen Blattspinatsauce."],
      ["Chana Masala", "€12,90", "", "Chickpeas with potatoes in a spicy and aromatic tomato masala sauce.|Kichererbsen mit Kartoffeln in einer pikanten, aromatischen Tomaten-Masala-Sauce."],
      ["Daal", "€12,50", "", "Yellow lentils in a flavourful tomato stew.|Gelbe Linsen in einem würzigen Tomatenragout."],
      ["Matar Paneer", "€13,90", "G", "Fresh cubes of cheese with peas in a tomato-butter curry sauce.|Frische Käsewürfel mit Erbsen in Tomaten-Butter-Currysauce."]
    ],
    chicken: [
      ["Mountain Chicken", "€13,90", "G", "Tender chicken fillet in an aromatic tomato masala sauce.|Zartes Hühnerfilet in einer aromatischen Tomaten-Masala-Sauce."],
      ["Chicken Chilli (medium spicy)|Chicken Chilli (mittelscharf)", "€14,50", "F", "Grilled chicken fillet with bell peppers and onions in a spicy sauce.|Gegrilltes Hühnerfilet mit Paprika und Zwiebeln in einer scharfen Sauce."],
      ["Mango Chicken", "€14,90", "G", "Chicken fillet in a mango sauce – mild, spiced and fruity.|Hühnerfilet in einer Mangosauce – mild, würzig und fruchtig."],
      ["Chicken Korma", "€14,90", "GH", "Chicken pieces in a mild, creamy cashew and coconut sauce.|Hühnerfiletstücke in einer milden, cremigen Cashew-Kokos-Sauce."],
      ["Butter Chicken", "€14,90", "GH", "Tender chicken fillet in a rich and creamy tomato-butter sauce.|Zartes Hühnerfilet in einer cremigen Tomaten-Butter-Sauce."]
    ],
    lamb: [
      ["Khasi Mustangi", "€15,90", "G", "Lamb fillet in an aromatic, mild curry sauce.|Lammfilet in aromatischer, milder Currysauce."],
      ["Lamb Hariyali|Lamm Hariyali", "€16,50", "G", "Lamb pieces in a creamy spinach and mint sauce.|Lammstücke in cremiger Blattspinat-Minz-Sauce."],
      ["Lamb Korma|Lamm Korma", "€16,50", "G H", "Lamb fillet in a mild, creamy coconut and cashew nut sauce.|Lammfilet in milder, cremiger Kokos-Cashewnuss-Sauce."],
      ["Lamb Aalu|Lamm Aalu", "€15,90", "G", "Lamb with potatoes in a tomato masala sauce.|Lamm mit Kartoffeln in Tomaten-Masala-Sauce."]
    ],
    fish: [
      ["Fish Fewa|Fisch Fewa", "€16,90", "M", "Fish fillet in a lime and coconut curry sauce.|Fischfilet in Limetten-Kokos-Currysauce."],
      ["Jhinge Pokhara", "€19,90", "B G", "Prawns in a lime and butter curry sauce.|Garnelen in Limetten-Butter-Currysauce."]
    ],
    grill: [
      ["Mix Grill", "€20,50", "A", "Grilled chicken leg, chicken fillet, tender lamb and sausages, served with spiced fried potatoes, lime salad and garlic naan bread.|Gegrillte Hühnerkeule, Hühnerfilet, zartes Lammfleisch und Würstel, serviert mit würzigen Bratkartoffeln, Limettensalat und Knoblauch-Naan-Brot."]
    ]
  },
  "sides-desserts": {
    sides: [
      ["Rice|Reis", "€3,00", "", "Steamed basmati rice.|Gedämpfter Basmatireis."],
      ["Naan", "€3,00", "AGB", "Traditional naan bread from the tandoor.|Traditionelles Fladenbrot aus dem Tandoor."],
      ["Garlic Naan", "€3,50", "AGB", "Naan bread with fresh garlic, from the tandoor.|Fladenbrot mit frischem Knoblauch, aus dem Tandoor."],
      ["Papad", "€3,00", "", "Crispy lentil wafer.|Knusprige Linsenwaffel."],
      ["Raita", "€3,50", "G", "Yogurt with cucumber, spices and herbs.|Joghurt mit Gurken, Gewürzen und Kräutern."]
    ],
    desserts: [
      ["Gulab Jamun", "€4,90", "", "Fried dough balls in aromatic sugar syrup, served with whipped cream.|Frittierte Teigbällchen in aromatischem Zuckersirup, mit Schlagobers."],
      ["Mango cream|Mango Creme", "€5,00", "GH", "Creamy, fruity mango cream with a scoop of chocolate ice cream, topped with coconut flakes and whipped cream.|Cremige, fruchtige Mangocreme mit einer Kugel Schoko-Eis, verziert mit Kokosraspeln und Schlagobers."],
      ["Mixed ice cream|Gemischtes Eis", "1 scoop €1,80 · 2 scoops €3,50 · 3 scoops €5,00|1 Kugel €1,80 · 2 Kugeln €3,50 · 3 Kugeln €5,00", "G", "Vanilla, chocolate and strawberry with whipped cream.|Vanille, Schoko, Erdbeer. Mit Schlagobers."]
    ]
  },
  "drinks": {
    non_alc: [
      ["Soda 0,3 l / 0,5 l", "€2,20 / €3,00"],
      ["Lemon soda 0,3 l / 0,5 l|Soda Zitrone 0,3 l / 0,5 l", "€2,90 / €3,70"],
      ["Lemon water 0,3 l / 0,5 l|Wasser Zitrone 0,3 l / 0,5 l", "€2,50 / €3,20"],
      ["Mineral water sparkling / still 0,3 l / 0,75 l|Mineral prickelnd / still 0,3 l / 0,75 l", "€3,50 / €5,40"],
      ["Cola / Fanta / Sprite / Spezi 0,3 l / 0,5 l", "€3,50 / €4,50"],
      ["Cola Zero bottle 0,33 l|Cola Zero Flasche 0,33 l", "€3,70"],
      ["Currant / apple / orange / lychee / mango 0,3 l / 0,5 l|Johann / Apfel / Orange / Lychee / Mango 0,3 l / 0,5 l", "€3,50 / €4,50"],
      ["Fruit juice with soda 0,3 l / 0,5 l|Fruchtsaft mit Soda 0,3 l / 0,5 l", "€3,20 / €4,20"],
      ["Fruit juice with water 0,3 l / 0,5 l|Fruchtsaft mit Wasser 0,3 l / 0,5 l", "€3,00 / €3,90"],
      ["Raspberry / elderflower with soda 0,3 l / 0,5 l|Himbeer / Holunder mit Soda 0,3 l / 0,5 l", "€2,90 / €3,70"],
      ["Raspberry / elderflower with water 0,3 l / 0,5 l|Himbeer / Holunder mit Wasser 0,3 l / 0,5 l", "€2,50 / €3,20"],
      ["Mango Lassi 0,3 l / 0,5 l", "€3,90 / €5,00"]
    ],
    beer: [
      ["Shandy sweet / sour 0,3 l / 0,5 l|Radler süß / sauer 0,3 l / 0,5 l", "€3,90 / €4,90"],
      ["Zipfer Märzen on tap 0,2 l / 0,3 l / 0,5 l|Zipfer Märzen vom Fass 0,2 l / 0,3 l / 0,5 l", "€3,20 / €3,90 / €4,90"],
      ["Zipfer bottle 0,5 l|Zipfer Flasche 0,5 l", "€4,70"],
      ["Wheat beer light / dark 0,5 l|Weizen hell / dunkel 0,5 l", "€5,20"],
      ["Alcohol-free wheat beer 0,5 l|Weizen alkoholfrei 0,5 l", "€5,20"],
      ["Zipfer lager alcohol-free 0,5 l|Zipfer hell alkoholfrei 0,5 l", "€4,70"]
    ],
    white_wine: [
      ["Grüner Veltliner 1/8 l / bottle 0,75 l|Grüner Veltliner 1/8 l / Flasche 0,75 l", "€4,50 / €26,90", "", "Stadt Krems winery – dry, fresh and finely spicy.|Weingut Stadt Krems – Trocken, frisch und feinwürzig."],
      ["Riesling 1/8 l / bottle 0,75 l|Riesling 1/8 l / Flasche 0,75 l", "€4,70 / €28,00", "", "Kies, Schloss Bockfließ, Lower Austria – fruity, mineral, with an elegant note.|Kies, Schloss Bockfließ, Niederösterreich – Fruchtig, mineralisch und elegante Note."],
      ["White spritzer sweet / sour|Weiß gespritzt süß / sauer", "€3,90"],
      ["Summer spritzer|Sommerspritzer", "€3,90"]
    ],
    red_wine: [
      ["Zweigelt 1/8 l / bottle 0,75 l|Zweigelt 1/8 l / Flasche 0,75 l", "€4,50 / €26,90", "", "Neusiedlersee DAC – dry and fruity with fine cherry and berry aromas.|Neusiedlersee DAC – Trocken und fruchtig mit feinen Kirsch-Beerenaromen."],
      ["Cuvée 1/8 l / bottle 0,75 l|Cuvée 1/8 l / Flasche 0,75 l", "€4,90 / €29,00", "", "Roter Schotter, Burgenland – dry, full-bodied with spicy notes.|Roter Schotter, Burgenland – Trocken, kräftig mit würzigen Noten."],
      ["Red spritzer sweet / sour|Rot gespritzt süß / sauer", "€3,90"]
    ],
    aperitif: [
      ["Prosecco 0,1 l", "€3,90"], ["Prosecco Orange / Mango", "€4,50 / €4,90"],
      ["Campari Soda / Orange", "€4,50 / €4,90"], ["Aperol Spritz Veneziano", "€6,00"],
      ["Campari Prosecco Spritz", "€6,20"], ["Hugo", "€6,20"]
    ],
    spirits: [
      ["Absolut Vodka 4 cl|Absolut Wodka 4 cl", "€5,70"], ["Bacardi 4 cl", "€5,50"], ["Bombay Gin 4 cl", "€5,50"],
      ["Jameson 4 cl", "€6,50"], ["Jack Daniel 4 cl", "€6,50"], ["Black Label 4 cl", "€7,50"],
      ["Baileys 4 cl", "€5,00"], ["Ramazotti 2 cl", "€3,50"], ["Fernet-Branca 2 cl", "€3,50"],
      ["Apricot / pear schnaps 2 cl|Marillen / Williams Schnaps 2 cl", "€3,50"], ["Grappa 2 cl", "€4,50"]
    ],
    hot: [
      ["Nepali tea|Nepali Tee", "€3,90", "", "Aromatic black tea boiled with milk and spices.|Aromatischer Schwarztee mit Milch und Gewürzen gekocht."],
      ["Various teas|Tee diverse Sorten", "€3,20"],
      ["Tea with rum|Tee mit Rum", "€4,90"],
      ["Tea with lemon|Tee mit Zitrone", "€3,50"],
      ["Verlängerter (long coffee)|Verlängerter", "€3,20"],
      ["Espresso", "€2,40"],
      ["Large espresso|Espresso groß", "€3,60"],
      ["Espresso Macchiato", "€2,60"], ["Cappuccino", "€3,60"], ["Latte Macchiato", "€3,90"], ["Affogato", "€4,30"]
    ]
  }
};

let currentTab = "all";

// "English|Deutsch" -> picks the right half
function pick(text, lang) {
  const parts = text.split("|");
  return lang === "de" && parts[1] ? parts[1] : parts[0];
}

function buildMenu(lang) {
  document.querySelector("#menu-panels").innerHTML = Object.entries(menu).map(([tab, categories]) => `
    <div class="menu-panel" data-panel="${tab}">
      ${Object.entries(categories).map(([category, dishes]) => `
        <h3 class="menu-category">${texts[lang]["cat_" + category]}</h3>
        <ul class="menu-list">
          ${dishes.map(([name, price, allergens, desc]) => `
            <li class="menu-item">
              <div class="menu-item-top">
                <span class="dish-name">${pick(name, lang)}${allergens ? ` <span class="allergens">${allergens}</span>` : ""}</span>
                <span class="price">${pick(price, lang)}</span>
              </div>
              ${desc ? `<p class="dish-desc">${pick(desc, lang)}</p>` : ""}
            </li>`).join("")}
        </ul>`).join("")}
    </div>`).join("");
  showTab(currentTab);
}

function showTab(target) {
  currentTab = target;
  document.querySelectorAll(".menu-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.tab === target);
  });
  document.querySelectorAll(".menu-panel").forEach(panel => {
    panel.classList.toggle("active", target === "all" || panel.dataset.panel === target);
  });
}

function setLanguage(lang) {
  document.querySelectorAll("[data-text]").forEach(element => {
    element.textContent = texts[lang][element.dataset.text];
  });
  document.documentElement.lang = lang;
  buildMenu(lang);
}

document.querySelectorAll("[data-lang]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();   // don't follow the link
    setLanguage(link.dataset.lang);
  });
});

document.querySelectorAll(".menu-tab").forEach(tab => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
});

const slidesTrack = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slides img").length;
let currentIndex = 0;

if (slidesTrack && totalSlides > 0) {
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSlides;
    slidesTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  }, 4000); // Switches every 4 seconds
}