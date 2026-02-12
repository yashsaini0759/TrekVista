export interface Trek {
  id: string;
  name: string;
  location: string;
  state: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  price: number;
  rating: number;
  reviews: number;
  image: string;
  bestSeason: string;
  maxAltitude: string;
  groupSize: string;
  description: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
  included: string[];
  excluded: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const treks: Trek[] = [
  {
    id: '1',
    name: 'Kedarkantha Trek',
    location: 'Sankri, Uttarakhand',
    state: 'Uttarakhand',
    duration: '6 Days',
    difficulty: 'Moderate',
    price: 8999,
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    bestSeason: 'December to April',
    maxAltitude: '12,500 ft',
    groupSize: '10-15 people',
    description: 'One of the most popular winter treks in India, Kedarkantha offers stunning views of snow-capped peaks and pristine forests. Perfect for beginners looking to experience Himalayan winter trekking.',
    highlights: [
      'Summit views of Swargarohini, Bandarpoonch & Black Peak',
      'Walk through pine forests and frozen alpine meadows',
      'Camp under star-studded skies',
      'Experience authentic Himalayan village culture'
    ],
    itinerary: [
      { day: 1, title: 'Dehradun to Sankri', description: 'Drive through scenic mountain roads to reach Sankri village, base camp of Kedarkantha trek.' },
      { day: 2, title: 'Sankri to Juda Ka Talab', description: 'Trek through dense pine forests to reach the beautiful Juda Ka Talab campsite.' },
      { day: 3, title: 'Juda Ka Talab to Kedarkantha Base', description: 'Ascend through oak and pine forests to reach Kedarkantha base camp.' },
      { day: 4, title: 'Summit Day & Return to Juda Ka Talab', description: 'Early morning summit push to Kedarkantha peak, descend back to Juda Ka Talab.' },
      { day: 5, title: 'Juda Ka Talab to Sankri', description: 'Trek back to Sankri village through the forest trails.' },
      { day: 6, title: 'Sankri to Dehradun', description: 'Drive back to Dehradun with beautiful memories.' }
    ],
    included: ['Accommodation in tents', 'All meals (breakfast, lunch, dinner)', 'Experienced trek leader & support staff', 'First aid medical kit', 'Forest permits & camping charges', 'Trekking equipment (tents, sleeping bags, etc.)'],
    excluded: ['Travel to/from Dehradun', 'Personal expenses', 'Insurance', 'Porter to carry personal luggage', 'Any expenses due to unforeseen circumstances'],
    faqs: [
      { question: 'Is this suitable for beginners?', answer: 'Yes! Kedarkantha is one of the best treks for beginners. With proper acclimatization and guidance, anyone with basic fitness can complete this trek.' },
      { question: 'What should I carry?', answer: 'Winter trekking gear including warm clothes, trekking shoes, sunglasses, sunscreen, personal medication, water bottle, and a small backpack for day hikes.' },
      { question: 'Is there mobile network?', answer: 'Limited mobile network is available at Sankri. No network during the trek.' }
    ]
  },
  {
    id: '2',
    name: 'Hampta Pass Trek',
    location: 'Manali, Himachal Pradesh',
    state: 'Himachal Pradesh',
    duration: '5 Days',
    difficulty: 'Moderate',
    price: 9999,
    rating: 4.7,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80',
    bestSeason: 'June to October',
    maxAltitude: '14,100 ft',
    groupSize: '12-18 people',
    description: 'Experience the dramatic landscape change from lush Kullu Valley to the barren Lahaul region in just 5 days. A perfect Himalayan crossover trek.',
    highlights: [
      'Cross from green Kullu Valley to arid Spiti Valley',
      'Camp by the pristine Chandratal Lake',
      'Walk through stunning alpine meadows',
      'Experience diverse Himalayan landscapes'
    ],
    itinerary: [
      { day: 1, title: 'Manali to Chika via Jobra', description: 'Drive to Jobra and trek to Chika campsite through beautiful forests.' },
      { day: 2, title: 'Chika to Balu Ka Ghera', description: 'Trek through alpine meadows with stunning mountain views.' },
      { day: 3, title: 'Balu Ka Ghera to Shea Goru via Hampta Pass', description: 'Cross the famous Hampta Pass and witness the dramatic change in landscape.' },
      { day: 4, title: 'Shea Goru to Chandratal', description: 'Drive to the magnificent Chandratal Lake and camp by the pristine waters.' },
      { day: 5, title: 'Chandratal to Manali', description: 'Drive back to Manali via Rohtang Pass.' }
    ],
    included: ['All accommodation & meals', 'Transportation (Manali-Manali)', 'Experienced guides', 'Camping equipment', 'All permits & fees'],
    excluded: ['Personal expenses', 'Insurance', 'Anything not mentioned in inclusions'],
    faqs: [
      { question: 'When is the best time?', answer: 'June to September is ideal. The pass opens after snow melts in June.' },
      { question: 'How difficult is it?', answer: 'Moderate difficulty. Requires good fitness and stamina for long trekking days.' }
    ]
  },
  {
    id: '3',
    name: 'Triund Trek',
    location: 'McLeod Ganj, Himachal Pradesh',
    state: 'Himachal Pradesh',
    duration: '2 Days',
    difficulty: 'Easy',
    price: 2999,
    rating: 4.6,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    bestSeason: 'March to June, September to December',
    maxAltitude: '9,350 ft',
    groupSize: '8-12 people',
    description: 'Perfect weekend trek near Dharamshala offering spectacular views of Dhauladhar range. Ideal for beginners and families.',
    highlights: [
      'Stunning views of Dhauladhar mountains',
      'Easy to moderate trek suitable for all',
      'Beautiful camping under stars',
      'Close to McLeod Ganj for easy access'
    ],
    itinerary: [
      { day: 1, title: 'McLeod Ganj to Triund', description: 'Trek from Gallu Devi temple to Triund top, camp overnight.' },
      { day: 2, title: 'Triund to McLeod Ganj', description: 'Descend back after enjoying sunrise views.' }
    ],
    included: ['Camping accommodation', 'Meals (dinner & breakfast)', 'Trek guide', 'Camping equipment'],
    excluded: ['Transportation', 'Lunch', 'Personal expenses'],
    faqs: [
      { question: 'Can I do it in one day?', answer: 'Yes, but camping overnight is recommended to enjoy sunset and sunrise views.' },
      { question: 'Is it safe for solo travelers?', answer: 'Yes, Triund is very safe and popular among solo travelers.' }
    ]
  },
  {
    id: '4',
    name: 'Valley of Flowers Trek',
    location: 'Govindghat, Uttarakhand',
    state: 'Uttarakhand',
    duration: '6 Days',
    difficulty: 'Easy',
    price: 12999,
    rating: 4.9,
    reviews: 423,
    image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&q=80',
    bestSeason: 'July to September',
    maxAltitude: '14,200 ft',
    groupSize: '10-15 people',
    description: 'A UNESCO World Heritage site, Valley of Flowers is a botanical paradise with hundreds of alpine flower species blooming in vibrant colors.',
    highlights: [
      'UNESCO World Heritage Site',
      'Hundreds of alpine flower species',
      'Visit Hemkund Sahib Gurudwara',
      'Pristine mountain landscapes'
    ],
    itinerary: [
      { day: 1, title: 'Haridwar to Joshimath', description: 'Scenic drive to Joshimath via Devprayag and Rudraprayag.' },
      { day: 2, title: 'Joshimath to Ghangaria', description: 'Drive to Govindghat and trek to Ghangaria village.' },
      { day: 3, title: 'Ghangaria to Valley of Flowers', description: 'Trek to the valley, explore and return to Ghangaria.' },
      { day: 4, title: 'Hemkund Sahib Day Trek', description: 'Visit the holy Hemkund Sahib Gurudwara and return.' },
      { day: 5, title: 'Ghangaria to Joshimath', description: 'Trek back to Govindghat and drive to Joshimath.' },
      { day: 6, title: 'Joshimath to Haridwar', description: 'Return journey with beautiful memories.' }
    ],
    included: ['All meals & accommodation', 'Transportation from Haridwar', 'Expert guides', 'Entry permits', 'First aid'],
    excluded: ['Personal expenses', 'Insurance', 'Porter charges', 'Anything not in inclusions'],
    faqs: [
      { question: 'Best time to see flowers?', answer: 'Mid-July to mid-August is peak blooming season with maximum variety.' },
      { question: 'Can we do Hemkund and Valley in same day?', answer: 'Not recommended as both are full day treks requiring good stamina.' }
    ]
  },
  {
    id: '5',
    name: 'Chadar Trek',
    location: 'Leh, Ladakh',
    state: 'Ladakh',
    duration: '9 Days',
    difficulty: 'Hard',
    price: 24999,
    rating: 4.9,
    reviews: 178,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    bestSeason: 'January to February',
    maxAltitude: '11,200 ft',
    groupSize: '8-12 people',
    description: 'Walk on the frozen Zanskar River in the heart of winter. One of the most unique and challenging treks in India.',
    highlights: [
      'Walk on frozen Zanskar River',
      'Experience extreme winter conditions',
      'Visit frozen waterfalls',
      'Witness unique Ladakhi culture'
    ],
    itinerary: [
      { day: 1, title: 'Arrive Leh', description: 'Rest and acclimatization day in Leh.' },
      { day: 2, title: 'Leh Local', description: 'Visit monasteries and prepare for trek.' },
      { day: 3, title: 'Leh to Chilling', description: 'Drive to Chilling and start trek on frozen river.' },
      { day: 4, title: 'Trek to Tibb Cave', description: 'Walk on Chadar to reach Tibb Cave campsite.' },
      { day: 5, title: 'Tibb to Naerak', description: 'Trek to Naerak village via frozen waterfalls.' },
      { day: 6, title: 'Naerak to Tibb', description: 'Return trek to Tibb Cave.' },
      { day: 7, title: 'Tibb to Chilling', description: 'Trek back to Chilling.' },
      { day: 8, title: 'Chilling to Leh', description: 'Drive back to Leh, rest.' },
      { day: 9, title: 'Depart Leh', description: 'End of expedition.' }
    ],
    included: ['All meals & accommodation', 'Leh airport transfers', 'Expert guides', 'Safety equipment', 'All permits'],
    excluded: ['Airfare', 'Personal gear', 'Insurance (mandatory)', 'Tips'],
    faqs: [
      { question: 'How cold does it get?', answer: 'Temperatures can drop to -30°C at night. Proper winter gear is essential.' },
      { question: 'What if Chadar breaks?', answer: 'Experienced guides know safe routes. Trek is cancelled if conditions are unsafe.' }
    ]
  },
  {
    id: '6',
    name: 'Markha Valley Trek',
    location: 'Leh, Ladakh',
    state: 'Ladakh',
    duration: '8 Days',
    difficulty: 'Moderate',
    price: 18999,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    bestSeason: 'June to September',
    maxAltitude: '17,060 ft',
    groupSize: '10-14 people',
    description: 'Explore the beautiful Markha Valley with stunning mountain views, remote villages, and crossing high passes in Ladakh.',
    highlights: [
      'Cross Kongmaru La pass (17,060 ft)',
      'Visit ancient monasteries',
      'Experience Ladakhi village life',
      'Stunning Himalayan landscapes'
    ],
    itinerary: [
      { day: 1, title: 'Leh to Chilling', description: 'Drive to Chilling, trek to Skiu.' },
      { day: 2, title: 'Skiu to Sara', description: 'Trek through Markha Valley.' },
      { day: 3, title: 'Sara to Markha Village', description: 'Visit Markha monastery and village.' },
      { day: 4, title: 'Markha to Hankar', description: 'Continue through valley to Hankar.' },
      { day: 5, title: 'Hankar to Nimaling', description: 'Ascend to high altitude Nimaling plains.' },
      { day: 6, title: 'Nimaling to Shang Sumdo via Kongmaru La', description: 'Cross the high pass and descend.' },
      { day: 7, title: 'Shang Sumdo to Leh', description: 'Drive back to Leh via Hemis.' },
      { day: 8, title: 'Depart Leh', description: 'End of trek.' }
    ],
    included: ['All meals & camping', 'Leh transfers', 'Guides & support staff', 'Camping gear', 'Permits'],
    excluded: ['Airfare to Leh', 'Personal expenses', 'Insurance', 'Porter for personal bags'],
    faqs: [
      { question: 'Acclimatization needed?', answer: 'Yes, spend 2-3 days in Leh before starting the trek.' },
      { question: 'Difficulty level?', answer: 'Moderate to challenging due to high altitude and long trekking days.' }
    ]
  }
];

export const states = ['All', 'Uttarakhand', 'Himachal Pradesh', 'Ladakh', 'Sikkim', 'Jammu & Kashmir'];
export const difficulties = ['All', 'Easy', 'Moderate', 'Hard'];
export const durations = ['All', 'Weekend (1-2 days)', '3-5 days', '6+ days'];
export const budgets = ['All', 'Under ₹5,000', '₹5,000 - ₹10,000', '₹10,000 - ₹15,000', 'Above ₹15,000'];
