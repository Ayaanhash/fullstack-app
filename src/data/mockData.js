// Mock Data for GymVerse React App
import { v4 as uuidv4 } from 'uuid';

// Current User (Logged In Member)
export const currentUser = {
  id: 'user-001',
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  avatar: 'https://i.pravatar.cc/150?img=33',
  membershipType: 'Pro',
  membershipStatus: 'active',
  joinDate: '2024-01-15',
  currentStreak: 12,
  totalWorkouts: 145,
  points: 2850,
  level: 15,
  rank: 'Gold Warrior',
  goals: {
    weeklyWorkouts: { current: 4, target: 5 },
    monthlyCalories: { current: 12500, target: 15000 },
    waterIntake: { current: 6, target: 8 }
  },
  badges: [
    { id: 'b1', name: 'Early Bird', icon: '🌅', description: '10 morning workouts', earned: true },
    { id: 'b2', name: 'Streak Master', icon: '🔥', description: '7-day streak', earned: true },
    { id: 'b3', name: 'Cardio King', icon: '👑', description: '50 cardio sessions', earned: true },
    { id: 'b4', name: 'Iron Pumper', icon: '💪', description: '100 strength workouts', earned: false },
    { id: 'b5', name: 'Yoga Zen', icon: '🧘', description: '25 yoga classes', earned: true }
  ]
};

// Trainers
export const trainers = [
  {
    id: 't1',
    name: 'Jordan Lee',
    specialty: 'Strength & Conditioning',
    bio: 'Former Olympic athlete with 15+ years of training experience',
    avatar: 'https://i.pravatar.cc/300?img=12',
    rating: 4.9,
    reviews: 240,
    certifications: ['NASM-CPT', 'CSCS', 'Olympic Weightlifting'],
    availability: ['Mon', 'Wed', 'Fri'],
    price: 80,
    experience: '15 years',
    specialties: ['Strength Training', 'Olympic Lifts', 'Sports Performance']
  },
  {
    id: 't2',
    name: 'Sophia Ray',
    specialty: 'Yoga & Flexibility',
    bio: 'Certified yoga instructor specializing in Vinyasa and restorative practices',
    avatar: 'https://i.pravatar.cc/300?img=45',
    rating: 5.0,
    reviews: 310,
    certifications: ['RYT-500', 'Pilates', 'Meditation Coach'],
    availability: ['Tue', 'Thu', 'Sat'],
    price: 65,
    experience: '10 years',
    specialties: ['Hatha Yoga', 'Vinyasa', 'Meditation']
  },
  {
    id: 't3',
    name: 'Marcus Oliver',
    specialty: 'HIIT & Cardio',
    bio: 'High-energy trainer focused on fat loss and cardiovascular health',
    avatar: 'https://i.pravatar.cc/300?img=33',
    rating: 4.8,
    reviews: 198,
    certifications: ['ACE-CPT', 'TRX', 'Spin Instructor'],
    availability: ['Mon', 'Wed', 'Fri'],
    price: 70,
    experience: '8 years',
    specialties: ['HIIT', 'Circuit Training', 'Fat Loss']
  },
  {
    id: 't4',
    name: 'Emily Chen',
    specialty: 'Nutrition & Wellness',
    bio: 'Registered dietitian and wellness coach for holistic health',
    avatar: 'https://i.pravatar.cc/300?img=47',
    rating: 4.9,
    reviews: 267,
    certifications: ['RD', 'Wellness Coach', 'Sports Nutrition'],
    availability: ['Tue', 'Thu'],
    price: 75,
    experience: '12 years',
    specialties: ['Meal Planning', 'Sports Nutrition', 'Weight Management']
  }
];

