
import { Outfit } from './types';

export const OUTFITS: (Outfit & { category: string })[] = [
  {
    id: 'distressed-brown-biker',
    category: 'Jackets',
    name: 'Distressed Coffee Biker',
    description: 'Vintage-style distressed dark brown leather jacket with robust shoulder stitching and chest zips.',
    thumbnail: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=600&fit=crop',
    prompt: 'A dark brown, almost coffee-colored, distressed leather biker jacket. It has horizontal quilted stitching on the shoulders and upper arms. Two zippered chest pockets and a stand-up collar with a snap button. The leather looks aged and textured.'
  },
  {
    id: 'tan-quilted-leather',
    category: 'Jackets',
    name: 'Heritage Tan Biker',
    description: 'Smooth tan brown leather jacket featuring diamond-quilted shoulders and a clean modern fit.',
    thumbnail: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400&h=600&fit=crop',
    prompt: 'A premium tan brown leather jacket with diamond-quilted pattern on the shoulders and upper arms. It has vertical zippered chest pockets and horizontal waist pockets. The collar is a simple mandarin style. The leather is smooth and consistent in color.'
  },
  {
    id: 'gp-black-hoodie',
    category: 'Casual',
    name: 'GP Urban Hoodie',
    description: 'Minimalist black hoodie with a bold white logo and premium fleece finish.',
    thumbnail: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=600&fit=crop',
    prompt: 'A solid black streetwear hoodie featuring a large bold white "GP" logo printed on the chest. It has a front kangaroo pocket and matching black drawstrings. The fit is relaxed and modern.'
  },
  {
    id: 'brown-utility-windbreaker',
    category: 'Casual',
    name: 'Utility Windbreaker',
    description: 'Lightweight brown utility jacket with a hood and multiple pocket details.',
    thumbnail: 'https://images.unsplash.com/photo-1544022613-e87f17a784d2?w=400&h=600&fit=crop',
    prompt: 'A medium brown lightweight hooded windbreaker jacket. It has a full front zipper and a clean, utilitarian design. Worn casually over a black t-shirt.'
  },
  {
    id: 'green-floral-silk-saree',
    category: 'Traditional',
    name: 'Verdant Floral Silk',
    description: 'Emerald green silk saree with traditional yellow and black floral borders.',
    thumbnail: 'https://images.unsplash.com/photo-1610030469668-935102a9e55c?w=400&h=600&fit=crop',
    prompt: 'A deep emerald green silk saree with a dark border featuring yellow and orange floral motifs. The saree has a subtle self-print pattern and is draped over a black velvet sleeveless blouse.'
  },
  {
    id: 'vibrant-blue-kanjivaram',
    category: 'Traditional',
    name: 'Azure Festive Silk',
    description: 'Vibrant royal blue saree with intricate gold and red ethnic patterns.',
    thumbnail: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=600&fit=crop',
    prompt: 'A vibrant royal blue silk saree with gold zari borders and scattered red floral motifs. It is draped in a traditional way, showcasing a heavy ornamental pallu.'
  },
  {
    id: 'bottle-green-peach-saree',
    category: 'Traditional',
    name: 'Bottle Green Classic',
    description: 'Elegant bottle green saree paired with a peach designer blouse and floral pallu.',
    thumbnail: 'https://images.unsplash.com/photo-1610030469911-d13063f25c7e?w=400&h=600&fit=crop',
    prompt: 'A bottle green silk saree with beige floral embroidery on the lower half. It is paired with a contrasting peach-colored silk blouse and a pallu featuring large floral prints.'
  },
  {
    id: 'royal-maroon-shawl',
    category: 'Traditional',
    name: 'Heritage Maroon Shawl',
    description: 'Luxurious maroon wool shawl with black paisley prints, worn over a cream Panjabi.',
    thumbnail: 'https://images.unsplash.com/photo-1606141381152-4740266f8f53?w=400&h=600&fit=crop',
    prompt: 'A large, thick maroon pashmina wool shawl with black paisley patterns draped over one shoulder. It is worn over a traditional cream-colored Panjabi.'
  },
  {
    id: 'dhaka-silk-panjabi-cream',
    category: 'Traditional',
    name: 'Royal Cream Panjabi',
    description: 'Classic off-white silk Panjabi with minimal golden embroidery.',
    thumbnail: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=400&h=600&fit=crop',
    prompt: 'A traditional off-white raw silk Panjabi for men. It has a high mandarin collar with subtle golden thread embroidery on the neck and placket.'
  }
];
