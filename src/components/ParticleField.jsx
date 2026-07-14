import { useEffect, useRef } from "react";

/**
 * A living background: floating upvote arrows drift upward and fade (the
 * core Reddit motif), connected dots drift and link like a network, and a
 * slow-pulsing radial glow breathes behind everything. All canvas-based for
 * performance — no external animation library needed.
 */
export default function ParticleField({ color = "255, 69, 0" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];
    let arrows = [];
    let t = 0;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function initParticles() {
      const count = Math.min(40, Math.floor((canvas.width * canvas.height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.3 + 0.6,
      }));
    }

    function spawnArrow() {
      arrows.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 30,
        size: Math.random() * 10 + 10,
        speed: Math.random() * 0.4 + 0.25,
        drift: (Math.random() - 0.5) * 0.3,
        opacity: 0,
        maxOpacity: Math.random() * 0.18 + 0.08,
        life: 0,
        fadeInEnd: 60,
        fadeOutStart: Math.random() * 200 + 300,
      });
    }

    function drawArrow(a) {
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.globalAlpha = a.opacity;
      ctx.fillStyle = `rgb(${color})`;
      ctx.beginPath();
      ctx.moveTo(0, -a.size / 2);
      ctx.lineTo(a.size / 2, a.size / 2);
      ctx.lineTo(-a.size / 2, a.size / 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.01;

      // Slow-breathing radial glow, drifting gently
      const glowX = canvas.width * (0.5 + Math.sin(t * 0.3) * 0.15);
      const glowY = canvas.height * (0.4 + Math.cos(t * 0.25) * 0.1);
      const glowR = Math.min(canvas.width, canvas.height) * (0.5 + Math.sin(t * 0.5) * 0.06);
      const gradient = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowR);
      gradient.addColorStop(0, `rgba(${color}, 0.10)`);
      gradient.addColorStop(1, `rgba(${color}, 0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Floating upvote arrows drifting up
      if (Math.random() < 0.02 && arrows.length < 14) spawnArrow();
      arrows.forEach((a) => {
        a.life += 1;
        a.y -= a.speed;
        a.x += a.drift;
        if (a.life < a.fadeInEnd) a.opacity = (a.life / a.fadeInEnd) * a.maxOpacity;
        else if (a.life > a.fadeOutStart) {
          const fadeProgress = (a.life - a.fadeOutStart) / 80;
          a.opacity = Math.max(0, a.maxOpacity * (1 - fadeProgress));
        } else {
          a.opacity = a.maxOpacity;
        }
        drawArrow(a);
      });
      arrows = arrows.filter((a) => a.y > -40 && a.opacity > 0.002);

      // Drifting connected particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(${color}, ${0.1 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = `rgba(${color}, 0.4)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();
    initParticles();
    draw();
    const handleResize = () => { resize(); initParticles(); };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [color]);

  return <canvas ref={canvasRef} className="particle-field" />;
}
