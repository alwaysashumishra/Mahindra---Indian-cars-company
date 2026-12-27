import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  ContactShadows,
  OrbitControls,
  Sparkles,
  useGLTF,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

/**
 * Optional real GLB loader — activates automatically when a vehicle defines `modelPath`.
 */
function RealVehicleModel({ url, paintHex }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef();

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh && child.material && /paint|body|exterior/i.test(child.name + child.material.name)) {
        child.material = child.material.clone();
        child.material.color = new THREE.Color(paintHex);
        child.material.metalness = 0.78;
        child.material.roughness = 0.22;
      }
    });
  }, [scene, paintHex]);

  return <primitive ref={groupRef} object={scene} scale={1.1} position={[0, -0.5, 0]} />;
}

/**
 * Minimal architectural turntable stage & glowing rim light ring rendered in WebGL.
 * No fake substitute car meshes — keeps the experience honest and luxury.
 */
function StudioStage({ accentColor, lightingMode, autoRotate }) {
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (ringRef.current && autoRotate) {
      ringRef.current.rotation.z += delta * 0.14;
    }
  });

  const lightIntensity = lightingMode === 'studio' ? 1.5 : lightingMode === 'dramatic' ? 0.95 : 0.45;
  const ringColor = new THREE.Color(accentColor);

  return (
    <>
      <color attach="background" args={['#08090c']} />
      <fog attach="fog" args={['#08090c', 5.5, 16]} />

      <ambientLight intensity={lightingMode === 'night' ? 0.18 : 0.35} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={lightIntensity}
        color={lightingMode === 'dramatic' ? '#e8eef5' : '#ffffff'}
      />
      <spotLight
        position={[-5, 5, -3]}
        angle={0.45}
        penumbra={1}
        intensity={lightingMode === 'night' ? 2.4 : 1.6}
        color={ringColor}
      />

      {/* Reflective obsidian floor disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
        <circleGeometry args={[6.2, 64]} />
        <meshStandardMaterial
          color="#0b0d11"
          metalness={0.86}
          roughness={0.28}
        />
      </mesh>

      {/* Precision luminous perimeter ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.03, 0]}>
        <ringGeometry args={[3.48, 3.53, 128]} />
        <meshBasicMaterial color={ringColor} transparent opacity={lightingMode === 'night' ? 0.85 : 0.5} />
      </mesh>

      {/* Outer hairline steel track */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.035, 0]}>
        <ringGeometry args={[4.45, 4.47, 128]} />
        <meshBasicMaterial color="#9aa3b2" transparent opacity={0.22} />
      </mesh>

      <Sparkles
        count={48}
        scale={[9, 3.5, 9]}
        size={1.2}
        speed={0.25}
        opacity={0.32}
        color="#dbe4ef"
      />

      <ContactShadows
        position={[0, -1.02, 0]}
        opacity={0.65}
        scale={10}
        blur={2.4}
        far={4}
        color="#000000"
      />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={lightingMode === 'night' ? 0.8 : 2.2}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 1.5, 1]}
          color="#f4f7fb"
        />
        <Lightformer
          form="circle"
          intensity={1.6}
          position={[6, 2, -4]}
          scale={3}
          color={accentColor}
        />
      </Environment>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={autoRotate}
        autoRotateSpeed={0.55}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 2.05}
      />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.85} intensity={0.45} />
      </EffectComposer>
    </>
  );
}

export function StudioCanvas({ modelPath, paintHex, accentColor, lightingMode, autoRotate }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.35, 6.2], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      className="h-full w-full"
    >
      <StudioStage
        accentColor={accentColor}
        lightingMode={lightingMode}
        autoRotate={autoRotate}
      />
      {modelPath && (
        <Suspense fallback={null}>
          <RealVehicleModel url={modelPath} paintHex={paintHex} />
        </Suspense>
      )}
    </Canvas>
  );
}
