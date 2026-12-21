/**
 * The places on the aerial picture. `x` and `y` are the centre of each in
 * percent of the picture; `reach` is how far the light spreads around it, in
 * percent of the picture's width.
 */
export const places = [
  { id: 'pool', x: 46, y: 84, reach: 34, photo: '/images/place-pool.jpeg' },
  {
    id: 'hotTub',
    x: 17,
    y: 60,
    reach: 16,
    photo: '/images/place-hot-tub.jpeg',
  },
  { id: 'sauna', x: 18, y: 47, reach: 17, photo: '/images/place-sauna.jpeg' },
  { id: 'lounge', x: 11, y: 82, reach: 20, photo: '/images/place-lounge.jpeg' },
  { id: 'grill', x: 82, y: 33, reach: 17, photo: '/images/place-grill.jpeg' },
  {
    id: 'house',
    x: 41,
    y: 20,
    reach: 36,
    photo: '/images/living-room-03.jpeg',
  },
] as const;

export type PlaceId = (typeof places)[number]['id'];
