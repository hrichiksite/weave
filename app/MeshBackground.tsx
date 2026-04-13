"use client";

import { useRef, useEffect, useCallback } from "react";

/* ─── Types ─────────────────────────────────────────────────── */
interface Node {
  x: number;
  y: number;
  radius: number;
  brightness: number;
  activatedAt: number;
  waveId: number;
}

interface Edge {
  a: number;
  b: number;
  pulse: number;
  active: boolean;
}

interface Wave {
  id: number;
  originX: number;
  originY: number;
  startTime: number;
  speed: number;
}

/* ─── Config ────────────────────────────────────────────────── */
const HEX_SIZE = 52; // distance between hex centers
const NODE_RADIUS = 3.5;
const MAX_EDGE_DIST = HEX_SIZE * 1.2;
const PROPAGATION_SPEED = 380; // px/s
const FLASH_DURATION = 2200; // ms

/* ─── Colors ────────────────────────────────────────────────── */
const COLOR_IDLE_NODE = "rgba(26, 26, 26, 0.12)";
const ACTIVE_COLORS = [
  [236, 55, 80],  // red.
  [51, 214, 166], // green.
  [91, 192, 222], // cyan.
  [255, 140, 55], // orange.
  [166, 51, 214], // purple.
];

/* ─── Generate hex grid positions ───────────────────────────── */
function generateHexGrid(w: number, h: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  const rowHeight = HEX_SIZE * Math.sqrt(3) / 2;
  const cols = Math.ceil(w / HEX_SIZE) + 2;
  const rows = Math.ceil(h / rowHeight) + 2;

  for (let row = -1; row < rows; row++) {
    for (let col = -1; col < cols; col++) {
      const offset = row % 2 === 0 ? 0 : HEX_SIZE / 2;
      points.push({
        x: col * HEX_SIZE + offset,
        y: row * rowHeight,
      });
    }
  }
  return points;
}

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const wavesRef = useRef<Wave[]>([]);
  const waveCounter = useRef(0);
  const animRef = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0 });
  const lastClickRef = useRef(0);

  /* ── Init hex grid nodes ──────────────────────────────────── */
  const initNodes = useCallback((w: number, h: number) => {
    const hexPoints = generateHexGrid(w, h);
    const nodes: Node[] = hexPoints.map((p) => ({
      x: p.x,
      y: p.y,
      radius: NODE_RADIUS,
      brightness: 0,
      activatedAt: -1,
      waveId: -1,
    }));
    nodesRef.current = nodes;
  }, []);

  /* ── Build edges between adjacent hex nodes ───────────────── */
  const buildEdges = useCallback(() => {
    const nodes = nodesRef.current;
    const edges: Edge[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_EDGE_DIST) {
          edges.push({ a: i, b: j, pulse: 0, active: false });
        }
      }
    }
    edgesRef.current = edges;
  }, []);

  /* ── Click → create ripple wave (3s cooldown) ─────────────── */
  const handleClick = useCallback((e: MouseEvent) => {
    const now = performance.now();
    if (now - lastClickRef.current < 3000) return;
    lastClickRef.current = now;

    const waveId = ++waveCounter.current;
    wavesRef.current.push({
      id: waveId,
      originX: e.clientX,
      originY: e.clientY,
      startTime: now,
      speed: PROPAGATION_SPEED,
    });
  }, []);

  /* ── Animation loop ───────────────────────────────────────── */
  const animate = useCallback((time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { w, h } = sizeRef.current;

    ctx.clearRect(0, 0, w, h);

    const nodes = nodesRef.current;
    const edges = edgesRef.current;
    const waves = wavesRef.current;

    /* process waves → activate nodes */
    for (const wave of waves) {
      const elapsed = time - wave.startTime;
      const front = elapsed * (wave.speed / 1000);
      for (const n of nodes) {
        const dx = n.x - wave.originX;
        const dy = n.y - wave.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= front && n.waveId !== wave.id) {
          n.waveId = wave.id;
          n.activatedAt = time;
          n.brightness = 1;
        }
      }
    }

    /* cleanup old waves */
    const diag = Math.sqrt(w * w + h * h);
    wavesRef.current = waves.filter((wave) => {
      const elapsed = time - wave.startTime;
      return elapsed * (wave.speed / 1000) < diag + 200;
    });

    /* update brightness (fast flash + slow decay) */
    for (const n of nodes) {
      if (n.activatedAt > 0) {
        const t = (time - n.activatedAt) / FLASH_DURATION;
        if (t < 1) {
          n.brightness = t < 0.06 ? t / 0.06 : 1 - (t - 0.06) / 0.94;
          n.brightness = Math.max(0, n.brightness);
        } else {
          n.brightness = 0;
          n.activatedAt = -1;
        }
      }
    }

    /* update edges */
    for (const e of edges) {
      const ba = nodes[e.a].brightness;
      const bb = nodes[e.b].brightness;
      if (ba > 0.04 || bb > 0.04) {
        e.active = true;
        e.pulse = Math.max(ba, bb) * (ba > 0.04 && bb > 0.04 ? 1 : 0.5);
      } else {
        e.active = false;
        e.pulse = 0;
      }
    }

    /* ── Draw edges ─────────────────────────────────────────── */
    for (const e of edges) {
      const na = nodes[e.a];
      const nb = nodes[e.b];

      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);

      if (e.active && e.pulse > 0) {
        ctx.strokeStyle = `rgba(51, 214, 166, ${e.pulse * 0.55})`;
        ctx.lineWidth = 1 + e.pulse * 2;
      } else {
        ctx.strokeStyle = "rgba(26, 26, 26, 0.06)";
        ctx.lineWidth = 0.7;
      }
      ctx.stroke();
    }

    /* ── Draw nodes ─────────────────────────────────────────── */
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const r = Math.max(0.5, n.radius + n.brightness * 4);

      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);

      if (n.brightness > 0.01) {
        const [cr, cg, cb] = ACTIVE_COLORS[i % ACTIVE_COLORS.length];
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${n.brightness * 0.9})`;
        ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, ${n.brightness * 0.5})`;
        ctx.shadowBlur = 8 + n.brightness * 12;
      } else {
        ctx.fillStyle = COLOR_IDLE_NODE;
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;

      /* brutalist ring on bright nodes */
      if (n.brightness > 0.3) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(26, 26, 26, ${n.brightness * 0.45})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    /* ── Draw ripple rings ──────────────────────────────────── */
    for (const wave of wavesRef.current) {
      const elapsed = time - wave.startTime;
      const radius = Math.max(0, elapsed * (wave.speed / 1000));
      const alpha = Math.max(0, 1 - radius / (diag * 0.45)) * 0.22;

      if (alpha > 0.005 && radius > 0) {
        // Main ripple ring
        ctx.beginPath();
        ctx.arc(wave.originX, wave.originY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(51, 214, 166, ${alpha})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Secondary fading ring behind it
        const innerRadius = Math.max(0, radius - 30);
        if (innerRadius > 0) {
          ctx.beginPath();
          ctx.arc(wave.originX, wave.originY, innerRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(51, 214, 166, ${alpha * 0.4})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Third very faint ring
        const outerRadius = Math.max(0, radius + 15);
        if (outerRadius > 0) {
          ctx.beginPath();
          ctx.arc(wave.originX, wave.originY, outerRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(91, 192, 222, ${alpha * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animRef.current = requestAnimationFrame(animate);
  }, []);

  /* ── Setup ────────────────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
      sizeRef.current = { w, h };

      // Regenerate hex grid on resize
      initNodes(w, h);
      buildEdges();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("click", handleClick);

    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animRef.current);
    };
  }, [initNodes, buildEdges, handleClick, animate]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
