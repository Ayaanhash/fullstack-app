const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const membershipPlans = [
  {
    id: 'plan-1',
    name: 'Basic',
    price: 19,
    yearlyPrice: 193,
    features: ['Gym Access', '1 Group Class / week', 'Email Support', 'Locker Access']
  },
  {
    id: 'plan-2',
    name: 'Pro',
    price: 39,
    yearlyPrice: 397,
    features: ['All Basic features', 'Unlimited Classes', '1 Trainer Session / mo', 'Progress Tracking', 'Nutrition Guidance']
  },
  {
    id: 'plan-3',
    name: 'Elite',
    price: 69,
    yearlyPrice: 697,
    features: ['All Pro features', 'Personal Trainer', 'Custom Nutrition Plan', 'AI Coach Access', 'Recovery Sessions']
  },
  {
    id: 'plan-4',
    name: 'VIP',
    price: 99,
    yearlyPrice: 999,
    features: ['All Elite features', 'Unlimited 1-on-1 Training', 'Spa & Recovery Suite', 'Priority 24/7 Support', 'Exclusive Events', 'Guest Passes (5/month)']
  }
];

// @route   GET /api/memberships/plans
// @desc    Get all membership plans
// @access  Public
router.get('/plans', (req, res) => {
  res.json({ success: true, plans: membershipPlans });
});

// @route   POST /api/memberships/subscribe
// @desc    Subscribe to a plan
// @access  Private
router.post('/subscribe', protect, async (req, res) => {
  try {
    const { planId, billingCycle } = req.body;
    const User = require('../models/User');
    
    const plan = membershipPlans.find(p => p.id === planId);
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Plan not found' });
    }

    const user = await User.findById(req.user.id);
    user.membershipType = plan.name;
    user.membershipStatus = 'active';
    await user.save();

    res.json({ 
      success: true, 
      message: `Successfully subscribed to ${plan.name} plan`,
      user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
