const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false
  },
  avatar: {
    type: String,
    default: 'https://i.pravatar.cc/150?img=33'
  },
  membershipType: {
    type: String,
    enum: ['Basic', 'Pro', 'Elite', 'VIP'],
    default: 'Basic'
  },
  membershipStatus: {
    type: String,
    enum: ['active', 'inactive', 'expired'],
    default: 'active'
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  currentStreak: {
    type: Number,
    default: 0
  },
  totalWorkouts: {
    type: Number,
    default: 0
  },
  points: {
    type: Number,
    default: 0
  },
  level: {
    type: Number,
    default: 1
  },
  rank: {
    type: String,
    default: 'Beginner'
  },
  badges: [{
    id: String,
    name: String,
    icon: String,
    description: String,
    earned: Boolean,
    earnedDate: Date
  }],
  goals: {
    weeklyWorkouts: {
      current: { type: Number, default: 0 },
      target: { type: Number, default: 5 }
    },
    monthlyCalories: {
      current: { type: Number, default: 0 },
      target: { type: Number, default: 15000 }
    },
    waterIntake: {
      current: { type: Number, default: 0 },
      target: { type: Number, default: 8 }
    }
  },
  role: {
    type: String,
    enum: ['user', 'trainer', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
