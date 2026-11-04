// Mock data for David's activities - Parent Dashboard

export const davidProfile = {
  name: 'David',
  grade: 'Class 10',
  age: 15,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  location: 'Bousher, Muscat, Oman',
  status: 'active' as 'active' | 'idle' | 'sos',
  lastUpdated: '5 min ago',
};

export const learningData = {
  dailySummary: {
    lessonsCompleted: 5,
    quizzesCompleted: 2,
    studyTime: 135, // minutes
    topSubject: 'Mathematics',
    needsImprovement: 'Social Science',
  },
  weeklyData: [
    { day: 'Mon', minutes: 45, lessons: 3 },
    { day: 'Tue', minutes: 60, lessons: 4 },
    { day: 'Wed', minutes: 30, lessons: 2 },
    { day: 'Thu', minutes: 75, lessons: 5 },
    { day: 'Fri', minutes: 50, lessons: 3 },
    { day: 'Sat', minutes: 90, lessons: 6 },
    { day: 'Sun', minutes: 40, lessons: 3 },
  ],
  subjectProgress: [
    { subject: 'Mathematics', level: 3, progress: 85, trend: 'up', color: '#5EB8F5' },
    { subject: 'Science', level: 3, progress: 82, trend: 'up', color: '#A8E6CF' },
    { subject: 'Computer Science', level: 2, progress: 78, trend: 'up', color: '#FFD97D' },
    { subject: 'Social Science', level: 2, progress: 65, trend: 'down', color: '#FF6B6B' },
    { subject: 'Creative Writing', level: 2, progress: 72, trend: 'up', color: '#B4A7D6' },
    { subject: 'Art & Design', level: 2, progress: 88, trend: 'up', color: '#FFB6D9' },
  ],
  recentLessons: [
    { subject: 'Mathematics', lesson: 'Quadratic Equations', time: '2 hours ago', completed: true },
    { subject: 'Science', lesson: 'Laws of Motion', time: '4 hours ago', completed: true },
    { subject: 'Computer Science', lesson: 'Python Functions', time: '1 day ago', completed: true },
  ],
  focusPoints: 120,
  streak: 7,
};

export const screenTimeData = {
  total: 270, // minutes today
  limit: 300, // minutes
  breakdown: [
    { category: 'Study', minutes: 135, percentage: 50, color: '#5EB8F5' },
    { category: 'Leisure', minutes: 90, percentage: 33, color: '#A8E6CF' },
    { category: 'Social', minutes: 45, percentage: 17, color: '#FFD97D' },
  ],
  apps: [
    { name: 'YouTube', time: '2h 15m', icon: '📺', color: 'from-red-400 to-red-500', category: 'Leisure' },
    { name: 'Safari', time: '1h 30m', icon: '🌐', color: 'from-blue-400 to-blue-500', category: 'Study' },
    { name: 'Messages', time: '45m', icon: '💬', color: 'from-green-400 to-green-500', category: 'Social' },
    { name: 'Khan Academy', time: '1h 15m', icon: '📚', color: 'from-purple-400 to-purple-500', category: 'Study' },
    { name: 'Instagram', time: '30m', icon: '📸', color: 'from-pink-400 to-pink-500', category: 'Leisure' },
    { name: 'TikTok', time: '0m', icon: '🎵', color: 'from-gray-400 to-gray-500', category: 'Blocked' },
  ],
  weeklyTrend: [
    { day: 'Mon', study: 120, leisure: 60, social: 30 },
    { day: 'Tue', study: 150, leisure: 45, social: 40 },
    { day: 'Wed', study: 90, leisure: 90, social: 50 },
    { day: 'Thu', study: 180, leisure: 40, social: 35 },
    { day: 'Fri', study: 135, leisure: 75, social: 45 },
    { day: 'Sat', study: 100, leisure: 120, social: 60 },
    { day: 'Sun', study: 80, leisure: 100, social: 40 },
  ],
};

export const healthData = {
  heartRate: { current: 78, status: 'Normal', range: '60-100 BPM' },
  hydration: { current: 1800, goal: 2000, unit: 'ml', percentage: 90 },
  sleep: { lastNight: 510, goal: 480, unit: 'minutes', quality: 'Good' }, // 8h 30m
  steps: { current: 6500, goal: 8000 },
  stressIndex: { level: 25, status: 'Low', color: '#A8E6CF' }, // 0-100
  weeklyTrend: [
    { day: 'Mon', sleep: 450, steps: 5200, stress: 30 },
    { day: 'Tue', sleep: 480, steps: 6800, stress: 25 },
    { day: 'Wed', sleep: 420, steps: 5500, stress: 40 },
    { day: 'Thu', sleep: 510, steps: 7200, stress: 20 },
    { day: 'Fri', sleep: 495, steps: 6500, stress: 35 },
    { day: 'Sat', sleep: 540, steps: 8200, stress: 15 },
    { day: 'Sun', sleep: 510, steps: 6500, stress: 25 },
  ],
};

