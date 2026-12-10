import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { CloudWorld } from "../../CharacterViewer";
import "./CloudJourneyScene.css";

type CameraStop = {
  scroll: number;
  position: THREE.Vector3;
  target: THREE.Vector3;
};

function SceneFrameScheduler() {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const renderFrame = () => {
      if (document.visibilityState === "visible") invalidate();
    };
    const timer = window.setInterval(renderFrame, 1000 / 24);

    window.addEventListener("scroll", renderFrame, { passive: true });
    window.addEventListener("resize", renderFrame);
    document.addEventListener("visibilitychange", renderFrame);
    renderFrame();

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", renderFrame);
      window.removeEventListener("resize", renderFrame);
      document.removeEventListener("visibilitychange", renderFrame);
    };
  }, [invalidate]);

  return null;
}

function JourneyCamera({
  stops,
  scrollPosition,
}: {
  stops: RefObject<CameraStop[]>;
  scrollPosition: RefObject<number>;
}) {
  const camera = useThree((state) => state.camera);
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const path = stops.current;
    if (path.length === 0) return;

    const scroll = scrollPosition.current;
    let nextIndex = path.findIndex((stop) => stop.scroll >= scroll);
    if (nextIndex < 0) nextIndex = path.length - 1;

    const previousIndex = Math.max(0, nextIndex - 1);
    const previous = path[previousIndex];
    const next = path[nextIndex];
    const distance = next.scroll - previous.scroll;
    const progress =
      distance > 0
        ? THREE.MathUtils.clamp((scroll - previous.scroll) / distance, 0, 1)
        : 0;

    desiredPosition.current.lerpVectors(
      previous.position,
      next.position,
      progress,
    );
    desiredTarget.current.lerpVectors(previous.target, next.target, progress);

    const smooth = 1 - Math.exp(-3.2 * delta);
    camera.position.lerp(desiredPosition.current, smooth);
    camera.lookAt(desiredTarget.current);
  }, -1);

  return null;
}

export default function CloudJourneyScene() {
  const stops = useRef<CameraStop[]>([]);
  const scrollPosition = useRef(0);

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) return;

    const updateStops = () => {
      const hero = home.querySelector<HTMLElement>(".hero-section");
      const startScroll = hero
        ? window.scrollY + hero.getBoundingClientRect().bottom
        : 0;

      const nextStops: CameraStop[] = [
        {
          scroll: startScroll,
          position: new THREE.Vector3(0, 12, 34),
          target: new THREE.Vector3(0, 10, 0),
        },
      ];

      home
        .querySelectorAll<HTMLElement>(".category-gallery")
        .forEach((gallery, index) => {
          const bounds = gallery.getBoundingClientRect();
          const z = 6 - index * 28;
          const y = 15 + (index % 2) * 2;

          nextStops.push({
            scroll:
              window.scrollY + bounds.top + bounds.height * 0.52,
            position: new THREE.Vector3(0, y, z),
            target: new THREE.Vector3(0, y - 3, z - 32),
          });
        });

      stops.current = nextStops;
      scrollPosition.current = window.scrollY + window.innerHeight * 0.52;
    };

    const updateScroll = () => {
      scrollPosition.current = window.scrollY + window.innerHeight * 0.52;
    };

    updateStops();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateStops);

    const resizeObserver = new ResizeObserver(updateStops);
    resizeObserver.observe(home);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateStops);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="cloud-journey-world" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 12, 34], fov: 58, near: 0.1, far: 1000 }}
        dpr={[0.45, 0.65]}
        frameloop="demand"
        gl={{ antialias: false }}
      >
        <CloudWorld noiseSize={32} />
        <JourneyCamera stops={stops} scrollPosition={scrollPosition} />
        <SceneFrameScheduler />
      </Canvas>
    </div>
  );
}
