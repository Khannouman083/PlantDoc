import type { Disease, Scan } from './types';

export const diseases: Disease[] = [
  {
    id: 'disease-1',
    slug: 'powdery-mildew',
    name: 'Powdery Mildew',
    scientificName: 'Erysiphe cichoracearum',
    description: 'A fungal disease that affects a wide variety of plants. It is easily recognizable by its white, powdery spots on leaves and stems.',
    symptoms: [
      'White, powdery spots on leaves, stems, and flowers.',
      'Leaves may turn yellow and dry out.',
      'Distorted shoots.',
      'Flowers and fruit may be stunted or malformed.',
    ],
    causes: [
      'High humidity at night and low humidity during the day.',
      'Poor air circulation.',
      'Shady conditions.',
      'Overcrowded planting.',
    ],
    prevention: [
      'Choose resistant plant varieties.',
      'Ensure good air circulation by pruning and proper spacing.',
      'Water plants from below to keep foliage dry.',
      'Avoid over-fertilizing with nitrogen.',
    ],
    treatments: [
      'Prune and destroy infected parts.',
      'Apply fungicides, such as sulfur, neem oil, or potassium bicarbonate.',
      'Use a homemade remedy of milk and water spray.',
      'Increase air circulation.',
    ],
    imageId: 'powdery-mildew',
  },
  {
    id: 'disease-2',
    slug: 'black-spot',
    name: 'Black Spot',
    scientificName: 'Diplocarpon rosae',
    description: 'A common fungal disease affecting roses. It weakens the plant and makes it unsightly, but is rarely fatal.',
    symptoms: [
      'Circular black spots with fringed margins on the upper side of leaves.',
      'Yellowing around the spots.',
      'Leaves may drop prematurely.',
      'Reduced plant vigor.',
    ],
    causes: [
      'Fungus spores that are spread by water splash.',
      'Wet and humid conditions for extended periods (at least 7 hours).',
      'Spores overwintering in fallen leaves and infected canes.',
    ],
    prevention: [
      'Plant resistant rose varieties.',
      'Keep foliage dry by watering the soil, not the leaves.',
      'Prune plants to improve air circulation.',
      'Clean up fallen leaves and debris around the plants.',
    ],
    treatments: [
      'Remove and dispose of infected leaves.',
      'Apply fungicides labeled for black spot, such as those containing chlorothalonil or myclobutanil.',
      'Neem oil can be effective as a preventative and treatment.',
    ],
    imageId: 'black-spot',
  },
  {
    id: 'disease-3',
    slug: 'rust-disease',
    name: 'Rust',
    scientificName: 'Pucciniales',
    description: 'A group of fungal diseases that affect many types of plants. Rusts are named for the reddish-orange, powdery pustules that appear on infected plants.',
    symptoms: [
      'Small, reddish-orange, yellow, or brown pustules on the undersides of leaves.',
      'Yellow or white spots on the upper surfaces of leaves.',
      'Stunted growth and leaf distortion.',
      'Premature leaf drop.',
    ],
    causes: [
      'Specific fungi that are often host-specific.',
      'Spores spread by wind and water.',
      'Mild, moist weather conditions.',
    ],
    prevention: [
      'Plant resistant varieties.',
      'Avoid overhead watering.',
      'Ensure good air circulation.',
      'Remove and destroy infected plant material.',
    ],
    treatments: [
      'Prune affected areas to increase airflow.',
      'Apply sulfur or copper-based fungicides.',
      'Use neem oil as a less toxic alternative.',
    ],
    imageId: 'rust-disease',
  },
  {
    id: 'disease-4',
    slug: 'downy-mildew',
    name: 'Downy Mildew',
    scientificName: 'Peronosporaceae',
    description: 'A disease of plants caused by oomycetes, or water molds. It appears as fuzzy or downy patches, typically on the undersides of leaves.',
    symptoms: [
        'Yellow to pale green spots on the upper surfaces of leaves.',
        'Gray or purplish downy growth on the undersides of leaves.',
        'Leaves may curl, wither, and die.',
        'Stunted plant growth.'
    ],
    causes: [
        'Cool, moist conditions with high humidity.',
        'Spores are spread by wind, rain, and contaminated tools.',
        'Infected plant debris left in the garden.'
    ],
    prevention: [
        'Ensure good air circulation and sunlight exposure.',
        'Avoid overhead watering, especially late in the day.',
        'Rotate crops and remove plant debris after harvest.',
        'Choose resistant cultivars when available.'
    ],
    treatments: [
        'Remove and destroy infected leaves or plants immediately.',
        'Apply copper-based fungicides or other appropriate fungicides.',
        'Improve air flow around plants.'
    ],
    imageId: 'downy-mildew',
  },
  {
      id: 'disease-5',
      slug: 'early-blight',
      name: 'Early Blight',
      scientificName: 'Alternaria solani',
      description: 'A common fungal disease that primarily affects tomatoes and potatoes. It causes characteristic "bullseye" lesions on leaves, stems, and fruit.',
      symptoms: [
          'Dark, concentric rings (bullseye pattern) on lower leaves.',
          'Lesions enlarge and leaves may turn yellow and drop.',
          'Dark, sunken lesions on stems and fruit.',
          'Reduced plant vigor and fruit yield.'
      ],
      causes: [
          'Warm, humid weather with frequent rainfall or overhead irrigation.',
          'Fungus overwinters in infected plant debris and soil.',
          'Stressed plants are more susceptible.'
      ],
      prevention: [
          'Practice crop rotation (avoid planting tomatoes/potatoes in the same spot for 2-3 years).',
          'Mulch around the base of plants to reduce soil splash.',
          'Keep foliage dry by using drip irrigation.',
          'Maintain plant health with proper fertilization.'
      ],
      treatments: [
          'Remove and dispose of infected lower leaves.',
          'Apply fungicides containing chlorothalonil or mancozeb at first sign of disease.',
          'Ensure good garden sanitation.'
      ],
      imageId: 'early-blight',
  },
  {
      id: 'disease-6',
      slug: 'septoria-leaf-spot',
      name: 'Septoria Leaf Spot',
      scientificName: 'Septoria lycopersici',
      description: 'A widespread fungal disease of tomatoes and other members of the nightshade family, causing numerous small spots on the leaves.',
      symptoms: [
          'Many small, water-soaked spots on lower leaves that enlarge to about 1/8 inch.',
          'Spots develop gray or tan centers with dark borders.',
          'Tiny black specks (fruiting bodies of the fungus) may appear in the center of spots.',
          'Affected leaves turn yellow, wither, and fall off.'
      ],
      causes: [
          'Fungus survives on infected plant debris or on solanaceous weeds.',
          'Spores are spread by splashing water and wind.',
          'Moderate temperatures and high humidity favor disease development.'
      ],
      prevention: [
          'Remove infected debris and control weeds.',
          'Improve air circulation between plants.',
          'Mulch plants to prevent water splashing from the soil.',
          'Avoid overhead watering.'
      ],
      treatments: [
          'Remove and destroy infected leaves.',
          'Apply fungicides containing chlorothalonil or copper.',
          'Begin treatment as soon as symptoms appear and repeat as per label instructions.'
      ],
      imageId: 'septoria-leaf-spot',
  },
  {
      id: 'disease-7',
      slug: 'botrytis-blight',
      name: 'Botrytis Blight (Gray Mold)',
      scientificName: 'Botrytis cinerea',
      description: 'A very common fungal disease affecting a wide range of plants, particularly in cool, humid conditions. It causes a characteristic fuzzy gray mold.',
      symptoms: [
          'Brown, water-soaked spots on flowers, leaves, and stems.',
          'A fuzzy gray or brownish mold growth over affected areas.',
          'Flowers and buds may fail to open and rot.',
          'Cankers can form on stems, girdling and killing them.'
      ],
      causes: [
          'High humidity and poor air circulation.',
          'Fungus is widespread and can survive on dead plant tissue.',
          'Cool to moderate temperatures favor its growth.',
          'Wounded plant tissue is highly susceptible.'
      ],
      prevention: [
          'Clean up and remove dead or decaying plant material.',
          'Improve air circulation by spacing plants properly.',
          'Avoid overhead watering and keep foliage dry.',
          'Handle plants carefully to avoid wounding.'
      ],
      treatments: [
          'Prune out and destroy infected plant parts immediately.',
          'Reduce humidity and increase air flow.',
          'Fungicides can be used as a preventative measure, but sanitation is key.'
      ],
      imageId: 'botrytis-blight',
  }
];

export const scanHistory: Scan[] = [
  {
    id: 'scan_20240521_1',
    diseaseId: 'disease-1', // Powdery Mildew
    date: '2024-05-21T10:30:00Z',
    imageUrl: 'https://picsum.photos/seed/scan1/200/200',
    imageHint: 'diseased plant'
  },
  {
    id: 'scan_20240518_2',
    diseaseId: 'disease-2', // Black Spot
    date: '2024-05-18T14:00:00Z',
    imageUrl: 'https://picsum.photos/seed/scan2/200/200',
    imageHint: 'rose leaf'
  },
  {
    id: 'scan_20240515_3',
    diseaseId: 'disease-3', // Rust
    date: '2024-05-15T09:15:00Z',
    imageUrl: 'https://picsum.photos/seed/scan3/200/200',
    imageHint: 'rusty leaf'
  },
];