// Classes
export const classes = [
  {
    id: 'c1',
    title: 'Morning Power Yoga',
    trainer: trainers[1],
    type: 'Yoga',
    difficulty: 'Intermediate',
    duration: 60,
    capacity: 20,
    enrolled: 15,
    schedule: [
      { day: 'Monday', time: '07:00 AM', date: '2024-12-04' },
      { day: 'Wednesday', time: '07:00 AM', date: '2024-12-06' },
      { day: 'Friday', time: '07:00 AM', date: '2024-12-08' }
    ],
    description: 'Start your day with energizing yoga flow',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600'
  },
  {
    id: 'c2',
    title: 'HIIT Bootcamp',
    trainer: trainers[2],
    type: 'HIIT',
    difficulty: 'Advanced',
    duration: 45,
    capacity: 25,
    enrolled: 22,
    schedule: [
      { day: 'Tuesday', time: '06:00 PM', date: '2024-12-05' },
      { day: 'Thursday', time: '06:00 PM', date: '2024-12-07' }
    ],
    description: 'Intense interval training for maximum calorie burn',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600'
  },
  {
    id: 'c3',
    title: 'Strength Training 101',
    trainer: trainers[0],
    type: 'Strength',
    difficulty: 'Beginner',
    duration: 60,
    capacity: 15,
    enrolled: 12,
    schedule: [
      { day: 'Monday', time: '05:00 PM', date: '2024-12-04' },
      { day: 'Wednesday', time: '05:00 PM', date: '2024-12-06' },
      { day: 'Friday', time: '05:00 PM', date: '2024-12-08' }
    ],
    description: 'Learn proper form and build foundational strength',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600'
  },
  {
    id: 'c4',
    title: 'Spin & Burn',
    trainer: trainers[2],
    type: 'Cycling',
    difficulty: 'All Levels',
    duration: 45,
    capacity: 30,
    enrolled: 28,
    schedule: [
      { day: 'Tuesday', time: '07:00 AM', date: '2024-12-05' },
      { day: 'Thursday', time: '07:00 AM', date: '2024-12-07' },
      { day: 'Saturday', time: '09:00 AM', date: '2024-12-09' }
    ],
    description: 'High-energy cycling class with motivating music',
    image: 'https://images.unsplash.com/photo-1554284126-aa88f22d8f27?w=600'
  },
  {
    id: 'c5',
    title: 'Pilates Core',
    trainer: trainers[1],
    type: 'Pilates',
    difficulty: 'Intermediate',
    duration: 50,
    capacity: 18,
    enrolled: 14,
    schedule: [
      { day: 'Tuesday', time: '10:00 AM', date: '2024-12-05' },
      { day: 'Thursday', time: '10:00 AM', date: '2024-12-07' }
    ],
    description: 'Strengthen your core with Pilates techniques',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600'
  },
  {
    id: 'c6',
    title: 'Boxing Fundamentals',
    trainer: trainers[2],
    type: 'Boxing',
    difficulty: 'Beginner',
    duration: 60,
    capacity: 20,
    enrolled: 16,
    schedule: [
      { day: 'Monday', time: '06:30 PM', date: '2024-12-04' },
      { day: 'Wednesday', time: '06:30 PM', date: '2024-12-06' }
    ],
    description: 'Learn boxing basics while getting a great workout',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600'
  }
];

