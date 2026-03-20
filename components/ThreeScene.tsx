// components/ThreeScene.tsx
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
      alpha:     true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // fully transparent background

    // ── Scene & Camera ────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
    camera.position.set(0, 0, 22);

    // ── Resize handler ────────────────────────────────
    // Reads the PARENT element's size so the canvas
    // always matches the hero section exactly
    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      renderer.setSize(w, h, false); // false = don't set canvas CSS size
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas.parentElement!);

    // ── Starfield ─────────────────────────────────────
    const starCount = 2000;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starPositions.length; i++) {
      starPositions[i] = (Math.random() - 0.5) * 200;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    const starMat = new THREE.PointsMaterial({
      color:       0x88aaff,
      size:        0.18,
      transparent: true,
      opacity:     0.75,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // ── Floating wireframe shapes ─────────────────────
    const shapeConfigs = [
      {
        geo:   new THREE.IcosahedronGeometry(1.2, 0),
        color: 0x00d4ff,
        pos:   [10,  3, -5]  as [number, number, number],
      },
      {
        geo:   new THREE.OctahedronGeometry(1.0, 0),
        color: 0x7b2fff,
        pos:   [15, -4, -8]  as [number, number, number],
      },
      {
        geo:   new THREE.TetrahedronGeometry(1.1, 0),
        color: 0xffc857,
        pos:   [-8,  5, -6]  as [number, number, number],
      },
      {
        geo:   new THREE.IcosahedronGeometry(0.8, 0),
        color: 0x00ffcc,
        pos:   [12,  8, -10] as [number, number, number],
      },
      {
        geo:   new THREE.OctahedronGeometry(0.7, 0),
        color: 0xff4d6d,
        pos:   [-6, -3, -4]  as [number, number, number],
      },
    ];

    const shapes = shapeConfigs.map(({ geo, color, pos }) => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        wireframe:   true,
        transparent: true,
        opacity:     0.32,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      );
      scene.add(mesh);
      return {
        mesh,
        rx:         (Math.random() - 0.5) * 0.009,
        ry:         (Math.random() - 0.5) * 0.011,
        rz:         (Math.random() - 0.5) * 0.007,
        floatPhase: Math.random() * Math.PI * 2,
        floatSpeed: Math.random() * 0.003 + 0.002,
      };
    });

    // ── Central orb ───────────────────────────────────
    const orb = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.5, 1),
      new THREE.MeshStandardMaterial({
        color:             0x00d4ff,
        emissive:          0x00d4ff,
        emissiveIntensity: 0.18,
        wireframe:         true,
        transparent:       true,
        opacity:           0.13,
      })
    );
    orb.position.set(8, 0, -2);
    scene.add(orb);

    // ── Lights ────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x112244, 0.9));

    const pointLight1 = new THREE.PointLight(0x00d4ff, 2.5, 40);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x7b2fff, 1.8, 30);
    pointLight2.position.set(-5, -3, 3);
    scene.add(pointLight2);

    // ── Mouse parallax ────────────────────────────────
    let targetX  = 0;
    let targetY  = 0;
    let currentX = 0;
    let currentY = 0;

    function onMouseMove(e: MouseEvent) {
      targetX = (e.clientX / window.innerWidth  - 0.5) *  0.4;
      targetY = (e.clientY / window.innerHeight - 0.5) *  0.3;
    }
    window.addEventListener("mousemove", onMouseMove);

    // ── Animation loop ────────────────────────────────
    let t = 0;
    let rafId: number;
    let destroyed = false;

    function animate() {
      if (destroyed) return;
      rafId = requestAnimationFrame(animate);
      t += 0.016;

      // Smooth camera parallax
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      camera.position.x =  currentX * 4;
      camera.position.y = -currentY * 3;

      // Rotate + float each shape
      shapes.forEach((s) => {
        s.mesh.rotation.x += s.rx;
        s.mesh.rotation.y += s.ry;
        s.mesh.rotation.z += s.rz;
        s.mesh.position.y +=
          Math.sin(t * s.floatSpeed + s.floatPhase) * 0.006;
      });

      // Spin orb
      orb.rotation.y += 0.003;
      orb.rotation.x += 0.002;

      // Orbit lights slowly
      pointLight1.position.x = Math.sin(t * 0.5) * 6 + 5;
      pointLight1.position.y = Math.cos(t * 0.4) * 4;

      renderer.render(scene, camera);
    }
    animate();

    // ── Cleanup ───────────────────────────────────────
    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMouseMove);

      // Dispose every geometry and material to free GPU memory
      shapeConfigs.forEach(({ geo }) => geo.dispose());
      shapes.forEach(({ mesh }) =>
        (mesh.material as THREE.Material).dispose()
      );
      starGeo.dispose();
      starMat.dispose();
      orb.geometry.dispose();
      (orb.material as THREE.Material).dispose();

      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top:      0,
        left:     0,
        width:    "100%",
        height:   "100%",
        display:  "block",
        zIndex:   0,
      }}
    />
  );
}