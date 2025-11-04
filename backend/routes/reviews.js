const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// @route   GET /api/reviews
// @desc    Get all reviews
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Mock reviews for now
    const reviews = [
      {
        id: 'r1',
        member: { name: 'Sarah Miller', avatar: 'https://i.pravatar.cc/50?img=5' },
        rating: 5,
        comment: 'Amazing trainer! Helped me achieve my strength goals.',
        date: '2024-11-15',
        verified: true
      }
    ];
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
