import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars, Sphere } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, Suspense } from "react";
import * as THREE from "three";

/** Keeps the 3D scene in sync with the document-level theme toggle. */
function useIsLightMode(): boolean {
  const [isLightMode, setIsLightMode] = useState<boolean>(() => typeof document !== "undefined" && !document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = (): void => setIsLightMode(!root.classList.contains("dark"));
    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    updateTheme();
    return () => observer.disconnect();
  }, []);

  return isLightMode;
}

function Earth({ isLightMode }: { isLightMode: boolean }) {
  const ref = useRef<THREE.Mesh>(null!);
  const clouds = useRef<THREE.Mesh>(null!);
  const atmos = useRef<THREE.Mesh>(null!);

  const [earthMap, cloudMap] = useLoader(THREE.TextureLoader, [
    "https://unpkg.com/three-globe@2.31.0/example/img/earth-blue-marble.jpg",
    "https://unpkg.com/three-globe@2.31.0/example/img/earth-topology.png",
  ]);

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.06 + mouse.x * 0.3;
      ref.current.rotation.x = mouse.y * 0.15;
    }
    if (clouds.current) clouds.current.rotation.y = t * 0.09;
    if (atmos.current) atmos.current.rotation.y = t * 0.02;
  });

  return (
    <group>
      {/* Atmosphere glow */}
      <Sphere args={[2.18, 64, 64]} visible={!isLightMode}>
        <shaderMaterial
          transparent
          side={THREE.BackSide}
          uniforms={{ c: { value: 0.6 }, p: { value: 3.5 }, glowColor: { value: new THREE.Color("#00e5ff") } }}
          vertexShader={`
            varying vec3 vNormal;
            void main(){
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
            }
          `}
          fragmentShader={`
            varying vec3 vNormal;
            uniform vec3 glowColor;
            uniform float c;
            uniform float p;
            void main(){
              float intensity = pow(c - dot(vNormal, vec3(0.0,0.0,1.0)), p);
              gl_FragColor = vec4(glowColor, 1.0) * intensity;
            }
          `}
        />
      </Sphere>

      {/* Earth */}
      <mesh ref={ref}>
        <sphereGeometry args={[2, 96, 96]} />
        <meshStandardMaterial
          map={earthMap}
          bumpMap={cloudMap}
          bumpScale={0.05}
          color={isLightMode ? "#ffffff" : "#b9dcff"}
          emissive={new THREE.Color(isLightMode ? "#000000" : "#0a1a3a")}
          emissiveIntensity={isLightMode ? 0 : 0.15}
          metalness={isLightMode ? 0.05 : 0.3}
          roughness={isLightMode ? 0.72 : 0.85}
        />
      </mesh>

      {/* Clouds */}
      <mesh ref={clouds} scale={1.01}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial map={cloudMap} transparent opacity={isLightMode ? 0.2 : 0.35} depthWrite={false} />
      </mesh>

      {/* Satellites */}
      {!isLightMode && <>
        <Satellite radius={2.7} speed={0.5} color="#00e5ff" phase={0} />
        <Satellite radius={3.1} speed={-0.35} color="#6c63ff" phase={1.5} tilt={0.6} />
        <Satellite radius={2.9} speed={0.4} color="#00ffb2" phase={3} tilt={-0.4} />
      </>}

      {/* Pulsing GPS markers */}
      {!isLightMode && <>
        <GPSMarker lat={19.07} lon={72.87} color="#00ffb2" />
        <GPSMarker lat={40.71} lon={-74.0} color="#00e5ff" />
        <GPSMarker lat={51.5} lon={-0.13} color="#6c63ff" />
        <GPSMarker lat={-33.86} lon={151.2} color="#ff3b5c" />
      </>}
    </group>
  );
}

function Satellite({ radius, speed, color, phase = 0, tilt = 0 }: { radius: number; speed: number; color: string; phase?: number; tilt?: number }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + phase;
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * radius;
      ref.current.position.z = Math.sin(t) * radius;
      ref.current.position.y = Math.sin(t) * radius * tilt;
    }
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <pointLight color={color} intensity={2} distance={1} />
    </group>
  );
}

function GPSMarker({ lat, lon, color }: { lat: number; lon: number; color: string }) {
  const pos = useMemo(() => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const r = 2.05;
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  }, [lat, lon]);
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      const s = 1 + Math.sin(t * 3) * 0.4;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <group position={pos}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <pointLight color={color} intensity={1.5} distance={0.8} />
    </group>
  );
}

export function Earth3D() {
  const isLightMode = useIsLightMode();

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={isLightMode ? 1.15 : 0.3} />
      <directionalLight position={[5, 3, 5]} intensity={isLightMode ? 2.4 : 1.5} color="#ffffff" />
      {!isLightMode && <pointLight position={[-5, -3, -5]} intensity={0.6} color="#6c63ff" />}
      <Suspense fallback={null}>
        {!isLightMode && <Stars radius={80} depth={60} count={4000} factor={4} saturation={0} fade speed={0.5} />}
        <Earth isLightMode={isLightMode} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} enableDamping />
    </Canvas>
  );
}
