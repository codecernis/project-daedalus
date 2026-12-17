// The neural network drifting behind the whole page.
import { animate } from './loop.js';

const NODES = 40;
const REACH = 150; // nodes closer than this are joined
const MOUSE_REACH = 200;

export function startParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  const mouse = { x: -1000, y: -1000 };
  let color;
  let time = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function readColor() {
    color = getComputedStyle(document.body).getPropertyValue('--accent-rgb').trim();
  }

  resize();
  readColor();

  const nodes = Array.from({ length: NODES }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.random() * 2 + 1,
    pulseSpeed: Math.random() * 0.02 + 0.01,
    pulseOffset: Math.random() * Math.PI * 2,
  }));

  function move(node, delta) {
    node.x += node.vx * delta;
    node.y += node.vy * delta;
    // Always turn back towards the page, even if it has just been resized.
    if (node.x < 0) node.vx = Math.abs(node.vx);
    if (node.x > canvas.width) node.vx = -Math.abs(node.vx);
    if (node.y < 0) node.vy = Math.abs(node.vy);
    if (node.y > canvas.height) node.vy = -Math.abs(node.vy);

    const dx = mouse.x - node.x;
    const dy = mouse.y - node.y;
    if (Math.hypot(dx, dy) < MOUSE_REACH) {
      node.x -= dx * 0.01 * delta;
      node.y -= dy * 0.01 * delta;
    }
  }

  function drawLine(from, to, seed) {
    const distance = Math.hypot(from.x - to.x, from.y - to.y);
    if (distance >= REACH) return;
    const pulse = Math.sin(time * 0.03 + seed) * 0.5 + 0.5;
    const opacity = (1 - distance / REACH) * 0.25 * (0.5 + pulse * 0.5);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.strokeStyle = `rgba(${color}, ${opacity})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  function drawNode(node) {
    const pulse = Math.sin(time * node.pulseSpeed + node.pulseOffset);
    const radius = node.radius + pulse * 0.5;
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius + 4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, ${(0.15 + pulse * 0.1) * 0.3})`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, ${0.4 + pulse * 0.2})`;
    ctx.fill();
  }

  const loop = animate((delta) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    time += delta;
    nodes.forEach((node) => move(node, delta));
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) drawLine(nodes[i], nodes[j], i + j);
    }
    nodes.forEach(drawNode);
  });

  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.documentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -1000; });
  window.addEventListener('resize', () => { resize(); loop.redraw(); });
  document.addEventListener('themechange', () => { readColor(); loop.redraw(); });
}
