import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Gamification Store - XP, Badges, Streaks, Challenges
 */
export const useGamificationStore = create(
  persist(
    (set, get) => ({
      // User Stats
      xp: 0,
      level: 1,
      streak: 0,
      lastWorkoutDate: null,
      totalWorkouts: 0,
      totalCalories: 0,
      virtualCurrency: 0,

      // Badges
      badges: [],
      unlockedBadges: [],

      // Challenges
      activeChallenges: [],
      completedChallenges: [],

      // NFT Rewards
      nftBadges: [],

      /**
       * Add XP and check for level up
       */
      addXP: (amount) => {
        const state = get();
        const newXP = state.xp + amount;
        const xpForNextLevel = state.level * 1000;
        
        let newLevel = state.level;
        let remainingXP = newXP;

        // Level up logic
        while (remainingXP >= (newLevel * 1000)) {
          remainingXP -= (newLevel * 1000);
          newLevel++;
          
          // Level up reward
          get().addVirtualCurrency(newLevel * 100);
          
          // Show notification
          if (typeof window !== 'undefined' && window.toast) {
            window.toast.success(`🎉 Level Up! You're now Level ${newLevel}!`);
          }
        }

        set({ 
          xp: remainingXP, 
          level: newLevel
        });

        // Check for XP milestone badges
        get().checkMilestoneBadges();
      },

      /**
       * Update workout streak
       */
      updateStreak: () => {
        const state = get();
        const today = new Date().toDateString();
        const lastWorkout = state.lastWorkoutDate;

        if (!lastWorkout) {
          // First workout
          set({ streak: 1, lastWorkoutDate: today });
          return;
        }

        const lastWorkoutDate = new Date(lastWorkout);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (lastWorkoutDate.toDateString() === yesterday.toDateString()) {
          // Continuous streak
          const newStreak = state.streak + 1;
          set({ streak: newStreak, lastWorkoutDate: today });

          // Streak milestone rewards
          if (newStreak % 7 === 0) {
            get().addVirtualCurrency(500);
            get().unlockBadge(`streak_${newStreak}`);
          }
        } else if (lastWorkoutDate.toDateString() === today) {
          // Already worked out today
          return;
        } else {
          // Streak broken
          set({ streak: 1, lastWorkoutDate: today });
        }
      },

      /**
       * Log workout completion
       */
      logWorkout: (workoutData) => {
        const { calories = 0, duration = 0, type = 'general' } = workoutData;
        
        set(state => ({
          totalWorkouts: state.totalWorkouts + 1,
          totalCalories: state.totalCalories + calories
        }));

        // Award XP based on workout
        let xpEarned = Math.floor(duration * 2 + calories);
        
        // Bonus XP for certain workout types
        const xpMultiplier = {
          hiit: 1.5,
          strength: 1.3,
          cardio: 1.2,
          yoga: 1.1
        };

        xpEarned = Math.floor(xpEarned * (xpMultiplier[type] || 1));

        get().addXP(xpEarned);
        get().updateStreak();
        get().addVirtualCurrency(50);

        // Check workout milestone badges
        get().checkWorkoutMilestones();
      },

      /**
       * Unlock badge
       */
      unlockBadge: (badgeId) => {
        const state = get();
        
        if (state.unlockedBadges.includes(badgeId)) {
          return; // Already unlocked
        }

        const badge = BADGES.find(b => b.id === badgeId);
        if (!badge) return;

        set(state => ({
          unlockedBadges: [...state.unlockedBadges, badgeId],
          badges: [...state.badges, badge]
        }));

        // Award badge reward
        get().addVirtualCurrency(badge.reward || 100);

        // Show notification
        if (typeof window !== 'undefined' && window.toast) {
          window.toast.success(`🏆 Badge Unlocked: ${badge.name}!`);
        }
      },

      /**
       * Check for milestone badges
       */
      checkMilestoneBadges: () => {
        const state = get();

        // Level milestones
        if (state.level >= 5) get().unlockBadge('level_5');
        if (state.level >= 10) get().unlockBadge('level_10');
        if (state.level >= 25) get().unlockBadge('level_25');
        if (state.level >= 50) get().unlockBadge('level_50');
        if (state.level >= 100) get().unlockBadge('level_100');
      },

      /**
       * Check workout milestones
       */
      checkWorkoutMilestones: () => {
        const state = get();

        if (state.totalWorkouts >= 10) get().unlockBadge('workouts_10');
        if (state.totalWorkouts >= 50) get().unlockBadge('workouts_50');
        if (state.totalWorkouts >= 100) get().unlockBadge('workouts_100');
        if (state.totalWorkouts >= 500) get().unlockBadge('workouts_500');
        if (state.totalWorkouts >= 1000) get().unlockBadge('workouts_1000');

        if (state.totalCalories >= 10000) get().unlockBadge('calories_10k');
        if (state.totalCalories >= 50000) get().unlockBadge('calories_50k');
        if (state.totalCalories >= 100000) get().unlockBadge('calories_100k');
      },

      /**
       * Add virtual currency
       */
      addVirtualCurrency: (amount) => {
        set(state => ({
          virtualCurrency: state.virtualCurrency + amount
        }));
      },

      /**
       * Spend virtual currency
       */
      spendCurrency: (amount) => {
        const state = get();
        if (state.virtualCurrency >= amount) {
          set({ virtualCurrency: state.virtualCurrency - amount });
          return true;
        }
        return false;
      },

      /**
       * Start challenge
       */
      startChallenge: (challenge) => {
        set(state => ({
          activeChallenges: [...state.activeChallenges, {
            ...challenge,
            startDate: new Date().toISOString(),
            progress: 0
          }]
        }));
      },

      /**
       * Update challenge progress
       */
      updateChallengeProgress: (challengeId, progress) => {
        set(state => ({
          activeChallenges: state.activeChallenges.map(c =>
            c.id === challengeId
              ? { ...c, progress: Math.min(progress, c.target) }
              : c
          )
        }));

        // Check if challenge completed
        const challenge = get().activeChallenges.find(c => c.id === challengeId);
        if (challenge && challenge.progress >= challenge.target) {
          get().completeChallenge(challengeId);
        }
      },

      /**
       * Complete challenge
       */
      completeChallenge: (challengeId) => {
        const state = get();
        const challenge = state.activeChallenges.find(c => c.id === challengeId);
        
        if (!challenge) return;

        // Remove from active, add to completed
        set(state => ({
          activeChallenges: state.activeChallenges.filter(c => c.id !== challengeId),
          completedChallenges: [...state.completedChallenges, {
            ...challenge,
            completedDate: new Date().toISOString()
          }]
        }));

        // Award rewards
        get().addXP(challenge.xpReward || 500);
        get().addVirtualCurrency(challenge.currencyReward || 200);
        
        if (challenge.badgeReward) {
          get().unlockBadge(challenge.badgeReward);
        }

        // Show notification
        if (typeof window !== 'undefined' && window.toast) {
          window.toast.success(`🎯 Challenge Complete: ${challenge.name}!`);
        }
      },

      /**
       * Mint NFT Badge (Web3)
       */
      mintNFTBadge: async (badgeData) => {
        try {
          // This would connect to Web3 service
          const nft = {
            id: Date.now(),
            ...badgeData,
            mintDate: new Date().toISOString(),
            tokenId: `GYM-${Date.now()}`,
            blockchain: 'Ethereum'
          };

          set(state => ({
            nftBadges: [...state.nftBadges, nft]
          }));

          return nft;
        } catch (error) {
          console.error('NFT Mint Error:', error);
          return null;
        }
      },

      /**
       * Reset progress (for testing)
       */
      reset: () => {
        set({
          xp: 0,
          level: 1,
          streak: 0,
          lastWorkoutDate: null,
          totalWorkouts: 0,
          totalCalories: 0,
          virtualCurrency: 0,
          badges: [],
          unlockedBadges: [],
          activeChallenges: [],
          completedChallenges: [],
          nftBadges: []
        });
      }
    }),
    {
      name: 'gymverse-gamification',
      getStorage: () => localStorage
    }
  )
);

