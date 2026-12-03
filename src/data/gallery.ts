export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  locationNote: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-pour',
    src: '/src/assets/images/hero_coffee_pour_1796282319653.jpg',
    alt: 'Barista pouring a V60 pour-over beside a fresh espresso pull on cedarwood counter',
    caption: 'Morning V60 pour-over and espresso pull at the cedarwood bar.',
    locationNote: 'Brew Bar · 8:30 AM',
  },
  {
    id: 'gallery-terrace',
    src: '/src/assets/images/story_interior_1796282322979.jpg',
    alt: 'Sunlit cedarwood café interior opening out to a terrace overlooking the Dehradun foothills',
    caption: 'The cedarwood terrace looking out towards the Rajpur valley.',
    locationNote: 'Upper Terrace · Golden Hour',
  },
  {
    id: 'gallery-cappuccino',
    src: '/src/assets/images/sig_cappuccino_1796282321233.jpg',
    alt: 'Stoneware cup of cappuccino with rosetta latte art and brass spoon',
    caption: 'Hand-thrown speckled stoneware cappuccino dusted with dark cocoa.',
    locationNote: 'Morning Rituals',
  },
  {
    id: 'gallery-croissant',
    src: '/src/assets/images/sig_croissant_1796282323246.jpg',
    alt: 'Freshly baked laminated chocolate croissant on a handmade ceramic plate',
    caption: 'Small-batch laminated chocolate croissant straight from the bakehouse.',
    locationNote: 'Bakehouse · First Batch',
  },
  {
    id: 'gallery-coldbrew',
    src: '/src/assets/images/sig_cold_brew_1796282322703.jpg',
    alt: 'Himalayan cold brew coffee over hand-cut ice with forest light in the background',
    caption: '18-hour Himalayan cold brew over hand-cut ice.',
    locationNote: 'Garden Courtyard',
  },
  {
    id: 'gallery-hazelnut',
    src: '/src/assets/images/sig_hazelnut_latte_1796282322254.jpg',
    alt: 'Warm hazelnut latte in a ribbed glass mug topped with roasted hazelnuts',
    caption: 'House-toasted hazelnut praline latte in ribbed glass.',
    locationNote: 'Window Corner',
  },
];
