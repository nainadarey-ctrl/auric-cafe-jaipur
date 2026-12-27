"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Tasteful metallic antique-gold 3D emblem + floating champagne particles
 * rendered directly with Three.js (zero React 19 peer dependency conflicts).
 * Automatically falls back on reduced-motion or WebGL failure.
 */
export default function HeroEmblemScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallMobile = window.innerWidth < 640;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSmallMobile,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, isSmallMobile ? 9.2 : 7.4);

    // Subtle warm metallic lighting rig
    const ambient = new THREE.AmbientLight(0x1f1912, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe5c991, 2.8);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc6a15b, 2.0);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const warmPoint = new THREE.PointLight(0xffdfa0, 3.2, 18);
    warmPoint.position.set(0, 1.5, 4);
    scene.add(warmPoint);

    // Shared antique gold material
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#C6A15B"),
      metalness: 0.92,
      roughness: 0.24,
      emissive: new THREE.Color("#2a1e0b"),
      emissiveIntensity: 0.3,
    });

    const champagneWireMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#E5C991"),
      metalness: 0.95,
      roughness: 0.18,
    });

    // Build sculpted floating emblem group
    const emblemGroup = new THREE.Group();
    emblemGroup.position.set(0, 0.15, 0);
    scene.add(emblemGroup);

    // Outer architectural diamond ring (rotated square torus)
    const diamondGeo = new THREE.TorusGeometry(1.75, 0.032, 16, 4);
    const diamondMesh = new THREE.Mesh(diamondGeo, goldMaterial);
    diamondMesh.rotation.z = Math.PI / 4;
    emblemGroup.add(diamondMesh);

    // Delicate inner orbital halo ring
    const haloGeo = new THREE.TorusGeometry(2.15, 0.012, 12, 96);
    const haloMesh = new THREE.Mesh(haloGeo, champagneWireMat);
    haloMesh.rotation.x = Math.PI / 2.6;
    haloMesh.rotation.y = Math.PI / 9;
    emblemGroup.add(haloMesh);

    // Second tilted slim ring
    const haloGeo2 = new THREE.TorusGeometry(1.38, 0.011, 12, 72);
    const haloMesh2 = new THREE.Mesh(haloGeo2, goldMaterial);
    haloMesh2.rotation.x = -Math.PI / 3.2;
    haloMesh2.rotation.z = Math.PI / 6;
    emblemGroup.add(haloMesh2);

    // Stylized floating "A" apex geometry (clean metallic bars)
    const barGeo = new THREE.CylinderGeometry(0.028, 0.028, 1.48, 12);
    const leftLeg = new THREE.Mesh(barGeo, champagneWireMat);
    leftLeg.position.set(-0.27, -0.02, 0);
    leftLeg.rotation.z = -0.35;
    emblemGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(barGeo, champagneWireMat);
    rightLeg.position.set(0.27, -0.02, 0);
    rightLeg.rotation.z = 0.35;
    emblemGroup.add(rightLeg);

    const crossBarGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.62, 12);
    const crossBar = new THREE.Mesh(crossBarGeo, goldMaterial);
    crossBar.rotation.z = Math.PI / 2;
    crossBar.position.set(0, -0.22, 0);
    emblemGroup.add(crossBar);

    // Center hovering facet octahedron (golden jewel)
    const jewelGeo = new THREE.OctahedronGeometry(0.11, 0);
    const jewel = new THREE.Mesh(jewelGeo, champagneWireMat);
    jewel.position.set(0, 0.92, 0);
    emblemGroup.add(jewel);

    // Floating champagne gold dust motes
    const particleCount = isSmallMobile ? 55 : 130;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particlesMat = new THREE.PointsMaterial({
      color: 0xe5c991,
      size: isSmallMobile ? 0.045 : 0.038,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Pointer tracking
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Resize handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Pause animation when hero scrolled out of view
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      // Smooth idle sway + pointer tracking
      emblemGroup.rotation.y += (targetX + Math.sin(t * 0.38) * 0.28 - emblemGroup.rotation.y) * 0.04;
      emblemGroup.rotation.x += (targetY + Math.cos(t * 0.32) * 0.12 - emblemGroup.rotation.x) * 0.04;
      emblemGroup.position.y = 0.15 + Math.sin(t * 0.85) * 0.12;

      haloMesh.rotation.z = t * 0.14;
      haloMesh2.rotation.y = -t * 0.18;
      jewel.rotation.y = t * 0.9;
      jewel.rotation.x = t * 0.45;

      particles.rotation.y = t * 0.025;
      particles.position.y = Math.sin(t * 0.2) * 0.25;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);

      // Proper Three.js resource disposal
      diamondGeo.dispose();
      haloGeo.dispose();
      haloGeo2.dispose();
      barGeo.dispose();
      crossBarGeo.dispose();
      jewelGeo.dispose();
      particlesGeo.dispose();
      goldMaterial.dispose();
      champagneWireMat.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
        aria-hidden="true"
      >
        <div className="h-72 w-72 rotate-45 border border-gold/50 md:h-96 md:w-96" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      aria-hidden="true"
    />
  );
}
