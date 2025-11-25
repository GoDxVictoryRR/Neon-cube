export class UIManager {
    constructor(app) {
        this.app = app;

        // Screens
        this.startScreen = document.getElementById('start-screen');
        this.hud = document.getElementById('hud');
        this.victoryScreen = document.getElementById('victory-screen');
        this.defeatScreen = document.getElementById('defeat-screen');

        // Stats
        this.durabilityBar = document.getElementById('durability-bar');
        this.moveCount = document.getElementById('move-count');
        this.timerDisplay = document.getElementById('timer');
        this.rewindCount = document.getElementById('rewind-count');
        this.messageArea = document.getElementById('message-area');

        // Buttons
        document.getElementById('play-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.startGame();
        });

        document.getElementById('scramble-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.cubeManager.scramble();
        });

        document.getElementById('undo-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.gameState.useRewind();
        });

        document.getElementById('hint-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.cubeManager.showHint();
        });

        document.getElementById('restart-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.startGame();
        });

        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.startGame();
        });

        document.getElementById('retry-btn').addEventListener('click', () => {
            this.app.audio.playClick();
            this.app.startGame();
        });
    }

    showHUD() {
        this.startScreen.classList.add('hidden');
        this.startScreen.classList.remove('active');

        this.victoryScreen.classList.add('hidden');
        this.victoryScreen.classList.remove('active');

        this.defeatScreen.classList.add('hidden');
        this.defeatScreen.classList.remove('active');

        this.hud.classList.remove('hidden');
        this.hud.classList.add('active');
        this.updateStats();
    }

    showVictory() {
        this.victoryScreen.classList.remove('hidden');
        this.victoryScreen.classList.add('active');
        document.getElementById('final-time').textContent = this.timerDisplay.textContent;
        document.getElementById('final-moves').textContent = this.app.gameState.moves;
    }

    showDefeat() {
        this.defeatScreen.classList.remove('hidden');
        this.defeatScreen.classList.add('active');
    }

    updateStats() {
        const state = this.app.gameState;
        this.moveCount.textContent = state.moves;
        this.rewindCount.textContent = state.rewinds;

        const durabilityPercent = (state.durability / state.maxDurability) * 100;
        this.durabilityBar.style.width = `${durabilityPercent}%`;

        if (durabilityPercent < 30) {
            this.durabilityBar.style.background = 'var(--neon-red)';
            this.durabilityBar.style.boxShadow = '0 0 10px var(--neon-red)';
        } else {
            this.durabilityBar.style.background = 'linear-gradient(90deg, var(--neon-green), var(--neon-yellow))';
            this.durabilityBar.style.boxShadow = '0 0 10px var(--neon-green)';
        }

        document.getElementById('undo-btn').disabled = state.rewinds <= 0;
    }

    updateTimer(ms) {
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / 1000 / 60) % 60);
        this.timerDisplay.textContent =
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    showMessage(msg) {
        this.messageArea.textContent = msg;
        setTimeout(() => {
            this.messageArea.textContent = '';
        }, 2000);
    }
}
