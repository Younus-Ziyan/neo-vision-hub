import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import SmartCity from './SmartCity';

const Scene = ({ modelType }) => {
  return (
    <Canvas shadows dpr={[1, 2]}>
      {/* CAMERA: Positioned further away [X, Y, Z] and tilted down */}
      <PerspectiveCamera 
        makeDefault 
        position={[28, 20, 28]} 
        fov={30} 
        near={0.1}
        far={1000}
      />
      
      <color attach="background" args={['#050505']} />
      
      {/* LIGHTING: Stronger intensity to highlight the white geometry */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 20, 10]} intensity={2.5} castShadow />
      <pointLight position={[-10, -10, -10]} color="#3b82f6" intensity={1.5} />

      <Suspense fallback={null}>
        {/* We keep the group position at y: -2 to sit on the shadow floor */}
        <group position={[0, -2, 0]}>
          <SmartCity key={modelType} type={modelType} />
        </group>
        
        <Environment preset="city" />
        <ContactShadows 
          position={[0, -0.01, 0]} 
          opacity={0.5} 
          scale={40} 
          blur={2} 
          far={4.5} 
        />
      </Suspense>

      <OrbitControls 
        makeDefault 
        enableZoom={true} // Enabled so you can find the perfect final distance
        autoRotate 
        autoRotateSpeed={0.4}
        target={[0, 0, 0]}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  );
};

export default Scene;