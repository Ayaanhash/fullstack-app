const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Workout = require('../models/Workout');

// @route   GET /api/workouts
// @desc    Get all workouts
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    let query = {};

    if (category && category !== 'All') query.category = category;
    if (difficulty && difficulty !== 'All') query.difficulty = difficulty;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const workouts = await Workout.find(query).populate('trainer');
    res.json({ success: true, count: workouts.length, workouts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/workouts/:id
// @desc    Get single workout
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id).populate('trainer');
    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout not found' });
    }
    
    // Increment views
    workout.views += 1;
    await workout.save();

    res.json({ success: true, workout });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
