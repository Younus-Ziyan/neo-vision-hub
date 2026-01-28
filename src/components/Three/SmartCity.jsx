import React from 'react';
import { useGLTF, Center } from '@react-three/drei';

export default function SmartCity({ type }) {
  // Map your button keys to the exact file names in your /public folder
  const modelMap = {
    smart_city: '/smart_city.glb',
    sejong: '/sejong.glb',
    songdo: '/songdo.glb'
  };

  const activePath = modelMap[type] || '/smart_city.glb';
  
  // Load the selected 3D model
  const { scene } = useGLTF(activePath);

  return (
    /* Center forces the model to [0,0,0] so the camera doesn't lose it */
    <Center top>
      <primitive 
        object={scene} 
        // Reduced scale to ensure the whole city fits the view
        scale={10} 
        position={[0, 0, 0]} 
        rotation={[0, -Math.PI / 4, 0]} 
      />
    </Center>
  );
}

// Preload all models to ensure instant switching without a "blink"
useGLTF.preload('/smart_city.glb');
useGLTF.preload('/sejong.glb');
useGLTF.preload('/songdo.glb');