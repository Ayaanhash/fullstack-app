import OpenAI from 'openai';

// Initialize OpenAI client (only if API key exists)
const openai = import.meta.env.VITE_OPENAI_API_KEY 
  ? new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      dangerouslyAllowBrowser: true // For demo purposes - move to backend in production
    })
  : null;

/**
 * AI Fitness Coach Service
 * Provides personalized workout plans, diet recommendations, and fitness advice
 */
export class AIFitnessCoach {
  constructor() {
    this.conversationHistory = [];
  }

  /**
   * Chat with AI fitness coach
   */
  async chat(userMessage, userProfile = {}) {
    try {
      if (!openai) {
        return {
          message: '🔑 OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your .env file to use AI features.',
          timestamp: new Date().toISOString()
        };
      }

      const systemPrompt = `You are an expert AI fitness coach and nutritionist. 
      User Profile: ${JSON.stringify(userProfile)}
      Provide personalized, actionable fitness and nutrition advice. Be motivating, concise, and science-based.`;

      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      });

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: systemPrompt },
          ...this.conversationHistory
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      const assistantMessage = response.choices[0].message.content;
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage
      });

      return {
        message: assistantMessage,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('AI Coach Error:', error);
      return {
        message: "I'm having trouble connecting right now. Please try again!",
        error: true
      };
    }
  }

  /**
   * Generate personalized workout plan
   */
  async generateWorkoutPlan(userProfile) {
    const { goal, level, equipment, duration, injuries } = userProfile;
    
    const prompt = `Create a personalized ${duration}-week workout plan for:
    - Goal: ${goal}
    - Experience Level: ${level}
    - Available Equipment: ${equipment}
    - Injuries/Limitations: ${injuries || 'None'}
    
    Format as JSON with structure:
    {
      "plan_name": "",
      "overview": "",
      "weeks": [
        {
          "week": 1,
          "days": [
            {
              "day": "Monday",
              "focus": "",
              "exercises": [
                {"name": "", "sets": 0, "reps": "", "rest": "", "notes": ""}
              ]
            }
          ]
        }
      ],
      "nutrition_tips": [],
      "progress_tracking": ""
    }`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are an expert fitness coach. Return only valid JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.8,
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Workout Plan Generation Error:', error);
      return null;
    }
  }

  /**
   * Generate personalized diet plan
   */
  async generateDietPlan(userProfile) {
    const { goal, weight, height, age, activityLevel, dietaryRestrictions } = userProfile;

    const prompt = `Create a personalized diet plan for:
    - Goal: ${goal}
    - Weight: ${weight}kg, Height: ${height}cm, Age: ${age}
    - Activity Level: ${activityLevel}
    - Dietary Restrictions: ${dietaryRestrictions || 'None'}
    
    Include daily calorie target, macros, meal timing, and 7-day meal plan with recipes.
    Format as JSON.`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are an expert nutritionist. Return only valid JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Diet Plan Generation Error:', error);
      return null;
    }
  }

  /**
   * Analyze progress and provide insights
   */
  async analyzeProgress(progressData) {
    const prompt = `Analyze this fitness progress data and provide insights:
    ${JSON.stringify(progressData)}
    
    Provide:
    1. Progress summary
    2. What's working well
    3. Areas for improvement
    4. Specific recommendations
    5. Motivation message`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are a fitness analytics expert.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Progress Analysis Error:', error);
      return null;
    }
  }

  /**
   * Analyze meal from image (using GPT-4 Vision)
   */
  async analyzeMeal(imageBase64) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4-vision-preview",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this meal image and provide: 1) Food items identified, 2) Estimated calories, 3) Macros (protein, carbs, fats), 4) Nutritional rating (1-10), 5) Health tips. Format as JSON."
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
        max_tokens: 500
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Meal Analysis Error:', error);
      return null;
    }
  }

  /**
   * Get exercise form tips
   */
  async getExerciseTips(exerciseName) {
    const prompt = `Provide detailed form tips for ${exerciseName}:
    1. Proper setup
    2. Key form points
    3. Common mistakes
    4. Safety tips
    5. Variations`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are a certified personal trainer.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Exercise Tips Error:', error);
      return null;
    }
  }

  clearHistory() {
    this.conversationHistory = [];
  }
}

/**
 * AI Workout Recommender
 * Machine learning-based workout recommendations
 */
export class AIWorkoutRecommender {
  constructor() {
    this.userPreferences = {};
    this.workoutHistory = [];
  }

  /**
   * Get personalized workout recommendations
   */
  async getRecommendations(userProfile, recentWorkouts = []) {
    // Analyze patterns
    const patterns = this.analyzeWorkoutPatterns(recentWorkouts);
    
    const prompt = `Based on this user's workout history and preferences:
    Profile: ${JSON.stringify(userProfile)}
    Recent Patterns: ${JSON.stringify(patterns)}
    
    Recommend 5 workouts with reasoning. Format as JSON array.`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are an AI workout recommendation engine.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Recommendation Error:', error);
      return [];
    }
  }

  analyzeWorkoutPatterns(workouts) {
    if (!workouts.length) return {};

    const muscleGroups = {};
    const intensities = [];
    const durations = [];

    workouts.forEach(w => {
      w.muscleGroups?.forEach(mg => {
        muscleGroups[mg] = (muscleGroups[mg] || 0) + 1;
      });
      intensities.push(w.intensity);
      durations.push(w.duration);
    });

    return {
      favoriteMusclGroups: Object.keys(muscleGroups).sort((a, b) => muscleGroups[b] - muscleGroups[a]),
      avgIntensity: intensities.reduce((a, b) => a + b, 0) / intensities.length,
      avgDuration: durations.reduce((a, b) => a + b, 0) / durations.length,
      workoutFrequency: workouts.length
    };
  }
}

/**
 * Predictive Analytics Engine
 */
export class PredictiveAnalytics {
  /**
   * Predict future progress
   */
  async predictProgress(historicalData, goal, timeframe) {
    const prompt = `Given this fitness data:
    ${JSON.stringify(historicalData)}
    
    Predict progress towards goal "${goal}" over ${timeframe} weeks.
    Include: projected weight, strength gains, estimated timeline, confidence level.
    Format as JSON.`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are a fitness data scientist.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Prediction Error:', error);
      return null;
    }
  }

  /**
   * Predict member churn risk (for admin)
   */
  async predictChurn(memberData) {
    const prompt = `Analyze this member's data and predict churn risk:
    ${JSON.stringify(memberData)}
    
    Return: risk_score (0-100), risk_level (low/medium/high), reasons, retention_suggestions.
    Format as JSON.`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: 'You are a member retention analyst.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Churn Prediction Error:', error);
      return null;
    }
  }
}

// Export singleton instances
export const aiCoach = new AIFitnessCoach();
export const workoutRecommender = new AIWorkoutRecommender();
export const predictiveAnalytics = new PredictiveAnalytics();
