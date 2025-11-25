export class AudioManager {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.3; // Lower volume
        this.masterGain.connect(this.ctx.destination);
    }

    resume() {
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freq, type, duration, startTime = 0) {
        this.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + startTime);

        gain.gain.setValueAtTime(0.5, this.ctx.currentTime + startTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + startTime + duration);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.ctx.currentTime + startTime);
        osc.stop(this.ctx.currentTime + startTime + duration);
    }

    playRotate() {
        // Swoosh sound
        this.playTone(200, 'sine', 0.1);
        this.playTone(100, 'triangle', 0.15, 0.05);
    }

    playCrack() {
        // Low crunch for durability loss
        this.playTone(60, 'sawtooth', 0.2);
        this.playTone(40, 'square', 0.1, 0.05);
    }

    playWin() {
        // Victory chime
        this.playTone(440, 'sine', 0.3, 0);
        this.playTone(554, 'sine', 0.3, 0.1);
        this.playTone(659, 'sine', 0.4, 0.2);
        this.playTone(880, 'sine', 0.8, 0.3);
    }

    playClick() {
        this.playTone(800, 'sine', 0.05);
    }
}
