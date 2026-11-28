import { JournalStory } from '@/src/types';
import { IMG } from '@/src/data/products';

export const STORIES: JournalStory[] = [
  {
    id: 'story-1',
    slug: 'why-jute-matters-after-plastic',
    category: 'Material Ecology',
    title: 'Why Jute Still Matters in Everyday Bangladeshi Homes',
    titleBn: 'প্লাস্টিকের বিকল্প হিসেবে পাট আজও কেন জরুরি',
    excerpt:
      'How a monsoon-fed river crop that enriches paddy soil offers one of the most honest alternatives to single-use synthetics.',
    author: 'Farah Hossain',
    publishedAt: 'October 2025',
    readTime: '4 min read',
    coverImage: IMG.hero,
    content: [
      'Across Bangladesh, golden jute has never truly left our memory—even as cheap polypropylene bags flooded markets over the past three decades. Grown largely by smallholder farmers along the Padma, Jamuna, and Brahmaputra floodplains, jute thrives naturally on monsoon rainfall without heavy irrigation.',
      'What makes jute remarkable in rotation farming is what happens below the surface. Fallen jute leaves decompose right into the wet soil, adding organic nitrogen ahead of the Aman rice planting season. Every part of the stalk serves a purpose: the golden outer fibre becomes yarn and canvas, while the woody inner core (patkhori) is used in rural homes for fencing and cooking fuel.',
      'At Deshi, our goal is simple: make jute desirable again for daily city life—not as a fragile souvenir, but as sturdy laptop bags, breathable laundry hampers, and floor rugs that age gracefully and return cleanly to the soil.',
    ],
  },
  {
    id: 'story-2',
    slug: 'inside-faridpurs-wooden-pit-looms',
    category: 'Artisan Guilds',
    title: 'Inside Faridpur’s Morning Looms With Anwara Begum',
    titleBn: 'ফরিদপুরের তাঁতঘরে আনোয়ারা বেগমের সাথে একটি সকাল',
    excerpt:
      'A visit to Boalmari where eighteen women weave dense golden canvas at home without leaving their families behind.',
    author: 'Tariq Rahman',
    publishedAt: 'September 2025',
    readTime: '6 min read',
    coverImage: IMG.artisan,
    content: [
      'At seven in the morning in Boalmari, sunlight filters through bamboo-lattice windows onto wooden pit looms. Anwara Begum adjusts the warp tension by hand before passing the shuttle smoothly across forty threads of spun Tossa jute.',
      'Unlike factory floors far from home, neighborhood weaving clusters allow women artisans to balance skilled craft with family care and harvest schedules. Each batch is woven slowly, inspected thread by thread, and signed with the weaver’s cluster tag.',
      'When you carry a Padma Structured Tote, you are holding roughly four hours of focused hand-weaving and fair, direct compensation paid straight to the guild.',
    ],
  },
  {
    id: 'story-3',
    slug: 'living-with-warm-natural-textures',
    category: 'Home & Living',
    title: 'Designing Calm Spaces With Undyed Golden Fibre',
    titleBn: 'রংহীন সোনালি পাটে ঘর সাজানোর সহজ উপায়',
    excerpt:
      'Pairing raw braided jute, unbleached cotton, and terracotta pots for rooms that feel breathable in humid summers.',
    author: 'Samira Khan',
    publishedAt: 'August 2025',
    readTime: '3 min read',
    coverImage: IMG.baskets,
    content: [
      'Tropical cities like Dhaka and Chattogram feel noticeably calmer when interiors let natural materials breathe. Synthetic rugs and plastic storage tubs trap heat and reflect harsh artificial light.',
      'Start with one grounding piece: a handloomed Rajshahi diamond rug beneath a wooden coffee table, or two coiled Jamalpur planters beside a sunlit balcony door. Undyed jute carries subtle variations from honey gold to warm wheat—each strand reflecting the river water where it was retted.',
      'Care is equally unhurried: shake rugs outdoors once a week, keep baskets out of standing water, and enjoy the quiet patina that develops over time.',
    ],
  },
];
