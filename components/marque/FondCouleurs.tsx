"use client";

import { useEffect, useRef } from "react";

// Mur d'éclats blancs en 3D : il s'ouvre depuis le centre et laisse passer une
// lumière aux couleurs de la marque, puis se referme. Dessiné par la carte
// graphique, arrêté dès que la page le recouvre. Sans carte graphique, le
// dégradé fixe de .fond-couleurs reste ; si l'appareil demande moins
// d'animations, une seule image fixe est dessinée.

const FOND = -0.75; // profondeur du mur
const RECUL = 2.7; // distance de la caméra
const CYCLE = 11; // secondes entre deux ouvertures
const IMAGE_FIXE = 3.4;

const SOMMETS = `
attribute vec3 p, n;
attribute vec2 c;
attribute vec4 h; // hasard x3, distance au bord
uniform vec2 v;
uniform float t;
varying vec3 vn, vp;
varying float vo, vb, vz;
void main() {
  float r = length(c);
  // l'onde part du centre, puis tout se referme lentement
  float ph = mod(t - r * .75 - h.x * .25, ${CYCLE.toFixed(1)});
  float o = smoothstep(0., 1.9, ph) * (1. - smoothstep(4.6, 9.6, ph));
  float ouvert = .12 + .6 * o + .05 * sin(t * .7 + h.y * 40.);
  vec3 q = p, m = n;
  if (h.x >= 0.) {
    vec2 a = (h.yz - .5) * 1.1 * ouvert;
    vec3 d = vec3(p.xy - c, p.z);
    d.xz = mat2(cos(a.x), -sin(a.x), sin(a.x), cos(a.x)) * d.xz;
    d.yz = mat2(cos(a.y), -sin(a.y), sin(a.y), cos(a.y)) * d.yz;
    m.xz = mat2(cos(a.x), -sin(a.x), sin(a.x), cos(a.x)) * m.xz;
    m.yz = mat2(cos(a.y), -sin(a.y), sin(a.y), cos(a.y)) * m.yz;
    q = d + vec3(c * (1. + .07 * ouvert), (h.x - .3) * .6 * ouvert);
  }
  vn = m; vp = q; vb = h.w; vz = p.z;
  vo = ouvert;
  gl_Position = vec4(q.xy * v * ${RECUL.toFixed(1)}, -(q.z + .5) * .6, ${RECUL.toFixed(1)} - q.z);
}`;

const PINCEAU = `
precision mediump float;
uniform vec3 a, b, c, f;
varying vec3 vn, vp;
varying float vo, vb, vz;
uniform float e;
void main() {
  vec3 n = normalize(vn);
  float r = length(vp.xy);
  float jour = clamp(dot(n, normalize(vec3(-.45, .6, .66))), 0., 1.);
  float creux = vb > .99 ? clamp(-vz / .75, 0., 1.) : 0.;
  vec3 blanc = mix(f * vec3(.76, .77, .79), min(f * 1.03, 1.), smoothstep(.1, .95, jour));
  blanc *= 1. - .22 * creux;
  blanc = mix(vec3(1.), blanc, smoothstep(0., .006, vb)); // arête qui accroche la lumière
  // lumière derrière le mur
  float force = vo * mix(1., .55, smoothstep(.2, 2.2, r));
  float g = smoothstep(.04, .5, creux) * smoothstep(.06, .42, force);
  vec3 lueur = mix(mix(mix(c, a, .7), a, smoothstep(.1, .5, creux)), b, smoothstep(.55, 1., creux) * .75);
  vec3 x = mix(blanc, lueur, g);
  // elle déteint un peu sur les faces voisines
  x = mix(x, x * mix(vec3(1.), a, .5), (1. - g) * .5 * force * (1. - n.z * .8));
  x = mix(x, mix(f, b, .5), .28 * force * exp(-r * r * 3.));
  // voile clair derrière le logo
  x = mix(x, f, .5 * exp(-r * r * 2.2));
  // le mur se fond dans la page, en bas
  gl_FragColor = vec4(mix(f, x, smoothstep(0., .3, gl_FragCoord.y / e)), 1.);
}`;

const rvb = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255);

