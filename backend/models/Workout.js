const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Strength', 'HIIT', 'Yoga', 'Core', 'Cardio'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  trainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trainer',
    required: true
  },
  thumbnail: {
    type: String,
    required: true
  },
  videoUrl: {
    type: String,
    default: '#'
  },
  description: {
    type: String,
    required: true
  },
  exercises: [String],
  calories: {
    type: Number,
    required: true
  },
  views: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 5.0,
    min: 0,
    max: 5
  },
  tags: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Workout', workoutSchema);
