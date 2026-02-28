import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";


export default function Experience() {
  const scrollY = useRef(0);
  const knotRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    scrollY.current = window.scrollY;
  }, []);

  useFrame((state, delta) => {
    state.gl.setClearAlpha(0);
    state.camera.position.y = scrollY.current;
    if (!knotRef.current) return;
    knotRef.current.rotation.y += delta;
  });

  return (
    <>
      <ambientLight intensity={1} />
      <mesh ref={knotRef} scale={[0.5, 0.5, 0.5]}>
        <torusKnotGeometry />
        <meshNormalMaterial />
      </mesh>

      {/* <mesh position={[0, -4, 0]}>
        <boxGeometry />
        <meshBasicMaterial color="red" />
      </mesh> */}
    </>
  );
}
