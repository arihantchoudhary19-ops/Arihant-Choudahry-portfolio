import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  theme: 'dark' | 'light';
}

export function HeroCanvas({ theme }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const materialsRef = useRef<{
    particleMat: THREE.PointsMaterial;
    icoMat: THREE.MeshBasicMaterial;
  } | null>(null);

  // Sync material colors when theme toggles without rebuilding the WebGL scene
  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;
    if (theme === 'dark') {
      mats.particleMat.color.setHex(0x10b981);
      mats.particleMat.opacity = 0.72;
      mats.icoMat.color.setHex(0x06b6d4);
      mats.icoMat.opacity = 0.22;
    } else {
      mats.particleMat.color.setHex(0x059669);
      mats.particleMat.opacity = 0.45;
      mats.icoMat.color.setHex(0x0891b2);
      mats.icoMat.opacity = 0.16;
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        60,
        canvas.clientWidth / Math.max(1, canvas.clientHeight),
        0.1,
        1000
      );
      camera.position.z = 5;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      // Particle field
      const count = 420;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 14;
        positions[i + 1] = (Math.random() - 0.5) * 9;
        positions[i + 2] = (Math.random() - 0.5) * 8;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );

      const particleMat = new THREE.PointsMaterial({
        color: theme === 'dark' ? 0x10b981 : 0x059669,
        size: 0.048,
        transparent: true,
        opacity: theme === 'dark' ? 0.72 : 0.45,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Wireframe icosahedron
      const icoGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const icoMat = new THREE.MeshBasicMaterial({
        color: theme === 'dark' ? 0x06b6d4 : 0x0891b2,
        wireframe: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.22 : 0.16,
      });

      const icoMesh = new THREE.Mesh(icoGeo, icoMat);
      icoMesh.position.set(2.3, 0.2, -0.5);
      scene.add(icoMesh);

      materialsRef.current = { particleMat, icoMat };

      let mouseX = 0;
      let mouseY = 0;
      const handlePointerMove = (e: PointerEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleResize = () => {
        if (!renderer) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      window.addEventListener('resize', handleResize);

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        const animate = () => {
          rafId = requestAnimationFrame(animate);
          particles.rotation.y += 0.0009;
          particles.rotation.x += (mouseY * 0.08 - particles.rotation.x) * 0.03;
          particles.rotation.y += (mouseX * 0.12 - particles.rotation.y) * 0.02;
          icoMesh.rotation.x += 0.0028;
          icoMesh.rotation.y += 0.0038;
          renderer?.render(scene, camera);
        };
        animate();
      }

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        particleGeo.dispose();
        particleMat.dispose();
        icoGeo.dispose();
        icoMat.dispose();
        renderer?.dispose();
        materialsRef.current = null;
      };
    } catch {
      // Gracefully fall back to the CSS radial vignette when WebGL is unavailable
      return undefined;
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
