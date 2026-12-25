/* Where she passes on the way west. Names, miles and facts match the game's src/game/tiers.ts. */
export const LANDMARKS = [
  { mile: 0, name: 'The bike circle', fact: 'Davis painted some of the country’s first bike lanes in 1967.' },
  { mile: 1, name: 'The Arboretum', fact: 'It follows the old north channel of Putah Creek.' },
  { mile: 4.4, name: 'Plainfield', fact: 'Sunflowers one way, tomatoes the other.' },
  { mile: 12.6, name: 'Winters', fact: 'The last flat road before the hills.' },
  { mile: 20, name: 'Monticello Dam', fact: 'It’s 304 feet tall. She did not look down.' },
  { mile: 27, name: 'Lake Berryessa', fact: 'The old town of Monticello is at the bottom of it.' },
  { mile: 34, name: 'Napa', fact: 'In 1976 its wines beat France’s best in a blind tasting in Paris.' },
  { mile: 43, name: 'Sonoma', fact: 'The Bear Flag first went up here, in 1846.' },
  { mile: 53, name: 'Petaluma', fact: 'It used to call itself the Egg Basket of the World.' },
  { mile: 59, name: 'Two Rock', fact: 'Dairy country. She knows people here.' },
  { mile: 66.5, name: 'Tomales', fact: 'That smell is the ocean.' },
  { mile: 70, name: 'The Pacific Ocean', fact: 'Out of road. Perfect ride.' },
];

/** The last landmark she has reached. The small allowance lets her "arrive" as she eases to a stop. */
export const stopIndex = (mile) => {
  let i = 0;
  while (i < LANDMARKS.length - 1 && LANDMARKS[i + 1].mile <= mile + 0.1) i++;
  return i;
};
