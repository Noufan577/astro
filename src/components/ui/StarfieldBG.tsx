import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * SpaceBackground — Full Three.js WebGL immersive space scene.
 *
 * Features:
 *  • 3 depth layers of stars (far/mid/near) for true 3D parallax
 *  • Colored nebula point clouds (violet, cyan, gold)
 *  • Camera continuously drifts forward (warp-travel illusion)
 *  • Scroll → camera rises through space (Y parallax)
 *  • Mouse → scene subtly rotates (X/Y parallax)
 *  • Star sizes attenuate with depth for real perspective
 *  • GPU-accelerated via WebGL PointsMaterial — zero canvas arc() overhead
 */
export default function SpaceBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current!;

    /* ── Renderer ─────────────────────────────────────────────── */
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    /* ── Scene + Camera ───────────────────────────────────────── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 1, 4000);
    camera.position.set(0, 0, 900);

    /* ── Helper: create a point cloud ────────────────────────────
     *  spread: half-size of the cube the stars fill
     *  count:  number of points
     *  color:  hex colour
     *  size:   world-space point size
     *  opacity: base opacity
     */
    function makeCloud(
      count: number, spread: number,
      color: number, size: number, opacity: number,
      ySpread = 1,
    ) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3]     = (Math.random() - 0.5) * spread * 2;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 2 * ySpread;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 2;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color, size, sizeAttenuation: true,
        transparent: true, opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      return new THREE.Points(geo, mat);
    }

    /* ── Star layers ─────────────────────────────────────────── */
    // Far layer — tiny white/blue stars, dense
    const farStars  = makeCloud(8000, 1800, 0xddeeff, 1.2, 0.70);
    // Mid layer — medium blue/cyan stars
    const midStars  = makeCloud(3500, 1200, 0x88ccff, 2.2, 0.75);
    // Near layer — bigger bright stars, few — they scroll fastest giving depth
    const nearStars = makeCloud(800,  700,  0x00e5ff, 3.5, 0.80);

    /* ── Nebula clouds ───────────────────────────────────────── */
    // Violet nebula cloud (spread flat on XY plane)
    const nebulaViolet = makeCloud(2200, 900, 0x7c3aed, 2.8, 0.18, 0.4);
    // Cyan accent nebula
    const nebulaCyan   = makeCloud(1200, 700, 0x00f5ff, 2.2, 0.12, 0.3);
    // Gold accent
    const nebulaGold   = makeCloud(600,  500, 0xffb700, 2.0, 0.10, 0.25);

    scene.add(farStars, midStars, nearStars, nebulaViolet, nebulaCyan, nebulaGold);

    /* ── Scroll & Mouse state ─────────────────────────────────── */
    let scrollY = 0;
    let targetMX = 0, targetMY = 0;
    let currentMX = 0, currentMY = 0;

    const onScroll = () => { scrollY = window.scrollY; };
    const onMouse  = (e: MouseEvent) => {
      targetMX = (e.clientX / window.innerWidth  - 0.5) * 2;
      targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("scroll",    onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse,  { passive: true });

    /* ── Resize ───────────────────────────────────────────────── */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    /* ── Animation loop ───────────────────────────────────────── */
    let animId: number;
    let t = 0;

    // Page Visibility API — pause when tab hidden
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(animId);
      else animId = requestAnimationFrame(animate);
    };
    document.addEventListener("visibilitychange", onVisibility);

    function animate() {
      animId = requestAnimationFrame(animate);
      t += 0.005;

      /* Smooth mouse follow */
      currentMX += (targetMX - currentMX) * 0.025;
      currentMY += (targetMY - currentMY) * 0.025;

      /* Camera: drift forward continuously (warp illusion) */
      camera.position.z = 900 - (t * 18) % 1800;

      /* Camera: rise with scroll (parallax Y) */
      const targetCamY = -scrollY * 0.25;
      camera.position.y += (targetCamY - camera.position.y) * 0.08;

      /* Scene: rotate gently with mouse (parallax X/Y) */
      scene.rotation.y += (currentMX * 0.06 - scene.rotation.y) * 0.04;
      scene.rotation.x += (-currentMY * 0.04 - scene.rotation.x) * 0.04;

      /* Nebula clouds: slow independent rotation for life */
      nebulaViolet.rotation.z += 0.00008;
      nebulaCyan.rotation.z   -= 0.00006;
      nebulaGold.rotation.y   += 0.00005;

      /* Star twinkle: modulate opacity with sin waves */
      (farStars.material  as THREE.PointsMaterial).opacity = 0.60 + 0.10 * Math.sin(t * 1.3);
      (midStars.material  as THREE.PointsMaterial).opacity = 0.65 + 0.10 * Math.sin(t * 1.7 + 1.2);
      (nearStars.material as THREE.PointsMaterial).opacity = 0.70 + 0.10 * Math.sin(t * 2.1 + 2.4);

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll",    onScroll);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize",    onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      // Dispose GPU resources
      scene.traverse(obj => {
        if (obj instanceof THREE.Points) {
          obj.geometry.dispose();
          (obj.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed", inset: 0,
        zIndex: 0, pointerEvents: "none",
        overflow: "hidden",
      }}
    />
  );
}
