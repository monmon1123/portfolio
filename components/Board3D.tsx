"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { BOARD, ANSWER, scoreGuess, type TileState } from "@/lib/wordle";
import { BoardFallback } from "./BoardFallback";

const COLORS: Record<TileState | "blank", string> = {
  green: "#4e9b6b",
  amber: "#d1a23b",
  grey: "#3a4658",
  blank: "#1f2836",
};

const COLS = ANSWER.length;
const ROWS = BOARD.length;
const GAP = 1.12;
const REVEAL_START = 0.5; // s
const TILE_STEP = 0.11; // s between tiles
const ROW_STEP = 0.55; // extra pause between rows
const FLIP = 0.55; // s per flip

function letterTexture(letter: string, fill: string, outline: boolean) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.fillStyle = fill;
  g.fillRect(0, 0, size, size);
  if (outline) {
    g.strokeStyle = "#3a4658";
    g.lineWidth = 14;
    g.strokeRect(14, 14, size - 28, size - 28);
  }
  if (letter) {
    g.fillStyle = "#ffffff";
    g.font = `800 150px "Bricolage Grotesque Variable", "Segoe UI", sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(letter, size / 2, size / 2 + 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function Board3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.cursor = "pointer";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 17);

    scene.add(new THREE.AmbientLight(0xffffff, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-4, 6, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fd6b4, 1.2);
    rim.position.set(6, -3, -4);
    scene.add(rim);

    const board = new THREE.Group();
    scene.add(board);

    const bodyGeo = new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08);
    const faceGeo = new THREE.PlaneGeometry(0.9, 0.9);
    const bodyMat = new THREE.MeshStandardMaterial({ color: "#2a3445", roughness: 0.5, metalness: 0.1 });
    const disposables: { dispose(): void }[] = [bodyGeo, faceGeo, bodyMat];

    type Tile = { group: THREE.Group; start: number; spin: number; spinFrom: number };
    const tiles: Tile[] = [];
    const meshes: THREE.Object3D[] = [];

    const draw = () => {
      BOARD.forEach((word, r) => {
        const states = scoreGuess(word, ANSWER);
        [...word].forEach((ch, c) => {
          const group = new THREE.Group();
          group.position.set((c - (COLS - 1) / 2) * GAP, ((ROWS - 1) / 2 - r) * GAP, 0);

          const body = new THREE.Mesh(bodyGeo, bodyMat);
          group.add(body);

          const frontTex = letterTexture(ch, COLORS[states[c]], false);
          const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.55 });
          const front = new THREE.Mesh(faceGeo, frontMat);
          front.position.z = 0.112;
          group.add(front);

          const backTex = letterTexture("", COLORS.blank, true);
          const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.7 });
          const back = new THREE.Mesh(faceGeo, backMat);
          back.position.z = -0.112;
          back.rotation.y = Math.PI;
          group.add(back);

          disposables.push(frontTex, frontMat, backTex, backMat);
          const start = REVEAL_START + r * (COLS * TILE_STEP + ROW_STEP) + c * TILE_STEP;
          group.rotation.x = reduced ? 0 : Math.PI;
          board.add(group);
          tiles.push({ group, start, spin: -1, spinFrom: 0 });
          meshes.push(body, front, back);
        });
      });
    };

    // Resize to the container
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      // keep the whole board in frame on narrow screens
      const boardW = COLS * GAP + 0.6;
      const fitDist = boardW / 2 / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect;
      camera.position.z = Math.max(8.5, fitDist + 0.9);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // Pointer: tilt the board, click a tile to flip it again
    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    const raycaster = new THREE.Raycaster();
    const clock = new THREE.Clock();
    const onClick = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(meshes, false)[0];
      if (!hit) return;
      const tile = tiles.find((t) => t.group === hit.object.parent);
      if (tile && tile.spin < 0) {
        tile.spin = clock.getElapsedTime();
        tile.spinFrom = tile.group.rotation.x;
      }
    };
    if (!reduced) {
      mount.addEventListener("pointermove", onMove);
      mount.addEventListener("pointerleave", onLeave);
    }
    mount.addEventListener("pointerdown", onClick);

    // Only render while visible
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(mount);

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();

      for (const tile of tiles) {
        if (tile.spin >= 0) {
          const p = Math.min((t - tile.spin) / (FLIP * 1.4), 1);
          tile.group.rotation.x = tile.spinFrom - ease(p) * Math.PI * 2;
          if (p >= 1) {
            tile.spin = -1;
            tile.group.rotation.x = 0;
          }
        } else if (!reduced) {
          const p = Math.min(Math.max((t - tile.start) / FLIP, 0), 1);
          if (p < 1 || tile.group.rotation.x !== 0) tile.group.rotation.x = Math.PI * (1 - ease(p));
        }
      }

      const idle = reduced ? 0 : Math.sin(t * 0.6) * 0.04;
      const targetY = -0.32 + pointer.x * 0.35;
      const targetX = 0.18 + pointer.y * 0.25 + idle;
      board.rotation.y += (targetY - board.rotation.y) * 0.06;
      board.rotation.x += (targetX - board.rotation.x) * 0.06;
      board.position.y = reduced ? 0 : Math.sin(t * 0.8) * 0.08;

      renderer.render(scene, camera);
    };

    // Draw letters once the display font is ready so the canvas uses it
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      draw();
      resize();
      board.rotation.set(0.18, -0.32, 0);
      clock.start();
      loop();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mount.removeEventListener("pointermove", onMove);
      mount.removeEventListener("pointerleave", onLeave);
      mount.removeEventListener("pointerdown", onClick);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  if (failed) return <BoardFallback />;
  return <div ref={mountRef} className="board3d" />;
}
