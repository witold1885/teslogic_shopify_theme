// WebGL snowfall extracted from BootCamp winter.tsx. Call attachSnow(canvas); it returns a cleanup function.
const VERTEX = `
attribute vec4 aSeed;
uniform vec2 uResolution;
uniform float uTime;
varying float vOpacity;
varying float vRotation;
void main() {
  float depth = aSeed.z;
  float speed = mix(11.0, 27.0, depth);
  float height = uResolution.y + 32.0;
  float y = mod(aSeed.y * height + uTime * speed, height) - 16.0;
  float x = mod(aSeed.x * uResolution.x + sin(uTime * 0.35 + aSeed.w * 6.283) * 20.0 + uTime * 4.0 + 24.0, uResolution.x + 48.0) - 24.0;
  gl_Position = vec4(x / uResolution.x * 2.0 - 1.0, 1.0 - y / uResolution.y * 2.0, 0.0, 1.0);
  gl_PointSize = mix(4.0, 9.0, depth);
  vOpacity = mix(0.10, 0.26, depth);
  vRotation = aSeed.w * 6.283 + uTime * 0.15;
}
`;

const FRAGMENT = `
precision mediump float;
uniform vec3 uColor;
varying float vOpacity;
varying float vRotation;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float radius = length(p);
  float angle = atan(p.y, p.x) + vRotation;
  float arms = 0.42 + 0.38 * pow(abs(cos(angle * 3.0)), 10.0);
  float alpha = (1.0 - smoothstep(arms - 0.18, arms, radius)) * vOpacity;
  gl_FragColor = vec4(uColor * alpha, alpha);
}
`;

const MAX_FLAKES = 44;
const FRAME_MS = 1000 / 24;

export function attachSnow(canvas: HTMLCanvasElement): (() => void) | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const shaders: WebGLShader[] = [];
  const compile = (type: number, source: string): WebGLShader => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Shader unavailable');
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Shader compilation failed');
    return shader;
  };
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  if (!program || !buffer) {
    if (program) gl.deleteProgram(program);
    if (buffer) gl.deleteBuffer(buffer);
    return null;
  }
  try {
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Shader link failed');
  } catch {
    shaders.forEach((shader) => gl.deleteShader(shader));
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const seeds = new Float32Array(MAX_FLAKES * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const seed = gl.getAttribLocation(program, 'aSeed');
  gl.enableVertexAttribArray(seed);
  gl.vertexAttribPointer(seed, 4, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, 'uResolution');
  const time = gl.getUniformLocation(program, 'uTime');
  const color = gl.getUniformLocation(program, 'uColor');
  const rgb = getComputedStyle(canvas).color.match(/[\d.]+/g)?.slice(0, 3).map((n) => Number(n) / 255) ?? [1, 1, 1];
  gl.uniform3f(color, rgb[0], rgb[1], rgb[2]);
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let count = 24;
  let frame = 0;
  let timer = 0;
  let disposed = false;
  let lost = false;
  const start = performance.now();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const draw = (): void => {
    if (disposed || lost || document.hidden) return;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, reduced.matches ? 0 : (performance.now() - start) / 1000);
    gl.drawArrays(gl.POINTS, 0, count);
    if (!reduced.matches) timer = window.setTimeout(() => { frame = requestAnimationFrame(draw); }, FRAME_MS);
  };
  const cancel = (): void => { clearTimeout(timer); cancelAnimationFrame(frame); };
  const resume = (): void => { cancel(); draw(); };
  const resize = (): void => {
    const bounds = canvas.getBoundingClientRect();
    // One physical pixel per CSS pixel is enough for a decorative layer, including on HiDPI screens.
    canvas.width = Math.max(1, Math.round(bounds.width));
    canvas.height = Math.max(1, Math.round(bounds.height));
    count = Math.min(MAX_FLAKES, Math.max(24, Math.round(canvas.width * canvas.height / 18000)));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    resume();
  };
  const contextLost: EventListener = (event): void => { (event as WebGLContextEvent).preventDefault(); lost = true; cancel(); };
  const contextRestored = (): void => { canvas.dispatchEvent(new Event('snow-restart')); };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', resume);
  resize();

  return () => {
    disposed = true;
    cancel();
    observer.disconnect();
    canvas.removeEventListener('webglcontextlost', contextLost);
    canvas.removeEventListener('webglcontextrestored', contextRestored);
    document.removeEventListener('visibilitychange', resume);
    reduced.removeEventListener('change', resume);
    shaders.forEach((shader) => gl.deleteShader(shader));
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
