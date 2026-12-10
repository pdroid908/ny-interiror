import {
  useEffect,
  useMemo,
  useRef,
  type ComponentRef,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

type CloudFormation = {
  position: [number, number, number];
  size: [number, number, number];
  speed: number;
  phase: number;
  opacity: number;
};

const CLOUDS: CloudFormation[] = [
  {
    position: [-22, 12, 4],
    size: [9, 3.8, 5],
    speed: 0.045,
    phase: 0,
    opacity: 0.72,
  },
  {
    position: [18, 17, -10],
    size: [12, 4.8, 6],
    speed: 0.035,
    phase: 1.4,
    opacity: 0.76,
  },
  {
    position: [-36, 22, -42],
    size: [17, 5.5, 8],
    speed: 0.022,
    phase: 2.2,
    opacity: 0.56,
  },
  {
    position: [38, 13, -54],
    size: [16, 5, 7],
    speed: 0.025,
    phase: 3.1,
    opacity: 0.62,
  },
  {
    position: [-3, 10, 19],
    size: [7, 3, 4],
    speed: 0.06,
    phase: 4.3,
    opacity: 0.68,
  },
  {
    position: [6, 28, -96],
    size: [23, 7, 11],
    speed: 0.016,
    phase: 5.1,
    opacity: 0.44,
  },
  {
    position: [62, 24, -120],
    size: [22, 7, 10],
    speed: 0.018,
    phase: 0.8,
    opacity: 0.4,
  },
  {
    position: [-28, 19, -148],
    size: [18, 6, 9],
    speed: 0.02,
    phase: 2.8,
    opacity: 0.48,
  },
  {
    position: [34, 25, -177],
    size: [21, 7, 10],
    speed: 0.015,
    phase: 4.6,
    opacity: 0.42,
  },
  {
    position: [-4, 16, -205],
    size: [17, 5.5, 8],
    speed: 0.018,
    phase: 1.1,
    opacity: 0.4,
  },
];

const SKY_VERTEX = /* glsl */ `
  varying vec3 vDir;

  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAGMENT = /* glsl */ `
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uSun;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 direction = normalize(vDir);
    float height = clamp(direction.y, 0.0, 1.0);

    vec3 color = mix(uHorizon, uMid, smoothstep(0.0, 0.3, height));
    color = mix(color, uTop, smoothstep(0.25, 0.95, height));

    vec2 uv = direction.xz / (max(direction.y, 0.0) + 0.38);
    float broadClouds = fbm(uv * 1.15 + vec2(uTime * 0.012, uTime * 0.003));
    float fineClouds = fbm(uv * 2.4 + vec2(-uTime * 0.018, 5.0));
    float cloudMask = smoothstep(0.48, 0.72, broadClouds);
    float altitudeFade = mix(0.9, 0.24, smoothstep(0.0, 0.9, height));
    float cloudShape = cloudMask * altitudeFade;

    vec3 cloudColor = mix(vec3(0.75, 0.88, 0.96), vec3(1.0), smoothstep(0.42, 0.72, fineClouds));
    color = mix(color, cloudColor, cloudShape * 0.78);
    color += uSun * pow(max(dot(direction, normalize(vec3(0.5, 0.28, -0.6))), 0.0), 90.0) * 0.55;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const CLOUD_VERTEX = /* glsl */ `
  varying vec3 vOrigin;
  varying vec3 vRay;

  void main() {
    vOrigin = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    vRay = position - vOrigin;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CLOUD_FRAGMENT = /* glsl */ `
  precision highp sampler3D;

  varying vec3 vOrigin;
  varying vec3 vRay;

  uniform sampler3D uNoise;
  uniform vec3 uBox;
  uniform float uTime;
  uniform float uSeed;
  uniform float uDensity;

  const int STEPS = 32;
  const vec3 SUN_DIR = normalize(vec3(-30.0, 45.0, 28.0));

  float blob(vec3 p, vec3 c, vec3 r) {
    return 1.0 - length((p - c) / r);
  }

  float cloudDensity(vec3 local, bool detailed) {
    vec3 p = local * 2.0;

    float shape = blob(p, vec3(-0.45, -0.18, 0.0), vec3(0.5, 0.52, 0.65));
    shape = max(shape, blob(p, vec3(0.0, -0.05, 0.05), vec3(0.6, 0.76, 0.76)));
    shape = max(shape, blob(p, vec3(0.46, -0.2, -0.02), vec3(0.48, 0.5, 0.6)));
    shape = max(shape, blob(p, vec3(-0.18, 0.24, -0.1), vec3(0.4, 0.56, 0.52)));
    shape = max(shape, blob(p, vec3(0.24, 0.18, 0.14), vec3(0.38, 0.5, 0.46)));

    if (shape < -0.7) return 0.0;

    vec3 np = p * uBox / uBox.y;
    vec3 drift = vec3(uTime * 0.012, 0.0, uTime * 0.006);
    vec2 base = texture(uNoise, np * 0.34 + drift + uSeed).rg;
    float billow = base.r * 0.5 + base.g * 0.5;

    float d = shape + (billow - 0.55) * 1.8;

    if (detailed) {
      vec2 fine = texture(uNoise, np * 1.05 - drift * 2.0 + uSeed).rg;
      d -= (1.0 - mix(fine.g, fine.r, 0.35)) * 0.38 - 0.08;
    }

    vec3 edge = 1.0 - smoothstep(vec3(0.74), vec3(0.99), abs(p));
    float bottom = smoothstep(-0.72, -0.34, p.y);

    return clamp(d * 1.8, 0.0, 1.0) * edge.x * edge.y * edge.z * bottom;
  }

  float sunLight(vec3 pos) {
    vec3 stepLocal = SUN_DIR * (uBox.y * 0.09) / uBox;
    float total = 0.0;
    for (int i = 0; i < 3; i++) {
      pos += stepLocal;
      total += cloudDensity(pos, false);
    }
    return exp(-total * uBox.y * 0.09 * 0.55);
  }

  void main() {
    vec3 ray = normalize(vRay);
    vec3 inv = 1.0 / ray;
    vec3 a = (vec3(-0.5) - vOrigin) * inv;
    vec3 b = (vec3(0.5) - vOrigin) * inv;
    vec3 tMin = min(a, b);
    vec3 tMax = max(a, b);
    float tNear = max(max(max(tMin.x, tMin.y), tMin.z), 0.0);
    float tFar = min(min(tMax.x, tMax.y), tMax.z);

    if (tNear >= tFar) discard;

    float dt = (tFar - tNear) / float(STEPS);
    float worldStep = length(ray * dt * uBox);
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float t = tNear + dt * jitter;

    vec3 color = vec3(0.0);
    float alpha = 0.0;

    for (int i = 0; i < STEPS; i++) {
      vec3 pos = vOrigin + ray * t;
      float density = cloudDensity(pos, true);

      if (density > 0.01) {
        float light = sunLight(pos);
        float height = clamp(pos.y + 0.5, 0.0, 1.0);
        vec3 shade = mix(vec3(0.66, 0.76, 0.88), vec3(0.86, 0.92, 0.98), height);
        vec3 lit = mix(shade, vec3(1.08, 1.05, 1.0), light);
        float a1 = 1.0 - exp(-density * worldStep * uDensity);
        color += (1.0 - alpha) * a1 * lit;
        alpha += (1.0 - alpha) * a1;
        if (alpha > 0.98) break;
      }

      t += dt;
    }

    if (alpha < 0.005) discard;

    gl_FragColor = vec4(color / alpha, alpha);
  }
`;

function createNoiseTexture(size = 64) {
  const data = new Uint8Array(size * size * size * 2);

  const hash = (x: number, y: number, z: number, s: number) => {
    const n =
      Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453;
    return n - Math.floor(n);
  };

  const smooth = (t: number) => t * t * (3 - 2 * t);
  const lerp = THREE.MathUtils.lerp;

  const value = (x: number, y: number, z: number, period: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const zi = Math.floor(z);
    const xf = smooth(x - xi);
    const yf = smooth(y - yi);
    const zf = smooth(z - zi);
    const h = (dx: number, dy: number, dz: number) =>
      hash((xi + dx) % period, (yi + dy) % period, (zi + dz) % period, 1);

    return lerp(
      lerp(
        lerp(h(0, 0, 0), h(1, 0, 0), xf),
        lerp(h(0, 1, 0), h(1, 1, 0), xf),
        yf,
      ),
      lerp(
        lerp(h(0, 0, 1), h(1, 0, 1), xf),
        lerp(h(0, 1, 1), h(1, 1, 1), xf),
        yf,
      ),
      zf,
    );
  };

  const createCells = (cells: number) => {
    const points = new Float32Array(cells * cells * cells * 3);
    for (let z = 0; z < cells; z++) {
      for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
          const i = (x + y * cells + z * cells * cells) * 3;
          points[i] = hash(x, y, z, 2);
          points[i + 1] = hash(x, y, z, 3);
          points[i + 2] = hash(x, y, z, 4);
        }
      }
    }

    return (x: number, y: number, z: number) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const zi = Math.floor(z);
      let min = 1;

      for (let dz = -1; dz <= 1; dz++) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const cx = xi + dx;
            const cy = yi + dy;
            const cz = zi + dz;
            const i =
              (((cx + cells) % cells) +
                ((cy + cells) % cells) * cells +
                ((cz + cells) % cells) * cells * cells) *
              3;
            const px = cx + points[i] - x;
            const py = cy + points[i + 1] - y;
            const pz = cz + points[i + 2] - z;
            const dist = px * px + py * py + pz * pz;
            if (dist < min) min = dist;
          }
        }
      }

      return 1 - Math.sqrt(min);
    };
  };

  const worleyLow = createCells(6);
  const worleyHigh = createCells(12);
  let index = 0;

  for (let z = 0; z < size; z++) {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const v = y / size;
        const w = z / size;

        const fbm =
          value(u * 4, v * 4, w * 4, 4) * 0.57 +
          value(u * 8, v * 8, w * 8, 8) * 0.29 +
          value(u * 16, v * 16, w * 16, 16) * 0.14;

        const worley =
          worleyLow(u * 6, v * 6, w * 6) * 0.7 +
          worleyHigh(u * 12, v * 12, w * 12) * 0.3;

        data[index++] =
          THREE.MathUtils.clamp((fbm - 0.5) * 1.8 + 0.5, 0, 1) * 255;
        data[index++] = THREE.MathUtils.clamp(worley * 1.25, 0, 1) * 255;
      }
    }
  }

  const texture = new THREE.Data3DTexture(data, size, size, size);
  texture.format = THREE.RGFormat;
  texture.type = THREE.UnsignedByteType;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.wrapR = THREE.RepeatWrapping;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;

  return texture;
}

function SkyDome() {
  const mesh = useRef<THREE.Mesh>(null!);
  const material = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uTop: { value: new THREE.Color("#2d8ed4") },
      uMid: { value: new THREE.Color("#71c5ed") },
      uHorizon: { value: new THREE.Color("#e5f7ff") },
      uSun: { value: new THREE.Color("#fff3d4") },
    }),
    [],
  );

  useFrame((state) => {
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
    mesh.current.position.copy(state.camera.position);
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[300, 64, 64]} />
      <shaderMaterial
        ref={material}
        vertexShader={SKY_VERTEX}
        fragmentShader={SKY_FRAGMENT}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function Cloud({
  formation,
  noise,
}: {
  formation: CloudFormation;
  noise: THREE.Data3DTexture;
}) {
  const cloud = useRef<THREE.Mesh>(null!);
  const material = useRef<THREE.ShaderMaterial>(null!);

  const box = useMemo(
    () =>
      new THREE.Vector3(
        formation.size[0] * 2.8,
        formation.size[1] * 2.5,
        formation.size[2] * 2.8,
      ),
    [formation],
  );

  const uniforms = useMemo(
    () => ({
      uNoise: { value: noise },
      uBox: { value: box },
      uTime: { value: 0 },
      uSeed: { value: formation.phase * 0.173 },
      uDensity: { value: formation.opacity * 1.3 },
    }),
    [noise, box, formation],
  );

  useFrame((state) => {
    const time = state.clock.elapsedTime * formation.speed + formation.phase;
    cloud.current.position.x = formation.position[0] + Math.sin(time) * 0.9;
    cloud.current.position.y =
      formation.position[1] + Math.sin(time * 0.72) * 0.32;
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={cloud} position={formation.position} scale={box}>
      <boxGeometry args={[1, 1, 1]} />
      <shaderMaterial
        ref={material}
        vertexShader={CLOUD_VERTEX}
        fragmentShader={CLOUD_FRAGMENT}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function FlyControls({
  controls,
}: {
  controls: RefObject<ComponentRef<typeof OrbitControls> | null>;
}) {
  const camera = useThree((state) => state.camera);
  const keys = useRef(new Set<string>());
  const velocity = useRef(new THREE.Vector3());
  const vectors = useRef({
      forward: new THREE.Vector3(),
      right: new THREE.Vector3(),
      wish: new THREE.Vector3(),
      next: new THREE.Vector3(),
      delta: new THREE.Vector3(),
  });

  useEffect(() => {
    const movementKeys = [
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "KeyQ",
      "KeyE",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "Space",
      "ShiftLeft",
      "ShiftRight",
    ];

    const down = (event: KeyboardEvent) => {
      if (!movementKeys.includes(event.code)) return;
      event.preventDefault();
      keys.current.add(event.code);
    };
    const up = (event: KeyboardEvent) => keys.current.delete(event.code);
    const clear = () => keys.current.clear();

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    let previousTime = 0;

    const update = (time: number) => {
      const orbitControls = controls.current;
      if (orbitControls) {
        const dt =
          previousTime === 0 ? 0 : Math.min((time - previousTime) / 1000, 0.05);
        const pressed = (...codes: string[]) =>
          codes.some((code) => keys.current.has(code)) ? 1 : 0;
        const { forward, right, wish, next, delta } = vectors.current;

        camera.getWorldDirection(forward);
        right.crossVectors(forward, camera.up).normalize();

        wish
          .set(0, 0, 0)
          .addScaledVector(
            forward,
            pressed("KeyW", "ArrowUp") - pressed("KeyS", "ArrowDown"),
          )
          .addScaledVector(
            right,
            pressed("KeyD", "ArrowRight") - pressed("KeyA", "ArrowLeft"),
          );
        wish.y +=
          pressed("Space", "KeyE") - pressed("ShiftLeft", "ShiftRight", "KeyQ");

        if (wish.lengthSq() > 0) {
          wish.normalize().multiplyScalar(18);
          orbitControls.autoRotate = false;
        }

        velocity.current.lerp(wish, 1 - Math.exp(-4 * dt));

        next.copy(orbitControls.target).addScaledVector(velocity.current, dt);
        next.x = THREE.MathUtils.clamp(next.x, -140, 140);
        next.y = THREE.MathUtils.clamp(next.y, 2, 60);
        next.z = THREE.MathUtils.clamp(next.z, -170, 80);

        delta.subVectors(next, orbitControls.target);
        orbitControls.target.add(delta);
        camera.position.add(delta);
      }

      previousTime = time;
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [camera, controls]);

  return null;
}

export function CloudWorld({ noiseSize = 64 }: { noiseSize?: number }) {
  const noise = useMemo(() => createNoiseTexture(noiseSize), [noiseSize]);

  useEffect(() => () => noise.dispose(), [noise]);

  return (
    <>
      <SkyDome />
      <hemisphereLight args={["#e2f6ff", "#9abac9", 1.15]} />
      <directionalLight
        position={[-30, 45, 28]}
        intensity={1.5}
        color="#fff8e9"
      />
      {CLOUDS.map((formation, index) => (
        <Cloud key={index} formation={formation} noise={noise} />
      ))}
    </>
  );
}

export default function CharacterViewer() {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "linear-gradient(180deg, #2d8ed4, #e5f7ff)",
      }}
    >
      <Canvas
        camera={{ position: [0, 12, 34], fov: 58, near: 0.1, far: 1000 }}
        dpr={[0.75, 1]}
        gl={{ antialias: true }}
      >
        <CloudWorld />
        <OrbitControls
          ref={controls}
          makeDefault
          target={[0, 12, 0]}
          enablePan={false}
          enableDamping
          dampingFactor={0.045}
          minDistance={12}
          maxDistance={80}
          minPolarAngle={0}
          maxPolarAngle={Math.PI}
          autoRotate
          autoRotateSpeed={0.16}
        />
        <FlyControls controls={controls} />
      </Canvas>
    </main>
  );
}
