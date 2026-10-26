"use client";

import { useEffect, useRef } from "react";
import { skyState } from "@/lib/sky";

// Céu em WebGL: gradiente atmosférico (zênite, horizonte, brilho do pôr do sol), nuvens volumétricas iluminadas pelo sol que não aparece, e estrelas com a Via Láctea à noite.
// Decorativo (aria-hidden). O degradê CSS embaixo é a reserva sem WebGL. Com "reduzir movimento" o céu não anda: só redesenha quando a hora muda.
const VERT = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uSun; uniform float uMotion;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 6; i++){ v += a * noise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= .5; } return v; }

void main(){
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float asp = uRes.x / uRes.y;
  // direção do olhar: horizonte embaixo, zênite em cima
  vec3 d = normalize(vec3((uv.x - .5) * asp * 1.1, .04 + uv.y * 1.05, 1.));
  float s = uSun;
  float az = uMotion > 0. ? 0. : 0.;
  vec3 sunDir = normalize(vec3(-0.45, max(s, -0.5) * .9 + .02, .8));

  float day = smoothstep(-.12, .3, s);
  float twi = smoothstep(-.42, -.02, s) * (1. - smoothstep(.02, .4, s));   // pôr e nascer do sol

  vec3 zenNight = vec3(.012, .02, .075), horNight = vec3(.05, .07, .2);
  vec3 zenDay = vec3(.36, .58, .96), horDay = vec3(.82, .89, 1.);
  vec3 zenTw = vec3(.1, .08, .3), horTw = vec3(.55, .28, .42);
  float h = pow(clamp(uv.y, 0., 1.), .7);
  vec3 col = mix(mix(horNight, zenNight, h), mix(horDay, zenDay, h), day);
  col = mix(col, mix(horTw, zenTw, pow(h, .8)), twi * .85);

  // brilho quente perto de onde o sol está (sem desenhar o disco)
  float sd = max(dot(d, sunDir), 0.);
  vec3 warm = mix(vec3(1., .62, .32), vec3(1., .9, .7), smoothstep(.05, .6, s));
  float glow = pow(sd, 6.) * .55 + pow(sd, 40.) * .25;
  col += warm * glow * smoothstep(-.3, .1, s) * (1. - day * .55);
  col += vec3(.95, .42, .34) * twi * pow(1. - uv.y, 3.) * .5;      // faixa de pôr do sol no horizonte

  // véu claro de dia: mantém o texto legível sobre o azul
  col = mix(col, vec3(.93, .95, 1.), .3 * day);

  // estrelas e Via Láctea
  float night = 1. - smoothstep(-.35, .0, s);
  if (night > .01){
    vec2 g = frag / 2.2;
    vec2 cell = floor(g), f = fract(g) - .5;
    float r = hash(cell);
    float star = step(.987, r);
    float tw = .65 + .35 * sin(uTime * (1. + r * 3.) + r * 40.) * uMotion + .35 * (1. - uMotion);
    float st = star * exp(-dot(f + (hash(cell + 3.) - .5) * .6, f + (hash(cell + 3.) - .5) * .6) * 9.) * tw * (.4 + hash(cell + 7.));
    vec2 q = vec2((uv.x - .5) * asp, uv.y - .5);
    float band = exp(-pow(dot(q, normalize(vec2(-.5, 1.))) * 2.6, 2.));
    float mw = band * smoothstep(.35, .8, fbm(q * 5. + 3.)) * .22;
    col += (vec3(.85, .88, 1.) * st + vec3(.55, .5, .9) * mw) * night;
  }

  // nuvens: um plano que se afasta para o horizonte; a luz vem do lado do sol
  float persp = 1. / (d.y + .28);
  vec2 cp = d.xz * persp * 1.15 + vec2(uTime * .006, uTime * .002) * uMotion;
  float dens = smoothstep(.5, .78, fbm(cp * 1.4));
  float fade = smoothstep(.0, .22, uv.y) * (1. - .35 * smoothstep(.7, 1., uv.y));
  float lit = fbm(cp * 1.4 + normalize(sunDir.xz + .001) * .09);
  float rim = clamp((dens - lit) * 5. + .55, 0., 1.);
  vec3 litCol = mix(vec3(.55, .56, .78), mix(vec3(1., .72, .55), vec3(1.), smoothstep(.1, .5, s)), day + twi * .5);
  vec3 shCol = mix(vec3(.07, .08, .2), mix(vec3(.55, .42, .62), vec3(.72, .77, .93), day), clamp(day + twi, 0., 1.));
  vec3 cloud = mix(shCol, litCol, rim);
  float alpha = dens * fade * mix(.3, .92, clamp(day + twi * .7, 0., 1.));
  col = mix(col, cloud, alpha);

  col += (hash(frag + uTime) - .5) / 255.;   // evita faixas no degradê
  gl_FragColor = vec4(col, 1.);
}`;

export function Sky() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const gl = cv?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!cv || !gl) return;
    const sh = (type: number, src: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, src); gl.compileShader(x); return x; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return; // sem shader: fica o degradê CSS
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uSun = u("uSun"), uMotion = u("uMotion");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = 0.7; // o céu é suave: desenhar em 70% da tela poupa a placa de vídeo
    let raf = 0;
    const resize = () => {
      cv.width = Math.max(2, Math.round(window.innerWidth * scale));
      cv.height = Math.max(2, Math.round(window.innerHeight * scale));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    const draw = (now: number) => {
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uTime, reduce ? 20 : now / 1000);
      gl.uniform1f(uSun, skyState.sun);
      gl.uniform1f(uMotion, reduce ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => { if (!document.hidden) draw(now); raf = requestAnimationFrame(loop); };
    const once = () => draw(performance.now());
    resize();
    cv.dataset.ready = "1";
    if (reduce) { once(); window.addEventListener("naya:sky", once); } else raf = requestAnimationFrame(loop);
    const onResize = () => { resize(); if (reduce) once(); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); window.removeEventListener("naya:sky", once); };
  }, []);

  return (
    <div aria-hidden className="sky">
      <canvas ref={canvas} className="sky-gl" />
    </div>
  );
}
