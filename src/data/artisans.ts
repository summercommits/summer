import { ArtisanProfile } from '@/src/types';
import { IMG } from '@/src/data/products';

export const ARTISANS: ArtisanProfile[] = [
  {
    id: 'art-1',
    name: 'Anwara Begum',
    nameBn: 'আনোয়ারা বেগম',
    role: 'Master Pit-Loom Weaver & Co-op Lead',
    district: 'Faridpur',
    yearsExperience: 28,
    specialty: 'Tight-weave canvas totes & braided floor rugs',
    quote: 'Every knot carries the rhythm of the Padma river and our shared pride.',
    story:
      'Anwara learned hand-weaving beside her mother in Boalmari, Faridpur. Today she mentors 18 women weavers in her neighborhood guild, working flexible daytime hours from home.',
    image: IMG.artisan,
  },
  {
    id: 'art-2',
    name: 'Morium Khatun',
    nameBn: 'মরিয়ম খাতুন',
    role: 'Coiled Basketry Specialist',
    district: 'Jamalpur',
    yearsExperience: 16,
    specialty: 'Ribbed planters, nesting bins, and tea coasters',
    quote: 'When a basket holds its shape without glue or plastic, you know the hand tension was true.',
    story:
      'Leading a 12-woman basketry circle along the Brahmaputra basin, Morium experiments with tight spiral stitching that gives Deshi planters their signature sturdy ribs.',
    image: IMG.baskets,
  },
  {
    id: 'art-3',
    name: 'Kamrul Hasan',
    nameBn: 'কামরুল হাসান',
    role: 'Second-Generation Loom Craftsman',
    district: 'Rangpur',
    yearsExperience: 21,
    specialty: 'Geometric diamond rugs & desk mats',
    quote: 'Good jute feels firm in the hand at first, then softens gently over years of living with you.',
    story:
      'Kamrul works directly with smallholder jute farmers in Rangpur to select sun-cured Tossa stalks before dyeing-free geometric weaving.',
    image: IMG.rug,
  },
  {
    id: 'art-4',
    name: 'Salma Akter',
    nameBn: 'সালমা আক্তার',
    role: 'Knotting & Fine Crochet Artisan',
    district: 'Tangail',
    yearsExperience: 12,
    specialty: 'Wall tapestries, crochet hats, and gift wraps',
    quote: 'Traditional shika knotting deserves a quiet place in modern Bangladeshi apartments.',
    story:
      'Trained in heritage Tangail handcraft, Salma adapts classic rural macramé techniques into lightweight wall hangings and reusable gift wraps.',
    image: IMG.hero,
  },
  {
    id: 'art-5',
    name: 'Rafiqul Islam',
    nameBn: 'রফিকুল ইসলাম',
    role: 'Travel Goods & Leather Finisher',
    district: 'Narsingdi',
    yearsExperience: 19,
    specialty: 'Duffles, brass hardware, and jute footwear',
    quote: 'Strong jute paired with honest brass hardware outlasts synthetic travel bags every time.',
    story:
      'Rafiqul runs a small family workshop in Narsingdi combining locally woven jute canvas with vegetable-tanned straps and hand-set rivets.',
    image: IMG.duffle,
  },
  {
    id: 'art-6',
    name: 'Jahanara Begum',
    nameBn: 'জাহানারা বেগম',
    role: 'Fine-Gauge Stitching Lead',
    district: 'Narayanganj',
    yearsExperience: 14,
    specialty: 'Evening clutches, lunch carriers, and storage boxes',
    quote: 'Seeing our river-grown fibre carried across Dhaka offices brings deep satisfaction.',
    story:
      'Working from Sonargaon, Jahanara oversees quality stitching and unbleached cotton linings so every bag interior feels as thoughtful as the outside.',
    image: IMG.tote,
  },
];
