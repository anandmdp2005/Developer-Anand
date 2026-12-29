export interface GalleryPhoto {
  id: string;
  slotLabel: string;
  /**
   * Local image path inside `/public` (e.g. '/assets/aistudio/my_photo.jpeg').
   * Leave empty (`''`) for an open replaceable slot.
   */
  src: string;
  alt: string;
  caption: string;
}

/**
 * DEVELOPER ANAND – Personal Photo Gallery Configuration
 * --------------------------------------------------------------------
 * How to add, replace, or remove photos permanently:
 * 1. Copy your image file into `/public/assets/aistudio/` (or `/public/gallery/`).
 * 2. Update the `src` field below with its path (e.g. '/assets/aistudio/photo.jpg').
 * 3. Update `caption` and `alt` text as desired.
 * 4. Add more objects to this array to expand beyond 10 photos.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-01',
    slotLabel: '01',
    src: '/assets/aistudio/101_84fb3170.jpeg',
    alt: 'Anand Raghavan professional studio portrait in black shirt',
    caption: 'My Professional Look',
  },
  {
    id: 'gallery-02',
    slotLabel: '02',
    src: '/assets/aistudio/100_fe71578b.jpeg',
    alt: 'Anand Raghavan smiling outdoors giving a thumbs up',
    caption: 'Developer Anand',
  },
  {
    id: 'gallery-03',
    slotLabel: '03',
    src: '/assets/aistudio/102_80c1e5d3.jpeg',
    alt: 'Anand Raghavan candid outdoor portrait',
    caption: 'Personal Photography',
  },
  {
    id: 'gallery-04',
    slotLabel: '04',
    src: '/assets/aistudio/104_b41ab53d.jpeg',
    alt: 'Anand Raghavan outdoor portrait in white patterned shirt',
    caption: 'Special Moments',
  },
  {
    id: 'gallery-05',
    slotLabel: '05',
    src: '/assets/aistudio/105_04d27430.jpeg',
    alt: 'Anand Raghavan evening portrait beneath trees',
    caption: 'My Memories',
  },
  {
    id: 'gallery-06',
    slotLabel: '06',
    src: '/assets/aistudio/106_0b2e60e6.jpeg',
    alt: 'Anand Raghavan sitting outdoors on a stone bench in a park',
    caption: 'Exploring Outdoors',
  },
  {
    id: 'gallery-07',
    slotLabel: '07',
    src: '/assets/aistudio/1000_5c1f4dd7.jpeg',
    alt: 'Anand Raghavan sitting on his motorcycle at night',
    caption: 'Night Ride',
  },
  {
    id: 'gallery-08',
    slotLabel: '08',
    src: '/assets/aistudio/file_00000000ab8481f4823b066a078978e2_be76a0d0.jpg',
    alt: 'Anand Raghavan standing outdoors at a wildlife park with an elephant behind him',
    caption: 'Wildlife Moments',
  },
  {
    id: 'gallery-09',
    slotLabel: '09',
    src: '',
    alt: 'Replaceable photo slot 9',
    caption: 'Add Photo 09',
  },
  {
    id: 'gallery-10',
    slotLabel: '10',
    src: '',
    alt: 'Replaceable photo slot 10',
    caption: 'Add Photo 10',
  },
];
