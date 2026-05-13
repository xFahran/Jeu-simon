class SimonGame {
  constructor() {
    this.sequence = [];
    this.userSequence = [];
    this.colors = ['green', 'red', 'yellow', 'blue'];
    this.isUserTurn = false;
    this.currentScore = 0;

    this.btns = this.colors.map(color => document.getElementById(color));
    this.startBtn = document.getElementById('start-btn');
    this.currentScoreElem = document.getElementById('current-score');

    this.btns.forEach(btn => btn.addEventListener('click', e => this.handleUserInput(e)));
    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => this.startGame());
    }
  }

  async startGame() {
    this.sequence = [];
    this.userSequence = [];
    this.currentScore = 0;
    this.updateScore(0);
    await this.nextRound();
  }

  async nextRound() {
    this.userSequence = [];
    this.sequence.push(this.colors[Math.floor(Math.random() * 4)]);
    await this.playSequence();
    this.isUserTurn = true;
  }

  async playSequence() {
    this.isUserTurn = false;
    for (let color of this.sequence) {
      await this.flashButton(color);
      await this.sleep(250);
    }
    this.isUserTurn = true;
  }

  async flashButton(color) {
    const btn = document.getElementById(color);
    btn.classList.add('active');
    this.playSound(color);
    await this.sleep(450);
    btn.classList.remove('active');
  }

  handleUserInput(e) {
    if (!this.isUserTurn) return;
    const color = e.target.id;
    this.userSequence.push(color);
    this.flashButton(color); // mini feedback
    if (!this.checkCurrentInput()) {
      this.gameOver();
      return;
    }
    if (this.userSequence.length === this.sequence.length) {
      this.currentScore++;
      this.updateScore(this.currentScore);
      setTimeout(() => this.nextRound(), 800);
    }
  }

  checkCurrentInput() {
    const idx = this.userSequence.length - 1;
    return this.userSequence[idx] === this.sequence[idx];
  }

  async gameOver() {
    this.isUserTurn = false;
    alert("Raté ! Score final : " + this.currentScore);
    await this.saveScore(this.currentScore);
    this.updateScore(0);
    // reload best score
    if (typeof updateBestScore === "function") updateBestScore();
  }

  updateScore(score) {
    if (this.currentScoreElem) {
      this.currentScoreElem.innerText = score;
    }
  }

  async saveScore(score) {
    await fetch('/api/score/save', {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({score}),
    });
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  playSound(color) {
    // Optionnel : tu peux ajouter des sons custom ici
    // new Audio(`/sounds/${color}.mp3`).play();
  }
}

if (document.getElementById("simon-board")) {
  window.game = new SimonGame();
}
