import React, { useState, useEffect, useRef } from 'react';
import Webcam from 'react-webcam';
// import { poseDetector } from '../services/poseDetection';
import { useGamificationStore } from '../store/gamificationStore';
import { toast } from 'react-toastify';
import { FaCamera, FaStop, FaPlay, FaRedo, FaCheckCircle, FaTrophy, FaFire } from 'react-icons/fa';
import './PoseWorkout.css';

const exercises = [
  { id: 'squat', name: 'Squats', icon: '🏋️', targetReps: 15, muscleGroup: 'Legs' },
  { id: 'pushup', name: 'Push-ups', icon: '💪', targetReps: 20, muscleGroup: 'Chest' },
  { id: 'bicep_curl', name: 'Bicep Curls', icon: '💪', targetReps: 12, muscleGroup: 'Arms' },
  { id: 'deadlift', name: 'Deadlifts', icon: '🏋️', targetReps: 10, muscleGroup: 'Back' },
  { id: 'shoulder_press', name: 'Shoulder Press', icon: '🦾', targetReps: 12, muscleGroup: 'Shoulders' },
  { id: 'plank', name: 'Plank Hold', icon: '🧘', targetReps: 60, muscleGroup: 'Core', isTimeBased: true }
];

const PoseWorkout = () => {
  const gamification = useGamificationStore();
  const [isInitialized, setIsInitialized] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(exercises[0]);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [workoutStats, setWorkoutStats] = useState({
    totalReps: 0,
    totalSets: 0,
    calories: 0,
    duration: 0,
    formScore: 100
  });
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [poseDetector, setPoseDetector] = useState(null);

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    initializePoseDetection();
    return () => {
      stopDetection();
      poseDetector.dispose();
    };
  }, []);

  useEffect(() => {
    if (isActive) {
      startDetection();
    } else {
      stopDetection();
    }
  }, [isActive, selectedExercise]);

  const initializePoseDetection = async () => {
    try {
      // Lazy load the pose detection service
      const { poseDetector: detector } = await import('../services/poseDetection');
      setPoseDetector(detector);
      const initialized = await detector.initialize();
      setIsInitialized(initialized);
    } catch (error) {
      console.error('Failed to initialize pose detection:', error);
      setIsInitialized(false);
    }
  };

  const startDetection = async () => {
    if (!isInitialized || !webcamRef.current || !poseDetector) return;

    poseDetector.resetReps();
    setSessionStartTime(Date.now());

    const detect = async () => {
      if (!webcamRef.current?.video || webcamRef.current.video.readyState !== 4) {
        animationRef.current = requestAnimationFrame(detect);
        return;
      }

      const video = webcamRef.current.video;
      const pose = await poseDetector.detectPose(video);

      if (pose) {
        const analysis = poseDetector.analyzeExercise(pose, selectedExercise.id);
        setAnalysisResult(analysis);

        // Draw skeleton on canvas
        if (canvasRef.current) {
          const canvas = canvasRef.current;
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          poseDetector.drawSkeleton(canvas, pose);
        }

        // Update stats
        if (analysis?.valid) {
          setWorkoutStats(prev => ({
            ...prev,
            totalReps: analysis.reps || prev.totalReps,
            formScore: analysis.formScore || prev.formScore,
            duration: Math.floor((Date.now() - (sessionStartTime || Date.now())) / 1000)
          }));

          // Check if target reached
          if (analysis.reps >= selectedExercise.targetReps) {
            handleExerciseComplete();
          }
        }
      }

      animationRef.current = requestAnimationFrame(detect);
    };

    detect();
  };

  const stopDetection = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const handleExerciseComplete = () => {
    if (completedExercises.includes(selectedExercise.id)) return;

    setCompletedExercises(prev => [...prev, selectedExercise.id]);
    const caloriesBurned = calculateCalories(selectedExercise);
    
    setWorkoutStats(prev => ({
      ...prev,
      totalSets: prev.totalSets + 1,
      calories: prev.calories + caloriesBurned
    }));

    // Award XP for completing exercise
    const xpEarned = 75;
    gamification.addXP(xpEarned);
    gamification.logWorkout(selectedExercise.name, 5, caloriesBurned);
    
    toast.success(`✓ ${selectedExercise.name} Complete! +${xpEarned} XP`, {
      position: 'top-right',
      autoClose: 2000
    });

    // Celebration effect
    playSuccessSound();
  };

  const calculateCalories = (exercise) => {
    const caloriesPerRep = {
      squat: 0.4,
      pushup: 0.35,
      bicep_curl: 0.2,
      deadlift: 0.5,
      shoulder_press: 0.3,
      plank: 0.5 // per second
    };
    return Math.round((caloriesPerRep[exercise.id] || 0.3) * exercise.targetReps);
  };

  const playSuccessSound = () => {
    // Play success audio
    const audio = new Audio('/success.mp3');
    audio.play().catch(e => console.log('Audio play failed'));
  };

  const resetWorkout = () => {
    poseDetector.resetReps();
    setWorkoutStats({
      totalReps: 0,
      totalSets: 0,
      calories: 0,
      duration: 0,
      formScore: 100
    });
    setCompletedExercises([]);
    setAnalysisResult(null);
  };

  const getFormScoreColor = (score) => {
    if (score >= 90) return '#A7FF00';
    if (score >= 70) return '#FFD700';
    return '#FF4444';
  };

  const getFeedbackEmoji = (feedback) => {
    if (!feedback) return '';
    if (feedback.includes('🟢')) return '✅';
    if (feedback.includes('🟡')) return '⚠️';
    if (feedback.includes('🔴')) return '❌';
    return '';
  };

  return (
    <div className="pose-workout-page">
      <div className="pose-header">
        <h1>🎯 AI Pose Detection Workout</h1>
        <p>Real-time form analysis powered by TensorFlow.js</p>
      </div>

      <div className="workout-container">
        <div className="video-section">
          <div className="camera-container">
            {!isInitialized ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Initializing AI Model...</p>
              </div>
            ) : (
              <>
                <Webcam
                  ref={webcamRef}
                  className="webcam"
                  mirrored={true}
                  videoConstraints={{
                    facingMode: 'user',
                    width: 1280,
                    height: 720
                  }}
                />
                <canvas ref={canvasRef} className="pose-canvas" />

                {analysisResult?.valid && (
                  <div className="overlay-stats">
                    <div className="rep-counter">
                      <span className="count">{analysisResult.reps || 0}</span>
                      <span className="target">/ {selectedExercise.targetReps}</span>
                    </div>
                    <div className="form-score" style={{ color: getFormScoreColor(analysisResult.formScore) }}>
                      Form: {analysisResult.formScore}%
                    </div>
                    {analysisResult.stage && (
                      <div className="exercise-stage">
                        {analysisResult.stage}
                      </div>
                    )}
                  </div>
                )}

                {analysisResult?.feedback && (
                  <div className="feedback-overlay">
                    {analysisResult.feedback.map((fb, i) => (
                      <div key={i} className={`feedback-item ${fb.includes('🟢') ? 'success' : fb.includes('🔴') ? 'error' : 'warning'}`}>
                        {getFeedbackEmoji(fb)} {fb.replace(/🟢|🟡|🔴/g, '')}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="controls">
            <button 
              onClick={() => setIsActive(!isActive)}
              className={`control-btn ${isActive ? 'stop' : 'start'}`}
              disabled={!isInitialized}
            >
              {isActive ? <><FaStop /> Stop</> : <><FaPlay /> Start</>}
            </button>
            <button onClick={resetWorkout} className="control-btn reset">
              <FaRedo /> Reset
            </button>
          </div>
        </div>

        <div className="exercises-section">
          <h2>Select Exercise</h2>
          <div className="exercises-grid">
            {exercises.map(exercise => (
              <div
                key={exercise.id}
                className={`exercise-card ${selectedExercise.id === exercise.id ? 'active' : ''} ${completedExercises.includes(exercise.id) ? 'completed' : ''}`}
                onClick={() => {
                  setSelectedExercise(exercise);
                  poseDetector.resetReps();
                  setAnalysisResult(null);
                }}
              >
                {completedExercises.includes(exercise.id) && (
                  <FaCheckCircle className="completed-badge" />
                )}
                <div className="exercise-icon">{exercise.icon}</div>
                <h3>{exercise.name}</h3>
                <p className="muscle-group">{exercise.muscleGroup}</p>
                <p className="target">
                  Target: {exercise.targetReps} {exercise.isTimeBased ? 'sec' : 'reps'}
                </p>
              </div>
            ))}
          </div>

          <div className="stats-panel">
            <h2>Workout Stats</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <FaTrophy className="stat-icon" />
                <div>
                  <span className="stat-value">{workoutStats.totalSets}</span>
                  <span className="stat-label">Sets Completed</span>
                </div>
              </div>
              <div className="stat-item">
                <FaFire className="stat-icon" />
                <div>
                  <span className="stat-value">{workoutStats.calories}</span>
                  <span className="stat-label">Calories Burned</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">⏱️</div>
                <div>
                  <span className="stat-value">{workoutStats.duration}s</span>
                  <span className="stat-label">Duration</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">💯</div>
                <div>
                  <span className="stat-value" style={{ color: getFormScoreColor(workoutStats.formScore) }}>
                    {workoutStats.formScore}%
                  </span>
                  <span className="stat-label">Form Score</span>
                </div>
              </div>
            </div>
          </div>

          {completedExercises.length === exercises.length && (
            <div className="completion-banner">
              <FaTrophy className="trophy-icon" />
              <h2>Workout Complete! 🎉</h2>
              <p>Amazing work! You've completed all exercises with great form.</p>
              <button onClick={resetWorkout} className="restart-btn">
                Start New Workout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PoseWorkout;
