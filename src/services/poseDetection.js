import * as poseDetection from '@tensorflow-models/pose-detection';
import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';

/**
 * AI Pose Detection Service for Real-time Exercise Form Checking
 */
export class PoseDetectionService {
  constructor() {
    this.detector = null;
    this.isInitialized = false;
    this.repCount = 0;
    this.currentExercise = null;
    this.exerciseState = 'ready';
  }

  /**
   * Initialize TensorFlow and Pose Detection Model
   */
  async initialize() {
    try {
      await tf.ready();
      await tf.setBackend('webgl');

      const model = poseDetection.SupportedModels.MoveNet;
      const detectorConfig = {
        modelType: poseDetection.movenet.modelType.SINGLEPOSE_THUNDER,
        enableSmoothing: true,
        minPoseScore: 0.3
      };

      this.detector = await poseDetection.createDetector(model, detectorConfig);
      this.isInitialized = true;
      console.log('✅ Pose Detection Initialized');
      return true;
    } catch (error) {
      console.error('❌ Pose Detection Init Error:', error);
      return false;
    }
  }

  /**
   * Detect poses in video frame
   */
  async detectPose(videoElement) {
    if (!this.isInitialized || !this.detector) {
      throw new Error('Pose detector not initialized');
    }

    try {
      const poses = await this.detector.estimatePoses(videoElement, {
        maxPoses: 1,
        flipHorizontal: false
      });

      return poses.length > 0 ? poses[0] : null;
    } catch (error) {
      console.error('Pose detection error:', error);
      return null;
    }
  }

  /**
   * Analyze exercise form and count reps
   */
  analyzeExercise(pose, exerciseType) {
    if (!pose || !pose.keypoints) return null;

    this.currentExercise = exerciseType;

    switch (exerciseType) {
      case 'squat':
        return this.analyzeSquat(pose);
      case 'pushup':
        return this.analyzePushup(pose);
      case 'bicep_curl':
        return this.analyzeBicepCurl(pose);
      case 'deadlift':
        return this.analyzeDeadlift(pose);
      case 'shoulder_press':
        return this.analyzeShoulderPress(pose);
      case 'plank':
        return this.analyzePlank(pose);
      default:
        return this.getBasicFormAnalysis(pose);
    }
  }

  /**
   * Squat analysis with rep counting
   */
  analyzeSquat(pose) {
    const leftHip = this.getKeypoint(pose, 'left_hip');
    const leftKnee = this.getKeypoint(pose, 'left_knee');
    const leftAnkle = this.getKeypoint(pose, 'left_ankle');
    const leftShoulder = this.getKeypoint(pose, 'left_shoulder');

    if (!leftHip || !leftKnee || !leftAnkle) {
      return { valid: false, message: 'Position yourself fully in frame' };
    }

    const kneeAngle = this.calculateAngle(leftHip, leftKnee, leftAnkle);
    const hipHeight = leftHip.y;
    const kneeHeight = leftKnee.y;

    // Rep counting logic
    if (kneeAngle < 100 && this.exerciseState === 'ready') {
      this.exerciseState = 'down';
    } else if (kneeAngle > 160 && this.exerciseState === 'down') {
      this.repCount++;
      this.exerciseState = 'ready';
    }

    // Form feedback
    const feedback = [];
    let formScore = 100;

    if (kneeAngle < 90) {
      feedback.push('🔴 Don\'t go too deep - knees at risk');
      formScore -= 20;
    }
    
    if (leftKnee.x > leftAnkle.x + 30) {
      feedback.push('🟡 Knees going too far forward');
      formScore -= 15;
    }

    const backAngle = this.calculateAngle(leftShoulder, leftHip, leftKnee);
    if (backAngle < 70 || backAngle > 110) {
      feedback.push('🟡 Keep back straight');
      formScore -= 15;
    }

    if (feedback.length === 0) {
      feedback.push('🟢 Perfect form!');
    }

    return {
      valid: true,
      exercise: 'Squat',
      reps: this.repCount,
      formScore,
      kneeAngle: Math.round(kneeAngle),
      feedback,
      stage: kneeAngle < 120 ? 'Down' : 'Up',
      keypoints: pose.keypoints
    };
  }

  /**
   * Push-up analysis
   */
  analyzePushup(pose) {
    const leftShoulder = this.getKeypoint(pose, 'left_shoulder');
    const leftElbow = this.getKeypoint(pose, 'left_elbow');
    const leftWrist = this.getKeypoint(pose, 'left_wrist');
    const leftHip = this.getKeypoint(pose, 'left_hip');

    if (!leftShoulder || !leftElbow || !leftWrist) {
      return { valid: false, message: 'Get in push-up position' };
    }

    const elbowAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);

