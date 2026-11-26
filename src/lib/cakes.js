// All photos are served by Unsplash. Prices are sample values for the demo.
const photo = (id, width = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;

export const HERO_PHOTO = photo('1542826438-bd32f43d626f', 1600);

const cake = (id, name, price, photoId, description) => ({
  id,
  name,
  price,
  image: photo(photoId),
  description,
});

export const BEST_SELLERS = [
  cake('red-velvet', 'Red Velvet Cake', 34.99, '1602630209855-dceac223adfe',
    'Soft cocoa sponge in deep red, layered with cream cheese frosting.'),
  cake('strawberry-shortcake', 'Strawberry Shortcake', 24.99, '1602663491496-73f07481dbea',
    'Light sponge, whipped cream and fresh strawberries.'),
  cake('black-forest', 'Black Forest Cake', 29.99, '1606890737304-57a1ca8a5b62',
    'Chocolate layers with cherries and whipped cream.'),
  cake('forest-cupcakes', 'Black Forest Cupcakes', 18.99, '1574085733277-851d9d856a3a',
    'Chocolate cupcakes topped with cream and a cherry.'),
  cake('fudge-cupcakes', 'Chocolate Fudge Cupcakes', 16.99, '1550617931-e17a7b70dce2',
    'Rich cupcakes with a swirl of chocolate buttercream.'),
  cake('chocolate-layer', 'Chocolate Layer Slice', 8.99, '1517427294546-5aa121f68e8a',
    'A tall slice of moist chocolate cake with creamy filling.'),
];

export const THEMED_CAKES = [
  cake('rose', 'Rose Celebration Cake', 44.99, '1624137308741-4d163744b62a',
    'A smooth white cake dressed with soft pink roses.'),
  cake('candy-pour', 'Candy Pour Cake', 39.99, '1557979619-445218f326b9',
    'A playful cake with candy spilling down the side.'),
  cake('drip-birthday', 'Chocolate Drip Birthday Cake', 42.99, '1579306194873-1be32997525a',
    'Chocolate drip and piped rosettes, ready for the candles.'),
  cake('midnight', 'Midnight Chocolate Cake', 31.99, '1518047601542-79f18c655718',
    'Dark chocolate cake finished with cream peaks and flakes.'),
];

export const ALL_CAKES = [...BEST_SELLERS, ...THEMED_CAKES];

/** The same cake all day, a different one the next day. */
export function todaysSpecial(date = new Date(), cakes = ALL_CAKES) {
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  return cakes[dayNumber % cakes.length];
}
