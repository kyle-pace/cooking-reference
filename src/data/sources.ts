// Background sources for the ratios and the blends and sauces: the English Wikipedia article
// for what each one is, with its Wikidata item. The amounts on those pages are the reference's
// own (common kitchen knowledge, compared across published versions), so these sources say what
// a thing is and where it comes from, not what the numbers should be. The pages, foundations.json
// and the MCP server all say that plainly.
//
// Kept here, one line per entry, so a ratio or blend file stays about the cooking. foundations.ts
// merges them in and fails the build if a slug here has no entry, so a renamed slug can't leave a
// source behind.
import { wp, type Source } from './types';

export const ratioSources: Record<string, Source[]> = {
  // Coffee
  'pour-over': [wp('Drip coffee', 'Q1155703'), wp('Coffee preparation', 'Q19903001')],
  'french-press': [wp('French press', 'Q1147545')],
  espresso: [wp('Espresso', 'Q180289')],
  // Doughs and batters
  'bread-dough': [wp('Bread', 'Q7802')],
  'pizza-dough': [wp('Pizza', 'Q177'), wp('Bread', 'Q7802')],
  'fresh-pasta': [wp('Pasta', 'Q178')],
  'pie-dough': [wp('Shortcrust pastry', 'Q1959325')],
  biscuits: [wp('Biscuit (bread)', 'Q4917272')],
  pancakes: [wp('Pancake', 'Q44541')],
  crepes: [wp('Crêpe', 'Q12200')],
  muffins: [wp('Muffin', 'Q207220')],
  'pound-cake': [wp('Pound cake', 'Q29443')],
  shortbread: [wp('Shortbread', 'Q652695')],
  // Salt
  'wet-brine': [wp('Brining', 'Q911646'), wp('Brine', 'Q214403')],
  'salt-for-meat': [wp('Salting (food)', 'Q29560')],
  meatballs: [wp('Meatball', 'Q4831844')],
  'gravlax-cure': [wp('Gravlax', 'Q252630'), wp('Cured salmon', 'Q5194699')],
  'quick-pickle': [wp('Pickling', 'Q1503967')],
  // Grains
  rice: [wp('Rice', 'Q5090'), wp('Cooked rice', 'Q523224')],
  'sushi-rice': [wp('Sushi', 'Q46383'), wp('Cooked rice', 'Q523224')],
  polenta: [wp('Polenta', 'Q131607')],
  oats: [wp('Oatmeal', 'Q2089240'), wp('Porridge', 'Q186817')],
  congee: [wp('Congee', 'Q878624')],
  // Stocks
  stock: [wp('Stock (food)', 'Q3075310')],
  dashi: [wp('Dashi', 'Q851746')],
  // Sauces
  vinaigrette: [wp('Vinaigrette', 'Q847441')],
  mayonnaise: [wp('Mayonnaise', 'Q167893')],
  bechamel: [wp('Béchamel sauce', 'Q209974'), wp('Roux', 'Q746427')],
  'pan-sauce': [wp('Deglazing (cooking)', 'Q322444')],
  'cornstarch-slurry': [wp('Corn starch', 'Q3393961'), wp('Thickening agent', 'Q911138')],
  teriyaki: [wp('Teriyaki', 'Q647175')],
  'nuoc-cham': [wp('Nước chấm', 'Q1324118')],
  // Sweets
  custard: [wp('Custard', 'Q625825')],
  'creme-anglaise': [wp('Crème anglaise', 'Q1342574'), wp('Custard', 'Q625825')],
  ganache: [wp('Ganache', 'Q1242466')],
  'simple-syrup': [wp('Syrup', 'Q6584340')],
};

export const blendSources: Record<string, Source[]> = {
  // South Asia
  'garam-masala': [wp('Garam masala', 'Q14624')],
  'curry-powder': [wp('Curry powder', 'Q1144935')],
  'panch-phoron': [wp('Panch phoron', 'Q241933')],
  'chaat-masala': [wp('Chaat masala', 'Q1068141')],
  'sambar-powder': [wp('Sambar (dish)', 'Q188420')],
  // East Asia
  'five-spice': [wp('Five-spice powder', 'Q1051492')],
  'shichimi-togarashi': [wp('Shichimi', 'Q1148919')],
  furikake: [wp('Furikake', 'Q1044246')],
  ponzu: [wp('Ponzu', 'Q2722814')],
  ssamjang: [wp('Ssamjang', 'Q908304')],
  'chili-oil': [wp('Chili oil', 'Q1026822')],
  // Southeast Asia
  'red-curry-paste': [wp('Red curry', 'Q1721014')],
  'green-curry-paste': [wp('Green curry', 'Q629345')],
  'sambal-oelek': [wp('Sambal', 'Q1056554')],
  // Middle East and the Caucasus
  zaatar: [wp("Za'atar", 'Q148306')],
  baharat: [wp('Baharat', 'Q538656')],
  advieh: [wp('Advieh', 'Q2068389')],
  hawaij: [wp('Hawaij', 'Q536829')],
  'khmeli-suneli': [wp('Khmeli suneli', 'Q1075478')],
  toum: [wp('Toum', 'Q1095315')],
  // Africa
  dukkah: [wp('Duqqa', 'Q2291557')],
  'ras-el-hanout': [wp('Ras el hanout', 'Q1067261')],
  harissa: [wp('Harissa', 'Q966327')],
  chermoula: [wp('Chermoula', 'Q1070271')],
  berbere: [wp('Berbere', 'Q818763')],
  'suya-spice': [wp('Suya', 'Q7650627')],
  // Europe
  'herbes-de-provence': [wp('Herbes de Provence', 'Q913548')],
  'quatre-epices': [wp('Quatre épices', 'Q602006')],
  'fines-herbes': [wp('Fines herbes', 'Q1412533')],
  persillade: [wp('Persillade', 'Q3070155')],
  gremolata: [wp('Gremolata', 'Q429383')],
  pesto: [wp('Pesto', 'Q9896')],
  // The Americas and the Caribbean
  jerk: [wp('Jerk (cooking)', 'Q6127463')],
  'cajun-seasoning': [wp('Cajun cuisine', 'Q969579')],
  'chili-powder': [wp('Chili powder', 'Q1072946')],
  'taco-seasoning': [wp('Taco', 'Q191655'), wp('Spice mix', 'Q1521067')],
  'adobo-seasoning': [wp('Adobo', 'Q360459')],
  'seafood-seasoning': [wp('Old Bay Seasoning', 'Q7083444')],
  'pumpkin-pie-spice': [wp('Pumpkin pie spice', 'Q2623066')],
  chimichurri: [wp('Chimichurri', 'Q1073142')],
};
