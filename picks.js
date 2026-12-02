/* Hand-picked art for the wall. Only images that passed a separate review against this bar are listed.
   # The bar (every image must pass all of these)
   
   Screen: portrait 43" TV, 1080x1920 (9:16), seen from about 10 feet, in a linen mat.
   
   1. Striking at a glance from 10 ft: a clear subject, strong composition, the kind of image people stop and look at. Average or "nice" fails.
   2. Technically excellent: sharp, well exposed, clean color. Fails: heavy or crunchy HDR, haze, blown skies, tourist-snapshot feel, visible watermark or text.
   3. Strong light or mood: golden or blue hour, storm light, fog, snow, night sky, dramatic weather, or bold graphic form.
   4. Crops well to 9:16. Look at the full frame: is there a tall slice that holds the subject without cutting it awkwardly? Record that slice's center as a focus point, x and y in percent of the full frame (50,50 = center).
   5. Not a near-duplicate of something already passed, and no single place more than 3 times overall.
   6. Fits a category (land, water, sea, city, arch, abst, flora, paint) and is from a legal source (Wikimedia Commons free license, public domain, or museum open access).
   7. House rules: no portraits of a single sitter, no people as the main subject, no animals as the main subject, no dead-animal still life, no visible Japanese or other script text, no maps, no aircraft, trains or vehicles as the subject, nothing grim.
   8. Composed vertically. The original image must be portrait (height greater than width), as the photographer or painter framed it. Trimming a portrait original to 9:16 is fine; cropping a landscape original into portrait fails, however good the image. (Garrett's rule, Dec 2 2026.) Check the original pixel size; the picker shows WxH and takes minr=1.01 to list only portrait originals.
   9. No people as a subject at all: no portraits of any kind, no groups, no children, no figures that draw the eye. (Garrett, Dec 2 2026.)
   10. One per artist and per shoot: no two pictures in the whole pool by the same photographer or painter, and none from the same shoot or series. Record the artist for every pick. (Garrett, Dec 2 2026.)
   11. Art, not just photos: keep paintings and other fine art (prints, watercolors, drawings in color) at about a quarter of the pool, all vertical originals, famous or museum-held.
   Entry: [Commons file title, category, tags, crop focus x %, crop focus y %]. */
var PICKS = [
  ["Bunker under the Milky Way.jpg", "land", "night", 50, 50],
  ["Reflet-tour-Eiffel-Paris-Luc-Viatour.jpg", "city", "evening rain", 50, 50],
  ["Bruegge View from Rozenhoedkaai.jpg", "city", "evening", 50, 50],
  ["Cataratas Victoria, Zambia-Zimbabue, 2018-07-27, DD 04.jpg", "land", "", 50, 50],
  ["Jomblang Cave - Indonesia 04.jpg", "land", "", 50, 50],
  ["Lipid Islands on Soap Bubble.jpg", "abst", "", 50, 50],
  ["Rime-ice-found-on-summit-cross.jpg", "land", "snow winter", 50, 50],
  ["Lençóis Maranhenses 2018.jpg", "land", "summer", 50, 60],
  ["Portland Japanese Garden maple.jpg", "flora", "autumn", 50, 50],
  ["Abstract sandstone ravine (Unsplash).jpg", "abst", "", 50, 50],
  ["Atlanta, United States (Unsplash fIywSGHYLYM).jpg", "arch", "", 50, 50],
  ["Stuttgart - West - Johanneskirche im Feuersee zur blauen Stunde.jpg", "city", "evening", 50, 50],
  ["McWay Falls Big Sur May 2011 001.jpg", "sea", "spring", 50, 50],
  ["Partnachklamm rb.jpg", "land", "winter snow", 50, 50],
  ["Multicolored aurora borealis pillar over Brastad.jpg", "land", "night", 50, 50],
  ["Crepuscular rays and fog in the early morning, Pozowice, Lesser Poland Voivodeship, 20261025 0647 6708.jpg", "land", "fog morning autumn sunrise", 50, 50],
  ["Blassenstein Kreuz mit Nebel 01.JPG", "land", "fog autumn", 50, 50],
  ["008 Milky way aligned with the Matterhorn reflecting in Stellisee Photo by Giles Laurent.jpg", "land", "night summer", 50, 50],
  ["NGC 6302 Hubble 2009.full.jpg", "abst", "night", 50, 50],
  ["USA Antelope-Canyon.jpg", "abst", "", 50, 50],
  ["Tower Bridge Lights.jpg", "city", "night", 50, 50],
  ["Ribeira da Janela (Madeira, Portugal), Ilheus da Rib -- 2025 -- 1582.jpg", "sea", "", 50, 50],
  ["Graz - Uhrenturm6.jpg", "city", "evening", 50, 50],
  ["Frederic Edwin Church - Niagara Falls, from the American Side - Google Art Project.jpg", "paint", "", 50, 50],
  ["Sunrise on the Matterhorn MET DT218107.jpg", "paint", "sunrise morning snow fog", 55, 50],
  ["Jan Davidsz de Heem - Vase of Flowers - 1099 - Mauritshuis.jpg", "paint", "", 50, 50],
  ["Two Arecaceae in the fields viewed through a hole in a tree stump in Laos at sunrise.jpg", "land", "sunrise morning", 50, 50],
  ["Claude Monet - Rouen Cathedral in the evening (1894) - Pushkin Museum Ж-3312.jpg", "paint", "evening", 50, 50],
  ["Hilma af Klint — The Ten Largest — Number 4 Youth.jpg", "paint", "", 50, 50],
  ["Snow crystals 2b.png", "abst", "winter snow", 50, 45],
  ["Winter-Regnitz-Baum-PC310023-PSD.jpg", "flora", "winter snow", 55, 50],
  ["New Brighton Pier during the sunset, Christchurch, New Zealand.jpg", "sea", "sunset evening", 50, 50],
  ["London MMB »1E6 Lightning.jpg", "city", "night storm", 55, 50],
  ["Falaises côtières stratifiées - Crique Millefeuille.jpg", "sea", "", 55, 50],
  ["Ostankino Tower.jpg", "city", "evening", 50, 50],
  ["St Nikolaus Mittelberg South Tyrol Rainbow.jpg", "land", "rain", 47, 50],
  ["Serra da Mantiqueira - Acauã Cabral (08).jpg", "land", "fog", 52, 50],
  ["Bouquet of Flowers MET DT245117.jpg", "paint", "", 50, 50],
  ["St Albans Choir 2, Hertfordshire, UK - Diliff.jpg", "arch", "", 50, 50],
  ["Black sea, black fog, sun&ice, polar sea.jpg", "sea", "fog winter", 50, 50],
  ["Benasque - Aigualluts - Árbol muerto 01.jpg", "flora", "bw", 58, 50],
  ["Aussichtsturm Bistumshöhe, 1901201452, ako-2.jpg", "arch", "", 50, 50],
  ["Jacob van Ruisdael - A Landscape with a Waterfall and a Castle on a Hill (National Gallery, London).jpg", "paint", "storm", 44, 50],
  ["Blau und Gelb 004 2024 09 08.jpg", "abst", "", 50, 50],
  ["Herfst in Historisch park Heremastate 01.jpg", "flora", "autumn fog morning", 50, 50]
];
