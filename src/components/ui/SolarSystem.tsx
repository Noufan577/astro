import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ── Canvas-based planet textures ──────────────────────────────── */
function createTexture(
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  size = 256,
): THREE.CanvasTexture {
  const c   = document.createElement("canvas");
  c.width   = c.height = size;
  draw(c.getContext("2d")!, size);
  return new THREE.CanvasTexture(c);
}

const TEXTURES = {
  mercury: createTexture((ctx, s) => {
    const g = ctx.createRadialGradient(s*0.45, s*0.38, 0, s/2, s/2, s/2);
    g.addColorStop(0,   "#d0cdc8");
    g.addColorStop(0.4, "#9e9b96");
    g.addColorStop(1,   "#6b6865");
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    // craters
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      const cr = 3 + Math.random() * 10;
      ctx.arc(Math.random()*s, Math.random()*s, cr, 0, Math.PI*2);
      ctx.fillStyle = `rgba(80,78,75,${0.3+Math.random()*0.3})`;
      ctx.fill();
    }
  }),

  venus: createTexture((ctx, s) => {
    const g = ctx.createRadialGradient(s*0.4, s*0.35, 0, s/2, s/2, s/2);
    g.addColorStop(0,   "#f5dea0");
    g.addColorStop(0.5, "#e8c56a");
    g.addColorStop(1,   "#c4953a");
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    // swirl bands
    for (let i = 0; i < 8; i++) {
      const y = (i / 8) * s;
      ctx.fillStyle = `rgba(200,160,60,${0.12+Math.random()*0.12})`;
      ctx.fillRect(0, y, s, s/10);
    }
  }),

  earth: createTexture((ctx, s) => {
    // Ocean
    ctx.fillStyle = "#1565c0"; ctx.fillRect(0, 0, s, s);
    // Deep ocean variation
    const og = ctx.createRadialGradient(s*0.6, s*0.4, 0, s/2, s/2, s/2);
    og.addColorStop(0,   "#1976d2");
    og.addColorStop(0.6, "#0d47a1");
    og.addColorStop(1,   "#01579b");
    ctx.fillStyle = og; ctx.fillRect(0, 0, s, s);
    // Americas
    ctx.fillStyle = "#2e7d32";
    ctx.beginPath(); ctx.ellipse(s*0.28, s*0.42, s*0.11, s*0.22, -0.3, 0, Math.PI*2); ctx.fill();
    // Europe/Africa
    ctx.beginPath(); ctx.ellipse(s*0.55, s*0.38, s*0.08, s*0.16, 0.2, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = "#795548";
    ctx.beginPath(); ctx.ellipse(s*0.56, s*0.58, s*0.07, s*0.16, 0.1, 0, Math.PI*2); ctx.fill();
    // Asia
    ctx.fillStyle = "#388e3c";
    ctx.beginPath(); ctx.ellipse(s*0.72, s*0.35, s*0.14, s*0.14, -0.2, 0, Math.PI*2); ctx.fill();
    // Polar ice caps
    ctx.fillStyle = "rgba(240,248,255,0.85)";
    ctx.fillRect(0, 0, s, s*0.06);
    ctx.fillRect(0, s*0.88, s, s*0.12);
    // Clouds
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.15+Math.random()*0.15})`;
      ctx.beginPath();
      ctx.ellipse(Math.random()*s, Math.random()*s, s*(0.06+Math.random()*0.1), s*0.025, Math.random()*Math.PI, 0, Math.PI*2);
      ctx.fill();
    }
  }),

  mars: createTexture((ctx, s) => {
    const g = ctx.createRadialGradient(s*0.42, s*0.38, 0, s/2, s/2, s/2);
    g.addColorStop(0,   "#e06030");
    g.addColorStop(0.5, "#c04820");
    g.addColorStop(1,   "#8b2800");
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    // Terrain variation
    for (let i = 0; i < 15; i++) {
      ctx.beginPath();
      ctx.arc(Math.random()*s, Math.random()*s, 8+Math.random()*20, 0, Math.PI*2);
      ctx.fillStyle = `rgba(${120+Math.floor(Math.random()*40)},${40+Math.floor(Math.random()*30)},${10+Math.floor(Math.random()*20)},0.35)`;
      ctx.fill();
    }
    // Polar cap
    ctx.fillStyle = "rgba(255,245,240,0.7)";
    ctx.beginPath(); ctx.ellipse(s/2, s*0.07, s*0.12, s*0.06, 0, 0, Math.PI*2); ctx.fill();
  }),

  jupiter: createTexture((ctx, s) => {
    // Base
    ctx.fillStyle = "#c88b3a"; ctx.fillRect(0, 0, s, s);
    // Horizontal bands
    const bands = [
      { y:0.05, h:0.06, c:"rgba(180,120,50,0.8)" },
      { y:0.12, h:0.04, c:"rgba(210,165,90,0.7)" },
      { y:0.18, h:0.08, c:"rgba(155,95,35,0.8)" },
      { y:0.28, h:0.05, c:"rgba(220,175,100,0.7)" },
      { y:0.35, h:0.10, c:"rgba(145,85,30,0.75)" },
      { y:0.47, h:0.06, c:"rgba(200,150,70,0.8)" },
      { y:0.55, h:0.08, c:"rgba(165,105,40,0.8)" },
      { y:0.65, h:0.05, c:"rgba(215,168,85,0.7)" },
      { y:0.72, h:0.09, c:"rgba(140,80,25,0.8)" },
      { y:0.83, h:0.06, c:"rgba(195,145,65,0.75)" },
    ];
    for (const b of bands) {
      ctx.fillStyle = b.c;
      ctx.fillRect(0, b.y*s, s, b.h*s);
    }
    // Great Red Spot
    ctx.fillStyle = "rgba(180,60,40,0.75)";
    ctx.beginPath(); ctx.ellipse(s*0.65, s*0.58, s*0.08, s*0.05, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = "rgba(220,100,70,0.5)";
    ctx.beginPath(); ctx.ellipse(s*0.65, s*0.58, s*0.05, s*0.03, 0, 0, Math.PI*2); ctx.fill();
  }),

  saturn: createTexture((ctx, s) => {
    const g = ctx.createRadialGradient(s*0.44,s*0.38,0, s/2,s/2,s/2);
    g.addColorStop(0,   "#f0dea0");
    g.addColorStop(0.5, "#d4b870");
    g.addColorStop(1,   "#a88840");
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    // Bands
    for (let i = 0; i < 12; i++) {
      const y = (i/12)*s;
      ctx.fillStyle = `rgba(160,120,50,${0.15+Math.random()*0.18})`;
      ctx.fillRect(0, y, s, s/14);
    }
  }),
};

/* ── Main Component ────────────────────────────────────────────── */
export default function SolarSystem() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current!;
    const W  = el.clientWidth  || 560;
    const H  = el.clientHeight || 520;

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(W, H);
    renderer.toneMapping      = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    el.appendChild(renderer.domElement);

    /* Scene / Camera */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, W / H, 1, 3000);
    camera.position.set(0, 180, 490);
    camera.lookAt(0, 0, 0);

    /* Lighting */
    const sunLight = new THREE.PointLight(0xfff5cc, 4.5, 1100, 1.2);
    scene.add(sunLight);
    // Fill light so dark sides aren't pitch black
    scene.add(new THREE.AmbientLight(0x112244, 0.7));
    // Rim light from behind
    const rimLight = new THREE.DirectionalLight(0x4466aa, 0.3);
    rimLight.position.set(-200, 100, -300);
    scene.add(rimLight);

    /* ── Sun ─────────────────────────────────────────────────── */
    const sunGroup = new THREE.Group();
    scene.add(sunGroup);

    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(30, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0xffe050 }),
    );
    sunGroup.add(sunCore);

    const coronaDefs = [
      { s: 1.18, c: 0xff9900, o: 0.28 },
      { s: 1.42, c: 0xff6600, o: 0.12 },
      { s: 1.75, c: 0xff3300, o: 0.055 },
      { s: 2.30, c: 0xcc1100, o: 0.025 },
    ];
    const coronas: THREE.Mesh[] = [];
    for (const { s, c, o } of coronaDefs) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(30 * s, 20, 20),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      sunGroup.add(m); coronas.push(m);
    }

    /* ── Planet definitions ──────────────────────────────────── */
    interface PlanetDef {
      name: string;
      r: number;        // visual radius
      orbit: number;    // orbital radius
      speed: number;    // rad per frame
      texture: THREE.CanvasTexture;
      tilt?: number;    // axial tilt radians
      rings?: { inner: number; outer: number; color: number; opacity: number };
      moons?: { r: number; orbit: number; speed: number }[];
      emissive?: number;
      atmosphere?: { color: number; opacity: number };
    }

    const PLANETS: PlanetDef[] = [
      {
        name: "Mercury", r: 6, orbit: 65, speed: 0.044,
        texture: TEXTURES.mercury, emissive: 0x0a0908,
      },
      {
        name: "Venus", r: 10, orbit: 100, speed: 0.034,
        texture: TEXTURES.venus, emissive: 0x150e00,
        atmosphere: { color: 0xffe08a, opacity: 0.22 },
      },
      {
        name: "Earth", r: 11, orbit: 142, speed: 0.028,
        texture: TEXTURES.earth, tilt: 0.41, emissive: 0x000a1a,
        atmosphere: { color: 0x6aafff, opacity: 0.18 },
        moons: [{ r: 3.2, orbit: 18, speed: 0.072 }],
      },
      {
        name: "Mars", r: 8, orbit: 192, speed: 0.022,
        texture: TEXTURES.mars, emissive: 0x180500,
        atmosphere: { color: 0xff9060, opacity: 0.10 },
      },
      {
        name: "Jupiter", r: 24, orbit: 272, speed: 0.011,
        texture: TEXTURES.jupiter, emissive: 0x0d0800,
      },
      {
        name: "Saturn", r: 19, orbit: 355, speed: 0.008,
        texture: TEXTURES.saturn, tilt: 0.47, emissive: 0x0e0a00,
        rings: { inner: 24, outer: 46, color: 0xd4b060, opacity: 0.72 },
      },
    ];

    interface PlanetObj {
      pivot: THREE.Object3D;
      mesh:  THREE.Mesh;
      speed: number;
      moons: { pivot: THREE.Object3D; speed: number }[];
    }
    const planetObjs: PlanetObj[] = [];

    for (const def of PLANETS) {
      /* Orbit path */
      const orbitMesh = new THREE.Mesh(
        new THREE.TorusGeometry(def.orbit, 0.35, 2, 180),
        new THREE.MeshBasicMaterial({
          color: 0x4466aa, transparent: true, opacity: 0.30,
          blending: THREE.AdditiveBlending, depthWrite: false,
        }),
      );
      orbitMesh.rotation.x = Math.PI / 2;
      scene.add(orbitMesh);

      /* Pivot */
      const pivot = new THREE.Object3D();
      pivot.rotation.y = Math.random() * Math.PI * 2;
      scene.add(pivot);

      /* Planet mesh */
      const mat = new THREE.MeshPhongMaterial({
        map:       def.texture,
        emissive:  new THREE.Color(def.emissive ?? 0),
        specular:  new THREE.Color(0x334455),
        shininess: 22,
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(def.r, 36, 36), mat);
      mesh.position.x = def.orbit;
      if (def.tilt) mesh.rotation.z = def.tilt;
      pivot.add(mesh);

      /* Atmosphere glow */
      if (def.atmosphere) {
        const atmo = new THREE.Mesh(
          new THREE.SphereGeometry(def.r * 1.12, 24, 24),
          new THREE.MeshBasicMaterial({
            color: def.atmosphere.color, transparent: true,
            opacity: def.atmosphere.opacity,
            blending: THREE.AdditiveBlending, depthWrite: false,
            side: THREE.FrontSide,
          }),
        );
        mesh.add(atmo);
      }

      /* Saturn rings */
      if (def.rings) {
        const ringGeo = new THREE.RingGeometry(def.rings.inner, def.rings.outer, 128);
        // Taper opacity across ring
        const ringMat = new THREE.MeshBasicMaterial({
          color: def.rings.color, side: THREE.DoubleSide,
          transparent: true, opacity: def.rings.opacity,
          blending: THREE.AdditiveBlending, depthWrite: false,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI * 0.40;
        mesh.add(ringMesh);

        // Second ring band for realism
        const ring2 = new THREE.Mesh(
          new THREE.RingGeometry(def.rings.inner * 0.9, def.rings.inner * 0.95, 128),
          new THREE.MeshBasicMaterial({ color: 0x998844, side: THREE.DoubleSide, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }),
        );
        ring2.rotation.x = Math.PI * 0.40;
        mesh.add(ring2);
      }

      /* Moons */
      const moonObjs: { pivot: THREE.Object3D; speed: number }[] = [];
      if (def.moons) {
        for (const md of def.moons) {
          const mPivot = new THREE.Object3D();
          mPivot.rotation.y = Math.random() * Math.PI * 2;
          mesh.add(mPivot);
          const mMesh = new THREE.Mesh(
            new THREE.SphereGeometry(md.r, 18, 18),
            new THREE.MeshPhongMaterial({ color: 0xc8c4be, emissive: 0x050504 }),
          );
          mMesh.position.x = md.orbit;
          mPivot.add(mMesh);
          moonObjs.push({ pivot: mPivot, speed: md.speed });
        }
      }

      planetObjs.push({ pivot, mesh, speed: def.speed, moons: moonObjs });
    }

    /* ── Asteroid belt ───────────────────────────────────────── */
    const beltCount = 600;
    const beltPos   = new Float32Array(beltCount * 3);
    for (let i = 0; i < beltCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 218 + (Math.random() - 0.5) * 30;
      beltPos[i*3]   = r * Math.cos(a);
      beltPos[i*3+1] = (Math.random() - 0.5) * 8;
      beltPos[i*3+2] = r * Math.sin(a);
    }
    const beltGeo = new THREE.BufferGeometry();
    beltGeo.setAttribute("position", new THREE.BufferAttribute(beltPos, 3));
    scene.add(new THREE.Points(beltGeo, new THREE.PointsMaterial({
      color: 0x8899aa, size: 1.4, transparent: true, opacity: 0.50,
      blending: THREE.AdditiveBlending, depthWrite: false,
    })));

    /* ── Mouse parallax ──────────────────────────────────────── */
    let targetX = 0.32, targetY = 0, curX = 0.32, curY = 0;
    const onMouse = (e: MouseEvent) => {
      targetX = -((e.clientY / window.innerHeight) - 0.5) * 0.50 + 0.32;
      targetY =  ((e.clientX / window.innerWidth)  - 0.5) * 0.60;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    /* ── Resize ──────────────────────────────────────────────── */
    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nW = el.clientWidth, nH = el.clientHeight;
        renderer.setSize(nW, nH);
        camera.aspect = nW / nH;
        camera.updateProjectionMatrix();
      }, 100);
    });
    ro.observe(el);

    /* ── Animation ───────────────────────────────────────────── */
    let animId: number;
    let t = 0;
    let paused = false;
    document.addEventListener("visibilitychange", () => {
      paused = document.hidden;
      if (!paused) animId = requestAnimationFrame(frame);
    });

    function frame() {
      if (paused) return;
      animId = requestAnimationFrame(frame);
      t++;

      // Mouse follow
      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;
      scene.rotation.x = curX;
      scene.rotation.y = curY;

      // Sun
      sunCore.rotation.y += 0.003;
      const pulse = 1 + 0.03 * Math.sin(t * 0.035);
      sunGroup.scale.setScalar(pulse);
      coronas.forEach((c, i) =>
        c.scale.setScalar(1 + (0.05 + i * 0.02) * Math.sin(t * (0.028 + i * 0.007))));

      // Planets
      for (const p of planetObjs) {
        p.pivot.rotation.y += p.speed;
        p.mesh.rotation.y  += 0.010;
        for (const m of p.moons) m.pivot.rotation.y += m.speed;
      }

      renderer.render(scene, camera);
    }
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      ro.disconnect();
      scene.traverse(obj => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m: THREE.Material) => {
            if ("map" in m && (m as THREE.MeshPhongMaterial).map) (m as THREE.MeshPhongMaterial).map!.dispose();
            m.dispose();
          });
        }
      });
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height: "100%", minHeight: 500 }}
    />
  );
}