export const locationData = {
  current: {
    latitude: 17.0150,
    longitude: 54.0924,
    address: 'Indian school Bousher, Muscat',
    city: 'Bousher',
    region: 'Muscat',
    country: 'Oman',
    status: 'School', // home, school, other
    safeZone: true,
  },
  history: [
    { time: '8:00 AM', location: 'Home', status: 'safe' },
    { time: '8:30 AM', location: 'Sultan Qaboos School', status: 'safe' },
    { time: '2:30 PM', location: 'Home', status: 'safe' },
    { time: '4:00 PM', location: 'Al Baleed Park', status: 'safe' },
    { time: '5:30 PM', location: 'Home', status: 'safe' },
  ],
};

export const notifications = [
  { 
    id: 1, 
    category: 'learning',
    type: 'success', 
    message: 'David completed 5 lessons today', 
    detail: 'Mathematics, Science, Computer Science',
    time: '30 minutes ago', 
    read: false,
    priority: 'low',
  },
  { 
    id: 2, 
    category: 'health',
    type: 'info', 
    message: 'Sleep goal achieved last night', 
    detail: '8 hours 30 minutes - Excellent!',
    time: '7 hours ago', 
    read: false,
    priority: 'low',
  },
  { 
    id: 3, 
    category: 'screentime',
    type: 'warning', 
    message: 'Screen time approaching daily limit', 
    detail: '4h 30m used of 5h limit',
    time: '2 hours ago', 
    read: true,
    priority: 'medium',
  },
  { 
    id: 4, 
    category: 'learning',
    type: 'achievement', 
    message: '7-day learning streak achieved!', 
    detail: '+50 Focus Points earned',
    time: '8 hours ago', 
    read: true,
    priority: 'low',
  },
  { 
    id: 5, 
    category: 'system',
    type: 'info', 
    message: 'Focus Mode activated', 
    detail: 'David started 45-minute study session',
    time: '3 hours ago', 
    read: true,
    priority: 'low',
  },
];

export const analyticsData = {
  concentrationIndex: {
    score: 82,
    status: 'High',
    trend: 'up',
    description: 'David shows strong focus during study sessions',
  },
  consistencyRating: {
    score: 88,
    status: 'Excellent',
    trend: 'stable',
    description: 'Maintains regular study schedule',
  },
  wellnessIndex: {
    score: 85,
    status: 'Very Good',
    trend: 'up',
    description: 'Great balance of study, health, and rest',
  },
  aiInsight: 'David has shown strong consistency in Science but reduced activity in Social Science. Encourage a 15-min review before dinner.',
  weeklyOverview: {
    studyHours: 7.5,
    lessonsCompleted: 26,
    quizzesPassed: 8,
    focusPointsEarned: 320,
    healthScore: 92,
  },
};

export const parentalControls = {
  internetAccess: true,
  focusModeActive: false,
  screenLocked: false,
  blockedApps: ['TikTok', 'Snapchat'],
  allowedHours: { start: '06:00', end: '22:00' },
  contentFilters: ['age-appropriate', 'educational-priority'],
  emergencyContacts: [
    { name: 'Mom', phone: '+968 9123 4567', relation: 'Mother', primary: true },
    { name: 'Dad', phone: '+968 9123 4568', relation: 'Father', primary: true },
    { name: 'Grandma', phone: '+968 9123 4569', relation: 'Grandmother', primary: false },
  ],
};

export const motivationalMessages = [
  { id: 1, text: 'Good morning ☀️', emoji: '🌅', template: true },
  { id: 2, text: 'I\'m proud of your progress, David!', emoji: '🌟', template: true },
  { id: 3, text: 'Remember to take a break ❤️', emoji: '💚', template: true },
  { id: 4, text: 'Great job on that Math quiz! 🎉', emoji: '🏆', template: true },
  { id: 5, text: 'Stay hydrated and focused! 💧', emoji: '💪', template: true },
];

export const emergencyHistory = [
  {
    id: 1,
    date: '2025-10-03',
    time: '14:32',
    type: 'sos',
    location: 'Sultan Qaboos School',
    message: 'SOS button pressed',
    resolved: true,
    responseTime: '3 minutes',
  },
  {
    id: 2,
    date: '2025-09-28',
    time: '16:45',
    type: 'location',
    location: 'Unknown location - Al Baleed',
    message: 'Left safe zone',
    resolved: true,
    responseTime: '5 minutes',
  },
];

