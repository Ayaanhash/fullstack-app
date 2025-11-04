const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  trainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trainer',
    required: true
  },
  type: {
    type: String,
    enum: ['Yoga', 'HIIT', 'Strength', 'Cycling', 'Pilates', 'Boxing', 'Cardio'],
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
  capacity: {
    type: Number,
    required: true
  },
  enrolled: {
    type: Number,
    default: 0
  },
  schedule: [{
    day: String,
    time: String,
    date: Date
  }],
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Class', classSchema);
