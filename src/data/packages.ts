// ---------------------------------------------------------------------------
// EDIT ME: Packages shown on the Packages page and in the booking flow.
// All prices below are DEMO placeholders — replace with real pricing.
// `price: null` is used for the Custom Package, shown as "Let's talk".
// ---------------------------------------------------------------------------
import { Package } from '@/types';

export const packages: Package[] = [
  {
    id: 'pkg-bridal',
    slug: 'bridal-package',
    name: 'Bridal Package',
    description:
      'Everything you need to feel like the most beautiful version of yourself on your wedding day, from pre-bridal touch-ups to the final look.',
    included: [
      { label: 'Bridal HD/Airbrush makeup' },
      { label: 'Hairstyling & draping' },
      { label: 'Pre-bridal skin prep' },
      { label: 'Touch-up kit for the day' },
      { label: 'One trial session' },
    ],
    price: 45000,
    image: 'https://picsum.photos/seed/rm-pkg-bridal/900/700',
    popular: true,
  },
  {
    id: 'pkg-engagement',
    slug: 'engagement-package',
    name: 'Engagement Package',
    description:
      'A romantic, photo-ready look for your engagement — soft glam makeup paired with hairstyling suited to your outfit.',
    included: [
      { label: 'Engagement HD makeup' },
      { label: 'Hairstyling (curls / updo)' },
      { label: 'Skin prep & priming' },
      { label: 'Touch-up kit' },
    ],
    price: 20000,
    image: 'https://picsum.photos/seed/rm-pkg-engagement/900/700',
  },
  {
    id: 'pkg-party',
    slug: 'party-package',
    name: 'Party Package',
    description:
      'Quick, polished glam for sangeets, cocktail parties and celebrations — designed for one flawless evening.',
    included: [
      { label: 'Party makeup' },
      { label: 'Basic hairstyling' },
      { label: 'Lashes included' },
    ],
    price: 10000,
    image: 'https://picsum.photos/seed/rm-pkg-party/900/700',
  },
  {
    id: 'pkg-bridal-reception',
    slug: 'bridal-reception-package',
    name: 'Bridal + Reception Package',
    description:
      'Two complete looks for two important days — your wedding ceremony and the reception that follows — bundled at a better value.',
    included: [
      { label: 'Full bridal look' },
      { label: 'Full reception look' },
      { label: 'Hairstyling for both events' },
      { label: 'Draping for both events' },
      { label: 'Two trial sessions' },
    ],
    price: 75000,
    image: 'https://picsum.photos/seed/rm-pkg-bridal-reception/900/700',
  },
  {
    id: 'pkg-custom',
    slug: 'custom-package',
    name: 'Custom Package',
    description:
      "Planning a multi-event wedding, a group booking, or something specific? Let's build a package around your exact requirements.",
    included: [
      { label: 'Fully tailored service list' },
      { label: 'Flexible number of events' },
      { label: 'Group / family bookings available' },
    ],
    price: null,
    isCustom: true,
    image: 'https://picsum.photos/seed/rm-pkg-custom/900/700',
  },
];
