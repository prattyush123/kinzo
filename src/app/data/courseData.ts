// Complete CBSE Course Data for Kinzo 2.0

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  completedAt?:string;
}

export interface Course {
  id: string;
  title: string;
  lessons: Lesson[];
  progress: number;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  courses: Course[];
  totalProgress: number;
}

export const subjects: Subject[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: '🔢',
    color: 'from-[#3A86FF] to-[#5EA3FF]',
    description: 'Master mathematical concepts for Class 10 CBSE',
    totalProgress: 65,
    courses: [
      {
        id: 'algebra-basics',
        title: 'Algebra Basics',
        progress: 80,
        lessons: [
          { id: 'al1', title: 'Variables and Constants', duration: '15 min', completed: true },
          { id: 'al2', title: 'Linear Equations', duration: '20 min', completed: true },
          { id: 'al3', title: 'Simplification Techniques', duration: '18 min', completed: true },
          { id: 'al4', title: 'Word Problems', duration: '25 min', completed: true },
          { id: 'al5', title: 'Practice Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'trigonometry',
        title: 'Trigonometry',
        progress: 60,
        lessons: [
          { id: 'tr1', title: 'Trigonometric Ratios', duration: '20 min', completed: true },
          { id: 'tr2', title: 'Heights & Distances', duration: '25 min', completed: true },
          { id: 'tr3', title: 'Trigonometric Identities', duration: '22 min', completed: true },
          { id: 'tr4', title: 'Real-life Applications', duration: '30 min', completed: false },
          { id: 'tr5', title: 'Practice Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'geometry-explorer',
        title: 'Geometry Explorer',
        progress: 40,
        lessons: [
          { id: 'ge1', title: 'Lines and Angles', duration: '18 min', completed: true },
          { id: 'ge2', title: 'Circles - Properties', duration: '22 min', completed: true },
          { id: 'ge3', title: 'Constructions', duration: '25 min', completed: false },
          { id: 'ge4', title: 'Area and Perimeter', duration: '20 min', completed: false },
          { id: 'ge5', title: 'Practice Problems', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'mensuration-master',
        title: 'Mensuration Master',
        progress: 20,
        lessons: [
          { id: 'mm1', title: 'Surface Area Formulas', duration: '20 min', completed: true },
          { id: 'mm2', title: 'Volume Calculations', duration: '22 min', completed: false },
          { id: 'mm3', title: 'Frustum Problems', duration: '25 min', completed: false },
          { id: 'mm4', title: 'Real-world Applications', duration: '28 min', completed: false },
          { id: 'mm5', title: 'Practice Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'probability-statistics',
        title: 'Probability & Statistics',
        progress: 0,
        lessons: [
          { id: 'ps1', title: 'Mean, Median, Mode', duration: '18 min', completed: false },
          { id: 'ps2', title: 'Probability of Events', duration: '22 min', completed: false },
          { id: 'ps3', title: 'Data Handling', duration: '20 min', completed: false },
          { id: 'ps4', title: 'Graphical Representation', duration: '25 min', completed: false },
          { id: 'ps5', title: 'Practice Quiz', duration: '30 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    color: 'from-[#A7C7A9] to-[#C8E6CA]',
    description: 'Explore Physics, Chemistry, and Biology',
    totalProgress: 58,
    courses: [
      {
        id: 'life-processes',
        title: 'Life Processes',
        progress: 100,
        lessons: [
          { id: 'lp1', title: 'Nutrition in Plants & Animals', duration: '20 min', completed: true },
          { id: 'lp2', title: 'Respiration Process', duration: '18 min', completed: true },
          { id: 'lp3', title: 'Circulation & Blood', duration: '22 min', completed: true },
          { id: 'lp4', title: 'Excretion Mechanisms', duration: '20 min', completed: true },
          { id: 'lp5', title: 'Recap Quiz', duration: '25 min', completed: true },
        ],
      },
      {
        id: 'electricity-magnetism',
        title: 'Electricity & Magnetism',
        progress: 80,
        lessons: [
          { id: 'em1', title: "Ohm's Law", duration: '18 min', completed: true },
          { id: 'em2', title: 'Resistance and Conductivity', duration: '20 min', completed: true },
          { id: 'em3', title: 'Series and Parallel Circuits', duration: '25 min', completed: true },
          { id: 'em4', title: 'Magnetism Basics', duration: '22 min', completed: true },
          { id: 'em5', title: 'Practice Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'chemical-reactions',
        title: 'Chemical Reactions',
        progress: 60,
        lessons: [
          { id: 'cr1', title: 'Types of Reactions', duration: '20 min', completed: true },
          { id: 'cr2', title: 'Balancing Equations', duration: '22 min', completed: true },
          { id: 'cr3', title: 'Corrosion & Rancidity', duration: '18 min', completed: true },
          { id: 'cr4', title: 'Real-world Uses', duration: '25 min', completed: false },
          { id: 'cr5', title: 'Practice Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'light-reflection',
        title: 'Light - Reflection & Refraction',
        progress: 40,
        lessons: [
          { id: 'lr1', title: 'Plane Mirrors', duration: '18 min', completed: true },
          { id: 'lr2', title: 'Curved Mirrors & Lenses', duration: '22 min', completed: true },
          { id: 'lr3', title: 'Laws of Reflection', duration: '20 min', completed: false },
          { id: 'lr4', title: 'Ray Diagrams', duration: '25 min', completed: false },
          { id: 'lr5', title: 'Real Applications', duration: '28 min', completed: false },
        ],
      },
      {
        id: 'energy-sources',
        title: 'Sources of Energy',
        progress: 10,
        lessons: [
          { id: 'es1', title: 'Fossil Fuels', duration: '18 min', completed: true },
          { id: 'es2', title: 'Solar Energy', duration: '20 min', completed: false },
          { id: 'es3', title: 'Wind & Hydro Power', duration: '22 min', completed: false },
          { id: 'es4', title: 'Nuclear Energy', duration: '25 min', completed: false },
          { id: 'es5', title: 'Conservation Tips', duration: '15 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'social-science',
    name: 'Social Science',
    icon: '🌍',
    color: 'from-[#FFD166] to-[#FFE196]',
    description: 'Understand society, economy, and civics',
    totalProgress: 42,
    courses: [
      {
        id: 'democracy-rights',
        title: 'Democracy & Rights',
        progress: 80,
        lessons: [
          { id: 'dr1', title: 'Indian Democracy Overview', duration: '20 min', completed: true },
          { id: 'dr2', title: 'Fundamental Rights & Duties', duration: '22 min', completed: true },
          { id: 'dr3', title: 'Equality and Justice', duration: '18 min', completed: true },
          { id: 'dr4', title: 'Case Studies', duration: '25 min', completed: true },
          { id: 'dr5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'economics-development',
        title: 'Economics - Development',
        progress: 60,
        lessons: [
          { id: 'ed1', title: 'Development Indicators', duration: '20 min', completed: true },
          { id: 'ed2', title: 'Income & Inequality', duration: '22 min', completed: true },
          { id: 'ed3', title: 'Sustainable Development', duration: '25 min', completed: true },
          { id: 'ed4', title: 'India\'s Growth Story', duration: '28 min', completed: false },
          { id: 'ed5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'resources-agriculture',
        title: 'Resources & Agriculture',
        progress: 40,
        lessons: [
          { id: 'ra1', title: 'Water Resources', duration: '18 min', completed: true },
          { id: 'ra2', title: 'Forest & Wildlife', duration: '20 min', completed: true },
          { id: 'ra3', title: 'Minerals & Mining', duration: '22 min', completed: false },
          { id: 'ra4', title: 'Types of Farming', duration: '25 min', completed: false },
          { id: 'ra5', title: 'Conservation Methods', duration: '20 min', completed: false },
        ],
      },
      {
        id: 'manufacturing',
        title: 'Manufacturing Industries',
        progress: 20,
        lessons: [
          { id: 'mi1', title: 'Types of Industries', duration: '18 min', completed: true },
          { id: 'mi2', title: 'Spatial Distribution', duration: '22 min', completed: false },
          { id: 'mi3', title: 'Environmental Impact', duration: '25 min', completed: false },
          { id: 'mi4', title: 'Case Study - Textile Industry', duration: '28 min', completed: false },
          { id: 'mi5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'globalization',
        title: 'Globalization & Trade',
        progress: 10,
        lessons: [
          { id: 'gt1', title: 'What is Globalization?', duration: '20 min', completed: true },
          { id: 'gt2', title: 'Role of MNCs', duration: '22 min', completed: false },
          { id: 'gt3', title: 'Impacts on Economy', duration: '25 min', completed: false },
          { id: 'gt4', title: "India's Role in Global Trade", duration: '28 min', completed: false },
          { id: 'gt5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'history',
    name: 'History',
    icon: '📚',
    color: 'from-[#EF233C] to-[#FF4D5E]',
    description: 'Journey through important historical events',
    totalProgress: 35,
    courses: [
      {
        id: 'nationalism-india',
        title: 'Nationalism in India',
        progress: 75,
        lessons: [
          { id: 'ni1', title: "Gandhi's Role in Freedom Struggle", duration: '25 min', completed: true },
          { id: 'ni2', title: 'Civil Disobedience Movement', duration: '22 min', completed: true },
          { id: 'ni3', title: 'The Salt March', duration: '20 min', completed: true },
          { id: 'ni4', title: 'Legacy of Freedom Movement', duration: '25 min', completed: false },
          { id: 'ni5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'industrialization',
        title: 'The Age of Industrialization',
        progress: 40,
        lessons: [
          { id: 'ai1', title: 'Pre-Industrial Era', duration: '20 min', completed: true },
          { id: 'ai2', title: 'Rise of Factories', duration: '22 min', completed: true },
          { id: 'ai3', title: "Workers' Lives", duration: '25 min', completed: false },
          { id: 'ai4', title: 'Impact on Society', duration: '28 min', completed: false },
          { id: 'ai5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'global-world',
        title: 'The Making of Global World',
        progress: 20,
        lessons: [
          { id: 'gw1', title: 'Ancient Trade Routes', duration: '20 min', completed: true },
          { id: 'gw2', title: 'Age of Colonization', duration: '25 min', completed: false },
          { id: 'gw3', title: 'Modern Global Economy', duration: '28 min', completed: false },
          { id: 'gw4', title: 'Impact on Cultures', duration: '22 min', completed: false },
          { id: 'gw5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'print-culture',
        title: 'Print Culture & Modern World',
        progress: 20,
        lessons: [
          { id: 'pc1', title: 'Invention of Printing', duration: '18 min', completed: true },
          { id: 'pc2', title: 'Spread of Knowledge', duration: '22 min', completed: false },
          { id: 'pc3', title: 'Print in India', duration: '25 min', completed: false },
          { id: 'pc4', title: 'Modern Media Evolution', duration: '28 min', completed: false },
          { id: 'pc5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'nationalism-europe',
        title: 'Rise of Nationalism in Europe',
        progress: 20,
        lessons: [
          { id: 'ne1', title: 'French Revolution Impact', duration: '25 min', completed: true },
          { id: 'ne2', title: 'Unification Movements', duration: '28 min', completed: false },
          { id: 'ne3', title: 'Political Ideologies', duration: '25 min', completed: false },
          { id: 'ne4', title: 'Changing Political Maps', duration: '22 min', completed: false },
          { id: 'ne5', title: 'Quiz', duration: '30 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    icon: '💻',
    color: 'from-[#14213D] to-[#2A3B5C]',
    description: 'Learn programming and computational thinking',
    totalProgress: 48,
    courses: [
      {
        id: 'python-basics',
        title: 'Python Basics',
        progress: 80,
        lessons: [
          { id: 'pb1', title: 'Python Syntax & Setup', duration: '15 min', completed: true },
          { id: 'pb2', title: 'Variables & Data Types', duration: '20 min', completed: true },
          { id: 'pb3', title: 'Operators & Expressions', duration: '18 min', completed: true },
          { id: 'pb4', title: 'Loops - For & While', duration: '25 min', completed: true },
          { id: 'pb5', title: 'Practice Tasks', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'conditionals',
        title: 'Conditionals & Iterations',
        progress: 60,
        lessons: [
          { id: 'ci1', title: 'If-Else Statements', duration: '18 min', completed: true },
          { id: 'ci2', title: 'Nested Conditions', duration: '22 min', completed: true },
          { id: 'ci3', title: 'While Loops in Depth', duration: '20 min', completed: true },
          { id: 'ci4', title: 'For Loops & Range', duration: '25 min', completed: false },
          { id: 'ci5', title: 'Real-world Examples', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'data-structures',
        title: 'Data Structures',
        progress: 40,
        lessons: [
          { id: 'ds1', title: 'Lists in Python', duration: '20 min', completed: true },
          { id: 'ds2', title: 'Tuples & Operations', duration: '18 min', completed: true },
          { id: 'ds3', title: 'Dictionaries', duration: '22 min', completed: false },
          { id: 'ds4', title: 'Sets & Applications', duration: '25 min', completed: false },
          { id: 'ds5', title: 'Practice Problems', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'file-handling',
        title: 'File Handling',
        progress: 20,
        lessons: [
          { id: 'fh1', title: 'Reading Files', duration: '18 min', completed: true },
          { id: 'fh2', title: 'Writing to Files', duration: '20 min', completed: false },
          { id: 'fh3', title: 'CSV File Handling', duration: '25 min', completed: false },
          { id: 'fh4', title: 'Error Handling', duration: '22 min', completed: false },
          { id: 'fh5', title: 'Mini Project', duration: '40 min', completed: false },
        ],
      },
      {
        id: 'ai-ethics',
        title: 'AI & Ethics',
        progress: 40,
        lessons: [
          { id: 'ae1', title: 'What is AI?', duration: '15 min', completed: true },
          { id: 'ae2', title: 'Machine Learning Basics', duration: '20 min', completed: true },
          { id: 'ae3', title: 'AI Bias & Fairness', duration: '22 min', completed: false },
          { id: 'ae4', title: 'Safety & Privacy', duration: '25 min', completed: false },
          { id: 'ae5', title: 'Future of AI', duration: '18 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'creative-writing',
    name: 'Creative Writing',
    icon: '✍️',
    color: 'from-[#B8E1FF] to-[#D4EDFF]',
    description: 'Express yourself through words',
    totalProgress: 52,
    courses: [
      {
        id: 'storytelling',
        title: 'Storytelling Techniques',
        progress: 80,
        lessons: [
          { id: 'st1', title: 'Creating Characters', duration: '20 min', completed: true },
          { id: 'st2', title: 'Setting the Scene', duration: '18 min', completed: true },
          { id: 'st3', title: 'Building Conflict', duration: '22 min', completed: true },
          { id: 'st4', title: 'Crafting Resolution', duration: '25 min', completed: true },
          { id: 'st5', title: 'Write Your Story', duration: '40 min', completed: false },
        ],
      },
      {
        id: 'poetry-writing',
        title: 'Poetry Writing',
        progress: 60,
        lessons: [
          { id: 'pw1', title: 'Understanding Rhymes', duration: '15 min', completed: true },
          { id: 'pw2', title: 'Imagery & Metaphors', duration: '20 min', completed: true },
          { id: 'pw3', title: 'Rhythm & Meter', duration: '18 min', completed: true },
          { id: 'pw4', title: 'Free Verse Practice', duration: '25 min', completed: false },
          { id: 'pw5', title: 'Write Your Poem', duration: '30 min', completed: false },
        ],
      },
      {
        id: 'script-writing',
        title: 'Script Writing',
        progress: 40,
        lessons: [
          { id: 'sw1', title: 'Dialogue Writing', duration: '20 min', completed: true },
          { id: 'sw2', title: 'Screenplay Format', duration: '22 min', completed: true },
          { id: 'sw3', title: 'Scene Building', duration: '25 min', completed: false },
          { id: 'sw4', title: 'Character Development', duration: '28 min', completed: false },
          { id: 'sw5', title: 'Write a Short Script', duration: '40 min', completed: false },
        ],
      },
      {
        id: 'essay-writing',
        title: 'Essay Writing',
        progress: 60,
        lessons: [
          { id: 'ew1', title: 'Essay Structure', duration: '18 min', completed: true },
          { id: 'ew2', title: 'Crafting Hooks', duration: '15 min', completed: true },
          { id: 'ew3', title: 'Persuasive Techniques', duration: '22 min', completed: true },
          { id: 'ew4', title: 'Evidence & Examples', duration: '25 min', completed: false },
          { id: 'ew5', title: 'Write an Essay', duration: '35 min', completed: false },
        ],
      },
      {
        id: 'grammar-clinic',
        title: 'Grammar Clinic',
        progress: 80,
        lessons: [
          { id: 'gc1', title: 'Tenses Mastery', duration: '20 min', completed: true },
          { id: 'gc2', title: 'Punctuation Rules', duration: '18 min', completed: true },
          { id: 'gc3', title: 'Common Mistakes', duration: '22 min', completed: true },
          { id: 'gc4', title: 'Editing Exercises', duration: '25 min', completed: true },
          { id: 'gc5', title: 'Final Quiz', duration: '30 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'art-design',
    name: 'Art & Design',
    icon: '🎨',
    color: 'from-[#06D6A0] to-[#3BDEB1]',
    description: 'Unleash your creativity',
    totalProgress: 38,
    courses: [
      {
        id: 'drawing-fundamentals',
        title: 'Drawing Fundamentals',
        progress: 60,
        lessons: [
          { id: 'df1', title: 'Basic Shapes', duration: '15 min', completed: true },
          { id: 'df2', title: 'Perspective Drawing', duration: '25 min', completed: true },
          { id: 'df3', title: 'Light & Shadow', duration: '22 min', completed: true },
          { id: 'df4', title: 'Proportions & Anatomy', duration: '30 min', completed: false },
          { id: 'df5', title: 'Complete a Sketch', duration: '40 min', completed: false },
        ],
      },
      {
        id: 'color-theory',
        title: 'Color Theory',
        progress: 40,
        lessons: [
          { id: 'ct1', title: 'Primary & Secondary Colors', duration: '15 min', completed: true },
          { id: 'ct2', title: 'Color Mixing', duration: '20 min', completed: true },
          { id: 'ct3', title: 'Contrast & Harmony', duration: '22 min', completed: false },
          { id: 'ct4', title: 'Color Psychology', duration: '18 min', completed: false },
          { id: 'ct5', title: 'Create a Palette', duration: '25 min', completed: false },
        ],
      },
      {
        id: 'digital-art',
        title: 'Digital Art Basics',
        progress: 20,
        lessons: [
          { id: 'da1', title: 'Introduction to Digital Drawing', duration: '18 min', completed: true },
          { id: 'da2', title: 'Working with Layers', duration: '22 min', completed: false },
          { id: 'da3', title: 'Brushes & Tools', duration: '25 min', completed: false },
          { id: 'da4', title: 'Digital Painting Techniques', duration: '30 min', completed: false },
          { id: 'da5', title: 'Create Digital Art', duration: '40 min', completed: false },
        ],
      },
      {
        id: 'design-thinking',
        title: 'Design Thinking',
        progress: 40,
        lessons: [
          { id: 'dt1', title: 'Introduction to Creativity', duration: '15 min', completed: true },
          { id: 'dt2', title: 'Empathy Maps', duration: '20 min', completed: true },
          { id: 'dt3', title: 'Ideation Techniques', duration: '22 min', completed: false },
          { id: 'dt4', title: 'Prototyping Basics', duration: '25 min', completed: false },
          { id: 'dt5', title: 'Design Challenge', duration: '35 min', completed: false },
        ],
      },
      {
        id: 'art-history',
        title: 'Art History Glimpse',
        progress: 30,
        lessons: [
          { id: 'ah1', title: 'Renaissance Art', duration: '20 min', completed: true },
          { id: 'ah2', title: 'Impressionism', duration: '18 min', completed: true },
          { id: 'ah3', title: 'Modern Art Movements', duration: '22 min', completed: false },
          { id: 'ah4', title: 'Contemporary Art', duration: '20 min', completed: false },
          { id: 'ah5', title: 'Indian Art Heritage', duration: '25 min', completed: false },
        ],
      },
    ],
  },
];
