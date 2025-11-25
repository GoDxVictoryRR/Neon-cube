import * as THREE from 'three';
import { CubeManager } from './cube.js';
import { GameState } from './game.js';
import { UIManager } from './ui.js';
import { AudioManager } from './audio.js';

class App {
    constructor() {
        this.init();
    }

    init() {
        // Core systems
        this.audio = new AudioManager();
        this.gameState = new GameState(this);
        this.ui = new UIManager(this);
        this.cubeManager = new CubeManager(this);

        // Start loop
        this.animate();
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.cubeManager.update();
    }

    startGame() {
        this.gameState.reset();
        this.cubeManager.reset();
        this.ui.showHUD();
        this.gameState.startTimer();
    }
}

window.onload = () => {
    window.app = new App();
};
