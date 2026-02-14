/**
 * Gesture Detector using MediaPipe Hands
 * Detects hand gestures from webcam feed
 */

class GestureDetector {
    constructor() {
        this.hands = null;
        this.camera = null;
        this.onResults = null;
        this.lastGesture = null;
        this.gestureCooldown = 0;
        this.cooldownTime = 500; // ms
        this.performanceMode = 'balanced';
    }

    /**
     * Set performance mode
     */
    setPerformanceMode(mode) {
        this.performanceMode = mode;
        
        if (this.hands) {
            const config = this.getPerformanceConfig(mode);
            this.hands.setOptions(config);
        }
    }

    /**
     * Get configuration for performance mode
     */
    getPerformanceConfig(mode) {
        const configs = {
            high: {
                maxNumHands: 2,
                modelComplexity: 1, // Higher quality
                minDetectionConfidence: 0.7,
                minTrackingConfidence: 0.7
            },
            balanced: {
                maxNumHands: 2,
                modelComplexity: 0, // Lite model
                minDetectionConfidence: 0.5,
                minTrackingConfidence: 0.5
            },
            performance: {
                maxNumHands: 2,
                modelComplexity: 0, // Lite model
                minDetectionConfidence: 0.3,
                minTrackingConfidence: 0.3
            }
        };
        
        return configs[mode] || configs.balanced;
    }

    /**
     * Initialize MediaPipe Hands
     */
    async initialize(videoElement, onResultsCallback) {
        this.onResults = onResultsCallback;

        // Initialize MediaPipe Hands
        this.hands = new Hands({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
            }
        });

        // Apply performance config
        const config = this.getPerformanceConfig(this.performanceMode);
        this.hands.setOptions(config);

        this.hands.onResults((results) => this.processResults(results));

        // Initialize camera with lower resolution for better performance
        const cameraConfig = {
            onFrame: async () => {
                await this.hands.send({ image: videoElement });
            },
            width: 1280,
            height: 720
        };
        
        // Adjust resolution based on performance mode
        if (this.performanceMode === 'performance') {
            cameraConfig.width = 640;
            cameraConfig.height = 480;
        } else if (this.performanceMode === 'balanced') {
            cameraConfig.width = 960;
            cameraConfig.height = 720;
        }

        this.camera = new Camera(videoElement, cameraConfig);

