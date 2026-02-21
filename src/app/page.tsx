"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const leftLadder = [
  { ball: 7, value: "10,000" },
  { ball: 5, value: "7,500" },
  { ball: 7, value: "5,000" },
  { ball: 2, value: "2,500" },
  { ball: 1, value: "1,000" },
];

const rightRailLeft = [6, 5, 4, 3, 2];
const rightRailRight = [6, 5, 4, 4, 3, 1];

const recentBalls = [
  { n: 1, tone: "#DAB339" },
  { n: 17, tone: "#EC6247" },
  { n: 7, tone: "#E5C14A" },
  { n: 35, tone: "#4D84EB" },
  { n: 37, tone: "#D3D8DE" },
];

const bottomDots = ["#F0C933", "#5DA52C", "#3D8D1D", "#C8C9C4", "#A6A99D", "#161A1A"];

export default function ScreenPage() {
  const [version, setVersion] = useState<string>("");
  const [viewport, setViewport] = useState({ w: 1365, h: 768 });
  const baseW = 1365;
  const baseH = 768;
  const scale = Math.min(viewport.w / baseW, viewport.h / baseH);
  const offsetX = (viewport.w - baseW * scale) / 2;
  const offsetY = (viewport.h - baseH * scale) / 2;
  const goldTextGlow = "0 0 1px rgba(255,235,170,0.65), 0 0 6px rgba(255,201,73,0.35)";
  const softWhiteGlow = "0 0 1px rgba(255,255,255,0.55), 0 0 6px rgba(213,255,176,0.2)";
  const glassGreenPanel =
    "inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -12px 24px rgba(0,0,0,0.32), 0 6px 22px rgba(0,0,0,0.3), 0 0 10px rgba(125,218,70,0.22)";
  const glassGoldPanel =
    "inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -14px 28px rgba(0,0,0,0.4), 0 8px 30px rgba(0,0,0,0.34), 0 0 12px rgba(243,194,68,0.28)";
  const orbRingGlow =
    "inset 0 16px 30px rgba(255,255,255,0.2), inset 0 -20px 28px rgba(0,0,0,0.36), 0 8px 30px rgba(0,0,0,0.32), 0 0 10px rgba(191,241,117,0.25)";
  const panelEdgeGlow = "inset 0 1px 0 rgba(255,255,255,0.34), inset 0 -2px 0 rgba(0,0,0,0.46), 0 0 0 1px rgba(164,225,95,0.22)";
  const deepSceneShadow =
    "0 30px 45px rgba(0,0,0,0.45), 0 12px 18px rgba(0,0,0,0.4), 0 0 14px rgba(173,235,98,0.16)";
  const ballMetalGlow =
    "inset 0 1px 3px rgba(255,255,255,0.24), inset 0 -8px 12px rgba(0,0,0,0.35), 0 6px 12px rgba(0,0,0,0.42), 0 0 6px rgba(252,230,137,0.18)";
  const sceneBackground = "/background.jpg";
  const innerOrbBalls = [
    { t: "14%", l: "22%", c: "#e3c53a", n: 7, s: 39, z: -10 },
    { t: "16%", l: "35%", c: "#419a37", n: 5, s: 34, z: -8 },
    { t: "18%", l: "50%", c: "#225928", n: 6, s: 41, z: -6 },
    { t: "16%", l: "64%", c: "#d2d8d8", n: 11, s: 31, z: -9 },
    { t: "24%", l: "74%", c: "#315f2f", n: 8, s: 31, z: -7 },
    { t: "28%", l: "18%", c: "#798487", n: 9, s: 34, z: -4 },
    { t: "29%", l: "31%", c: "#e1be2d", n: 2, s: 39, z: -3 },
    { t: "30%", l: "45%", c: "#4d6129", n: 1, s: 34, z: -2 },
    { t: "29%", l: "59%", c: "#aab3af", n: 18, s: 41, z: -1 },
    { t: "35%", l: "70%", c: "#2b5b2b", n: 4, s: 36, z: -2 },
    { t: "41%", l: "15%", c: "#c2c8c9", n: 3, s: 36, z: 1 },
    { t: "40%", l: "28%", c: "#2f7a35", n: 12, s: 34, z: 2 },
    { t: "42%", l: "40%", c: "#e3c53a", n: 14, s: 41, z: 3 },
    { t: "42%", l: "54%", c: "#6f7f83", n: 10, s: 34, z: 1 },
    { t: "42%", l: "67%", c: "#2b5b2b", n: 4, s: 39, z: 2 },
    { t: "50%", l: "21%", c: "#9da6a3", n: 15, s: 43, z: 5 },
    { t: "51%", l: "34%", c: "#d2b73b", n: 13, s: 36, z: 6 },
    { t: "52%", l: "46%", c: "#3f612b", n: 16, s: 36, z: 7 },
    { t: "52%", l: "59%", c: "#c2c8c9", n: 3, s: 36, z: 6 },
    { t: "53%", l: "72%", c: "#e1be2d", n: 20, s: 39, z: 5 },
    { t: "62%", l: "19%", c: "#bfc6c7", n: 2, s: 41, z: 8 },
    { t: "63%", l: "31%", c: "#48672a", n: 1, s: 34, z: 9 },
    { t: "64%", l: "43%", c: "#e3c53a", n: 19, s: 36, z: 10 },
    { t: "64%", l: "55%", c: "#6f7f83", n: 17, s: 34, z: 9 },
    { t: "64%", l: "67%", c: "#2d5d2f", n: 6, s: 31, z: 8 },
    { t: "58%", l: "78%", c: "#345e35", n: 8, s: 29, z: 6 },
    { t: "36%", l: "78%", c: "#5e696d", n: 21, s: 29, z: 0 },
    { t: "22%", l: "43%", c: "#94a09b", n: 22, s: 27, z: -7 },
  ];
  const orbCenter = 168;
  const orbPlayableRadius = 132;
  const orbCoreBlockRadius = 64;
  const initialOrbPhysicsBalls = useMemo(
    () =>
      innerOrbBalls.map((b, i) => ({
        ...b,
        id: i,
        x: (parseFloat(b.l) / 100) * 336,
        y: (parseFloat(b.t) / 100) * 336,
        ax: (parseFloat(b.l) / 100) * 336,
        ay: (parseFloat(b.t) / 100) * 336,
        vx: 0,
        vy: 0,
      })),
    [],
  );
  const [orbBallsState, setOrbBallsState] = useState(initialOrbPhysicsBalls);
  const orbBallsRef = useRef(initialOrbPhysicsBalls);
  const isOrbHoveredRef = useRef(false);
  const orbMouseRef = useRef({ x: orbCenter, y: orbCenter, active: false });
  const orbFrameRef = useRef<number | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);
  const orbParticles = Array.from({ length: 130 }, (_, i) => {
    const seed = i * 17.13;
    const angle = (((i * 137.5) % 360) * Math.PI) / 180;
    const radius = 62 + ((Math.sin(seed) * 0.5 + 0.5) * 246 + (i % 4) * 24);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.56;
    const isLarge = i % 12 === 0 || i % 17 === 0;
    const size = isLarge ? 14 + (i % 4) * 4 : 2 + ((i * 7) % 5);
    const color = i % 9 === 0 ? "rgba(252,221,108,0.95)" : i % 6 === 0 ? "rgba(151,244,95,0.92)" : "rgba(196,255,153,0.86)";
    const blur = isLarge ? 4 : 1.2;
    const duration = 1.6 + (i % 9) * 0.35;
    const speedTier = i % 11;
    const drift =
      speedTier <= 2
        ? 1.2 + (i % 4) * 0.35
        : speedTier <= 6
          ? 2.8 + (i % 5) * 0.45
          : 5.8 + (i % 6) * 0.65;
    const delay = (i % 11) * -0.34;
    const speedPush = speedTier <= 2 ? 2 : speedTier <= 6 ? 1.5 : 1;
    const driftX = ((i % 7) - 3) * (isLarge ? 2.8 : 2) * speedPush;
    const driftY = (((i * 3) % 9) - 4) * (isLarge ? 2.4 : 1.5) * speedPush;
    const driftX2 = -driftX * 0.72;
    const driftY2 = driftY * 0.86;
    const motionClass = i % 3;

    return { i, x, y, size, color, blur, duration, drift, delay, isLarge, driftX, driftY, driftX2, driftY2, motionClass };
  });

  useEffect(() => {
    const bridge = window.lucky6;
    if (bridge?.getAppVersion) {
      setVersion(bridge.getAppVersion());
      return;
    }
    setVersion("web");
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    orbBallsRef.current = initialOrbPhysicsBalls;
    setOrbBallsState(initialOrbPhysicsBalls);
  }, [initialOrbPhysicsBalls]);

  useEffect(() => {
    const step = () => {
      const balls = orbBallsRef.current.map((b) => ({ ...b }));
      const hovered = isOrbHoveredRef.current;
      const mouse = orbMouseRef.current;
      const now = performance.now() * 0.001;
      const constrainBall = (b: (typeof balls)[number]) => {
        const radius = b.s / 2;
        const cx = b.x - orbCenter;
        const cy = b.y - orbCenter;
        const distFromCenter = Math.hypot(cx, cy);

        const maxDist = orbPlayableRadius - radius;
        if (distFromCenter > maxDist && distFromCenter > 0.001) {
          const nx = cx / distFromCenter;
          const ny = cy / distFromCenter;
          b.x = orbCenter + nx * maxDist;
          b.y = orbCenter + ny * maxDist;
          const vn = b.vx * nx + b.vy * ny;
          if (vn > 0) {
            b.vx -= 1.6 * vn * nx;
            b.vy -= 1.6 * vn * ny;
          }
        }

        const coreLimit = orbCoreBlockRadius + radius;
        if (distFromCenter < coreLimit && distFromCenter > 0.001) {
          const nx = cx / distFromCenter;
          const ny = cy / distFromCenter;
          b.x = orbCenter + nx * coreLimit;
          b.y = orbCenter + ny * coreLimit;
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            b.vx -= 1.3 * vn * nx;
            b.vy -= 1.3 * vn * ny;
          }
        }
      };

      for (let i = 0; i < balls.length; i += 1) {
        const b = balls[i];
        const cx = b.x - orbCenter;
        const cy = b.y - orbCenter;
        const cDist = Math.max(1, Math.hypot(cx, cy));

        if (hovered) {
          const t = now + b.id * 0.73;
          b.vx += Math.cos(t * 2.3) * 0.03;
          b.vy += Math.sin(t * 1.9) * 0.03;

          if (mouse.active) {
            const mdx = b.x - mouse.x;
            const mdy = b.y - mouse.y;
            const md = Math.hypot(mdx, mdy);
            if (md > 0.001 && md < 150) {
              const force = ((150 - md) / 150) * 0.22;
              b.vx += (mdx / md) * force;
              b.vy += (mdy / md) * force;
            }
          }

          const tx = -cy / cDist;
          const ty = cx / cDist;
          b.vx += tx * 0.012;
          b.vy += ty * 0.012;
        } else {
          // Settle each ball back to its own independent rest position.
          b.vx += (b.ax - b.x) * 0.04;
          b.vy += (b.ay - b.y) * 0.04;
        }

        b.vx *= hovered ? 0.986 : 0.78;
        b.vy *= hovered ? 0.986 : 0.78;

        const speed = Math.hypot(b.vx, b.vy);
        const maxSpeed = hovered ? 3.6 : 1.1;
        if (speed > maxSpeed) {
          b.vx = (b.vx / speed) * maxSpeed;
          b.vy = (b.vy / speed) * maxSpeed;
        }

        b.x += b.vx;
        b.y += b.vy;
        constrainBall(b);

        if (!hovered) {
          const settleDx = b.ax - b.x;
          const settleDy = b.ay - b.y;
          const settleDist = Math.hypot(settleDx, settleDy);
          const settleSpeed = Math.hypot(b.vx, b.vy);
          if (settleDist < 0.35 && settleSpeed < 0.08) {
            b.x = b.ax;
            b.y = b.ay;
            b.vx = 0;
            b.vy = 0;
          }
        }
      }

      const solverPasses = hovered ? 3 : 1;
      for (let pass = 0; pass < solverPasses; pass += 1) {
        for (let i = 0; i < balls.length; i += 1) {
          for (let j = i + 1; j < balls.length; j += 1) {
            const a = balls[i];
            const b = balls[j];
            const ar = a.s / 2;
            const br = b.s / 2;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            const minDist = ar + br;
            if (dist >= minDist || dist < 0.001) continue;

            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;
            const invMassA = 1 / Math.max(1, ar * ar * 0.02);
            const invMassB = 1 / Math.max(1, br * br * 0.02);
            const totalInvMass = invMassA + invMassB;

            a.x -= nx * overlap * (invMassA / totalInvMass);
            a.y -= ny * overlap * (invMassA / totalInvMass);
            b.x += nx * overlap * (invMassB / totalInvMass);
            b.y += ny * overlap * (invMassB / totalInvMass);

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal > 0) continue;

            const restitution = hovered ? 0.72 : 0.55;
            const impulse = (-(1 + restitution) * velAlongNormal) / totalInvMass;
            a.vx -= impulse * invMassA * nx;
            a.vy -= impulse * invMassA * ny;
            b.vx += impulse * invMassB * nx;
            b.vy += impulse * invMassB * ny;
          }
        }

        for (let i = 0; i < balls.length; i += 1) {
          constrainBall(balls[i]);
        }
      }

      orbBallsRef.current = balls;
      setOrbBallsState(balls);
      orbFrameRef.current = window.requestAnimationFrame(step);
    };

    orbFrameRef.current = window.requestAnimationFrame(step);
    return () => {
      if (orbFrameRef.current) {
        window.cancelAnimationFrame(orbFrameRef.current);
      }
    };
  }, []);

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#010a03] text-white">
      <div
        className="relative h-full w-full overflow-hidden bg-[#020d04]"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(1, 7, 3, 0.58), rgba(1, 8, 4, 0.72)), url('${sceneBackground}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left overflow-hidden rounded-[18px] border border-[#5f8d3d]"
          style={{
            width: `${baseW}px`,
            height: `${baseH}px`,
            transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
            boxShadow: deepSceneShadow,
            perspective: "1200px",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(182,255,115,0.15),transparent_42%),repeating-linear-gradient(174deg,transparent_0,transparent_38px,rgba(155,226,83,0.05)_39px,transparent_40px)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(196,255,133,0.2),transparent_34%),radial-gradient(circle_at_50%_90%,rgba(182,255,89,0.22),transparent_28%)]" />
          <div className="absolute left-0 right-0 top-[42px] h-px bg-gradient-to-r from-transparent via-[#8cca3f] to-transparent" />
          <div className="absolute left-0 right-0 top-[148px] h-px bg-gradient-to-r from-transparent via-[#8cca3f] to-transparent" />
          <div className="absolute left-0 right-0 bottom-[110px] h-px bg-gradient-to-r from-transparent via-[#8cca3f] to-transparent" />

          <div
            className="absolute left-[54px] top-[54px] text-[30px] font-black leading-none tracking-tight"
            style={{ textShadow: softWhiteGlow }}
          >
            <span className="text-[#f7f8f2]">Bet</span>
            <span className="text-[#efbf3b]" style={{ textShadow: goldTextGlow }}>
              bita
            </span>
          </div>

          <header className="absolute left-[50%] top-[72px] grid w-[1230px] -translate-x-1/2 grid-cols-[1fr_1.18fr_1fr] items-center gap-7">
            <div
              className="relative overflow-hidden rounded-[22px] border border-[#9fd868]/70 bg-[linear-gradient(180deg,rgba(57,112,45,0.42)_0%,rgba(18,42,18,0.65)_58%,rgba(8,19,8,0.8)_100%)] px-6 py-3"
              style={{
                boxShadow: `${glassGreenPanel}, ${panelEdgeGlow}`,
                backdropFilter: "blur(7px) saturate(130%)",
                transform: "translateZ(18px) rotateX(2deg)",
              }}
            >
              <div className="pointer-events-none absolute inset-x-3 top-1 h-4 rounded-full bg-white/20 blur-sm" />
              <div className="text-[30px] font-extrabold leading-none text-[#edf3df]">PRIME BONUS</div>
              <div className="mt-1 flex items-end gap-2 font-['var(--font-display)'] leading-none">
                <span className="text-[46px] text-[#f3f6e5]" style={{ textShadow: softWhiteGlow }}>
                  15,724.43
                </span>
                <span className="mb-[6px] text-[30px] font-semibold text-[#e8ca43]" style={{ textShadow: goldTextGlow }}>
                  NAD
                </span>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-[30px] border border-[#e2cc72]/80 bg-[linear-gradient(180deg,rgba(71,56,26,0.5)_0%,rgba(26,22,15,0.72)_56%,rgba(10,9,8,0.85)_100%)] px-8 py-3 text-center"
              style={{
                boxShadow: `${glassGoldPanel}, inset 0 -2px 0 rgba(0,0,0,0.52), 0 0 0 1px rgba(251,223,126,0.22)`,
                backdropFilter: "blur(8px) saturate(125%)",
                transform: "translateZ(28px) rotateX(2deg)",
              }}
            >
              <div className="pointer-events-none absolute inset-x-4 top-1 h-5 rounded-full bg-white/22 blur-sm" />
              <div
                className="font-['var(--font-display)'] text-[50px] font-semibold leading-none text-[#efc547]"
                style={{ textShadow: goldTextGlow }}
              >
                MEGA BONUS
              </div>
              <div className="mt-1 flex items-end justify-center gap-2 font-['var(--font-display)'] leading-none text-[#f4d26c]">
                <span className="text-[56px]" style={{ textShadow: goldTextGlow }}>
                  24,097.86
                </span>
                <span className="mb-[7px] text-[34px]" style={{ textShadow: goldTextGlow }}>
                  NAD
                </span>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-[22px] border border-[#9fd868]/70 bg-[linear-gradient(180deg,rgba(57,112,45,0.42)_0%,rgba(18,42,18,0.65)_58%,rgba(8,19,8,0.8)_100%)] px-6 py-3"
              style={{
                boxShadow: `${glassGreenPanel}, ${panelEdgeGlow}`,
                backdropFilter: "blur(7px) saturate(130%)",
                transform: "translateZ(18px) rotateX(2deg)",
              }}
            >
              <div className="pointer-events-none absolute inset-x-3 top-1 h-4 rounded-full bg-white/20 blur-sm" />
              <div className="text-[30px] font-extrabold leading-none text-[#edf3df]">MINI BONUS</div>
              <div className="mt-1 flex items-end gap-2 font-['var(--font-display)'] leading-none">
                <span className="text-[46px] text-[#f3f6e5]" style={{ textShadow: softWhiteGlow }}>
                  2,644.57
                </span>
                <span className="mb-[6px] text-[30px] font-semibold text-[#dce3ca]" style={{ textShadow: softWhiteGlow }}>
                  NAD
                </span>
              </div>
            </div>
          </header>

          <section className="absolute inset-x-0 top-[252px] bottom-[138px] px-6">
            <div className="grid h-full grid-cols-[1fr_1.15fr_1fr] gap-6">
              <div className="pt-2">
                <div className="mb-4 flex items-center gap-2">
                  {recentBalls.map((ball) => (
                    <span
                      key={ball.n}
                      className="relative inline-flex h-[56px] w-[56px] items-center justify-center overflow-hidden rounded-full border-2 text-[34px] font-['var(--font-display)'] font-black text-[#0f1110]"
                      style={{
                        borderColor: "#d8be5d",
                        background: `radial-gradient(circle at 28% 22%, rgba(255,255,255,0.72) 0%, color-mix(in oklab, ${ball.tone} 32%, white) 18%, ${ball.tone} 48%, color-mix(in oklab, ${ball.tone} 62%, #171b14) 78%, #0f140f 100%)`,
                        boxShadow:
                          "inset 0 3px 6px rgba(255,255,255,0.24), inset 0 -10px 13px rgba(0,0,0,0.42), 0 8px 14px rgba(0,0,0,0.46), 0 0 10px rgba(251,231,143,0.2)",
                        textShadow: "0 1px 1px rgba(255,255,255,0.35), 0 2px 3px rgba(0,0,0,0.5)",
                        backdropFilter: "blur(2px)",
                        transform: "translateZ(16px)",
                      }}
                    >
                      <span className="pointer-events-none absolute left-[14%] top-[10%] h-[10px] w-[18px] -rotate-[12deg] rounded-full bg-white/45 blur-[0.5px]" />
                      <span className="pointer-events-none absolute bottom-[15%] right-[12%] h-[9px] w-[16px] rounded-full bg-black/22 blur-[0.5px]" />
                      <span className="pointer-events-none absolute inset-[18%] rounded-full bg-black/12" />
                      <span>{ball.n}</span>
                    </span>
                  ))}
                </div>

                <div className="space-y-3">
                  {leftLadder.map((row, idx) => (
                    <div
                      key={`${row.ball}-${idx}`}
                      className="grid grid-cols-[62px_1fr] items-center rounded-full border border-[#6d9d42]/80 bg-black/40 p-1"
                    >
                      <span
                        className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#d7bd57] bg-[linear-gradient(180deg,rgba(35,40,33,0.82)_0%,rgba(13,18,12,0.95)_100%)] font-['var(--font-display)'] text-[34px] leading-none text-[#f0cf6d]"
                        style={{ boxShadow: "inset 0 1px 4px rgba(255,255,255,0.2), inset 0 -8px 12px rgba(0,0,0,0.36), 0 4px 10px rgba(0,0,0,0.35)" }}
                      >
                        {row.ball}
                      </span>
                      <span className="pl-3 font-['var(--font-display)'] text-[44px] leading-none text-[#f0f3e4]" style={{ textShadow: softWhiteGlow }}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex -translate-y-2 items-center justify-center">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[640px] -translate-x-1/2 -translate-y-1/2">
                  {orbParticles.map((particle) => (
                    <span
                      key={particle.i}
                      className="absolute rounded-full"
                      style={{
                        left: `calc(50% + ${particle.x}px)`,
                        top: `calc(50% + ${particle.y}px)`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${particle.color} 48%, rgba(0,0,0,0) 82%)`,
                        filter: `blur(${particle.blur}px)`,
                        opacity: particle.isLarge ? 0.88 : 0.56,
                        boxShadow: particle.isLarge
                          ? `0 0 18px ${particle.color}, 0 0 34px ${particle.color}`
                          : `0 0 8px ${particle.color}`,
                        animation: `orbParticleMotion${particle.motionClass} ${particle.drift}s linear ${particle.delay}s infinite, orbParticlePulse ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
                        willChange: "transform, opacity",
                      }}
                    />
                  ))}
                </div>

                <div className="absolute left-1/2 top-[44%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(182,253,78,0.26),transparent_62%)] blur-lg" />
                <div className="absolute left-1/2 top-[45%] h-[410px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(166,238,92,0.16)_0%,rgba(103,183,53,0.09)_36%,transparent_70%)] blur-2xl" />

                <div
                  ref={orbRef}
                  className="relative z-10 h-[336px] w-[336px] rounded-full border-[6px] border-[#e2cd75] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.26),rgba(16,36,22,0.48)_38%,rgba(6,16,10,0.86)_70%,rgba(4,10,6,0.96)_100%)]"
                  style={{
                    boxShadow: `${orbRingGlow}, inset 0 0 0 2px rgba(255,255,255,0.16), 0 18px 30px rgba(0,0,0,0.45)`,
                    transform: "translateZ(46px) rotateX(7deg)",
                    transformStyle: "preserve-3d",
                  }}
                  onMouseEnter={() => {
                    isOrbHoveredRef.current = true;
                  }}
                  onMouseLeave={() => {
                    isOrbHoveredRef.current = false;
                    orbMouseRef.current.active = false;
                  }}
                  onMouseMove={(event) => {
                    const rect = orbRef.current?.getBoundingClientRect();
                    if (!rect) return;
                    orbMouseRef.current = {
                      x: event.clientX - rect.left,
                      y: event.clientY - rect.top,
                      active: true,
                    };
                  }}
                >
                  <div className="pointer-events-none absolute inset-[18px] -z-10 rounded-full bg-[radial-gradient(circle_at_50%_58%,rgba(42,74,43,0.55)_0%,rgba(8,18,10,0.82)_64%,rgba(4,10,6,0.95)_100%)] blur-[0.4px]" />
                  <div className="pointer-events-none absolute left-1/2 top-[52%] h-[286px] w-[286px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#dccc82]/25 shadow-[inset_0_12px_20px_rgba(255,255,255,0.1),inset_0_-20px_30px_rgba(0,0,0,0.36)]" />
                  <div className="pointer-events-none absolute left-1/2 top-[56%] h-[168px] w-[286px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(160,237,98,0.16)_0%,rgba(103,164,58,0.08)_48%,transparent_78%)] blur-[1.5px]" />
                  <div className="pointer-events-none absolute inset-[2px] rounded-full border border-[#f1dd8d]/35 shadow-[inset_0_0_14px_rgba(252,231,131,0.24)]" />
                  <div className="absolute inset-[12px] rounded-full border border-white/35 bg-[radial-gradient(circle_at_36%_22%,rgba(255,255,255,0.2),rgba(11,24,14,0.62)_48%,rgba(8,18,9,0.9)_76%)]" />
                  <div className="pointer-events-none absolute inset-[14px] rounded-full bg-[radial-gradient(circle_at_72%_68%,rgba(137,221,81,0.22),transparent_42%),radial-gradient(circle_at_28%_38%,rgba(159,244,101,0.14),transparent_44%)]" />
                  <div className="pointer-events-none absolute left-[18%] top-[12%] h-[120px] w-[46px] rotate-[-18deg] rounded-full bg-white/30 blur-[1.2px]" />
                  <div className="pointer-events-none absolute left-[33%] top-[18%] h-[88px] w-[22px] rotate-[-16deg] rounded-full bg-white/26 blur-[0.8px]" />
                  <div className="pointer-events-none absolute right-[15%] top-[27%] h-[78px] w-[18px] rotate-[14deg] rounded-full bg-white/18 blur-[0.6px]" />
                  <div className="pointer-events-none absolute bottom-[20%] left-1/2 h-[58px] w-[220px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(130,212,78,0.28)_0%,rgba(98,164,58,0.16)_48%,transparent_80%)] blur-[2px]" />
                  {[...orbBallsState].sort((a, b) => a.z - b.z).map((item, idx) => (
                    <span
                      key={`${item.id}-${idx}`}
                      className="absolute flex items-center justify-center overflow-hidden rounded-full border border-white/35 font-['var(--font-display)'] font-bold text-[#101612]"
                      style={{
                        top: `${item.y}px`,
                        left: `${item.x}px`,
                        width: `${item.s}px`,
                        height: `${item.s}px`,
                        fontSize: `${Math.max(12, Math.floor(item.s * 0.52))}px`,
                        background: `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.82) 0%, ${item.c} 44%, color-mix(in oklab, ${item.c} 65%, #111711) 84%, #0e130f 100%)`,
                        boxShadow:
                          "inset 0 2px 3px rgba(255,255,255,0.28), inset 0 -6px 8px rgba(0,0,0,0.3), 0 8px 10px rgba(0,0,0,0.36)",
                        transform: `translate3d(-50%,-50%,${(item.z * 0.6).toFixed(2)}px) scale(${(0.95 + item.z * 0.018).toFixed(3)})`,
                        filter: item.z < 0 ? `blur(${(Math.abs(item.z) * 0.012).toFixed(2)}px) saturate(1.12) brightness(1.08)` : "none",
                        opacity: item.z < 0 ? 0.96 : 0.97,
                        zIndex: 8 + item.z,
                        textShadow: "0 1px 1px rgba(255,255,255,0.25), 0 1px 2px rgba(0,0,0,0.34)",
                      }}
                    >
                      <span className="pointer-events-none absolute left-[16%] top-[12%] h-[22%] w-[34%] -rotate-[12deg] rounded-full bg-white/65 blur-[0.4px]" />
                      <span className="pointer-events-none absolute bottom-[13%] right-[14%] h-[20%] w-[28%] rounded-full bg-black/30 blur-[0.4px]" />
                      <span>{item.n}</span>
                    </span>
                  ))}

                  <div
                    className="pointer-events-none absolute inset-[10px] rounded-full border border-white/28"
                    style={{
                      background:
                        "radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.06)_22%,rgba(255,255,255,0.01)_36%,transparent_56%), radial-gradient(circle_at_66%_74%,rgba(173,255,122,0.08),transparent_46%)",
                      boxShadow: "inset 0 8px 16px rgba(255,255,255,0.13), inset 0 -18px 28px rgba(0,0,0,0.25)",
                      backdropFilter: "blur(0.6px) saturate(112%)",
                    }}
                  />

                  <div
                    className="absolute left-1/2 top-1/2 z-[120] flex h-[148px] w-[148px] items-center justify-center rounded-full border-[6px] border-[#e8c95a] bg-[radial-gradient(circle_at_34%_28%,#ffffff_0%,#fff8db_22%,#f4d66f_52%,#d8ab2a_80%,#9b6d12_100%)]"
                    style={{
                      transform: "translate3d(-50%,-50%,140px)",
                      boxShadow:
                        "inset 0 6px 12px rgba(255,255,255,0.68), inset 0 -14px 18px rgba(98,58,8,0.5), 0 10px 18px rgba(0,0,0,0.45), 0 0 16px rgba(247,210,88,0.5)",
                    }}
                  >
                    <div className="pointer-events-none absolute left-[20%] top-[14%] h-[32px] w-[52px] rotate-[-12deg] rounded-full bg-white/55 blur-[1px]" />
                    <div className="pointer-events-none absolute bottom-[16%] right-[18%] h-[24px] w-[44px] rounded-full bg-[#8f6516]/40 blur-[2px]" />
                    <div
                      className="font-['var(--font-display)'] text-[86px] font-black leading-none text-[#0f0f0f]"
                      style={{ textShadow: "0 1px 0 rgba(255,255,255,0.28), 0 2px 2px rgba(0,0,0,0.34)" }}
                    >
                      19
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-[14px] left-1/2 h-[22px] w-[320px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(157,232,77,0.45)_0%,rgba(75,119,37,0.18)_48%,transparent_74%)] blur-sm" />

                <div
                  className="absolute bottom-[24px] left-1/2 h-[74px] w-[272px] -translate-x-1/2 rounded-[70px] border border-[#93cd4f] bg-[linear-gradient(180deg,rgba(46,78,45,0.7)_0%,rgba(16,32,17,0.9)_52%,rgba(6,14,8,0.96)_100%)]"
                  style={{
                    boxShadow:
                      "inset 0 2px 0 rgba(255,255,255,0.25), inset 0 -18px 18px rgba(0,0,0,0.42), 0 18px 26px rgba(0,0,0,0.5), 0 0 10px rgba(151,223,67,0.28)",
                    backdropFilter: "blur(5px) saturate(120%)",
                    transform: "translateZ(20px)",
                  }}
                />
              </div>

              <div className="flex items-center justify-end gap-7 pr-2">
                <div className="space-y-4">
                  {rightRailLeft.map((n) => (
                    <div key={`l-${n}`} className="flex items-center justify-end">
                      <span
                        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#d7bd57] bg-[linear-gradient(180deg,rgba(35,40,33,0.82)_0%,rgba(13,18,12,0.95)_100%)] font-['var(--font-display)'] text-[34px] leading-none text-[#f0d678]"
                        style={{ boxShadow: ballMetalGlow, transform: "translateZ(10px)" }}
                      >
                        {n}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 font-['var(--font-display)']">
                  {rightRailRight.map((n, i) => (
                    <div key={`r-${n}-${i}`} className="flex items-center gap-4">
                      <span className="w-8 text-right text-[38px] leading-none text-[#d9dfcb]" style={{ textShadow: softWhiteGlow }}>
                        {6 - i}
                      </span>
                      <span
                        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#d7bd57] bg-[linear-gradient(180deg,rgba(35,40,33,0.82)_0%,rgba(13,18,12,0.95)_100%)] text-[34px] leading-none text-[#f0d678]"
                        style={{ boxShadow: ballMetalGlow, transform: "translateZ(10px)" }}
                      >
                        {n}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <footer className="absolute inset-x-0 bottom-0 flex h-[110px] items-center justify-between border-t border-[#5f8d3d]/70 bg-[linear-gradient(90deg,rgba(12,20,11,0.7),rgba(13,24,13,0.78),rgba(12,20,11,0.7))] px-7 shadow-[0_-8px_24px_rgba(0,0,0,0.35)]" style={{ backdropFilter: "blur(8px) saturate(118%)" }}>
            <div className="text-[26px] font-bold text-[#dcead6]" style={{ textShadow: softWhiteGlow }}>
              Provably Fair
            </div>
            <div className="flex items-center gap-3">
              {bottomDots.map((dot, idx) => (
                <span
                  key={`${dot}-${idx}`}
                  className="relative h-[46px] w-[46px] rounded-full border border-[#d5bd5a]"
                  style={{
                    background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.72) 0%, ${dot} 40%, color-mix(in oklab, ${dot} 58%, #161810) 78%, #0e120d 100%)`,
                    boxShadow:
                      "inset 0 4px 7px rgba(255,255,255,0.26), inset 0 -9px 12px rgba(0,0,0,0.45), 0 8px 12px rgba(0,0,0,0.48), 0 0 8px rgba(246,224,130,0.2)",
                    transform: `perspective(220px) rotateX(19deg) rotateZ(${idx % 2 === 0 ? -5 : 5}deg) translateZ(0)`,
                  }}
                >
                  <span className="pointer-events-none absolute left-[16%] top-[12%] h-[10px] w-[18px] -rotate-[14deg] rounded-full bg-white/42 blur-[0.5px]" />
                  <span className="pointer-events-none absolute bottom-[16%] right-[14%] h-[10px] w-[16px] rounded-full bg-black/30 blur-[0.5px]" />
                </span>
              ))}
              <span
                className="relative inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#d5bd5a] font-['var(--font-display)'] text-[24px] font-black text-[#0f1110]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.78) 0%, #52a436 38%, #2f7d25 64%, #1a4216 86%, #0e1f0d 100%)",
                  boxShadow:
                    "inset 0 4px 7px rgba(255,255,255,0.28), inset 0 -9px 12px rgba(0,0,0,0.45), 0 8px 12px rgba(0,0,0,0.48), 0 0 10px rgba(165,245,103,0.24)",
                  transform: "perspective(220px) rotateX(19deg) rotateZ(6deg) translateZ(0)",
                  textShadow: "0 1px 1px rgba(255,255,255,0.25), 0 2px 3px rgba(0,0,0,0.45)",
                }}
              >
                <span className="pointer-events-none absolute left-[16%] top-[12%] h-[10px] w-[18px] -rotate-[14deg] rounded-full bg-white/46 blur-[0.5px]" />
                <span className="pointer-events-none absolute bottom-[15%] right-[14%] h-[10px] w-[16px] rounded-full bg-black/30 blur-[0.5px]" />
                4
              </span>
            </div>
            <div className="text-right text-[19px] text-[#a8bda3]">
              {version ? `App ${version}` : "Presentation Display"}
            </div>
          </footer>
        </div>
      </div>
      <style jsx global>{`
        @keyframes orbParticlePulse {
          0% {
            opacity: 0.44;
          }
          45% {
            opacity: 0.88;
          }
          100% {
            opacity: 0.52;
          }
        }
        @keyframes orbParticleMotion0 {
          0% {
            transform: translate3d(-50%, -50%, 0) scale(0.78);
          }
          50% {
            transform: translate3d(calc(-50% + 10px), calc(-50% - 12px), 0) scale(1.1);
          }
          100% {
            transform: translate3d(calc(-50% - 8px), calc(-50% + 7px), 0) scale(0.84);
          }
        }
        @keyframes orbParticleMotion1 {
          0% {
            transform: translate3d(-50%, -50%, 0) scale(0.76);
          }
          50% {
            transform: translate3d(calc(-50% - 12px), calc(-50% + 9px), 0) scale(1.06);
          }
          100% {
            transform: translate3d(calc(-50% + 9px), calc(-50% - 10px), 0) scale(0.82);
          }
        }
        @keyframes orbParticleMotion2 {
          0% {
            transform: translate3d(-50%, -50%, 0) scale(0.8);
          }
          50% {
            transform: translate3d(calc(-50% + 7px), calc(-50% + 12px), 0) scale(1.05);
          }
          100% {
            transform: translate3d(calc(-50% - 11px), calc(-50% - 6px), 0) scale(0.86);
          }
        }
      `}</style>
    </main>
  );
}