// Découpe le mur en éclats (diagramme de Voronoï) ; toujours le même dessin.
// S'interrompt après chaque éclat (yield) pour ne jamais bloquer la page.
function* eclats(lx: number, ly: number) {
  let graine = 7;
  const hasard = () => {
    graine = (graine * 16807) % 2147483647;
    return graine / 2147483647;
  };
  const pas = 0.145;
  const sites: [number, number][] = [];
  for (let y = -ly; y <= ly; y += pas)
    for (let x = -lx; x <= lx; x += pas) {
      const n = hasard() < 0.22 ? 2 : hasard() < 0.2 ? 0 : 1;
      for (let i = 0; i < n; i++) sites.push([x + (hasard() - 0.5) * pas * 1.5, y + (hasard() - 0.5) * pas * 1.5]);
    }
  const s: number[] = [];
  const point = (p: number[], n: number[], c: number[], h: number[], bord: number) => s.push(...p, ...n, ...c, ...h, bord);
  for (const c of sites) {
    yield;
    let poly: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [c[0] + x * 0.45, c[1] + y * 0.45]);
    for (const d of sites) {
      const dy = d[1] - c[1];
      if (dy > 0.55) break; // les points sont rangés de bas en haut
      const dx = d[0] - c[0];
      if (d === c || dx * dx + dy * dy > 0.3) continue;
      const [mx, my] = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2];
      const cote = (p: [number, number]) => (p[0] - mx) * dx + (p[1] - my) * dy;
      const suite: [number, number][] = [];
      poly.forEach((p, i) => {
        const q = poly[(i + 1) % poly.length];
        const [e, g] = [cote(p), cote(q)];
        if (e <= 0) suite.push(p);
        if (e * g < 0) suite.push([p[0] + ((q[0] - p[0]) * e) / (e - g), p[1] + ((q[1] - p[1]) * e) / (e - g)]);
      });
      poly = suite;
    }
    if (poly.length < 3) continue;
    const g: [number, number] = [0, 1].map((k) => poly.reduce((t, p) => t + p[k], 0) / poly.length) as [number, number];
    const h = [hasard(), hasard(), hasard()];
    const [px, py] = [(hasard() - 0.5) * 0.7, (hasard() - 0.5) * 0.7]; // pente de la face
    const haut = poly.map(([x, y]) => {
      const [u, v] = [(x - g[0]) * 0.965, (y - g[1]) * 0.965];
      return [g[0] + u, g[1] + v, u * px + v * py];
    });
    const bas = poly.map(([x, y]) => [g[0] + (x - g[0]) * 0.7, g[1] + (y - g[1]) * 0.7, FOND]);
    const face = [-px, -py, 1];
    haut.forEach((p, i) => {
      const j = (i + 1) % haut.length;
      const q = haut[j];
      const [ex, ey] = [q[0] - p[0], q[1] - p[1]];
      const l = Math.hypot(ex, ey) || 1;
      const rayon = Math.abs((g[0] - p[0]) * ey - (g[1] - p[1]) * ex) / l;
      point([...g, 0], face, g, h, rayon);
      point(p, face, g, h, 0);
      point(q, face, g, h, 0);
      const cote = [ey / l, -ex / l, -0.2];
      for (const x of [p, bas[i], bas[j], p, bas[j], q]) point(x, cote, g, h, 1);
    });
  }
  // la lumière, tout au fond
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]])
    point([x * lx * 1.6, y * ly * 1.6, FOND], [0, 0, 1], [0, 0], [-1, 0, 0], 1);
  return new Float32Array(s);
}

export default function FondCouleurs({ couleurs }: { couleurs: string[] }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const cle = couleurs.join();
  useEffect(() => {
    let arreter = () => {};
    let attente = 0;
    const preparer = () => {
      const c = toile.current;
      if (!c) return;
      const gl = c.getContext("webgl", { alpha: false, antialias: true });
      const repli = () => {
        c.dataset.repli = "oui"; // montre le dégradé fixe à la place
      };
      if (!gl) return repli();
      // sans carte graphique, le processeur dessinerait tout et ralentirait la page
      const infos = gl.getExtension("WEBGL_debug_renderer_info");
      if (infos && /swiftshader|llvmpipe|softpipe|basic render/i.test(gl.getParameter(infos.UNMASKED_RENDERER_WEBGL))) return repli();
      const prog = gl.createProgram()!;
      for (const [type, code] of [[gl.VERTEX_SHADER, SOMMETS], [gl.FRAGMENT_SHADER, PINCEAU]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, code);
        gl.compileShader(s);
        gl.attachShader(prog, s);
      }
      gl.linkProgram(prog);
      // la préparation se fait à part ; on attend qu'elle finisse sans bloquer la page
      const parallele = gl.getExtension("KHR_parallel_shader_compile");
      const demarrer = () => {
        if (parallele && !gl.getProgramParameter(prog, parallele.COMPLETION_STATUS_KHR)) {
          attente = window.setTimeout(demarrer, 50);
          return;
        }
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) arreter = animer(c, gl, prog, cle.split(","));
        else repli();
      };
      attente = window.setTimeout(demarrer, 50);
    };
    // après l'affichage de la page, pour ne pas la ralentir
    attente = window.setTimeout(preparer, 250);
    return () => {
      clearTimeout(attente);
      arreter();
    };
  }, [cle]);
  return <canvas ref={toile} aria-hidden="true" className="fond-toile" />;
}

