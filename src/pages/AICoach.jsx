import React, { useState, useEffect, useRef } from 'react';
// import { aiCoach, workoutRecommender } from '../services/aiService';
import { FaRobot, FaPaperPlane, FaSpinner, FaDumbbell, FaUtensils, FaChartLine, FaLightbulb } from 'react-icons/fa';
import './AICoach.css';

const AICoach = () => {
  const [aiCoach, setAiCoach] = useState(null);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '👋 Hey there! I\'m your AI Fitness Coach powered by GPT-4. I can help you with:\n\n🏋️ Personalized workout plans\n🍎 Custom diet recommendations\n📊 Progress analysis\n💡 Exercise form tips\n🎯 Goal setting strategies\n\nWhat would you like to work on today?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState({
    goal: 'Build Muscle',
    level: 'Intermediate',
    weight: 75,
    height: 175,
    age: 28
  });
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [dietPlan, setDietPlan] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setShowQuickActions(false);

    try {
      // Lazy load AI service if not already loaded
      if (!aiCoach) {
        const { aiCoach: coach } = await import('../services/aiService');
        setAiCoach(coach);
        const response = await coach.chat(inputMessage, userProfile);
        
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.message,
          timestamp: response.timestamp
        }]);
      } else {
        const response = await aiCoach.chat(inputMessage, userProfile);
        
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.message,
          timestamp: response.timestamp
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Sorry, I encountered an error. Please make sure you have set up your OpenAI API key in the .env file!',
        timestamp: new Date().toISOString(),
        error: true
      }]);
    }

    setIsLoading(false);
  };

  const handleQuickAction = async (action) => {
    setShowQuickActions(false);
    setIsLoading(true);

    let prompt = '';
    let specialAction = null;

    switch (action) {
      case 'workout_plan':
        prompt = `Create a personalized workout plan for me. My goal is ${userProfile.goal}, I'm at ${userProfile.level} level.`;
        specialAction = 'generate_workout';
        break;
      case 'diet_plan':
        prompt = `Design a diet plan for me. I weigh ${userProfile.weight}kg, height ${userProfile.height}cm, age ${userProfile.age}, goal: ${userProfile.goal}.`;
        specialAction = 'generate_diet';
        break;
      case 'progress_analysis':
        prompt = 'Analyze my recent workout progress and give me insights.';
        break;
      case 'exercise_tips':
        prompt = 'Give me tips for proper squat form.';
        break;
    }

    setMessages(prev => [...prev, {
      role: 'user',
      content: prompt,
      timestamp: new Date().toISOString()
    }]);

    try {
      // Lazy load AI service if not already loaded
      let coach = aiCoach;
      if (!coach) {
        const { aiCoach: loadedCoach } = await import('../services/aiService');
        setAiCoach(loadedCoach);
        coach = loadedCoach;
      }

      if (specialAction === 'generate_workout') {
        const plan = await coach.generateWorkoutPlan({
          goal: userProfile.goal,
          level: userProfile.level,
          equipment: 'Full Gym',
          duration: 12,
          injuries: 'None'
        });
        
        setWorkoutPlan(plan);
        
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `✅ I've created a personalized ${plan?.plan_name || '12-week workout plan'} for you! Check the "My Workout Plan" tab to view the full details.\n\n${plan?.overview || 'Your plan includes progressive overload, proper rest days, and balanced muscle group targeting.'}`,
          timestamp: new Date().toISOString()
        }]);
      } else if (specialAction === 'generate_diet') {
        const plan = await coach.generateDietPlan(userProfile);
        setDietPlan(plan);
        
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `✅ Your personalized diet plan is ready! Check the "Diet Plan" tab.\n\nDaily Calories: ${plan?.daily_calories || 'calculated based on your profile'}\nMacros: ${plan?.macros || 'Protein, Carbs, Fats optimized for your goal'}`,
          timestamp: new Date().toISOString()
        }]);
      } else {
        const response = await coach.chat(prompt, userProfile);
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.message,
          timestamp: response.timestamp
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Error processing request. Make sure you\'ve set your OpenAI API key in .env',
        timestamp: new Date().toISOString(),
        error: true
      }]);
    }

    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="ai-coach-page">
      <div className="ai-coach-header">
        <div className="header-content">
          <FaRobot className="ai-icon" />
          <div>
            <h1>AI Fitness Coach</h1>
            <p>Powered by GPT-4 • Real-time personalized guidance</p>
          </div>
        </div>
        <div className="profile-badge">
          <span>{userProfile.goal}</span>
          <span>{userProfile.level}</span>
        </div>
      </div>

      <div className="ai-coach-container">
        <div className="chat-section">
          <div className="messages-container">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'assistant' ? <FaRobot /> : '👤'}
                </div>
                <div className="message-content">
                  <div className="message-text">
                    {msg.content.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <div className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="message assistant">
                <div className="message-avatar">
                  <FaRobot />
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {showQuickActions && (
            <div className="quick-actions">
              <h3>Quick Actions</h3>
              <div className="actions-grid">
                <button onClick={() => handleQuickAction('workout_plan')} className="action-btn">
                  <FaDumbbell />
                  <span>Generate Workout Plan</span>
                </button>
                <button onClick={() => handleQuickAction('diet_plan')} className="action-btn">
                  <FaUtensils />
                  <span>Create Diet Plan</span>
                </button>
                <button onClick={() => handleQuickAction('progress_analysis')} className="action-btn">
                  <FaChartLine />
                  <span>Analyze Progress</span>
                </button>
                <button onClick={() => handleQuickAction('exercise_tips')} className="action-btn">
                  <FaLightbulb />
                  <span>Exercise Tips</span>
                </button>
              </div>
            </div>
          )}

          <div className="chat-input-container">
            <textarea
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about fitness, nutrition, or training..."
              rows="1"
              disabled={isLoading}
            />
            <button 
              onClick={handleSendMessage}
              disabled={isLoading || !inputMessage.trim()}
              className="send-btn"
            >
              {isLoading ? <FaSpinner className="spinning" /> : <FaPaperPlane />}
            </button>
          </div>
        </div>

        <div className="insights-section">
          <div className="insight-card">
            <h3>🎯 Your Profile</h3>
            <div className="profile-stats">
              <div className="stat">
                <label>Goal</label>
                <select value={userProfile.goal} onChange={(e) => setUserProfile({...userProfile, goal: e.target.value})}>
                  <option>Build Muscle</option>
                  <option>Lose Weight</option>
                  <option>Get Stronger</option>
                  <option>Improve Endurance</option>
                  <option>Stay Healthy</option>
                </select>
              </div>
              <div className="stat">
                <label>Level</label>
                <select value={userProfile.level} onChange={(e) => setUserProfile({...userProfile, level: e.target.value})}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>Elite</option>
                </select>
              </div>
              <div className="stat">
                <label>Weight (kg)</label>
                <input type="number" value={userProfile.weight} onChange={(e) => setUserProfile({...userProfile, weight: Number(e.target.value)})} />
              </div>
              <div className="stat">
                <label>Height (cm)</label>
                <input type="number" value={userProfile.height} onChange={(e) => setUserProfile({...userProfile, height: Number(e.target.value)})} />
              </div>
              <div className="stat">
                <label>Age</label>
                <input type="number" value={userProfile.age} onChange={(e) => setUserProfile({...userProfile, age: Number(e.target.value)})} />
              </div>
            </div>
          </div>

          {workoutPlan && (
            <div className="insight-card workout-plan-card">
              <h3>💪 Your Workout Plan</h3>
              <div className="plan-overview">
                <h4>{workoutPlan.plan_name}</h4>
                <p>{workoutPlan.overview}</p>
                <button className="view-full-btn">View Full Plan</button>
              </div>
            </div>
          )}

          {dietPlan && (
            <div className="insight-card diet-plan-card">
              <h3>🍎 Your Diet Plan</h3>
              <div className="plan-overview">
                <div className="calories">
                  <span className="value">{dietPlan.daily_calories || '2500'}</span>
                  <span className="label">Daily Calories</span>
                </div>
                <button className="view-full-btn">View Meal Plan</button>
              </div>
            </div>
          )}

          <div className="insight-card tips-card">
            <h3>💡 AI Tips</h3>
            <ul>
              <li>Consistency beats intensity - train 4-5x per week</li>
              <li>Aim for 0.8-1g protein per lb of bodyweight</li>
              <li>Progressive overload is key to growth</li>
              <li>Sleep 7-9 hours for optimal recovery</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