        await this.camera.start();
    }

    /**
     * Process hand detection results
     */
    processResults(results) {
        if (this.onResults) {
            const gesture = this.detectGesture(results);
            this.onResults(results, gesture);
        }
    }

    /**
     * Detect gesture from hand landmarks
     */
    detectGesture(results) {
        if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
            return null;
        }

        const currentTime = Date.now();
        if (currentTime - this.gestureCooldown < this.cooldownTime) {
            return this.lastGesture;
        }

        // Check for gestures
        const landmarks = results.multiHandLandmarks;
        const handedness = results.multiHandedness;

        // Two hands gestures
        if (landmarks.length === 2) {
            if (this.isTwoThumbsUp(landmarks, handedness)) {
                this.setGesture('two_thumbs_up');
                return 'two_thumbs_up';
            }
            if (this.isHeartShape(landmarks)) {
                this.setGesture('heart');
                return 'heart';
            }
        }

        // Single hand gestures
        if (landmarks.length === 1) {
            const hand = landmarks[0];
            const label = handedness[0].label;

            if (this.isThumbsUp(hand, label)) {
                this.setGesture('thumbs_up');
                return 'thumbs_up';
            }
            if (this.isThumbsDown(hand, label)) {
                this.setGesture('thumbs_down');
                return 'thumbs_down';
            }
            if (this.isPeaceSign(hand)) {
                this.setGesture('peace');
                return 'peace';
            }
        }

        return null;
    }

    /**
     * Set current gesture with cooldown
     */
    setGesture(gesture) {
        if (gesture !== this.lastGesture) {
            this.lastGesture = gesture;
            this.gestureCooldown = Date.now();
        }
    }

    /**
     * Check if finger is extended
     */
    isFingerExtended(landmarks, tipIdx, pipIdx) {
        return landmarks[tipIdx].y < landmarks[pipIdx].y;
    }

    /**
     * Check if thumb is extended
     */
    isThumbExtended(landmarks, handLabel) {
        const thumbTip = landmarks[4];
        const thumbIp = landmarks[3];
        
        if (handLabel === 'Right') {
            return thumbTip.x < thumbIp.x;
        } else {
            return thumbTip.x > thumbIp.x;
        }
    }

    /**
     * Detect thumbs up gesture
     */
    isThumbsUp(landmarks, handLabel) {
        const thumbUp = this.isThumbExtended(landmarks, handLabel);
        const indexClosed = !this.isFingerExtended(landmarks, 8, 6);
        const middleClosed = !this.isFingerExtended(landmarks, 12, 10);
        const ringClosed = !this.isFingerExtended(landmarks, 16, 14);
        const pinkyClosed = !this.isFingerExtended(landmarks, 20, 18);

        // Check orientation (thumb should point up)
        const thumbTip = landmarks[4];
        const thumbMcp = landmarks[2];
        const isVertical = thumbTip.y < thumbMcp.y - 0.1;

        return thumbUp && indexClosed && middleClosed && ringClosed && pinkyClosed && isVertical;
    }

    /**
     * Detect thumbs down gesture
     */
    isThumbsDown(landmarks, handLabel) {
        const thumbExtended = this.isThumbExtended(landmarks, handLabel);
        const indexClosed = !this.isFingerExtended(landmarks, 8, 6);
        const middleClosed = !this.isFingerExtended(landmarks, 12, 10);
        const ringClosed = !this.isFingerExtended(landmarks, 16, 14);
        const pinkyClosed = !this.isFingerExtended(landmarks, 20, 18);

        // Check orientation (thumb should point down)
        const thumbTip = landmarks[4];
        const thumbMcp = landmarks[2];
        const isVertical = thumbTip.y > thumbMcp.y + 0.1;

        return thumbExtended && indexClosed && middleClosed && ringClosed && pinkyClosed && isVertical;
    }

    /**
     * Detect peace sign
     */
    isPeaceSign(landmarks) {
        const indexExtended = this.isFingerExtended(landmarks, 8, 6);
        const middleExtended = this.isFingerExtended(landmarks, 12, 10);
        const ringClosed = !this.isFingerExtended(landmarks, 16, 14);
        const pinkyClosed = !this.isFingerExtended(landmarks, 20, 18);

        // Check fingers are separated
        const indexTip = landmarks[8];
        const middleTip = landmarks[12];
        const distance = Math.sqrt(
            Math.pow(indexTip.x - middleTip.x, 2) + 
            Math.pow(indexTip.y - middleTip.y, 2)
        );
        const separated = distance > 0.05;

        return indexExtended && middleExtended && ringClosed && pinkyClosed && separated;
    }

    /**
     * Detect two thumbs up
     */
    isTwoThumbsUp(landmarks, handedness) {
        let thumbsUpCount = 0;

        for (let i = 0; i < landmarks.length; i++) {
            const hand = landmarks[i];
            const label = handedness[i].label;

            if (this.isThumbsUp(hand, label)) {
                thumbsUpCount++;
            }
        }

        return thumbsUpCount === 2;
    }

    /**
     * Detect heart shape
     */
    isHeartShape(landmarks) {
        const hand1 = landmarks[0];
        const hand2 = landmarks[1];

        // Get thumb tips and index tips
        const thumb1Tip = hand1[4];
        const thumb2Tip = hand2[4];
        const index1Tip = hand1[8];
        const index2Tip = hand2[8];

        // Check if thumbs are close (touching)
        const thumbDistance = Math.sqrt(
            Math.pow(thumb1Tip.x - thumb2Tip.x, 2) + 
            Math.pow(thumb1Tip.y - thumb2Tip.y, 2)
        );

        // Check if index fingers are close
        const indexDistance = Math.sqrt(
            Math.pow(index1Tip.x - index2Tip.x, 2) + 
            Math.pow(index1Tip.y - index2Tip.y, 2)
        );

        const thumbsTouching = thumbDistance < 0.1;
        const indicesClose = indexDistance < 0.15;

        // Check orientation (thumbs at top, index at sides)
        const avgThumbY = (thumb1Tip.y + thumb2Tip.y) / 2;
        const avgIndexY = (index1Tip.y + index2Tip.y) / 2;
        const heartOrientation = avgThumbY < avgIndexY;

        return thumbsTouching && indicesClose && heartOrientation;
    }

    /**
     * Stop detection
     */
    stop() {
        if (this.camera) {
            this.camera.stop();
        }
        if (this.hands) {
            this.hands.close();
        }
    }
}
