const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  specialty: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    required: true
  },
  avatar: {
    type: String,
    default: 'https://i.pravatar.cc/300?img=12'
  },
  rating: {
    type: Number,
    default: 5.0,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  certifications: [String],
  availability: [String],
  price: {
    type: Number,
    required: true
  },
  experience: {
    type: String,
    required: true
  },
  specialties: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Trainer', trainerSchema);
