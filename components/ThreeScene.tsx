"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Renderer ──────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // ── Scene & Camera ────────────────────────────────
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 22);

    // ── Resize Handler (FIXED) ────────────────────────
    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", resize);

    // ── Starfield ─────────────────────────────────────
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2000;
    const starPos = new Float32Array(starCount * 3);

    for (let i = 0; i < starPos.length; i++) {
      starPos[i] = (Math.random() - 0.5) * 200;
    }

    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPos, 3)
    );

    const starMat = new THREE.PointsMaterial({
      color: 0x88aaff,
      size: 0.18,
      transparent: true,
      opacity: 0.7,
    });

    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ── Floating Shapes ───────────────────────────────
    const shapes: any[] = [];

    const configs = [
      { geo: new THREE.IcosahedronGeometry(1.2), color: 0x00d4ff, pos: [10, 3, -5] },
      { geo: new THREE.OctahedronGeometry(1), color: 0x7b2fff, pos: [15, -4, -8] },
      { geo: new THREE.TetrahedronGeometry(1.1), color: 0xffc857, pos: [-8, 5, -6] },
      { geo: new THREE.IcosahedronGeometry(0.8), color: 0x00ffcc, pos: [12, 8, -10] },
      { geo: new THREE.OctahedronGeometry(0.7), color: 0xff4d6d, pos: [-6, -3, -4] },
    ];

    configs.forEach(({ geo, color, pos }) => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);

      scene.add(mesh);

      shapes.push({
        mesh,
        rx: (Math.random() - 0.5) * 0.01,
        ry: (Math.random() - 0.5) * 0.01,
        rz: (Math.random() - 0.5) * 0.01,
        phase: Math.random() * Math.PI * 2,
      });
    });

    // ── Central Orb ───────────────────────────────────
    const orbGeo = new THREE.IcosahedronGeometry(2.5, 1);
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });

    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.set(8, 0, -2);
    scene.add(orb);

    // ── Lights ────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x0a0a2a, 1));

    const light1 = new THREE.PointLight(0x00d4ff, 2, 50);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x7b2fff, 1.5, 40);
    light2.position.set(-5, -3, 3);
    scene.add(light2);

    // ── Mouse Parallax ────────────────────────────────
    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    function onMouseMove(e: MouseEvent) {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    }

    window.addEventListener("mousemove", onMouseMove);

    // ── Animation Loop ────────────────────────────────
    let t = 0;
    let rafId: number;

    function animate() {
      rafId = requestAnimationFrame(animate);
      t += 0.016;

      // Smooth camera movement
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      camera.position.x = currentX * 5;
      camera.position.y = -currentY * 4;

      // Shapes animation
      shapes.forEach((s) => {
        s.mesh.rotation.x += s.rx;
        s.mesh.rotation.y += s.ry;
        s.mesh.rotation.z += s.rz;

        s.mesh.position.y += Math.sin(t + s.phase) * 0.003;
      });

      // Orb rotation
      orb.rotation.y += 0.003;
      orb.rotation.x += 0.002;

      // Light animation
      light1.position.x = Math.sin(t * 0.6) * 6;
      light1.position.y = Math.cos(t * 0.4) * 4;

      renderer.render(scene, camera);
    }

    animate();

    // ── Cleanup (IMPORTANT FIX) ───────────────────────
    return () => {
      cancelAnimationFrame(rafId);

      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);

      starGeo.dispose();
      starMat.dispose();

      shapes.forEach((s) => {
        s.mesh.geometry.dispose();
        s.mesh.material.dispose();
      });

      orbGeo.dispose();
      orbMat.dispose();

      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none", // 🔥 IMPORTANT (UI clickable above)
      }}
    />
  );
}