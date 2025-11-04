const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Class = require('../models/Class');

// @route   GET /api/classes
// @desc    Get all classes
// @access  Public
router.get('/', async (req, res) => {
  try {
    const classes = await Class.find().populate('trainer');
    res.json({ success: true, count: classes.length, classes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/classes/:id
// @desc    Get single class
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const classItem = await Class.findById(req.params.id).populate('trainer');
    if (!classItem) {
      return res.status(404).json({ success: false, message: 'Class not found' });
    }
    res.json({ success: true, class: classItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/classes
// @desc    Create new class (Admin/Trainer only)
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const classItem = await Class.create(req.body);
    res.status(201).json({ success: true, class: classItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
