"use client";

import { useEffect, useRef } from "react";

// Fond animé d'une fiche marque : des reflets de carrosserie aux couleurs de la
// marque, dessinés par la carte graphique. Dessin en petite taille (le flou
// des reflets le permet), arrêté dès que la page le recouvre. Sans vraie carte
// graphique, le dégradé fixe de .fond-couleurs reste affiché.
const SOMMETS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const PINCEAU = `precision highp float;
uniform vec2 r;uniform float t;uniform vec3 a,b,c,f;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*u*(u*(u*6.-15.)+10.);
return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float g(vec2 p){return n(p)*.6+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.12;}
void main(){
vec2 uv=gl_FragCoord.xy/r;
vec2 o=(gl_FragCoord.xy-.5*r)/min(r.x,r.y*1.25);
vec2 p=mat2(.9,.42,-.42,.9)*o;
vec2 q=vec2(g(p*.95+vec2(t*.05,2.)),g(p*.95+vec2(5.2,-t*.04)));
vec2 w=p+(q-.5)*1.5;
float s=w.y*1.55+g(vec2(w.x*.6-t*.08,w.y*1.1))*1.9;
float k=.5+.5*sin(s*6.2832+t*.25);
float l=.5+.5*sin(s*18.85+w.x*2.+t*.4);
vec3 m=mix(c,a,smoothstep(.0,.42,k));
m=mix(m,b,smoothstep(.62,1.,k)*.9);
m*=.93+.14*l;
m+=.6*pow(k,26.)*(1.-m);
float d=length(o*vec2(.8,1.25));
m=mix(mix(f,m,.14),m,smoothstep(.24,.72,d));
float z=.35+.65*smoothstep(.22,.5,g(w*.8+vec2(t*.03,9.)));
z*=smoothstep(.0,.24,uv.y);
vec3 e=mix(f,m,z)+(h(gl_FragCoord.xy)-.5)/200.;
gl_FragColor=vec4(e,1.);}`;

const rvb = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255);

export default function FondCouleurs({ couleurs }: { couleurs: string[] }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const cle = couleurs.join();
  useEffect(() => {
    let arreter = () => {};
    let attente = 0;
    const preparer = () => {
      const c = toile.current;
      const gl = c?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
      if (!c || !gl) return;
      // sans carte graphique, le processeur dessinerait tout et ralentirait la page
      const infos = gl.getExtension("WEBGL_debug_renderer_info");
      if (infos && /swiftshader|llvmpipe|softpipe|basic render/i.test(gl.getParameter(infos.UNMASKED_RENDERER_WEBGL))) return;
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
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = (nom: string) => gl.getUniformLocation(prog, nom);
  const fond = getComputedStyle(document.documentElement).getPropertyValue("--fond").trim();
  [...couleurs, fond].forEach((x, i) => gl.uniform3fv(u("abcf"[i]), rvb(x)));
  const [ur, ut] = [u("r"), u("t")];

  const fixe = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const debut = performance.now();
  let image = 0;
  let dernier = 0;
  const dessiner = (maintenant: number) => {
    gl.uniform1f(ut, 20 + (fixe ? 0 : (maintenant - debut) / 1000));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    c.dataset.pret = "oui";
  };
  let precedent = 0;
  let lenteurs = 0;
  const boucle = (maintenant: number) => {
    image = 0;
    // appareil trop lent : on garde la dernière image, sans animation
    if (precedent && maintenant - precedent > 90 && maintenant - precedent < 1000 && ++lenteurs > 15) return;
    precedent = maintenant;
    if (scrollY > innerHeight || document.hidden) return; // recouvert : on s'arrête
    if (maintenant - dernier > 30) {
      dernier = maintenant;
      dessiner(maintenant);
    }
    image = requestAnimationFrame(boucle);
  };
  const reprendre = () => {
    if (!fixe && !image && lenteurs <= 15) image = requestAnimationFrame(boucle);
  };
  const tailler = () => {
    const l = c.clientWidth;
    const echelle = Math.min(1, 600 / Math.max(l, c.clientHeight));
    c.width = Math.max(1, Math.round(l * echelle));
    c.height = Math.max(1, Math.round(c.clientHeight * echelle));
    gl.viewport(0, 0, c.width, c.height);
    gl.uniform2f(ur, c.width, c.height);
    dessiner(performance.now());
  };
  const taille = new ResizeObserver(tailler);
  taille.observe(c);
  reprendre();
  addEventListener("scroll", reprendre, { passive: true });
  document.addEventListener("visibilitychange", reprendre);
  return () => {
    cancelAnimationFrame(image);
    taille.disconnect();
    removeEventListener("scroll", reprendre);
    document.removeEventListener("visibilitychange", reprendre);
  };
}
