const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   GET /api/leaderboard
// @desc    Get leaderboard rankings
// @access  Public
router.get('/', async (req, res) => {
  try {
    const users = await User.find()
      .select('name avatar points totalWorkouts currentStreak')
      .sort('-points')
      .limit(50);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      member: {
        name: user.name,
        avatar: user.avatar
      },
      points: user.points,
      workouts: user.totalWorkouts,
      streak: user.currentStreak
    }));

    res.json({ success: true, leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
