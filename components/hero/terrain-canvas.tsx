"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import * as THREE from "three"
import { ScrollTrigger } from "@/lib/gsap"

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying float vHeight;
  varying vec2 vUv;

  // Ashima simplex 2D
  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vUv = uv;
    vec2 p = position.xy * 0.32 + vec2(uTime * 0.015, uScroll * 0.9);
    float h = fbm(p);
    // carve a main ridge so it reads as a mountain, not noise
    h += 0.9 * exp(-dot(position.xy - vec2(0.8, 0.4), position.xy - vec2(0.8, 0.4)) * 0.18);
    vHeight = h;
    vec3 pos = position;
    pos.z += h * 1.15;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragment = /* glsl */ `
  uniform vec3 uMinor;
  uniform vec3 uMajor;
  uniform float uDensity;
  varying float vHeight;
  varying vec2 vUv;

  float line(float v, float width) {
    float f = abs(fract(v - 0.5) - 0.5) / fwidth(v);
    return 1.0 - min(f / width, 1.0);
  }

  void main() {
    float h = vHeight * uDensity;
    float minor = line(h, 1.0);
    float major = line(h / 5.0, 1.4);
    // fade out at plane edges
    vec2 e = smoothstep(0.0, 0.22, vUv) * smoothstep(0.0, 0.22, 1.0 - vUv);
    float edge = e.x * e.y;
    vec3 col = mix(uMinor, uMajor, major);
    float alpha = max(minor * 0.55, major * 0.95) * edge;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`

function Terrain({ scrollRef }: { scrollRef: React.RefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null)
  const group = useRef<THREE.Group>(null)
  const pointer = useThree((s) => s.pointer)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uDensity: { value: 9 },
      uMinor: { value: new THREE.Color("#4D688C") },
      uMajor: { value: new THREE.Color("#4CA649") },
    }),
    [],
  )

  useFrame((_, delta) => {
    uniforms.uTime.value += delta
    uniforms.uScroll.value += ((scrollRef.current ?? 0) - uniforms.uScroll.value) * 0.08
    if (group.current) {
      group.current.rotation.z += (pointer.x * 0.12 - group.current.rotation.z) * 0.04
      group.current.rotation.x += (-1.05 + pointer.y * 0.06 - group.current.rotation.x) * 0.04
    }
  })

  return (
    <group ref={group} rotation={[-1.05, 0, 0]}>
      <mesh ref={mesh}>
        <planeGeometry args={[14, 10, 260, 190]} />
        <shaderMaterial
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          extensions={{ derivatives: true } as never}
        />
      </mesh>
    </group>
  )
}

export default function TerrainCanvas({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const scrollRef = useRef(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" })
    io.observe(el)
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        scrollRef.current = self.progress
      },
    })
    return () => {
      io.disconnect()
      st.kill()
    }
  }, [])

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 7.5], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Terrain scrollRef={scrollRef} />
      </Canvas>
    </div>
  )
}