/**
 * Badge Definitions
 */
export const BADGES = [
  // Level Badges
  { id: 'level_5', name: 'Rising Star', icon: '⭐', reward: 100, description: 'Reach Level 5' },
  { id: 'level_10', name: 'Dedicated', icon: '💪', reward: 250, description: 'Reach Level 10' },
  { id: 'level_25', name: 'Champion', icon: '🏆', reward: 500, description: 'Reach Level 25' },
  { id: 'level_50', name: 'Legend', icon: '👑', reward: 1000, description: 'Reach Level 50' },
  { id: 'level_100', name: 'Immortal', icon: '🔥', reward: 5000, description: 'Reach Level 100' },

  // Workout Badges
  { id: 'workouts_10', name: 'Getting Started', icon: '🎯', reward: 100, description: 'Complete 10 workouts' },
  { id: 'workouts_50', name: 'Committed', icon: '💯', reward: 300, description: 'Complete 50 workouts' },
  { id: 'workouts_100', name: 'Centurion', icon: '🏅', reward: 500, description: 'Complete 100 workouts' },
  { id: 'workouts_500', name: 'Beast Mode', icon: '🦁', reward: 2000, description: 'Complete 500 workouts' },
  { id: 'workouts_1000', name: 'Unstoppable', icon: '⚡', reward: 5000, description: 'Complete 1000 workouts' },

  // Calorie Badges
  { id: 'calories_10k', name: 'Calorie Crusher', icon: '🔥', reward: 200, description: 'Burn 10,000 calories' },
  { id: 'calories_50k', name: 'Inferno', icon: '🌋', reward: 500, description: 'Burn 50,000 calories' },
  { id: 'calories_100k', name: 'Supernova', icon: '💥', reward: 1000, description: 'Burn 100,000 calories' },

  // Streak Badges
  { id: 'streak_7', name: 'Week Warrior', icon: '📅', reward: 200, description: '7-day streak' },
  { id: 'streak_14', name: 'Fortnight Force', icon: '📆', reward: 400, description: '14-day streak' },
  { id: 'streak_30', name: 'Monthly Master', icon: '📊', reward: 800, description: '30-day streak' },
  { id: 'streak_100', name: 'Streak Legend', icon: '🔥', reward: 3000, description: '100-day streak' },

  // Special Badges
  { id: 'early_bird', name: 'Early Bird', icon: '🌅', reward: 150, description: 'Workout before 6 AM' },
  { id: 'night_owl', name: 'Night Owl', icon: '🦉', reward: 150, description: 'Workout after 10 PM' },
  { id: 'perfect_form', name: 'Perfect Form', icon: '✨', reward: 300, description: '100% form score' },
  { id: 'social_butterfly', name: 'Social Butterfly', icon: '🦋', reward: 200, description: 'Join 10 community events' }
];

/**
 * Challenge Templates
 */
export const CHALLENGES = [
  {
    id: 'challenge_100_pushups',
    name: '100 Push-ups Challenge',
    description: 'Complete 100 push-ups in 7 days',
    type: 'reps',
    target: 100,
    duration: 7,
    xpReward: 500,
    currencyReward: 300,
    badgeReward: 'pushup_master',
    icon: '💪'
  },
  {
    id: 'challenge_5k_run',
    name: '5K Runner',
    description: 'Run 5 kilometers',
    type: 'distance',
    target: 5000,
    duration: 30,
    xpReward: 800,
    currencyReward: 500,
    icon: '🏃'
  },
  {
    id: 'challenge_burn_5000',
    name: 'Calorie Inferno',
    description: 'Burn 5,000 calories this week',
    type: 'calories',
    target: 5000,
    duration: 7,
    xpReward: 1000,
    currencyReward: 600,
    icon: '🔥'
  },
  {
    id: 'challenge_30_day_streak',
    name: '30-Day Warrior',
    description: 'Maintain a 30-day workout streak',
    type: 'streak',
    target: 30,
    duration: 30,
    xpReward: 2000,
    currencyReward: 1000,
    badgeReward: 'streak_30',
    icon: '⚡'
  }
];