// Lance l'animation et renvoie de quoi l'arrêter.
function animer(c: HTMLCanvasElement, gl: WebGLRenderingContext, prog: WebGLProgram, couleurs: string[]) {
  const fixe = matchMedia("(prefers-reduced-motion: reduce)").matches;

  gl.useProgram(prog);
  gl.enable(gl.DEPTH_TEST);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  let place = 0;
  for (const [nom, n] of [["p", 3], ["n", 3], ["c", 2], ["h", 4]] as const) {
    const i = gl.getAttribLocation(prog, nom);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, place);
    place += n * 4;
  }
  const u = (nom: string) => gl.getUniformLocation(prog, nom);
  const fond = getComputedStyle(document.documentElement).getPropertyValue("--fond").trim();
  [...couleurs, fond].forEach((x, i) => gl.uniform3fv(u("abcf"[i]), rvb(x)));
  const [uv, ut] = [u("v"), u("t")];

  let debut = performance.now();
  let attente = 0;
  let nombre = 0;
  let emprise = "";
  let image = 0;
  let precedent = 0;
  let lenteurs = 0;
  const dessiner = (maintenant: number) => {
    gl.uniform1f(ut, fixe ? IMAGE_FIXE : 0.6 + (maintenant - debut) / 1000);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, nombre);
    c.dataset.pret = "oui";
  };
  const boucle = (maintenant: number) => {
    image = 0;
    // appareil trop lent : on garde la dernière image, sans animation
    if (precedent && maintenant - precedent > 90 && maintenant - precedent < 1000 && ++lenteurs > 15) return;
    precedent = maintenant;
    if (scrollY > innerHeight || document.hidden) return; // recouvert : on s'arrête
    dessiner(maintenant);
    image = requestAnimationFrame(boucle);
  };
  const reprendre = () => {
    if (nombre && !fixe && !image && lenteurs <= 15) image = requestAnimationFrame(boucle);
  };
  const tailler = () => {
    const [l, h] = [c.clientWidth, c.clientHeight];
    if (!l || !h) return;
    const finesse = Math.min(devicePixelRatio, 2, 2200 / Math.max(l, h));
    c.width = Math.round(l * finesse);
    c.height = Math.round(h * finesse);
    gl.viewport(0, 0, c.width, c.height);
    const demi = l < h ? 1.2 : 1; // demi-hauteur visible : plus d'éclats sur téléphone
    gl.uniform1f(u("e"), c.height);
    gl.uniform2f(uv, h / l / demi, 1 / demi);
    const [lx, ly] = [Math.ceil((demi * l) / h / 0.4) * 0.4 + 0.2, demi + 0.2];
    if (emprise !== `${lx} ${ly}`) {
      emprise = `${lx} ${ly}`;
      const decoupe = eclats(lx, ly);
      clearTimeout(attente);
      const avancer = () => {
        const fin = performance.now() + 7;
        while (performance.now() < fin) {
          const { done, value } = decoupe.next();
          if (!done) continue;
          nombre = value.length / 12;
          gl.bufferData(gl.ARRAY_BUFFER, value, gl.STATIC_DRAW);
          debut = performance.now();
          dessiner(debut);
          reprendre();
          return;
        }
        attente = window.setTimeout(avancer);
      };
      avancer();
    } else if (nombre) dessiner(performance.now());
  };
  const taille = new ResizeObserver(tailler);
  taille.observe(c);
  addEventListener("scroll", reprendre, { passive: true });
  document.addEventListener("visibilitychange", reprendre);
  return () => {
    cancelAnimationFrame(image);
    clearTimeout(attente);
    taille.disconnect();
    removeEventListener("scroll", reprendre);
    document.removeEventListener("visibilitychange", reprendre);
  };
}
