export class GameState {
    constructor(app) {
        this.app = app;
        this.moves = 0;
        this.durability = 100;
        this.maxDurability = 100;
        this.rewinds = 1;
        this.startTime = 0;
        this.timerInterval = null;
        this.isSolved = true;
        this.isPlaying = false;
        this.moveHistory = [];
        this.solutionStack = [];
    }

    reset() {
        this.moves = 0;
        this.durability = 100;
        this.rewinds = 1;
        this.isPlaying = true;
        this.isSolved = true;
        this.moveHistory = [];
        this.solutionStack = [];
        this.stopTimer();
        this.app.ui.updateStats();
    }

    startTimer() {
        this.startTime = Date.now();
        this.timerInterval = setInterval(() => {
            const delta = Date.now() - this.startTime;
            this.app.ui.updateTimer(delta);
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
    }

    addSolutionMove(move) {
        // The move passed is the move just performed.
        // To solve, we need the inverse.
        const inverseMove = { ...move, direction: -move.direction };
        this.solutionStack.push(inverseMove);
    }

    recordMove(move) {
        if (!this.isPlaying) return;

        this.moves++;
        this.durability -= 2; // Decrease durability
        this.moveHistory.push(move);
        this.addSolutionMove(move);

        this.app.audio.playRotate();
        this.app.audio.playCrack();

        this.app.ui.updateStats();

        if (this.durability <= 0) {
            this.gameOver(false);
        }
    }

    useRewind() {
        if (this.rewinds > 0 && this.moveHistory.length > 0) {
            this.rewinds--;
            const lastMove = this.moveHistory.pop();
            // Inverse the move
            const inverseMove = { ...lastMove, direction: -lastMove.direction };
            this.app.cubeManager.performMove(inverseMove, false); // false = don't record as new move

            // When we rewind, we are effectively performing the move that was on top of the solution stack.
            // So we should pop it.
            this.solutionStack.pop();

            this.app.ui.updateStats();
            this.app.ui.showMessage("REWIND USED!");
        }
    }

    checkWin(isSolved) {
        if (isSolved && this.moves > 0 && this.isPlaying) {
            this.gameOver(true);
        }
    }

    gameOver(won) {
        this.isPlaying = false;
        this.stopTimer();
        if (won) {
            this.app.audio.playWin();
            this.app.ui.showVictory();
        } else {
            this.app.ui.showDefeat();
        }
    }
}
