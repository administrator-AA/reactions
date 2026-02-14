/**
 * Main Application
 * Ties together gesture detection, effects, and UI
 */

class App {
    constructor() {
        // Elements
        this.webcamElement = document.getElementById('webcam');
        this.outputCanvas = document.getElementById('output');
        this.effectsCanvas = document.getElementById('effects');
        this.statusOverlay = document.getElementById('status-overlay');
        this.gestureIndicator = document.getElementById('gesture-indicator');
        this.gestureNameSpan = document.getElementById('gesture-name');
        this.fpsSpan = document.getElementById('fps');
        
        // Components
        this.gestureDetector = new GestureDetector();
        this.effectsManager = null;
        
        // State
        this.isRunning = false;
        this.settings = {
            showLandmarks: false,
            showGestureName: true,
            mirrorMode: true,
            enableEffects: true
        };
        
        // Stats
        this.gesturesCount = 0;
        this.startTime = null;
        this.lastFrameTime = Date.now();
        this.fps = 0;
        this.frameSkip = 0;
        this.frameCounter = 0;
        
        // Setup
        this.setupCanvases();
        this.setupEventListeners();
        this.initialize();
    }

    /**
     * Setup canvas contexts
     */
    setupCanvases() {
        this.outputCtx = this.outputCanvas.getContext('2d');
        this.effectsManager = new EffectsManager(this.effectsCanvas);
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Settings
        document.getElementById('showLandmarks').addEventListener('change', (e) => {
            this.settings.showLandmarks = e.target.checked;
        });

        document.getElementById('showGestureName').addEventListener('change', (e) => {
            this.settings.showGestureName = e.target.checked;
        });

        document.getElementById('mirrorMode').addEventListener('change', (e) => {
            this.settings.mirrorMode = e.target.checked;
        });

        document.getElementById('enableEffects').addEventListener('change', (e) => {
            this.settings.enableEffects = e.target.checked;
            this.effectsManager.setEnabled(e.target.checked);
        });

        // Performance settings
        document.getElementById('performanceMode').addEventListener('change', (e) => {
            const mode = e.target.value;
            this.gestureDetector.setPerformanceMode(mode);
            console.log(`Performance mode: ${mode}`);
        });

        document.getElementById('reducedEffects').addEventListener('change', (e) => {
            this.effectsManager.setReducedMode(e.target.checked);
            console.log(`Reduced effects: ${e.target.checked}`);
        });

        // Fullscreen button
        document.getElementById('fullscreenBtn').addEventListener('click', () => {
            this.toggleFullscreen();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'f' || e.key === 'F') {
                this.toggleFullscreen();
            }
        });
    }

    /**
     * Initialize the application
     */
    async initialize() {
        try {
            this.showStatus('Requesting camera access...');
            
            await this.gestureDetector.initialize(
                this.webcamElement,
                (results, gesture) => this.onResults(results, gesture)
            );

            this.hideStatus();
            this.isRunning = true;
            this.startTime = Date.now();
            this.updateStats();
            this.animate();

        } catch (error) {
            console.error('Initialization error:', error);
            this.showStatus('Error: Could not access camera. Please grant camera permissions.');
        }
    }

    /**
     * Handle detection results
     */
    onResults(results, gesture) {
        this.frameCounter++;
        
        // Adaptive frame skipping based on FPS
        if (this.fps < 15 && this.frameCounter % 2 !== 0) {
            return; // Skip every other frame if FPS is low
        }
        
        // Resize canvases if needed
        if (this.outputCanvas.width !== results.image.width) {
            this.outputCanvas.width = results.image.width;
            this.outputCanvas.height = results.image.height;
            this.effectsCanvas.width = results.image.width;
            this.effectsCanvas.height = results.image.height;
        }

        // Draw video frame
        this.outputCtx.save();
        
        if (this.settings.mirrorMode) {
            this.outputCtx.translate(this.outputCanvas.width, 0);
            this.outputCtx.scale(-1, 1);
        }
        
        this.outputCtx.drawImage(results.image, 0, 0);
        this.outputCtx.restore();

        // Draw hand landmarks (skip if FPS is too low)
        if (this.settings.showLandmarks && results.multiHandLandmarks && this.fps > 10) {
            this.drawLandmarks(results.multiHandLandmarks);
        }

        // Handle gesture
        if (gesture) {
            this.handleGesture(gesture);
        } else {
            this.hideGestureIndicator();
        }

        // Calculate FPS
        this.calculateFPS();
    }

    /**
     * Draw hand landmarks
     */
    drawLandmarks(multiHandLandmarks) {
        const drawingUtils = window;
        
        this.outputCtx.save();
        
        if (this.settings.mirrorMode) {
            this.outputCtx.translate(this.outputCanvas.width, 0);
            this.outputCtx.scale(-1, 1);
        }

        multiHandLandmarks.forEach((landmarks) => {
            // Draw connections
            drawConnectors(this.outputCtx, landmarks, HAND_CONNECTIONS, {
                color: '#00FF00',
                lineWidth: 2
            });
            
            // Draw landmarks
            drawLandmarks(this.outputCtx, landmarks, {
                color: '#FF0000',
                lineWidth: 1,
                radius: 3
            });
        });

        this.outputCtx.restore();
    }

    /**
     * Handle detected gesture
     */
    handleGesture(gesture) {
        // Show gesture name
        if (this.settings.showGestureName) {
            this.showGestureIndicator(gesture);
        }

        // Trigger effect
        if (this.settings.enableEffects) {
            this.effectsManager.triggerEffect(gesture);
        }

        // Highlight gesture in sidebar
        this.highlightGesture(gesture);

        // Update stats
        this.gesturesCount++;
        this.updateGesturesCount();
    }

    /**
     * Show gesture indicator
     */
    showGestureIndicator(gesture) {
        const names = {
            'thumbs_up': 'Thumbs Up 👍',
            'thumbs_down': 'Thumbs Down 👎',
            'peace': 'Peace Sign ✌️',
            'two_thumbs_up': 'Two Thumbs Up 👍👍',
            'heart': 'Heart ❤️'
        };

        this.gestureNameSpan.textContent = names[gesture] || gesture;
        this.gestureIndicator.classList.add('active');
    }

    /**
     * Hide gesture indicator
     */
    hideGestureIndicator() {
        this.gestureIndicator.classList.remove('active');
    }

    /**
     * Highlight gesture in sidebar
     */
    highlightGesture(gesture) {
        // Remove all active states
        document.querySelectorAll('.gesture-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active state to current gesture
        const gestureElement = document.querySelector(`[data-gesture="${gesture}"]`);
        if (gestureElement) {
            gestureElement.classList.add('active');
            setTimeout(() => {
                gestureElement.classList.remove('active');
            }, 1000);
        }
    }

    /**
     * Animation loop
     */
    animate() {
        if (!this.isRunning) return;

        // Update effects
        this.effectsManager.update();

        requestAnimationFrame(() => this.animate());
    }

    /**
     * Calculate FPS
     */
    calculateFPS() {
        const now = Date.now();
        const elapsed = now - this.lastFrameTime;
        this.fps = Math.round(1000 / elapsed);
        this.lastFrameTime = now;
        this.fpsSpan.textContent = `${this.fps} FPS`;
    }

    /**
     * Update stats
     */
    updateStats() {
        if (!this.isRunning) return;

        // Update session time
        const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('sessionTime').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;

        setTimeout(() => this.updateStats(), 1000);
    }

    /**
     * Update gestures count
     */
    updateGesturesCount() {
        document.getElementById('gesturesCount').textContent = this.gesturesCount;
    }

    /**
     * Show status message
     */
    showStatus(message) {
        this.statusOverlay.querySelector('p').textContent = message;
        this.statusOverlay.classList.remove('hidden');
    }

    /**
     * Hide status overlay
     */
    hideStatus() {
        this.statusOverlay.classList.add('hidden');
    }

    /**
     * Toggle fullscreen mode
     */
    toggleFullscreen() {
        const container = document.querySelector('.container');
        
        if (!document.fullscreenElement) {
            container.requestFullscreen().then(() => {
                container.classList.add('fullscreen');
            });
        } else {
            document.exitFullscreen().then(() => {
                container.classList.remove('fullscreen');
            });
        }
    }

    /**
     * Stop the application
     */
    stop() {
        this.isRunning = false;
        this.gestureDetector.stop();
    }
}

// Initialize app when page loads
let app;
window.addEventListener('DOMContentLoaded', () => {
    app = new App();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (app) {
        app.stop();
    }
});
