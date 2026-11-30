import { useEffect, useRef } from 'react';
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, EdgesGeometry, LineSegments,
  LineBasicMaterial, MeshStandardMaterial, MeshBasicMaterial, PlaneGeometry, CanvasTexture, SRGBColorSpace,
  HemisphereLight, DirectionalLight, SphereGeometry, InstancedMesh, Object3D, Raycaster, Vector2, Color,
  CylinderGeometry, AdditiveBlending,
} from 'three';
import { LAYERS } from '../../data/stack';

/*
 * The hero's 3D viewport: my stack drawn as five glass slabs, top to bottom
 * the way a request travels (Interface → Services → Data → AI → Ops).
 * Yellow packets fall through the layers. Drag or move the pointer to turn it,
 * hover a slab to lift it, and scroll to pull the layers apart.
 *
 * Plain three.js (no React renderer) and loaded lazily, so the first paint never waits for it.
 * Renders only while on screen; with reduced motion it draws a still frame and redraws on hover.
 */

const W = 4.4; // slab width
const H = 0.3; // slab thickness
const COLORS = ['#1d6b4f', '#17583f', '#124a36', '#0e3b2e', '#0a2c22'];
const MINT = '#7cf0c0';
const MARKER = '#f2c230';

function labelTexture(layer, index) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = COLORS[index];
  g.fillRect(0, 0, 1024, 1024);
  // fine grid, like the rest of the site
  g.strokeStyle = 'rgba(124, 240, 192, 0.10)';
  g.lineWidth = 2;
  for (let i = 0; i <= 1024; i += 64) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 1024); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(1024, i); g.stroke();
  }
  g.fillStyle = MARKER;
  g.font = '800 46px "Archivo Variable", Archivo, system-ui, sans-serif';
  g.fillText(String(index + 1).padStart(2, '0'), 72, 128);
  g.fillStyle = '#ffffff';
  g.font = '900 150px "Archivo Variable", Archivo, system-ui, sans-serif';
  g.fillText(layer.name, 72, 280);
  g.fillStyle = 'rgba(255,255,255,0.7)';
  g.font = '500 44px "Geist Variable", Geist, system-ui, sans-serif';
  g.fillText(layer.does, 72, 360);
  // tool chips
  g.font = '600 50px "Geist Variable", Geist, system-ui, sans-serif';
  let x = 72;
  let y = 500;
  for (const t of layer.tools) {
    const w = g.measureText(t.name).width + 56;
    if (x + w > 960) { x = 72; y += 110; }
    g.strokeStyle = 'rgba(124, 240, 192, 0.55)';
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(x, y - 60, w, 86, 14);
    g.stroke();
    g.fillStyle = '#e8fff5';
    g.fillText(t.name, x + 28, y);
    x += w + 20;
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function sideTexture(layer, index) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = COLORS[index];
  g.fillRect(0, 0, 1024, 64);
  g.fillStyle = MARKER;
  g.fillRect(0, 0, 10, 64);
  g.font = '700 34px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace';
  g.fillStyle = MARKER;
  g.fillText(String(index + 1).padStart(2, '0'), 34, 44);
  g.fillStyle = '#ffffff';
  g.font = '800 38px "Archivo Variable", Archivo, system-ui, sans-serif';
  g.fillText(layer.name.toUpperCase(), 100, 45);
  g.fillStyle = 'rgba(232,255,245,0.62)';
  g.font = '500 30px "Geist Variable", Geist, system-ui, sans-serif';
  g.fillText(layer.tools.map((t) => t.name).join('  ·  '), 360, 44);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  r.addColorStop(0, 'rgba(0,0,0,0.55)');
  r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

export default function StackScene({ onHover, onReady, onFail, api }) {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      onFail?.();
      return undefined;
    }
    // No GPU (software rendering): draw still frames only, so the page stays responsive
    try {
      const gl = renderer.getContext();
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
      if (/swiftshader|llvmpipe|software|basic render/i.test(name)) reduced = true;
    } catch { /* keep going */ }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, reduced ? 1 : 1.75));
    renderer.outputColorSpace = SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'pan-y';

    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(10, 10.5, 10);
    camera.lookAt(0, -0.2, 0);

    scene.add(new HemisphereLight('#e9fff6', '#0b1a14', 1.6));
    const sun = new DirectionalLight('#ffffff', 2.2);
    sun.position.set(6, 10, 3);
    scene.add(sun);

    const rig = new Group();
    scene.add(rig);

    // Shadow under the stack
    const shadow = new Mesh(new PlaneGeometry(9, 9), new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.6;
    rig.add(shadow);

    // Slabs
    const slabGeo = new BoxGeometry(W, H, W);
    const edgeGeo = new EdgesGeometry(slabGeo);
    const slabs = LAYERS.map((layer, i) => {
      const side = new MeshStandardMaterial({ color: COLORS[i], roughness: 0.35, metalness: 0.15 });
      const front = new MeshStandardMaterial({ map: sideTexture(layer, i), roughness: 0.4, metalness: 0.1 });
      const top = new MeshStandardMaterial({ map: labelTexture(layer, i), roughness: 0.5, metalness: 0.05, transparent: true, opacity: 0.97 });
      // box faces: +x, -x, +y (top), -y, +z, -z
      const mesh = new Mesh(slabGeo, [front, side, top, side, front, side]);
      const edges = new LineSegments(edgeGeo, new LineBasicMaterial({ color: MINT, transparent: true, opacity: 0.75 }));
      mesh.add(edges);
      mesh.userData = { i, layer, lift: 0, edges };
      rig.add(mesh);
      return mesh;
    });

    // Corner pillars: the "bus" the requests travel along
    const pillarMat = new MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.35 });
    const pillarGeo = new CylinderGeometry(0.02, 0.02, 5.4, 6);
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const p = new Mesh(pillarGeo, pillarMat);
      p.position.set((x * W) / 2, 0, (z * W) / 2);
      rig.add(p);
    }

    // Packets: requests falling through the layers
    const COUNT = 18;
    const packets = new InstancedMesh(
      new SphereGeometry(0.11, 14, 14),
      new MeshBasicMaterial({ color: MARKER, transparent: true, opacity: 0.95, blending: AdditiveBlending, depthWrite: false }),
      COUNT,
    );
    const seeds = Array.from({ length: COUNT }, (_, k) => ({
      x: (Math.random() - 0.5) * (W - 1),
      z: (Math.random() - 0.5) * (W - 1),
      t: k / COUNT,
      speed: 0.08 + Math.random() * 0.06,
    }));
    rig.add(packets);
    const halos = new InstancedMesh(
      new SphereGeometry(0.28, 14, 14),
      new MeshBasicMaterial({ color: MARKER, transparent: true, opacity: 0.18, blending: AdditiveBlending, depthWrite: false }),
      COUNT,
    );
    rig.add(halos);
    const dummy = new Object3D();

    // State
    let gap = reduced ? 1.0 : 2.4; // starts pulled apart, then settles into a stack
    let gapTarget = 1.0;
    let rotY = -0.25;
    let rotX = 0;
    let wantY = -0.25;
    let wantX = 0;
    let hovered = -1;
    let pinned = -1; // set from the layer list outside the canvas
    let dragging = null;
    const ray = new Raycaster();
    const ndc = new Vector2();
    const mint = new Color(MINT);
    const marker = new Color(MARKER);

    const layout = () => {
      const n = slabs.length;
      slabs.forEach((s, i) => {
        // a highlighted slab slides out toward the viewer, like a drawer
        s.position.y = ((n - 1) / 2 - i) * gap + s.userData.lift * 0.25;
        s.position.x = s.userData.lift * 1.6;
        s.position.z = s.userData.lift * 1.6;
      });
      shadow.position.y = -((n - 1) / 2) * gap - 0.9;
    };

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // keep the stack fully in frame on narrow and tall boxes
      camera.zoom = Math.min(1.12, (width / height) * 1.05);
      camera.updateProjectionMatrix();
    };

    const draw = () => renderer.render(scene, camera);

    // Pointer: lean toward it, drag to turn, hover to lift a slab
    const setNdc = (e) => {
      const r = el.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    };
    const pick = () => {
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(slabs, false)[0];
      const i = hit ? hit.object.userData.i : -1;
      if (i !== hovered) {
        hovered = i;
        el.style.cursor = i >= 0 ? 'pointer' : 'grab';
        onHover?.(i);
        if (reduced) { slabs.forEach((s, k) => { s.userData.lift = k === i ? 0.3 : 0; }); layout(); draw(); }
      }
    };
    const onMove = (e) => {
      setNdc(e);
      if (dragging) {
        wantY = dragging.y + (e.clientX - dragging.x) * 0.008;
        wantX = Math.max(-0.35, Math.min(0.35, dragging.rx + (e.clientY - dragging.cy) * 0.004));
      } else if (!reduced) {
        wantX = ndc.y * -0.12;
        wantY = -0.25 + ndc.x * 0.35;
      }
      pick();
    };
    const onDown = (e) => {
      dragging = { x: e.clientX, cy: e.clientY, y: wantY, rx: wantX };
      el.setPointerCapture?.(e.pointerId);
    };
    const onUp = () => { dragging = null; };
    const onLeave = () => {
      hovered = -1;
      onHover?.(-1);
      if (!dragging) { wantX = 0; wantY = -0.25; }
      if (reduced) { slabs.forEach((s) => { s.userData.lift = 0; }); layout(); draw(); }
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('pointerleave', onLeave);

    // Scroll: pull the layers apart as the hero leaves the screen
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / (r.height || 1)));
      gapTarget = 1.0 + p * 1.0;
      if (reduced) { gap = gapTarget; layout(); draw(); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Loop, only while visible
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      gap += (gapTarget - gap) * Math.min(1, dt * 3.2);
      rotY += (wantY - rotY) * Math.min(1, dt * 4);
      rotX += (wantX - rotX) * Math.min(1, dt * 4);
      if (!dragging && hovered < 0) wantY += dt * 0.05; // slow idle turn
      rig.rotation.set(rotX, rotY, 0);

      slabs.forEach((s, i) => {
        const on = i === hovered || (hovered < 0 && i === pinned);
        const target = on ? 0.55 : 0;
        s.userData.lift += (target - s.userData.lift) * Math.min(1, dt * 8);
        s.userData.edges.material.color.copy(on ? marker : mint);
        s.userData.edges.material.opacity = on ? 1 : 0.75;
      });
      layout();

      const n = slabs.length;
      const topY = ((n - 1) / 2) * gap + 1.4;
      const botY = -((n - 1) / 2) * gap - 0.6;
      seeds.forEach((s, k) => {
        s.t += dt * s.speed;
        if (s.t > 1) {
          s.t = 0;
          s.x = (Math.random() - 0.5) * (W - 1);
          s.z = (Math.random() - 0.5) * (W - 1);
        }
        dummy.position.set(s.x, topY + (botY - topY) * s.t, s.z);
        const fade = Math.sin(Math.PI * s.t);
        dummy.scale.setScalar(0.4 + fade);
        dummy.updateMatrix();
        packets.setMatrixAt(k, dummy.matrix);
        halos.setMatrixAt(k, dummy.matrix);
      });
      packets.instanceMatrix.needsUpdate = true;
      halos.instanceMatrix.needsUpdate = true;
      draw();
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(el);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    const ro = new ResizeObserver(() => { resize(); if (reduced || !raf) { layout(); draw(); } });
    ro.observe(el);

    if (api) {
      api.current = {
        highlight(i) {
          pinned = i;
          if (reduced) { slabs.forEach((s, k) => { s.userData.lift = k === i ? 0.5 : 0; }); layout(); draw(); }
        },
      };
    }

    resize();
    layout();
    // Wait for the display font so the slab labels use it
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      slabs.forEach((s, i) => {
        const top = s.material[2];
        top.map.dispose();
        top.map = labelTexture(s.userData.layer, i);
        top.needsUpdate = true;
        const front = s.material[0];
        front.map.dispose();
        front.map = sideTexture(s.userData.layer, i);
        front.needsUpdate = true;
      });
      draw();
    });
    draw();
    start();
    onReady?.();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerleave', onLeave);
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { m.map?.dispose?.(); m.dispose?.(); });
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onHover, onReady, onFail]);

  return <div ref={host} className="absolute inset-0 cursor-grab" aria-hidden="true" />;
}
