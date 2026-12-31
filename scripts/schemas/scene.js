// Voiture en vue transparente, dessinée en 3D (three.js). C'est un schéma :
// la place des organes est juste, leur forme est simplifiée. Tout ce qui est
// listé dans `o.rouge` est peint en rouge : ce qui change face à la version de base.
/* global THREE */
window.dessiner = function (cv, W, H, f, o) {
  const T = THREE, ROUGE = 0xc4261d;
  const r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(2); r.setSize(W, H, false);
  const s = new T.Scene(), cam = new T.PerspectiveCamera(f.angle ?? 20, W / H, 0.1, 60);
  cam.position.set(...f.camera); cam.lookAt(...f.vise);
  s.add(new T.HemisphereLight(0xffffff, 0xb8b8b4, 1.5));
  for (const [i, p] of [[2.4, [-3, 7, 4]], [1.1, [5, 4, 6]]]) { const d = new T.DirectionalLight(0xffffff, i); d.position.set(...p); s.add(d); }
  const g = new T.Group(); s.add(g);
  const mat = (c, m = 0.35, ro = 0.45) => new T.MeshStandardMaterial({ color: c, metalness: m, roughness: ro });
  const rouge = mat(ROUGE, 0.15, 0.4), metal = mat(0xa9acb0), sombre = mat(0x3f4146, 0.3, 0.6), clair = mat(0xd3d4d6, 0.2, 0.5), pneu = mat(0x1b1c1e, 0, 0.9);
  const m = (cle, base) => (o.rouge.includes(cle) ? rouge : base);
  const add = (geo, ma, x, y, z, rx = 0, ry = 0, rz = 0) => { const k = new T.Mesh(geo, ma); k.position.set(x, y, z); k.rotation.set(rx, ry, rz); g.add(k); return k; };
  const cyl = (a, b, R, ma) => { const A = new T.Vector3(...a), D = new T.Vector3(...b).sub(A); const k = new T.Mesh(new T.CylinderGeometry(R, R, D.length(), 24), ma); k.position.copy(A).addScaledVector(D, 0.5); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), D.normalize()); g.add(k); };
  const tube = (pts, R, ma) => g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 60, R, 10), ma));
  const box = (w, h, l, ma, x, y, z, q = 0.03) => {
    const S = new T.Shape(), a = w / 2, b = h / 2; q = Math.min(q, a * 0.9, b * 0.9);
    S.moveTo(-a + q, -b); S.lineTo(a - q, -b); S.quadraticCurveTo(a, -b, a, -b + q); S.lineTo(a, b - q); S.quadraticCurveTo(a, b, a - q, b); S.lineTo(-a + q, b); S.quadraticCurveTo(-a, b, -a, b - q); S.lineTo(-a, -b + q); S.quadraticCurveTo(-a, -b, -a + q, -b);
    const e = new T.ExtrudeGeometry(S, { depth: l - 0.02, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 3 }); e.translate(0, 0, -(l - 0.02) / 2); return add(e, ma, x, y, z);
  };
  const XF = -f.empattement / 2 + f.decale, XR = f.empattement / 2 + f.decale, R = o.rayon ?? f.rayon, V = f.voie / 2;

  // roues : pneu, jante, disque de frein, étrier
  const roue = (x, z, l, disque, av) => {
    const c = Math.sign(z), J = R * o.jante, pr = [[J, -l / 2], [R - 0.02, -l / 2], [R, -l / 2 + 0.03], [R, l / 2 - 0.03], [R - 0.02, l / 2], [J, l / 2]].map(([a, b]) => new T.Vector2(a, b));
    add(new T.LatheGeometry(pr, 64), m("pneus", pneu), x, R, z, Math.PI / 2);
    const cote = new T.MeshStandardMaterial({ color: 0xb9bbbe, side: 2, metalness: 0.4, roughness: 0.4 });
    add(new T.CylinderGeometry(J, J, l * 0.9, 56, 1, true), cote, x, R, z, Math.PI / 2);
    for (let i = 0; i < 5; i++) for (const e of [-0.13, 0.13]) { const a = (i * Math.PI * 2) / 5 + 0.3 + e, k = new T.Mesh(new T.BoxGeometry(J * 0.86, 0.026, 0.03), m("jantes", clair)); k.position.set(x + Math.cos(a) * J * 0.54, R + Math.sin(a) * J * 0.54, z + c * l * 0.36); k.rotation.z = a; g.add(k); }
    add(new T.CylinderGeometry(0.05, 0.05, 0.05, 24), m("jantes", clair), x, R, z + c * l * 0.36, Math.PI / 2);
    add(new T.TorusGeometry(J * 0.98, 0.011, 10, 60), m("jantes", clair), x, R, z + c * l * 0.44);
    // freins à tambour (356 A et B) : un cylindre fermé, à ailettes, sans étrier
    if (o.tambours) { for (const [r, e, d] of [[1, 0.075, 0], [1.06, 0.012, -0.024], [1.06, 0.012, 0], [1.06, 0.012, 0.024]]) add(new T.CylinderGeometry((disque / 2000) * r, (disque / 2000) * r, e, 48), m("freins", metal), x, R, z - c * (l * 0.02 + d), Math.PI / 2); return; }
    add(new T.CylinderGeometry(disque / 2000, disque / 2000, 0.035, 48), m("freins", metal), x, R, z - c * l * 0.02, Math.PI / 2);
    const et = add(new T.TorusGeometry((disque / 2000) * 0.86, 0.036, 10, 20, av ? 1.15 : 0.8), m("freins", sombre), x, R, z + c * l * 0.02); et.rotation.z = av ? -0.55 : Math.PI - 0.4;
  };
  for (const z of [V, -V]) { roue(XF, z, o.pneus[0], o.disques[0], true); roue(XR, z, o.pneus[1], o.disques[1], false); }

  // moteur à plat : derrière l'essieu arrière (911) ou devant (Boxster, Cayman)
  const central = f.moteur === "central", devant = f.moteur === "avant", mx = devant ? XF - 0.02 : central ? XR - Math.max(0.5, (o.cylindres ?? 6) * 0.04 + 0.26) : XR + 0.44, hs = f.assise ?? 0;
  const orange = mat(0xd8792a, 0.1, 0.5);

  // structure
  const b = 0.62;
  for (const c of [1, -1]) { box(f.empattement - 0.75, 0.13, 0.1, clair, f.decale, 0.26, c * (b + 0.08)); tube([[XF + 0.32, 0.27, c * 0.6], [XF, 0.44, c * 0.42], [XF - 0.55, 0.42, c * 0.42]], 0.032, clair); tube([[XR - 0.32, 0.27, c * 0.6], [XR, 0.46, c * 0.42], [XR + 0.55, 0.44, c * 0.42]], 0.032, clair); }
  cyl([XF - 0.55, 0.42, -0.5], [XF - 0.55, 0.42, 0.5], 0.035, clair); cyl([XR + 0.55, 0.44, -0.5], [XR + 0.55, 0.44, 0.5], 0.035, clair);

  if (f.moteur === "avant") moteurAvantEnV(); else if (f.moteur) boxer(); else electrique();

  // suspension : bras, ressort en acier ou soufflet pneumatique, direction
  for (const [x, av] of [[XF, true], [XR, false]]) for (const c of [1, -1]) {
    for (const d of [-0.17, 0.17]) { cyl([x + d, 0.23, c * 0.4], [x, 0.22, c * (V - 0.1)], 0.016, sombre); cyl([x + d * 0.8, 0.5, c * 0.45], [x, 0.5, c * (V - 0.13)], 0.013, sombre); }
    const zb = c * 0.55, x0 = x + (av ? 0.02 : 0.1), am = m("suspension", metal);
    cyl([x0, 0.26, zb], [x0, 0.76, zb], 0.024, am);
    if (o.pneumatique) { add(new T.CylinderGeometry(0.075, 0.066, 0.2, 28), m("suspension", sombre), x0, 0.62, zb); for (const y of [0.55, 0.62, 0.69]) add(new T.TorusGeometry(0.074, 0.011, 8, 32), m("suspension", metal), x0, y, zb, Math.PI / 2); }
    // barres de torsion des 911 anciennes : en long à l'avant, en travers à l'arrière. "travers" = 356, "avant" = 914 (ressorts à l'arrière)
    else if (o.torsion && (av || o.torsion !== "avant")) { if (av && o.torsion === "travers") cyl([x - 0.1, 0.3, c * 0.03], [x - 0.1, 0.3, c * 0.6], 0.032, m("suspension", metal)); else if (av) cyl([x + 0.05, 0.23, c * 0.4], [x + 0.72, 0.23, c * 0.4], 0.02, m("suspension", metal)); else cyl([x - 0.42, 0.3, c * 0.06], [x - 0.42, 0.3, c * 0.62], 0.032, m("suspension", metal)); }
    else { const P = []; for (let i = 0; i <= 90; i++) { const a = (i / 90) * Math.PI * 12; P.push([x0 + Math.cos(a) * 0.066, 0.42 + (i / 90) * 0.32, zb + Math.sin(a) * 0.066]); } g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map((p) => new T.Vector3(...p))), 260, 0.011, 8), m("suspension", metal))); }
  }
  if (o.barres) for (const x of [XF - 0.2, XR + 0.24]) { cyl([x, 0.36, -0.46], [x, 0.36, 0.46], 0.022, m("suspension", metal)); cyl([x, 0.36, -0.11], [x, 0.36, 0.11], 0.05, m("suspension", metal)); }
  cyl([XF - 0.14, 0.3, -V + 0.14], [XF - 0.14, 0.3, V - 0.14], 0.016, metal);
  if (o.directionArriere) { cyl([XR + 0.26, 0.27, -V + 0.14], [XR + 0.26, 0.27, V - 0.14], 0.016, m("directionArriere", metal)); box(0.09, 0.09, 0.32, m("directionArriere", metal), XR + 0.26, 0.27, 0); }

  // sièges et volant, discrets
  const siege = o.rouge.includes("sieges") ? new T.MeshStandardMaterial({ color: ROUGE, transparent: true, opacity: 0.5, depthWrite: false }) : new T.MeshStandardMaterial({ color: 0x85878b, transparent: true, opacity: 0.36, roughness: 0.8, depthWrite: false });
  const rang = (x, n) => { for (const c of n) { box(0.48, 0.12, 0.46, siege, x, 0.46 + hs, c * 0.37, 0.05); const k = box(0.13, 0.66, 0.44, siege, x + 0.32, 0.77 + hs, c * 0.37, 0.06); k.rotation.z = -0.3; } };
  const av0 = f.avance ?? 0; rang(-0.2 + av0 + f.decale, [1, -1]); if (!o.deuxPlaces) rang((f.siegeArriere ?? 0.72) + f.decale, [1, -1]);
  add(new T.TorusGeometry(0.18, 0.014, 10, 44), sombre, -0.68 + av0 + f.decale, 0.86 + hs, 0.37, 0, Math.PI / 2 - 0.35, 0);

  // carrosserie : coque vue aux rayons X, ailes découpées autour des roues
  const interp = (t, x) => { let i = 0; while (i < t.length - 2 && x > t[i + 1][0]) i++; const a = t[Math.max(0, i - 1)], p = t[i], q = t[i + 1], e = t[Math.min(t.length - 1, i + 2)], h = q[0] - p[0], u = Math.min(1, Math.max(0, (x - p[0]) / h)), m1 = ((q[1] - a[1]) / (q[0] - a[0])) * h, m2 = ((e[1] - p[1]) / (e[0] - p[0])) * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * p[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * q[1] + (u3 - u2) * m2; };
  const xray = (base, bord, p, traits = "") => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, uniforms: { roues: { value: [new T.Vector2(XF, R), new T.Vector2(XR, R)] }, ra: { value: R + 0.045 } },
    vertexShader: "varying vec3 n,v,w;void main(){w=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",
    fragmentShader: `uniform vec2 roues[2];uniform float ra;varying vec3 n,v,w;float t(float a,float e){return 1.-smoothstep(.0,e,abs(a));}void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float a=${base.toFixed(3)}+${bord.toFixed(3)}*pow(f,${p.toFixed(2)});for(int i=0;i<2;i++){float d=distance(w.xy,roues[i]);if(d<ra&&abs(w.z)>.5)discard;if(abs(w.z)>.5)a+=.55*t(d-ra-.006,.012);}${traits}gl_FragColor=vec4(.15,.165,.19,min(a,.9));}` });
  const loft = (fn, nx, nt, ma) => { const P = [], I = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nt; j++) P.push(...fn(i / nx, j / nt)); for (let i = 0; i < nx; i++) for (let j = 0; j < nt; j++) { const a = i * (nt + 1) + j; I.push(a, a + 1, a + nt + 1, a + 1, a + nt + 2, a + nt + 1); } const e = new T.BufferGeometry(); e.setAttribute("position", new T.Float32BufferAttribute(P, 3)); e.setIndex(I); e.computeVertexNormals(); const k = new T.Mesh(e, ma); k.renderOrder = 5; g.add(k); };
  const C = f.carrosserie, DX = -C.longueur / 2;
  loft((u, v) => { const x = u * C.longueur, a = v * Math.PI * 2, h = interp(C.haut, x), bb = interp(C.bas, x), l = interp(C.largeur, x), c = Math.cos(a), q = Math.sin(a), n = C.carre ?? 0.56, mi = (h + bb) / 2; let y = mi + (h - mi) * Math.sign(q) * Math.pow(Math.abs(q), n); const z = l * Math.sign(c) * Math.pow(Math.abs(c), n);
    if (q > 0) for (const [xa, za, ha, la] of C.ailes) y += ha * Math.exp(-Math.pow((x - xa) / la, 2)) * Math.exp(-Math.pow((Math.abs(z) - za) / 0.13, 2)); return [x + DX, y, z]; }, 180, 120, xray(0.03, 0.5, 2.7, C.portes.map((x) => `if(abs(w.z)>.6&&w.y>.3&&w.y<${C.ceinture.toFixed(2)})a+=.3*t(w.x-(${(x + DX).toFixed(2)}),.008);`).join("")));
  const t0 = C.toit[0][0], t1 = C.toit.at(-1)[0];
  loft((u, v) => { const x = t0 + u * (t1 - t0), a = v * Math.PI, h = interp(C.toit, x), bb = interp(C.haut, x) - 0.03, k = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (x - t0 + 0.25) / (t1 - t0 + (C.hayon ?? 0.4))))), C.hayon ? 0.36 : 0.55), l = 0.36 + (C.demiToit - 0.36) * k, c = Math.cos(a), q = Math.sin(a), y = bb + Math.max(0, h - bb) * Math.pow(q, C.hayon ? 0.48 : 0.62), t = (y - bb) / Math.max(0.001, h - bb); return [x + DX, y, l * Math.sign(c) * Math.pow(Math.abs(c), 0.5) * (1 - 0.2 * t)]; }, 120, 80, xray(0.05, 0.6, 2.1));
  for (const c of [1, -1]) { const k = add(new T.SphereGeometry(0.12, 32, 20), xray(0.12, 0.7, 1.6), DX + C.phares[0], C.phares[1], c * C.phares[2]); if (C.phareRond) k.scale.set(0.45, 0.85, 0.85); else k.scale.set(1.3, 0.5, 1); }
  { const l = add(new T.BoxGeometry(0.02, 0.025, C.feux[2] * 2), new T.MeshBasicMaterial({ color: 0x55585e }), DX + C.feux[0], C.feux[1], 0); l.renderOrder = 6; }
  if (o.aileron) {
    const [ax, ay] = C.aileron[o.aileron], l = o.aileron === "haut" ? 0.17 : 0.13, ma = m("aileron", mat(0x55585e, 0.2, 0.6)).clone(); ma.transparent = true; ma.opacity = 0.8; ma.side = 2;
    loft((u, v) => { const z = (u - 0.5) * (o.aileron === "haut" ? 1.62 : 1.24), a = v * Math.PI * 2; return [DX + ax + l * Math.cos(a), ay + 0.02 * Math.sin(a) + 0.05 * Math.cos(a), z]; }, 30, 24, ma);
    if (o.aileron !== "becquet") for (const c of [0.36, -0.36]) cyl([DX + ax - 0.12, ay - 0.24, c], [DX + ax, ay, c], 0.014, ma);
  }

  // ---- voiture électrique ----
  function electrique() {
    // batterie : modules dans le plancher ; un second étage pour la grande
    const nx = 7, pas = (f.empattement - 0.95) / nx;
    box(f.empattement - 0.85, 0.05, 1.2, m("batterie", sombre), f.decale, 0.17, 0, 0.02);
    for (let i = 0; i < nx; i++) for (const c of [1, -1]) box(pas - 0.03, 0.09, 0.55, m("batterie", metal), f.decale - (pas * (nx - 1)) / 2 + i * pas, 0.245, c * 0.29, 0.015);
    if (o.grande) for (const i of [4, 5]) for (const c of [1, -1]) box(pas - 0.03, 0.08, 0.5, m("batterie", metal), f.decale - (pas * (nx - 1)) / 2 + i * pas, 0.35, c * 0.29, 0.015);

    // moteurs électriques, onduleurs, câbles
    const moteur = (x, cle, L, D) => { cyl([x, R, -L / 2], [x, R, L / 2], D, m(cle, metal)); for (let i = 0; i < 6; i++) { const z = -L / 2 + (L * (i + 0.5)) / 6; cyl([x, R, z - 0.008], [x, R, z + 0.008], D + 0.012, m(cle, sombre)); } };
    moteur(XR + 0.05, "moteurArriere", 0.34, 0.135); box(0.26, 0.24, 0.17, m("moteurArriere", clair), XR - 0.02, R, 0.28); box(0.34, 0.1, 0.4, m("moteurArriere", clair), XR + 0.02, R + 0.22, -0.04);
    cyl([XR, R, -V + 0.12], [XR, R, V - 0.12], 0.024, sombre);
    tube([[XR - 0.1, 0.54, -0.1], [XR - 0.35, 0.46, -0.05], [XR - 0.55, 0.32, 0]], 0.018, orange);
    if (o.moteurAvant) { moteur(XF, "moteurAvant", 0.34, 0.115); box(0.2, 0.2, 0.14, m("moteurAvant", clair), XF, R, 0.26); box(0.32, 0.1, 0.36, m("moteurAvant", clair), XF, R + 0.2, -0.04); cyl([XF, R, -V + 0.12], [XF, R, V - 0.12], 0.022, m("moteurAvant", sombre)); }
    tube([[XF + 0.1, 0.54, -0.1], [XF + 0.4, 0.44, -0.05], [XF + 0.62, 0.32, 0]], 0.018, orange);
  }

  // ---- moteur à plat, quatre ou six cylindres ----
  function boxer() {
    const my = 0.38, n = (o.cylindres ?? 6) / 2, L = n * 0.16 + 0.02, mo = m("moteur", metal), ms = m("moteur", sombre), mc = m("moteur", clair);
    box(L, 0.24, 0.26, mo, mx, my, 0);
    for (const c of [1, -1]) {
      for (let i = 0; i < n; i++) { const x = mx + (i - (n - 1) / 2) * 0.16; const y = (z) => my + (o.enV ? z * 0.9 : 0); for (let k = 0; k < 6; k++) cyl([x, y(0.146 + k * 0.021), c * (0.146 + k * 0.021)], [x, y(0.155 + k * 0.021), c * (0.155 + k * 0.021)], 0.066, mo); cyl([x, y(0.13), c * 0.13], [x, y(0.27), c * 0.27], 0.05, ms); }
      const culasse = box(L, 0.15, 0.09, ms, mx, my + (o.enV ? 0.28 : 0), c * 0.32); if (o.enV) culasse.rotation.x = -c * 0.74;
      tube(central ? [[mx - 0.15, 0.24, c * 0.36], [mx + 0.2, 0.2, c * 0.36], [XR + 0.3, 0.22, c * 0.32], [XR + 0.62, 0.27, c * 0.24]] : [[mx - 0.15, 0.24, c * 0.36], [mx + 0.1, 0.2, c * 0.34], [mx + 0.36, 0.24, c * 0.2]], 0.026, metal);
    }
    if (o.refroidiAir === "dessus") { add(new T.TorusGeometry(0.17, 0.022, 12, 40), ms, mx, my + 0.32, 0, Math.PI / 2); for (let i = 0; i < 9; i++) { const k = add(new T.BoxGeometry(0.13, 0.03, 0.04), mc, mx + Math.cos((i * Math.PI * 2) / 9) * 0.09, my + 0.32, Math.sin((i * Math.PI * 2) / 9) * 0.09); k.rotation.y = -(i * Math.PI * 2) / 9; } }
    else if (o.refroidiAir) { const mv = mx + (central ? -0.27 : 0.24); add(new T.TorusGeometry(0.15, 0.022, 12, 40), ms, mv, 0.64, 0, 0, Math.PI / 2); for (let i = 0; i < 9; i++) { const a = (i * Math.PI * 2) / 9, k = add(new T.BoxGeometry(0.03, 0.12, 0.04), mc, mv, 0.64 + Math.cos(a) * 0.08, Math.sin(a) * 0.08); k.rotation.x = a; } }
    box(0.36, 0.1, 0.36, mc, mx - 0.05, my + 0.2, 0);
    const sx = central ? XR + 0.64 : mx + 0.42; cyl([sx, 0.27, -0.31], [sx, 0.27, 0.31], 0.075, metal);
    // boîte et demi-arbres
    box(central ? 0.42 : 0.5, 0.2, 0.2, m("boite", metal), XR + (central ? 0.02 : -0.06), 0.34, 0); box(0.32, 0.15, 0.15, m("boite", metal), XR + (central ? 0.38 : -0.44), 0.33, 0);
    cyl([XR, R, -V + 0.12], [XR, R, V - 0.12], 0.024, sombre);
    // réservoir à l'avant
    box(0.36, 0.22, 0.62, clair, XF - 0.08, 0.56 + Math.min(0, hs) * 0.8, 0);
    if (o.integrale) { const mi = m("integrale", metal); cyl([XR - 0.6, 0.32, 0], [XF + 0.12, 0.31, 0], 0.034, mi); box(0.24, 0.18, 0.2, mi, XF + 0.02, 0.31, 0); cyl([XF, R, -V + 0.12], [XF, R, V - 0.12], 0.022, mi); }
    const mt = m("turbos", metal);
    for (const c of o.turbos === 2 ? [1, -1] : o.turbos === 1 ? [1] : []) {
      const z = c * 0.5, x = mx + 0.16;
      add(new T.TorusGeometry(0.066, 0.036, 16, 36), mt, x, 0.29, z, 0, Math.PI / 2); add(new T.TorusGeometry(0.054, 0.032, 16, 36), mt, x + 0.13, 0.29, z, 0, Math.PI / 2); cyl([x - 0.04, 0.29, z], [x + 0.17, 0.29, z], 0.034, mt);
      tube([[x, 0.37, z], [x + 0.03, 0.52, c * 0.52], [x - 0.12, 0.66, c * 0.42]], 0.028, mt); box(0.26, 0.07, 0.24, mt, x - 0.18, 0.7, c * 0.36);
    }
    if (o.hybride) { const mh = m("hybride", metal); cyl([XR - 0.3, 0.34, 0], [XR - 0.2, 0.34, 0], 0.14, mh); box(0.28, 0.16, 0.42, mh, XF + 0.3, 0.36, 0); tube([[XF + 0.44, 0.36, -0.12], [0, 0.27, -0.16], [XR - 0.3, 0.36, -0.14]], 0.014, orange); }
  }

  // ---- moteur en long à l'avant (SUV) : en V ou quatre cylindres en ligne, boîte derrière, quatre roues motrices ----
  function moteurAvantEnV() {
    const ligne = o.cylindres === 4, n = ligne ? 4 : (o.cylindres ?? 6) / 2, pas = 0.13, L = n * pas + 0.06, my = hs > 0.1 ? 0.5 : 0.41, mo = m("moteur", metal), ms = m("moteur", sombre), mc = m("moteur", clair);
    box(L, 0.26, 0.3, mo, mx, my, 0); box(L * 0.8, 0.1, 0.24, ms, mx, my - 0.17, 0);
    // quatre cylindres en ligne : une seule rangée, debout
    if (ligne) {
      box(L, 0.3, 0.2, mo, mx, my + 0.2, 0); box(L * 0.96, 0.08, 0.22, ms, mx, my + 0.38, 0);
      for (let i = 0; i < 4; i++) { const x = mx + (i - 1.5) * pas; cyl([x, my + 0.2, 0.1], [x, my + 0.02, 0.22], 0.026, ms); cyl([x, my + 0.38, 0], [x, my + 0.45, 0], 0.03, mc); }
      box(L * 0.8, 0.12, 0.12, mc, mx, my + 0.22, -0.18);
    }
    for (const c of ligne ? [1] : [1, -1]) {
      if (!ligne) {
        const banc = box(L, 0.26, 0.17, mo, mx, my + 0.19, c * 0.18); banc.rotation.x = c * 0.7;
        const cache = box(L * 0.94, 0.07, 0.19, ms, mx, my + 0.31, c * 0.28); cache.rotation.x = c * 0.7;
        for (let i = 0; i < n; i++) cyl([mx + (i - (n - 1) / 2) * pas, my + 0.12, c * 0.3], [mx + (i - (n - 1) / 2) * pas, my - 0.06, c * 0.34], 0.026, ms);
      }
      // échappement jusqu'à l'arrière
      tube([[mx + 0.1, my - 0.12, c * 0.34], [mx + 0.6, 0.27, c * 0.26], [0.2 + f.decale, 0.25, c * 0.2], [XR - 0.35, 0.27, c * 0.22], [XR + 0.1, 0.3, c * 0.5], [XR + 0.62, 0.3, c * 0.5]], 0.028, metal);
      cyl([XR + 0.42, 0.31, c * 0.38], [XR + 0.42, 0.31, c * 0.62], 0.085, metal);
    }
    if (!ligne) box(L * 0.75, 0.09, 0.26, mc, mx, my + 0.36, 0);
    // boîte, transmission aux quatre roues, réservoir
    const bx = mx + L / 2 + (o.hybride ? 0.2 : 0.05);
    // boîte-pont (« transaxle ») : boîte devant l'essieu arrière, reliée au moteur par un tube
    if (f.transaxle) {
      cyl([bx, my, 0], [bx + 0.12, my, 0], 0.17, metal); cyl([bx + 0.12, my - 0.04, 0], [XR - 0.62, 0.36, 0], 0.055, metal);
      box(0.4, 0.23, 0.25, m("boite", metal), XR - 0.42, 0.36, 0); cyl([XR - 0.2, 0.36, 0], [XR + 0.1, 0.36, 0], 0.15, m("boite", metal)); cyl([XR - 0.66, 0.36, 0], [XR - 0.6, 0.36, 0], 0.13, m("boite", metal));
      cyl([XR, R, -V + 0.12], [XR, R, V - 0.12], 0.024, sombre); box(0.34, 0.2, 0.8, clair, XR + 0.34, 0.5, 0);
    }
    else {
    cyl([bx, 0.46, 0], [bx + 0.14, 0.46, 0], 0.17, m("boite", metal)); box(0.62, 0.24, 0.26, m("boite", metal), bx + 0.42, 0.43, 0);
    const mi = m("integrale", metal), quatre = o.integrale !== false;
    cyl([bx + 0.7, 0.38, 0], [XR - 0.1, 0.38, 0], 0.036, metal); box(0.26, 0.2, 0.26, metal, XR, 0.38, 0);
    if (quatre) { box(0.2, 0.2, 0.34, mi, bx + 0.82, 0.4, 0); cyl([bx + 0.75, 0.33, 0.14], [XF, 0.35, 0.14], 0.03, mi); box(0.16, 0.16, 0.2, mi, XF, 0.35, 0.14); }
    for (const x of quatre ? [XF, XR] : [XR]) cyl([x, R, -V + 0.12], [x, R, V - 0.12], 0.024, sombre);
    box(0.42, 0.2, 0.95, clair, XR - 0.52, 0.5, 0);
    }
    const mt = m("turbos", metal);
    for (const c of o.turbos === 2 ? [1, -1] : o.turbos === 1 ? [1] : []) {
      const z = c * 0.42, x = mx + 0.2;
      add(new T.TorusGeometry(0.062, 0.034, 16, 36), mt, x, 0.44, z, 0, Math.PI / 2); add(new T.TorusGeometry(0.052, 0.03, 16, 36), mt, x + 0.12, 0.44, z, 0, Math.PI / 2); cyl([x - 0.04, 0.44, z], [x + 0.16, 0.44, z], 0.032, mt);
      tube([[x, 0.52, z], [x - 0.2, 0.62, c * 0.5], [XF - 0.5, 0.5, c * 0.5]], 0.028, mt); box(0.08, 0.2, 0.3, mt, XF - 0.56, 0.48, c * 0.5);
    }
    // hybride : moteur électrique entre moteur et boîte, batterie sous le coffre
    if (o.hybride) { const mh = m("hybride", metal); cyl([bx - 0.17, 0.46, 0], [bx - 0.02, 0.46, 0], 0.19, mh); box(0.5, 0.18, 0.72, mh, XR + 0.34, 0.6, 0); tube([[XR + 0.1, 0.6, -0.2], [XR - 0.5, 0.33, -0.3], [bx + 0.4, 0.3, -0.24], [bx - 0.08, 0.4, -0.16]], 0.016, orange); }
  }

  // ombre au sol
  const oc = document.createElement("canvas"); oc.width = oc.height = 512; const x2 = oc.getContext("2d"), gr = x2.createRadialGradient(256, 256, 10, 256, 256, 250); gr.addColorStop(0, "rgba(20,20,20,.42)"); gr.addColorStop(0.6, "rgba(20,20,20,.17)"); gr.addColorStop(1, "rgba(20,20,20,0)"); x2.fillStyle = gr; x2.fillRect(0, 0, 512, 512);
  const om = add(new T.PlaneGeometry(C.longueur * 1.18, 3.1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(oc), transparent: true, depthWrite: false }), 0, 0.002, 0, -Math.PI / 2); om.renderOrder = -1;
  r.render(s, cam);

  // où tombent les organes sur l'image, en pourcentage : départ des flèches
  const ou = (p) => { const v = new T.Vector3(...p).project(cam); return [+(((v.x + 1) / 2) * 100).toFixed(1), +(((1 - v.y) / 2) * 100).toFixed(1)]; };
  const ail = o.aileron ? C.aileron[o.aileron] : [0, 0];
  return { moteur: ou([mx - 0.05, devant ? 0.9 : 0.6, 0]), turbos: ou([mx + 0.22, devant ? 0.44 : 0.32, 0.5]), hybride: ou(devant ? [XR + 0.34, 0.7, 0] : [XF + 0.3, 0.44, 0.1]), integrale: ou(devant ? [mx + 1.13, 0.42, 0] : [-0.15 + f.decale, 0.33, 0]), boite: ou(f.transaxle ? [XR - 0.42, 0.49, 0] : devant ? [mx + 0.7, 0.56, 0] : [XR + (central ? 0.36 : -0.4), 0.42, 0]), aileron: ou([DX + ail[0], ail[1] + 0.02, 0.5]), moteurArriere: ou([XR + 0.02, R + 0.24, 0.05]), moteurAvant: ou([XF, R + 0.24, 0]), batterie: ou([f.decale - 0.1, 0.3, 0.5]), freins: ou([XR, R + 0.1, V + 0.06]), jantes: ou([XF, R - 0.12, V + 0.1]), suspension: ou([XR + 0.1, 0.68, -0.55]), directionArriere: ou([XR + 0.26, 0.27, 0.2]), sieges: ou([-0.1 + f.decale, 0.95 + hs, 0.37]) };
};