// Workout Library
export const workoutLibrary = [
  {
    id: 'w1',
    title: 'Full Body Strength Builder',
    category: 'Strength',
    difficulty: 'Intermediate',
    duration: 45,
    trainer: trainers[0],
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
    videoUrl: '#',
    description: 'Complete full-body workout targeting all major muscle groups',
    exercises: ['Squats', 'Bench Press', 'Deadlifts', 'Pull-ups'],
    calories: 350,
    views: 12500,
    rating: 4.8,
    tags: ['Strength', 'Full Body', 'Muscle Building']
  },
  {
    id: 'w2',
    title: '20-Min Fat Burner HIIT',
    category: 'HIIT',
    difficulty: 'Advanced',
    duration: 20,
    trainer: trainers[2],
    thumbnail: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600',
    videoUrl: '#',
    description: 'Intense 20-minute HIIT session for maximum calorie burn',
    exercises: ['Burpees', 'Mountain Climbers', 'Jump Squats', 'High Knees'],
    calories: 280,
    views: 18900,
    rating: 4.9,
    tags: ['HIIT', 'Cardio', 'Fat Loss']
  },
  {
    id: 'w3',
    title: 'Yoga Flow for Flexibility',
    category: 'Yoga',
    difficulty: 'Beginner',
    duration: 30,
    trainer: trainers[1],
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
    videoUrl: '#',
    description: 'Gentle yoga flow to improve flexibility and reduce stress',
    exercises: ['Sun Salutation', 'Warrior Poses', 'Downward Dog', 'Child Pose'],
    calories: 120,
    views: 15600,
    rating: 5.0,
    tags: ['Yoga', 'Flexibility', 'Stress Relief']
  },
  {
    id: 'w4',
    title: 'Core Crusher Ab Workout',
    category: 'Core',
    difficulty: 'Intermediate',
    duration: 15,
    trainer: trainers[0],
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    videoUrl: '#',
    description: 'Targeted core workout for strong, defined abs',
    exercises: ['Planks', 'Russian Twists', 'Leg Raises', 'Bicycle Crunches'],
    calories: 150,
    views: 21300,
    rating: 4.7,
    tags: ['Core', 'Abs', 'Strength']
  },
  {
    id: 'w5',
    title: 'Cardio Kickboxing',
    category: 'Cardio',
    difficulty: 'All Levels',
    duration: 40,
    trainer: trainers[2],
    thumbnail: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600',
    videoUrl: '#',
    description: 'High-energy kickboxing workout for cardio and coordination',
    exercises: ['Jabs', 'Hooks', 'Kicks', 'Combinations'],
    calories: 400,
    views: 17800,
    rating: 4.8,
    tags: ['Cardio', 'Boxing', 'Full Body']
  }
];

// Membership Plans
export const membershipPlans = [
  {
    id: 'plan-1',
    name: 'Basic',
    price: 19,
    yearlyPrice: 193,
    features: [
      'Gym Access',
      '1 Group Class / week',
      'Email Support',
      'Locker Access'
    ],
    popular: false
  },
  {
    id: 'plan-2',
    name: 'Pro',
    price: 39,
    yearlyPrice: 397,
    features: [
      'All Basic features',
      'Unlimited Classes',
      '1 Trainer Session / mo',
      'Progress Tracking',
      'Nutrition Guidance'
    ],
    popular: true
  },
  {
    id: 'plan-3',
    name: 'Elite',
    price: 69,
    yearlyPrice: 697,
    features: [
      'All Pro features',
      'Personal Trainer',
      'Custom Nutrition Plan',
      'AI Coach Access',
      'Recovery Sessions'
    ],
    popular: false
  },
  {
    id: 'plan-4',
    name: 'VIP',
    price: 99,
    yearlyPrice: 999,
    features: [
      'All Elite features',
      'Unlimited 1-on-1 Training',
      'Spa & Recovery Suite',
      'Priority 24/7 Support',
      'Exclusive Events',
      'Guest Passes (5/month)'
    ],
    popular: false
  }
];

// Reviews & Ratings
export const reviews = [
  {
    id: 'r1',
    member: { name: 'Sarah Miller', avatar: 'https://i.pravatar.cc/50?img=5' },
    trainer: trainers[0],
    rating: 5,
    comment: 'Jordan is an amazing trainer! Helped me achieve my strength goals.',
    date: '2024-11-15',
    verified: true
  },
  {
    id: 'r2',
    member: { name: 'Mike Chen', avatar: 'https://i.pravatar.cc/50?img=8' },
    trainer: trainers[1],
    rating: 5,
    comment: 'Sophia\'s yoga classes are transformative. Best instructor ever!',
    date: '2024-11-10',
    verified: true
  },
  {
    id: 'r3',
    member: { name: 'Lisa Brown', avatar: 'https://i.pravatar.cc/50?img=9' },
    trainer: trainers[2],
    rating: 4,
    comment: 'Marcus pushes you to your limits. Great HIIT workouts!',
    date: '2024-11-08',
    verified: true
  },
  {
    id: 'r4',
    member: { name: 'David Kim', avatar: 'https://i.pravatar.cc/50?img=15' },
    trainer: trainers[3],
    rating: 5,
    comment: 'Emily\'s nutrition advice changed my life. Highly recommend!',
    date: '2024-11-05',
    verified: true
  }
];

