/**
 * Visual Effects Manager
 * Handles all visual effects for gestures
 */

class EffectsManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.activeEffects = [];
        this.enabled = true;
        this.reducedMode = false;
    }

    /**
     * Set reduced effects mode
     */
    setReducedMode(enabled) {
        this.reducedMode = enabled;
    }

    /**
     * Trigger an effect
     */
    triggerEffect(gesture) {
        if (!this.enabled) return;

        switch (gesture) {
            case 'thumbs_up':
                this.activeEffects.push(new ThumbsUpEffect(this.ctx, this.canvas));
                break;
            case 'thumbs_down':
                this.activeEffects.push(new ThumbsDownEffect(this.ctx, this.canvas));
                break;
            case 'peace':
                this.activeEffects.push(new BalloonEffect(this.ctx, this.canvas, this.reducedMode));
                break;
            case 'two_thumbs_up':
                this.activeEffects.push(new FireworksEffect(this.ctx, this.canvas, this.reducedMode));
                break;
            case 'heart':
                this.activeEffects.push(new HeartEffect(this.ctx, this.canvas, this.reducedMode));
                break;
        }
    }

    /**
     * Update and render all effects
     */
    update() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (!this.enabled) return;

        // Update and draw all active effects
        const currentTime = Date.now();
        
        for (let i = this.activeEffects.length - 1; i >= 0; i--) {
            const effect = this.activeEffects[i];
            
            if (effect.isFinished(currentTime)) {
                this.activeEffects.splice(i, 1);
            } else {
                effect.update(currentTime);
                effect.draw();
            }
        }
    }

    /**
     * Set enabled state
     */
    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) {
            this.activeEffects = [];
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

/**
 * Base Effect class
 */
class Effect {
    constructor(ctx, canvas, duration) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.startTime = Date.now();
        this.duration = duration;
    }

    isFinished(currentTime) {
        return currentTime - this.startTime > this.duration;
    }

    getProgress(currentTime) {
        return Math.min((currentTime - this.startTime) / this.duration, 1);
    }

    update(currentTime) {
        // Override in subclasses
    }

    draw() {
        // Override in subclasses
    }
}

/**
 * Thumbs Up Effect
 */
class ThumbsUpEffect extends Effect {
    constructor(ctx, canvas) {
        super(ctx, canvas, 2000); // 2 seconds
        this.scale = 0;
    }

    update(currentTime) {
        const progress = this.getProgress(currentTime);
        // Ease-out animation
        this.scale = progress < 0.3 ? (progress / 0.3) : 1;
    }

    draw() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const size = 150 * this.scale;

        this.ctx.save();
        this.ctx.font = `${size}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        // Shadow
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowOffsetX = 3;
        this.ctx.shadowOffsetY = 3;
        
        this.ctx.fillText('👍', centerX, centerY);
        this.ctx.restore();
    }
}

/**
 * Thumbs Down Effect
 */
class ThumbsDownEffect extends Effect {
    constructor(ctx, canvas) {
        super(ctx, canvas, 2000);
        this.scale = 0;
    }

    update(currentTime) {
        const progress = this.getProgress(currentTime);
        this.scale = progress < 0.3 ? (progress / 0.3) : 1;
    }

    draw() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const size = 150 * this.scale;

        this.ctx.save();
        this.ctx.font = `${size}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowOffsetX = 3;
        this.ctx.shadowOffsetY = 3;
        
        this.ctx.fillText('👎', centerX, centerY);
        this.ctx.restore();
    }
}

/**
 * Balloon Effect
 */
class BalloonEffect extends Effect {
    constructor(ctx, canvas, reducedMode = false) {
        super(ctx, canvas, 4000);
        this.balloons = [];
        
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
        
        // Reduce particle count in reduced mode
        const count = reducedMode ? 4 : 8;
        
        for (let i = 0; i < count; i++) {
            this.balloons.push({
                x: Math.random() * this.canvas.width,
                y: this.canvas.height,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: 50 + Math.random() * 50,
                size: 20 + Math.random() * 20,
                sway: Math.random() * Math.PI * 2,
                swaySpeed: 2 + Math.random() * 2
            });
        }
    }

