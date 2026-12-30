import { memo, useEffect, useRef } from "react";

const vertex = `#version 300 es
in vec2 position;
void main(){gl_Position=vec4(position,0.,1.);}`;

/* Same field as the hero contours, so the two sections read as one map. The cursor raises a hill in it. */
const fragment = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec3 uPointer;
out vec4 color;
void main(){
  vec2 pixel=vec2(gl_FragCoord.x,uSize.y-gl_FragCoord.y);
  vec2 p=(pixel-uSize*.5)/900.;
  float field=sin(p.x*3.1+p.y*1.6)+sin(p.y*4.4-p.x*1.2)+sin(length(p-vec2(.2,-.1))*4.8)*.52;
  vec2 away=(pixel-uPointer.xy)/230.;
  field+=exp(-dot(away,away))*uPointer.z*.55;
  float level=field*8.;
  float distance=abs(fract(level)-.5)/fwidth(level);
  float line=1.-smoothstep(.4,1.4,distance);
  float near=exp(-dot(away,away)*.7)*uPointer.z;
  float alpha=line*(.1+near*.2);
  color=vec4(vec3(.56,.82,.77)*alpha,alpha);
}`;

export default memo(function ServiceContours() {
 const canvasRef = useRef<HTMLCanvasElement>(null);

 useEffect(() => {
  const canvas = canvasRef.current!;
  const section = canvas.parentElement!;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
   const shader = gl.createShader(type);
   if (!shader) return;
   gl.shaderSource(shader, source);
   gl.compileShader(shader);
   gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uSize = at("uSize"), uPointer = at("uPointer");

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const now = { x: 0, y: 0, lift: 0 };
  const goal = { ...now };
  let frame = 0, visible = false;

  // Draws only while the cursor hill is moving. Scrolling moves the finished picture for free.
  const draw = () => {
   frame = 0;
   const ease = still.matches ? 1 : .12;
   let moving = false;
   for (const key of ["x", "y", "lift"] as const) {
    now[key] += (goal[key] - now[key]) * ease;
    if (Math.abs(goal[key] - now[key]) > (key === "x" || key === "y" ? .3 : .002)) moving = true;
   }
   gl.uniform2f(uSize, canvas.width, canvas.height);
   gl.uniform3f(uPointer, now.x, now.y, now.lift);
   gl.drawArrays(gl.TRIANGLES, 0, 3);
   if (moving) request();
  };
  const request = () => { if (visible && !frame) frame = requestAnimationFrame(draw); };
  const onMove = (event: PointerEvent) => {
   if (event.pointerType !== "mouse" || event.buttons || still.matches) return;
   const bounds = section.getBoundingClientRect();
   goal.x = event.clientX - bounds.left;
   goal.y = event.clientY - bounds.top;
   if (now.lift < .02) { now.x = goal.x; now.y = goal.y; }
   goal.lift = 1;
   request();
  };
  const onLeave = () => { goal.lift = 0; request(); };

  const resize = new ResizeObserver(() => {
   // One canvas pixel per CSS pixel: the lines are faint, and sharper ones cost far more on small GPUs.
   canvas.width = canvas.clientWidth;
   canvas.height = canvas.clientHeight;
   gl.viewport(0, 0, canvas.width, canvas.height);
   // Resizing clears the canvas, so repaint in the same frame.
   if (visible) { cancelAnimationFrame(frame); draw(); }
  });
  const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); }, { rootMargin: "120px" });
  resize.observe(canvas);
  view.observe(section);
  section.addEventListener("pointermove", onMove);
  section.addEventListener("pointerleave", onLeave);
  return () => {
   cancelAnimationFrame(frame);
   resize.disconnect();
   view.disconnect();
   section.removeEventListener("pointermove", onMove);
   section.removeEventListener("pointerleave", onLeave);
  };
 }, []);

 return <canvas ref={canvasRef} className="services-contours" aria-hidden="true"/>;
});