// Transactions
export const transactions = [
  {
    id: 'tx1',
    type: 'Membership',
    description: 'Pro Monthly Subscription',
    amount: 39,
    date: '2024-11-01',
    status: 'Completed',
    method: 'Credit Card'
  },
  {
    id: 'tx2',
    type: 'Personal Training',
    description: '1-on-1 Session with Jordan Lee',
    amount: 80,
    date: '2024-10-28',
    status: 'Completed',
    method: 'Debit Card'
  },
  {
    id: 'tx3',
    type: 'Merchandise',
    description: 'GymVerse Water Bottle',
    amount: 25,
    date: '2024-10-20',
    status: 'Completed',
    method: 'Credit Card'
  },
  {
    id: 'tx4',
    type: 'Class Pack',
    description: '10 Class Bundle',
    amount: 150,
    date: '2024-10-15',
    status: 'Completed',
    method: 'PayPal'
  }
];

// Leaderboard
export const leaderboard = [
  {
    rank: 1,
    member: { name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/50?img=33' },
    points: 2850,
    workouts: 145,
    streak: 12
  },
  {
    rank: 2,
    member: { name: 'Emma Davis', avatar: 'https://i.pravatar.cc/50?img=45' },
    points: 2720,
    workouts: 138,
    streak: 15
  },
  {
    rank: 3,
    member: { name: 'James Wilson', avatar: 'https://i.pravatar.cc/50?img=12' },
    points: 2650,
    workouts: 132,
    streak: 8
  },
  {
    rank: 4,
    member: { name: 'Olivia Taylor', avatar: 'https://i.pravatar.cc/50?img=47' },
    points: 2580,
    workouts: 129,
    streak: 10
  },
  {
    rank: 5,
    member: { name: 'Noah Martinez', avatar: 'https://i.pravatar.cc/50?img=56' },
    points: 2490,
    workouts: 125,
    streak: 7
  }
];

// Activity Feed
export const activityFeed = [
  {
    id: 'a1',
    type: 'workout',
    message: 'Completed "HIIT Bootcamp" class',
    time: '2 hours ago',
    icon: '💪'
  },
  {
    id: 'a2',
    type: 'achievement',
    message: 'Earned "Streak Master" badge',
    time: '1 day ago',
    icon: '🏆'
  },
  {
    id: 'a3',
    type: 'booking',
    message: 'Booked "Morning Power Yoga" for tomorrow',
    time: '2 days ago',
    icon: '📅'
  },
  {
    id: 'a4',
    type: 'milestone',
    message: 'Reached 100 total workouts!',
    time: '3 days ago',
    icon: '🎯'
  }
];

// Offers & Promotions
export const offers = [
  {
    id: 'o1',
    title: '50% Off Personal Training',
    description: 'Book 5 sessions, get 50% off your 6th session',
    code: 'TRAIN50',
    validUntil: '2024-12-31',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
  },
  {
    id: 'o2',
    title: 'Free Nutrition Consultation',
    description: 'Sign up for Elite plan and get free consultation',
    code: 'ELITE2024',
    validUntil: '2024-12-15',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800'
  },
  {
    id: 'o3',
    title: 'Refer a Friend, Get $20',
    description: 'Invite friends and both get $20 credit',
    code: 'REFER20',
    validUntil: '2025-01-31',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800'
  }
];

// Notifications
export const notifications = [
  {
    id: 'n1',
    type: 'reminder',
    title: 'Class Starting Soon',
    message: 'Your "HIIT Bootcamp" class starts in 30 minutes',
    time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: 'n2',
    type: 'achievement',
    title: 'New Badge Earned!',
    message: 'Congratulations! You earned the "Streak Master" badge',
    time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: 'n3',
    type: 'offer',
    title: 'Special Offer',
    message: '50% off personal training sessions this week!',
    time: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    read: true
  }
];

export default {
  currentUser,
  trainers,
  classes,
  workoutLibrary,
  membershipPlans,
  reviews,
  transactions,
  leaderboard,
  activityFeed,
  offers,
  notifications
};
