/* Reproduce efectos audiovisuales compartidos por toda la aplicación. */

window.PlayLearnGoEffects = {
  sound: {
    enabled: true,
    ctx: null,

    init() {
      if (!this.ctx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) this.ctx = new AudioContextClass();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    },

    tone(frequency, duration, type = "sine", delay = 0, volume = 0.1) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const startAt = this.ctx.currentTime + delay;
      const oscillator = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, startAt);
      gain.gain.setValueAtTime(volume, startAt);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
      oscillator.connect(gain);
      gain.connect(this.ctx.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + duration);
    },

    success() {
      this.tone(523.25, 0.12, "triangle", 0, 0.12);
      this.tone(659.25, 0.14, "triangle", 0.08, 0.12);
      this.tone(783.99, 0.22, "triangle", 0.16, 0.11);
    },

    supportiveError() {
      this.tone(329.63, 0.18, "sine", 0, 0.08);
      this.tone(293.66, 0.24, "sine", 0.12, 0.07);
    },

    hint() {
      this.tone(587.33, 0.09, "sine", 0, 0.07);
    },

    fanfare() {
      this.tone(523.25, 0.12, "triangle", 0, 0.11);
      this.tone(659.25, 0.12, "triangle", 0.1, 0.11);
      this.tone(783.99, 0.12, "triangle", 0.2, 0.11);
      this.tone(1046.5, 0.36, "triangle", 0.3, 0.12);
    },

    click() {
      this.tone(440, 0.04, "sine", 0, 0.04);
    }
  },

  confetti: {
    launch() {
      const canvas = document.getElementById("confettiCanvas");
      if (!canvas) return;

      const context = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ["#16a34a", "#0284c7", "#eab308", "#ea580c", "#7c3aed", "#dc2626"];
      const pieces = Array.from({ length: 85 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        radius: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        velocityX: -2.5 + Math.random() * 5,
        velocityY: 2.5 + Math.random() * 4.5,
        rotation: Math.random() * 360
      }));

      let frame = 0;
      const draw = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(piece => {
          piece.x += piece.velocityX;
          piece.y += piece.velocityY;
          piece.rotation += 5;

          context.save();
          context.translate(piece.x, piece.y);
          context.rotate((piece.rotation * Math.PI) / 180);
          context.fillStyle = piece.color;
          context.fillRect(-piece.radius / 2, -piece.radius / 2, piece.radius, piece.radius * 1.4);
          context.restore();
        });

        frame++;
        if (frame < 125) requestAnimationFrame(draw);
        else context.clearRect(0, 0, canvas.width, canvas.height);
      };

      draw();
    }
  }
};