export const networkDevices = [
  {
    id: 'device-1',
    name: "David's iPhone",
    type: 'smartphone',
    icon: '📱',
    owner: 'David',
    status: 'online',
    ipAddress: '192.168.1.105',
    macAddress: 'A4:83:E7:2B:F1:C8',
    lastActivity: '2 min ago',
    blockedApps: ['TikTok', 'Snapchat'],
    internetEnabled: true,
    dailyUsage: 270, // minutes
  },
  {
    id: 'device-2',
    name: "David's iPad",
    type: 'tablet',
    icon: '📱',
    owner: 'David',
    status: 'online',
    ipAddress: '192.168.1.106',
    macAddress: 'B2:94:F8:3C:G2:D9',
    lastActivity: '15 min ago',
    blockedApps: ['Instagram'],
    internetEnabled: true,
    dailyUsage: 120,
  },
  {
    id: 'device-3',
    name: "Mom's iPhone",
    type: 'smartphone',
    icon: '📱',
    owner: 'Mom',
    status: 'online',
    ipAddress: '192.168.1.101',
    macAddress: 'C3:A5:G9:4D:H3:E0',
    lastActivity: '1 min ago',
    blockedApps: [],
    internetEnabled: true,
    dailyUsage: 180,
  },
  {
    id: 'device-4',
    name: "Dad's Laptop",
    type: 'laptop',
    icon: '💻',
    owner: 'Dad',
    status: 'offline',
    ipAddress: '192.168.1.102',
    macAddress: 'D4:B6:H0:5E:I4:F1',
    lastActivity: '2 hours ago',
    blockedApps: [],
    internetEnabled: true,
    dailyUsage: 0,
  },
  {
    id: 'device-5',
    name: 'Smart TV',
    type: 'tv',
    icon: '📺',
    owner: 'Family',
    status: 'online',
    ipAddress: '192.168.1.110',
    macAddress: 'E5:C7:I1:6F:J5:G2',
    lastActivity: '30 min ago',
    blockedApps: [],
    internetEnabled: true,
    dailyUsage: 90,
  },
];

export const blockedWebsites = [
  { url: 'tiktok.com', category: 'social-media', blocked: true },
  { url: 'snapchat.com', category: 'social-media', blocked: true },
  { url: 'inappropriate-site.com', category: 'unsafe', blocked: true },
  { url: 'gambling-site.com', category: 'unsafe', blocked: true },
  { url: 'adult-content.com', category: 'unsafe', blocked: true },
];

export const healthTips = [
  { id: 1, icon: '💧', message: 'Drink water — David has only had 2 glasses today.', category: 'hydration', action: 'Send Reminder' },
  { id: 2, icon: '🛌', message: 'Sleep early — aim for 8 hours tonight.', category: 'sleep', action: 'Set Bedtime Alert' },
  { id: 3, icon: '🧘', message: 'Mindful break — take 2 minutes to relax.', category: 'stress', action: 'Send Break Reminder' },
  { id: 4, icon: '🚶', message: 'Get moving — David needs 1500 more steps today.', category: 'activity', action: 'Encourage Walk' },
  { id: 5, icon: '👀', message: 'Eye care — follow 20-20-20 rule during screen time.', category: 'vision', action: 'Send Eye Care Tip' },
  { id: 6, icon: '🥗', message: 'Healthy snack time — fruits are better than chips!', category: 'nutrition', action: 'Send Nutrition Tip' },
  { id: 7, icon: '🧠', message: 'Focus boost — short breaks improve concentration.', category: 'mental', action: 'Suggest Break' },
  { id: 8, icon: '❤️', message: 'Heart health is great — keep up the active lifestyle!', category: 'heart', action: 'Send Encouragement' },
];

export const parentProfile = {
  name: 'Sarah Jacob',
  email: 'sarah.jacob@email.com',
  phone: '+968 9123 4567',
  relationship: 'Mother',
  occupation: 'Teacher',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
};

export const childProfile = {
  name: 'David Jacob',
  age: 15,
  grade: 'Class 10',
  school: 'Sultan Qaboos School',
  bloodGroup: 'O+',
  allergies: 'Peanuts, Dust',
  medicalConditions: 'None',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  emergencyContacts: [
    { name: 'Mom (Sarah)', phone: '+968 9123 4567', relation: 'Mother', primary: true },
    { name: 'Dad (John)', phone: '+968 9123 4568', relation: 'Father', primary: true },
    { name: 'Grandma (Rose)', phone: '+968 9123 4569', relation: 'Grandmother', primary: false },
  ],
};