    // Rep counting
    if (elbowAngle < 90 && this.exerciseState === 'ready') {
      this.exerciseState = 'down';
    } else if (elbowAngle > 160 && this.exerciseState === 'down') {
      this.repCount++;
      this.exerciseState = 'ready';
    }

    const feedback = [];
    let formScore = 100;

    if (elbowAngle < 70) {
      feedback.push('🔴 Going too low');
      formScore -= 10;
    }

    // Check body alignment
    if (leftHip && leftShoulder) {
      const bodyAlignment = Math.abs(leftHip.y - leftShoulder.y);
      if (bodyAlignment > 50) {
        feedback.push('🟡 Keep core tight - no sagging');
        formScore -= 15;
      }
    }

    if (feedback.length === 0) {
      feedback.push('🟢 Excellent form!');
    }

    return {
      valid: true,
      exercise: 'Push-up',
      reps: this.repCount,
      formScore,
      elbowAngle: Math.round(elbowAngle),
      feedback,
      stage: elbowAngle < 120 ? 'Down' : 'Up',
      keypoints: pose.keypoints
    };
  }

  /**
   * Bicep curl analysis
   */
  analyzeBicepCurl(pose) {
    const leftShoulder = this.getKeypoint(pose, 'left_shoulder');
    const leftElbow = this.getKeypoint(pose, 'left_elbow');
    const leftWrist = this.getKeypoint(pose, 'left_wrist');

    if (!leftShoulder || !leftElbow || !leftWrist) {
      return { valid: false, message: 'Stand facing camera with arms visible' };
    }

    const elbowAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);

    // Rep counting
    if (elbowAngle < 50 && this.exerciseState === 'ready') {
      this.exerciseState = 'up';
    } else if (elbowAngle > 160 && this.exerciseState === 'up') {
      this.repCount++;
      this.exerciseState = 'ready';
    }

    const feedback = [];
    let formScore = 100;

    // Check for swinging
    const elbowMovement = Math.abs(leftElbow.x - leftShoulder.x);
    if (elbowMovement > 40) {
      feedback.push('🟡 Stop swinging - keep elbows stable');
      formScore -= 20;
    }

    if (elbowAngle < 30) {
      feedback.push('🟢 Great contraction!');
    }

    if (feedback.length === 0) {
      feedback.push('🟢 Good form!');
    }

    return {
      valid: true,
      exercise: 'Bicep Curl',
      reps: this.repCount,
      formScore,
      elbowAngle: Math.round(elbowAngle),
      feedback,
      stage: elbowAngle < 90 ? 'Contracted' : 'Extended',
      keypoints: pose.keypoints
    };
  }

  /**
   * Deadlift analysis
   */
  analyzeDeadlift(pose) {
    const leftShoulder = this.getKeypoint(pose, 'left_shoulder');
    const leftHip = this.getKeypoint(pose, 'left_hip');
    const leftKnee = this.getKeypoint(pose, 'left_knee');
    const leftAnkle = this.getKeypoint(pose, 'left_ankle');

    if (!leftShoulder || !leftHip || !leftKnee || !leftAnkle) {
      return { valid: false, message: 'Stand in profile view' };
    }

    const hipAngle = this.calculateAngle(leftShoulder, leftHip, leftKnee);
    const kneeAngle = this.calculateAngle(leftHip, leftKnee, leftAnkle);

    // Rep counting
    if (hipAngle < 90 && this.exerciseState === 'ready') {
      this.exerciseState = 'down';
    } else if (hipAngle > 160 && this.exerciseState === 'down') {
      this.repCount++;
      this.exerciseState = 'ready';
    }

    const feedback = [];
    let formScore = 100;

    // Back position check
    const backAngle = this.calculateAngle(leftShoulder, leftHip, leftKnee);
    if (backAngle < 70) {
      feedback.push('🔴 STOP - Back rounding detected!');
      formScore -= 30;
    }

    if (leftKnee.x > leftAnkle.x + 50) {
      feedback.push('🟡 Bar too far from body');
      formScore -= 15;
    }

    if (feedback.length === 0) {
      feedback.push('🟢 Perfect form!');
    }

    return {
      valid: true,
      exercise: 'Deadlift',
      reps: this.repCount,
      formScore,
      hipAngle: Math.round(hipAngle),
      feedback,
      stage: hipAngle < 120 ? 'Pull' : 'Lockout',
      keypoints: pose.keypoints
    };
  }

  /**
   * Shoulder press analysis
   */
  analyzeShoulderPress(pose) {
    const leftShoulder = this.getKeypoint(pose, 'left_shoulder');
    const leftElbow = this.getKeypoint(pose, 'left_elbow');
    const leftWrist = this.getKeypoint(pose, 'left_wrist');

    if (!leftShoulder || !leftElbow || !leftWrist) {
      return { valid: false, message: 'Face camera with arms visible' };
    }

    const elbowAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);

    // Rep counting
    if (elbowAngle > 160 && this.exerciseState === 'ready') {
      this.exerciseState = 'up';
    } else if (elbowAngle < 90 && this.exerciseState === 'up') {
      this.repCount++;
      this.exerciseState = 'ready';
    }

    const feedback = [];
    let formScore = 100;

    if (leftWrist.y < leftShoulder.y - 100) {
      feedback.push('🟢 Full extension!');
    } else {
      feedback.push('🟡 Press higher for full ROM');
      formScore -= 10;
    }

    if (feedback.length === 0) {
      feedback.push('🟢 Good form!');
    }

    return {
      valid: true,
      exercise: 'Shoulder Press',
      reps: this.repCount,
      formScore,
      elbowAngle: Math.round(elbowAngle),
      feedback,
      stage: elbowAngle > 140 ? 'Pressed' : 'Lowered',
      keypoints: pose.keypoints
    };
  }

  /**
   * Plank hold analysis
   */
  analyzePlank(pose) {
    const leftShoulder = this.getKeypoint(pose, 'left_shoulder');
    const leftHip = this.getKeypoint(pose, 'left_hip');
    const leftKnee = this.getKeypoint(pose, 'left_knee');
    const leftAnkle = this.getKeypoint(pose, 'left_ankle');

    if (!leftShoulder || !leftHip || !leftAnkle) {
      return { valid: false, message: 'Get in plank position (side view)' };
    }

    const feedback = [];
    let formScore = 100;

    // Check body alignment
    const bodyLine = Math.abs(
      (leftShoulder.y + leftAnkle.y) / 2 - leftHip.y
    );

    if (bodyLine > 30) {
      if (leftHip.y > leftShoulder.y + 30) {
        feedback.push('🟡 Hips sagging - engage core!');
        formScore -= 20;
      } else {
        feedback.push('🟡 Hips too high - lower them');
        formScore -= 15;
      }
    } else {
      feedback.push('🟢 Perfect alignment!');
    }

    return {
      valid: true,
      exercise: 'Plank',
      formScore,
      feedback,
      bodyAlignment: Math.round(bodyLine),
      keypoints: pose.keypoints
    };
  }

  /**
   * Get basic form analysis for any pose
   */
  getBasicFormAnalysis(pose) {
    return {
      valid: true,
      exercise: 'General',
      reps: this.repCount,
      confidence: pose.score,
      keypoints: pose.keypoints
    };
  }

  /**
   * Helper: Get keypoint by name
   */
  getKeypoint(pose, name) {
    const keypoint = pose.keypoints.find(kp => kp.name === name);
    return keypoint && keypoint.score > 0.3 ? keypoint : null;
  }

  /**
   * Helper: Calculate angle between three points
   */
  calculateAngle(point1, point2, point3) {
    const radians = Math.atan2(point3.y - point2.y, point3.x - point2.x) -
                    Math.atan2(point1.y - point2.y, point1.x - point2.x);
    let angle = Math.abs(radians * 180.0 / Math.PI);
    
    if (angle > 180.0) {
      angle = 360 - angle;
    }
    
    return angle;
  }

  /**
   * Draw skeleton on canvas
   */
  drawSkeleton(canvas, pose) {
    if (!pose || !pose.keypoints) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw keypoints
    pose.keypoints.forEach(keypoint => {
      if (keypoint.score > 0.3) {
        ctx.beginPath();
        ctx.arc(keypoint.x, keypoint.y, 8, 0, 2 * Math.PI);
        ctx.fillStyle = '#A7FF00';
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    // Draw connections
    const connections = [
      ['left_shoulder', 'right_shoulder'],
      ['left_shoulder', 'left_elbow'],
      ['left_elbow', 'left_wrist'],
      ['right_shoulder', 'right_elbow'],
      ['right_elbow', 'right_wrist'],
      ['left_shoulder', 'left_hip'],
      ['right_shoulder', 'right_hip'],
      ['left_hip', 'right_hip'],
      ['left_hip', 'left_knee'],
      ['left_knee', 'left_ankle'],
      ['right_hip', 'right_knee'],
      ['right_knee', 'right_ankle']
    ];

    ctx.strokeStyle = '#A7FF00';
    ctx.lineWidth = 3;

    connections.forEach(([start, end]) => {
      const startPoint = this.getKeypoint(pose, start);
      const endPoint = this.getKeypoint(pose, end);

      if (startPoint && endPoint) {
        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.stroke();
      }
    });
  }

  /**
   * Reset rep counter
   */
  resetReps() {
    this.repCount = 0;
    this.exerciseState = 'ready';
  }

  /**
   * Cleanup
   */
  dispose() {
    if (this.detector) {
      this.detector.dispose();
      this.detector = null;
    }
    this.isInitialized = false;
  }
}

// Export singleton
export const poseDetector = new PoseDetectionService();
