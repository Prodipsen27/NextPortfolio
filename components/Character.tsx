// components/Character.tsx
"use client";

import { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Group } from "three";

export default function Character() {
  const group = useRef<Group>(null);
  
  // Load the model and animations
  const { scene, animations } = useGLTF("/models/character.glb");
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Dynamically play the first available animation
    const actionName = actions ? Object.keys(actions)[0] : null;
    if (actions && actionName) {
      actions[actionName]?.play();
    }
  }, [actions]);

  return (
    <group ref={group}>
      <primitive object={scene} scale={2} position={[0, -2, 0]} />
    </group>
  );
}

// Pre-load the model to prevent visual popping
useGLTF.preload("/models/character.glb");