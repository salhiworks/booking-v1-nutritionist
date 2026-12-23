import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * The square ones all follow one rule: seen from above, one round thing in the middle.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  alt: string
}

export const images = {
  citrus: { src: asset('/images/citrus.webp'), alt: 'A halved grapefruit among slices of orange, lemon and lime' },
  egg: { src: asset('/images/egg.webp'), alt: 'One egg on a pink plate' },
  nectarines: { src: asset('/images/nectarines.webp'), alt: 'Nectarines in a red bowl on a wooden board' },
  loaf: { src: asset('/images/loaf.webp'), alt: 'A round loaf of bread dusted with flour' },
  soup: { src: asset('/images/soup.webp'), alt: 'A bowl of yellow soup with leaves and seeds on top' },
  cabbage: { src: asset('/images/cabbage.webp'), alt: 'A red cabbage cut in half' },
  figs: { src: asset('/images/figs.webp'), alt: 'A bowl of ripe figs' },
  hazelnuts: { src: asset('/images/hazelnuts.webp'), alt: 'A white bowl full of peeled hazelnuts' },
  tomatoes: {
    src: asset('/images/tomatoes.webp'),
    srcSet: `${asset('/images/tomatoes-720.webp')} 720w, ${asset('/images/tomatoes.webp')} 1120w`,
    alt: 'Large and small tomatoes on a stone counter in the sun, some cut in half',
  },
  pumpkin: { src: asset('/images/pumpkin.webp'), alt: 'An orange squash seen from above' },
} satisfies Record<string, SiteImage>
