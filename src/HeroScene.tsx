import { useEffect, useRef, useState } from "react";

const vertexSource = `
attribute vec2 aPosition;
varying vec2 vUv;
void main(){vUv=aPosition*.5+.5;gl_Position=vec4(aPosition,0.,1.);}
`;
const fragmentSource = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPortrait;
uniform sampler2D uDeveloper;
uniform vec2 uResolution;
uniform vec4 uRect;
uniform vec2 uPointer;
uniform vec2 uCursor;
uniform vec2 uVelocity;
uniform vec2 uWake[6];
uniform float uEnergy;
uniform float uHoverReveal;
uniform float uTime;
uniform float uOpening;
uniform float uForceReveal;
uniform float uReduced;

float grain(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float flowNoise(vec2 p){
  vec2 cell=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(grain(cell),grain(cell+vec2(1.,0.)),f.x),mix(grain(cell+vec2(0.,1.)),grain(cell+vec2(1.,1.)),f.x),f.y);
}
float softUnion(float a,float b){
  float h=max(.22-abs(a-b),0.)/.22;
  return min(a,b)-h*h*.055;
}
float energyBand(float distance,float width){
  float x=distance/width;
  return exp(-x*x);
}

vec4 samplePerson(sampler2D tex,vec2 uv){
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return vec4(0.);
  return texture2D(tex,vec2(uv.x,1.-uv.y));
}
vec3 composite(vec2 uv,vec3 background,float reveal,float entrance){
  vec4 normal=samplePerson(uPortrait,uv);
  vec4 developer=samplePerson(uDeveloper,uv);
  reveal*=1.-smoothstep(.72,.82,uv.y);
  float alpha=mix(normal.a,developer.a,reveal)*entrance;
  vec3 color=mix(normal.rgb*normal.a,developer.rgb*developer.a,reveal)*entrance;
  return background*(1.-alpha)+color;
}
void main(){
  vec2 pixel=vec2(vUv.x,1.-vUv.y)*uResolution;
  vec2 p=(pixel-uResolution*.5)/uResolution.y;
  float field=sin(p.x*3.1+p.y*1.6+uTime*.018)+sin(p.y*4.4-p.x*1.2)+sin(length(p-vec2(.2,-.1))*4.8)*.52;
  float line=1.-smoothstep(.018,.045,abs(fract(field*8.)-.5));
  vec3 background=mix(vec3(.969,.980,.984),vec3(.87,.90,.92),line*.14);
  vec2 uv=(pixel-uRect.xy)/uRect.zw;
  float depth=exp(-dot((uv-vec2(.5,.47))*vec2(3.,2.),(uv-vec2(.5,.47))*vec2(3.,2.)));
  uv+=uPointer*vec2(.005,.003)*depth*(1.-uReduced);
  float arrival=smoothstep(0.,.9,uOpening);
  float arrivalY=mix(-.15,1.15,arrival);
  vec2 flowUV=pixel/95.+vec2(uTime*.18,-uTime*.22);
  float turbulence=flowNoise(flowUV)*.65+flowNoise(flowUV*2.7+4.)*.35;
  float scanSurface=uv.y+(turbulence-.5)*.075;
  float entrance=(1.-smoothstep(arrivalY-.09,arrivalY+.09,scanSurface))*smoothstep(0.,.18,uOpening);
  float radius=clamp(uRect.z*.13,48.,105.);
  vec2 cursorDelta=(pixel-uCursor)/radius;
  float locality=exp(-dot(cursorDelta,cursorDelta)*2.);
  vec2 direction=uVelocity/max(length(uVelocity),.001);
  vec2 across=vec2(-direction.y,direction.x);
  vec2 warp=vec2(flowNoise(flowUV+8.),flowNoise(flowUV-5.))-.5;
  vec2 surface=pixel+warp*radius*.65;
  float distanceField=10.;
  for(int i=0;i<5;i++){
    vec2 a=uWake[i],b=uWake[i+1],segment=b-a;
    float along=clamp(dot(surface-a,segment)/max(dot(segment,segment),1.),0.,1.);
    vec2 offset=(surface-mix(a,b,along))/radius;
    vec2 q=vec2(dot(offset,direction)/1.18,dot(offset,across)/.72);
    float width=mix(.92,.23,(float(i)+along)/5.);
    float field=length(q)-width+(turbulence-.5)*.6;
    distanceField=softUnion(distanceField,field);
  }
  float localMask=(1.-smoothstep(-.16,.19,distanceField))*uHoverReveal;
  float localEdge=energyBand(distanceField,.12)*uHoverReveal;
  float handoff=smoothstep(1.3,2.85,uOpening);
  float scanY=mix(-.15,1.15,handoff);
  float openingHelmet=smoothstep(scanY-.075,scanY+.075,scanSurface);
  float openingEdge=energyBand(scanSurface-scanY,.022)*(1.-step(2.85,uOpening));
  float arrivalEdge=energyBand(scanSurface-arrivalY,.02)*(1.-step(.9,uOpening));
  float interactive=smoothstep(2.85,3.15,uOpening);
  float edge=(localEdge*interactive+openingEdge+arrivalEdge)*(1.-uReduced);
  float ripples=(energyBand(distanceField-.24,.065)*.55+energyBand(distanceField+.19,.045)*.35)*uHoverReveal*interactive;
  float scanEcho=energyBand(scanSurface-scanY-.045,.009)*(1.-step(2.85,uOpening))*.6;
  scanEcho+=energyBand(scanSurface-arrivalY+.04,.009)*(1.-step(.9,uOpening))*.6;
  float echoes=(ripples+scanEcho)*(1.-uReduced);
  float envelope=(energyBand(distanceField,.38)*uHoverReveal*interactive+
    energyBand(scanSurface-scanY,.06)*(1.-step(2.85,uOpening))+
    energyBand(scanSurface-arrivalY,.06)*(1.-step(.9,uOpening)))*(1.-uReduced);
  float strength=clamp(locality*uEnergy*.8+edge*.8+echoes*.25,0.,1.3)*(1.-uReduced);
  vec2 split=(direction*strength*22.+across*echoes*5.)/uRect.zw;
  float forced=smoothstep(0.,1.,uForceReveal);
  float mode=max(forced,max(openingHelmet,localMask*interactive)*(1.-uReduced));
  float ribbonWave=sin(dot(pixel,across)*.045+uTime*2.4+turbulence*5.);
  vec2 refracted=uv+(warp*edge*8.+direction*ribbonWave*envelope*2.5)/uRect.zw;
  vec3 center=composite(refracted,background,mode,entrance);
  // Composite each channel with its own alpha to avoid dark fringes at the hair.
  vec3 red=composite(refracted+split,background,mode,entrance);
  vec3 blue=composite(refracted-split,background,mode,entrance);
  vec3 result=vec3(red.r,center.g,blue.b);
  float silhouette=mix(samplePerson(uPortrait,uv).a,samplePerson(uDeveloper,uv).a,mode);
  float head=1.-smoothstep(.7,.82,uv.y);
  float filaments=smoothstep(.45,.8,flowNoise(flowUV*5.+vec2(0.,uTime*.4)));
  vec2 debrisUV=vec2(dot(pixel,direction),dot(pixel,across))/vec2(19.,11.);
  debrisUV-=vec2(uTime*.65,0.);
  vec2 debrisCell=floor(debrisUV),debrisPosition=fract(debrisUV)-.5;
  float debrisSeed=grain(debrisCell);
  float shards=smoothstep(.78,.95,debrisSeed)*
    (1.-smoothstep(.22,.46,abs(debrisPosition.x)))*
    (1.-smoothstep(.035,.13,abs(debrisPosition.y)))*envelope;
  vec3 plasma=mix(vec3(.06,.28,.4),vec3(.2,.65,.72),filaments)*edge;
  plasma+=mix(vec3(.22,.08,.32),vec3(.04,.35,.47),turbulence)*echoes;
  plasma+=vec3(.32,.65,.72)*shards*(.45+uEnergy*.55);
  float vfxMask=silhouette*head*entrance*(1.-forced);
  result+=plasma*vfxMask;
  gl_FragColor=vec4(result,1.);
}
`;

type SceneProps = {
  replay: number;
  reveal: boolean;
  language: "en" | "ms";
  onReady: () => void;
};

export default function HeroScene({
  replay,
  reveal,
  language,
  onReady,
}: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const replayRef = useRef(replay);
  const revealRef = useRef(reveal);
  const readyRef = useRef(onReady);
  const [error, setError] = useState(false);
  useEffect(() => {
    replayRef.current = replay;
  }, [replay]);
  useEffect(() => {
    revealRef.current = reveal;
  }, [reveal]);
  useEffect(() => {
    readyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    let stopped = false;
    let frame = 0;
    let cleanup = () => {};
    const fail = (reason?: unknown) => {
      if (!stopped) {
        cancelAnimationFrame(frame);
        canvas.style.visibility = "hidden";
        if (reason) console.error("Portrait VFX could not initialize:", reason);
        setError(true);
        readyRef.current();
      }
    };
    if (!gl) {
      fail();
      return;
    }

    function compile(type: number, source: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        const message = gl!.getShaderInfoLog(shader);
        gl!.deleteShader(shader);
        throw new Error(message || "Shader failed");
      }
      return shader;
    }

    const load = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(src));
        image.src = src;
      });
    Promise.all([
      load("/images/syakir-clean-v2.webp"),
      load("/images/syakir-helmet.webp"),
    ])
      .then((images) => {
        if (stopped) return;
        const vertex = compile(gl.VERTEX_SHADER, vertexSource);
        const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
        const program = gl.createProgram()!;
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
          throw new Error(gl.getProgramInfoLog(program) || "Scene link failed");
        gl.useProgram(program);
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW,
        );
        const position = gl.getAttribLocation(program, "aPosition");
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        const textures = images.map((image, i) => {
          const texture = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            image,
          );
          return texture;
        });
        const uniform = (name: string) => gl.getUniformLocation(program, name);
        gl.uniform1i(uniform("uPortrait"), 0);
        gl.uniform1i(uniform("uDeveloper"), 1);
        const uniforms = {
          resolution: uniform("uResolution"),
          rect: uniform("uRect"),
          pointer: uniform("uPointer"),
          cursor: uniform("uCursor"),
          velocity: uniform("uVelocity"),
          wake: uniform("uWake[0]"),
          energy: uniform("uEnergy"),
          hoverReveal: uniform("uHoverReveal"),
          time: uniform("uTime"),
          opening: uniform("uOpening"),
          force: uniform("uForceReveal"),
          reduced: uniform("uReduced"),
        };
        let width = 1,
          height = 1;
        const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
        let pointerX = 0,
          pointerY = 0,
          smoothX = 0,
          smoothY = 0;
        let start = performance.now(),
          previous = 0,
          lastReplay = replayRef.current;
        let force = 0, hover = false, brushX = -1000, brushY = -1000;
        let velocityX = 1, velocityY = 0, energy = 0, impulse = 0, lastMove = 0;
        let hoverReveal = 0;
        const wake=Array.from({length:6},()=>({x:-1000,y:-1000}));
        const wakeData=new Float32Array(12);
        let lastX = -1000,
          lastY = -1000;
        const identity = canvas.parentElement?.querySelector<HTMLElement>(".identity");
        const resize = () => {
          const bounds = canvas.getBoundingClientRect();
          width = bounds.width;
          height = bounds.height;
          const ratio = Math.min(devicePixelRatio || 1, 1.75);
          canvas.width = Math.round(width * ratio);
          canvas.height = Math.round(height * ratio);
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.uniform2f(uniforms.resolution, width, height);
          const mobile = width < 640;
          const tablet = width < 1024;
          const nav=canvas.parentElement?.querySelector(".site-nav");
          const navBottom=nav?nav.getBoundingClientRect().bottom-bounds.top:100;
          // On phones the portrait starts below the text. Offsets ignore the entrance animation.
          const textBottom=mobile&&identity?identity.offsetTop+identity.offsetHeight+(identity.offsetParent as HTMLElement).offsetTop:0;
          const safeTop=Math.max(mobile?140:110,navBottom+20,textBottom+36);
          const imageHeight = Math.max(1,Math.min((height-safeTop)/(mobile ? .78 : .72),width*(mobile ? 1.5 : tablet ? .9 : .66)/.75));
          const imageWidth = imageHeight * 0.75;
          const left = width * (mobile ? 0.53 : 0.52) - imageWidth * 0.5;
          // Both portrait textures have transparent headroom above the subject.
          const top = safeTop-imageHeight*.20;
          gl.uniform4f(uniforms.rect, left, top, imageWidth, imageHeight);
        };
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch" || reduceMotion.matches) return;
          const bounds = canvas.getBoundingClientRect();
          const x = event.clientX - bounds.left,
            y = event.clientY - bounds.top;
          pointerX = x / width - 0.5;
          pointerY = y / height - 0.5;
          const now = performance.now();
          if (!hover) { brushX=x; brushY=y; wake.forEach(point=>{point.x=x;point.y=y;}); }
          else {
            const dx=x-lastX, dy=y-lastY;
            const elapsed=Math.max(8,now-lastMove);
            if (Math.hypot(dx,dy)>.3) {
              velocityX=dx; velocityY=dy;
              impulse=Math.min(1,Math.hypot(dx,dy)/elapsed*.65);
            }
          }
          lastMove=now;
          hover = true;
          lastX = x;
          lastY = y;
        };
        const leave = () => {
          hover = false;
          impulse = 0;
          pointerX = 0;
          pointerY = 0;
        };
        const parent = canvas.parentElement!;
        parent.addEventListener("pointermove", move);
        parent.addEventListener("pointerdown", move);
        parent.addEventListener("pointerleave", leave);
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        const navigation=parent.querySelector(".site-nav");
        if(navigation)observer.observe(navigation);
        if(identity)observer.observe(identity);
        resize();

        // Below the fold the shader has nothing to show; stop it so the rest of the page gets the GPU.
        let onScreen = true;
        const sight = new IntersectionObserver(([entry]) => {
          const returning = entry.isIntersecting && !onScreen;
          onScreen = entry.isIntersecting;
          if (returning) { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); }
        });
        const render = (now: number) => {
          if (stopped || !onScreen) return;
          frame = requestAnimationFrame(render);
          if (document.hidden) return;
          const dt = Math.min((now - previous) / 1000, .05);
          previous = now;
          if (lastReplay !== replayRef.current) {
            lastReplay = replayRef.current;
            start = now;
            impulse=0; energy=0; hoverReveal=0;
          }
          const reduced = reduceMotion.matches;
          const ease = 1.-Math.exp(-dt*9.);
          force += ((revealRef.current ? 1 : 0)-force)*(1.-Math.exp(-dt*5.));
          const interactive=hover&&!reduced&&now-start>2850;
          hoverReveal+=((interactive?1:0)-hoverReveal)*(1.-Math.exp(-dt*(interactive?10:6)));
          brushX += (lastX-brushX)*(1.-Math.exp(-dt*20.));
          brushY += (lastY-brushY)*(1.-Math.exp(-dt*20.));
          wake[0].x=brushX;wake[0].y=brushY;
          for(let i=1;i<wake.length;i++){
            const point=wake[i],lead=wake[i-1];
            point.x+=(lead.x-point.x)*(1.-Math.exp(-dt*18.));
            point.y+=(lead.y-point.y)*(1.-Math.exp(-dt*18.));
            const dx=point.x-brushX,dy=point.y-brushY;
            const distance=Math.hypot(dx,dy),limit=Math.min(width*.18,150);
            if(distance>limit){point.x=brushX+dx/distance*limit;point.y=brushY+dy/distance*limit;}
          }
          wake.forEach((point,i)=>{wakeData[i*2]=point.x;wakeData[i*2+1]=point.y;});
          impulse*=Math.exp(-dt*5.5);
          energy+=((hover&&!reduced?impulse:0)-energy)*(1.-Math.exp(-dt*12.));
          smoothX += (pointerX - smoothX) * ease;
          smoothY += (pointerY - smoothY) * ease;
          gl.uniform2f(uniforms.pointer, smoothX, smoothY);
          gl.uniform2f(uniforms.cursor, brushX, brushY);
          gl.uniform2f(uniforms.velocity, velocityX, velocityY);
          gl.uniform2fv(uniforms.wake, wakeData);
          gl.uniform1f(uniforms.energy, reduced ? 0 : energy);
          gl.uniform1f(uniforms.hoverReveal, reduced ? 0 : hoverReveal);
          gl.uniform1f(uniforms.time, reduced ? 0 : now / 1000);
          gl.uniform1f(
            uniforms.opening,
            reduced ? 4 : Math.max(0, (now - start) / 1000),
          );
          gl.uniform1f(uniforms.force, reduced ? (revealRef.current ? 1 : 0) : force);
          gl.uniform1f(uniforms.reduced, reduced ? 1 : 0);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        };
        render(performance.now());
        sight.observe(canvas);
        readyRef.current();
        cleanup = () => {
          observer.disconnect();
          sight.disconnect();
          parent.removeEventListener("pointermove", move);
          parent.removeEventListener("pointerdown", move);
          parent.removeEventListener("pointerleave", leave);
          textures.forEach((texture) => gl.deleteTexture(texture));
          gl.deleteBuffer(buffer);
          gl.deleteProgram(program);
          gl.deleteShader(vertex);
          gl.deleteShader(fragment);
        };
      })
      .catch(fail);
    const contextLost = (event: Event) => {
      event.preventDefault();
      fail();
      cancelAnimationFrame(frame);
    };
    canvas.addEventListener("webglcontextlost", contextLost);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      cleanup();
      canvas.removeEventListener("webglcontextlost", contextLost);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="portrait-scene" style={{ visibility: error ? "hidden" : "visible" }} aria-hidden="true" />
      <span className="sr-only">
        {language === "en"
          ? "Portrait of Muhammad Syakir with a cursor-reactive RGB effect and optional developer helmet."
          : "Potret Muhammad Syakir dengan efek RGB mengikut cursor dan pilihan helmet developer."}
      </span>
      {error && (
        <div className="scene-fallback">
          <img src="/images/syakir-clean-v2.webp" alt="Muhammad Syakir" />
          <p role="status">
            {language === "en"
              ? "Interactive effect unavailable. Showing the original portrait."
              : "Efek interaktif tidak tersedia. Memaparkan gambar asal."}
          </p>
        </div>
      )}
    </>
  );
}