    update(currentTime) {
        const elapsed = (currentTime - this.startTime) / 1000;
        
        this.balloons.forEach(balloon => {
            balloon.y -= balloon.speed * 0.016;
            balloon.sway += balloon.swaySpeed * 0.016;
        });
    }

    draw() {
        this.balloons.forEach(balloon => {
            const swayOffset = Math.sin(balloon.sway) * 20;
            const x = balloon.x + swayOffset;
            const y = balloon.y;

            if (y > -100) {
                // Draw balloon
                this.ctx.save();
                this.ctx.fillStyle = balloon.color;
                this.ctx.beginPath();
                this.ctx.arc(x, y, balloon.size, 0, Math.PI * 2);
                this.ctx.fill();
                
                // Balloon highlight
                this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                this.ctx.beginPath();
                this.ctx.arc(x - balloon.size * 0.3, y - balloon.size * 0.3, balloon.size * 0.3, 0, Math.PI * 2);
                this.ctx.fill();
                
                // String
                this.ctx.strokeStyle = '#666';
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.moveTo(x, y + balloon.size);
                this.ctx.lineTo(x, y + balloon.size + 40);
                this.ctx.stroke();
                
                this.ctx.restore();
            }
        });
    }
}

/**
 * Fireworks Effect
 */
class FireworksEffect extends Effect {
    constructor(ctx, canvas, reducedMode = false) {
        super(ctx, canvas, 5000);
        this.fireworks = [];
        this.lastBurst = 0;
        this.reducedMode = reducedMode;
    }

    update(currentTime) {
        const elapsed = currentTime - this.startTime;
        
        // Create new bursts (less frequent in reduced mode)
        const burstInterval = this.reducedMode ? 800 : 500;
        if (elapsed - this.lastBurst > burstInterval) {
            this.createBurst();
            this.lastBurst = elapsed;
        }

        // Update particles
        this.fireworks.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.3; // Gravity
            particle.life -= 0.02;
        });

        // Remove dead particles
        this.fireworks = this.fireworks.filter(p => p.life > 0);
    }

    createBurst() {
        const x = this.canvas.width * (0.25 + Math.random() * 0.5);
        const y = this.canvas.height * (0.2 + Math.random() * 0.3);
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#F7DC6F', '#FF69B4'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        // Fewer particles in reduced mode
        const particleCount = this.reducedMode ? 15 : 30;
        
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 4;
            
            this.fireworks.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color: color,
                size: 3 + Math.random() * 3,
                life: 1
            });
        }
    }

    draw() {
        this.fireworks.forEach(particle => {
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }
}

/**
 * Heart Effect
 */
class HeartEffect extends Effect {
    constructor(ctx, canvas, reducedMode = false) {
        super(ctx, canvas, 4000);
        this.hearts = [];
        
        // Fewer hearts in reduced mode
        const count = reducedMode ? 6 : 12;
        
        for (let i = 0; i < count; i++) {
            this.hearts.push({
                x: Math.random() * this.canvas.width,
                y: this.canvas.height * (0.5 + Math.random() * 0.5),
                speed: 30 + Math.random() * 50,
                size: 15 + Math.random() * 20,
                sway: Math.random() * Math.PI * 2,
                swaySpeed: 2 + Math.random() * 3,
                alpha: 0.6 + Math.random() * 0.4
            });
        }
    }

    update(currentTime) {
        this.hearts.forEach(heart => {
            heart.y -= heart.speed * 0.016;
            heart.sway += heart.swaySpeed * 0.016;
        });
    }

    drawHeart(x, y, size, alpha) {
        this.ctx.save();
        this.ctx.globalAlpha = alpha;
        this.ctx.fillStyle = '#FF1744';
        
        // Draw heart shape
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + size * 0.3);
        this.ctx.bezierCurveTo(x, y, x - size * 0.5, y - size * 0.5, x, y - size);
        this.ctx.bezierCurveTo(x + size * 0.5, y - size * 0.5, x, y, x, y + size * 0.3);
        this.ctx.closePath();
        this.ctx.fill();
        
        this.ctx.restore();
    }

    draw() {
        this.hearts.forEach(heart => {
            const swayOffset = Math.sin(heart.sway) * 15;
            const x = heart.x + swayOffset;
            
            if (heart.y > -100) {
                this.drawHeart(x, heart.y, heart.size, heart.alpha);
            }
        });
    }
}
