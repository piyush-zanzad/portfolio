import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { Play, RotateCcw, AlertTriangle, HelpCircle } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

// Define the 6 face colors + internal black
const COLORS = {
  R: '#b71c1c', // Right - Red
  L: '#e65100', // Left - Orange
  U: '#f5f5f5', // Top - White
  D: '#facc15', // Bottom - Yellow
  F: '#15803d', // Front - Green
  B: '#1d4ed8', // Back - Blue
  I: '#18181b'  // Internal - Black
};

// Generates colors for each side of a cubie based on its position in the 3x3x3 grid
const getCubieMaterials = (x, y, z) => {
  return [
    x === 1 ? COLORS.R : COLORS.I,  // Right (+x)
    x === -1 ? COLORS.L : COLORS.I, // Left (-x)
    y === 1 ? COLORS.U : COLORS.I,  // Top (+y)
    y === -1 ? COLORS.D : COLORS.I, // Bottom (-y)
    z === 1 ? COLORS.F : COLORS.I,  // Front (+z)
    z === -1 ? COLORS.B : COLORS.I  // Back (-z)
  ];
};

// Cubie Mesh component
function Cubie({ position, materials, cubieRef }) {
  return (
    <mesh ref={cubieRef} position={position}>
      <boxGeometry args={[0.96, 0.96, 0.96]} />
      {materials.map((color, i) => (
        <meshStandardMaterial 
          key={i} 
          attach={`material-${i}`} 
          color={color} 
          roughness={0.2}
          metalness={0.1}
        />
      ))}
    </mesh>
  );
}

// Cube Manager containing 3D Logic
function Cube({ cubeRef, cubiesRef, setRotating }) {
  // Generate initial coordinates for 27 cubies
  const initialCubies = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        initialCubies.push({
          id: `${x},${y},${z}`,
          pos: [x, y, z],
          materials: getCubieMaterials(x, y, z)
        });
      }
    }
  }

  // Ref array for the 27 meshes
  const meshRefs = useRef([]);
  meshRefs.current = [];

  const addToRefs = (el) => {
    if (el && !meshRefs.current.includes(el)) {
      meshRefs.current.push(el);
    }
  };

  return (
    <group ref={cubeRef}>
      {initialCubies.map((c, i) => (
        <Cubie 
          key={c.id} 
          position={c.pos} 
          materials={c.materials} 
          cubieRef={addToRefs} 
        />
      ))}
    </group>
  );
}

export default function RubiksCube() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';
  const [isRotating, setIsRotating] = useState(false);
  const [history, setHistory] = useState([]);
  const [webglError, setWebglError] = useState(false);

  const cubeRef = useRef();
  const cubiesRef = useRef([]);

  // Check WebGL availability
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const supportsWebGL = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      if (!supportsWebGL) setWebglError(true);
    } catch (e) {
      setWebglError(true);
    }
  }, []);

  // Performs layer rotation
  const rotateLayer = (axis, layerValue, angle, directionLabel) => {
    if (isRotating || !cubeRef.current) return;
    setIsRotating(true);

    const children = cubeRef.current.children;
    const movingCubies = [];

    // Find all cubies in the rotating slice (using numerical thresholds to avoid precision issues)
    for (let i = 0; i < children.length; i++) {
      const cubie = children[i];
      let val = 0;
      if (axis === 'x') val = cubie.position.x;
      else if (axis === 'y') val = cubie.position.y;
      else if (axis === 'z') val = cubie.position.z;

      if (Math.abs(val - layerValue) < 0.2) {
        movingCubies.push(cubie);
      }
    }

    // Create a temporary pivot group
    const pivot = new THREE.Group();
    cubeRef.current.add(pivot);

    // Attach moving cubies to the pivot
    movingCubies.forEach((cubie) => {
      pivot.attach(cubie);
    });

    // Animate rotation using GSAP
    const duration = 0.45;
    const rotationVars = {};
    rotationVars[axis] = angle;
    rotationVars.ease = 'power2.out';
    rotationVars.onComplete = () => {
      // Detach and clean up
      const tempArray = [...pivot.children];
      tempArray.forEach((cubie) => {
        cubeRef.current.attach(cubie);
        
        // Round positions to snap to 3D grid points
        cubie.position.x = Math.round(cubie.position.x);
        cubie.position.y = Math.round(cubie.position.y);
        cubie.position.z = Math.round(cubie.position.z);
        
        // Update orientations
        cubie.rotation.x = Math.round(cubie.rotation.x / (Math.PI / 2)) * (Math.PI / 2);
        cubie.rotation.y = Math.round(cubie.rotation.y / (Math.PI / 2)) * (Math.PI / 2);
        cubie.rotation.z = Math.round(cubie.rotation.z / (Math.PI / 2)) * (Math.PI / 2);
      });

      cubeRef.current.remove(pivot);
      setIsRotating(false);
      if (directionLabel) {
        setHistory((prev) => [...prev, directionLabel]);
      }
    };

    gsap.to(pivot.rotation, rotationVars);
  };

  // Scrambles the cube
  const scramble = () => {
    if (isRotating) return;
    const moves = [
      { axis: 'y', val: 1, label: 'U' },
      { axis: 'y', val: -1, label: 'D' },
      { axis: 'x', val: 1, label: 'R' },
      { axis: 'x', val: -1, label: 'L' },
      { axis: 'z', val: 1, label: 'F' },
      { axis: 'z', val: -1, label: 'B' }
    ];

    let count = 0;
    const maxMoves = 10;
    
    const nextScrambleMove = () => {
      if (count >= maxMoves) return;
      const move = moves[Math.floor(Math.random() * moves.length)];
      const dir = Math.random() > 0.5 ? 1 : -1;
      const angle = (Math.PI / 2) * dir;
      const label = move.label + (dir === -1 ? "'" : '');
      
      rotateLayer(move.axis, move.val, angle, null);
      
      count++;
      // Wait for previous rotation to finish before starting next
      setTimeout(nextScrambleMove, 550);
    };

    setHistory([]);
    nextScrambleMove();
  };

  // Animated solve demonstration
  const autoSolve = () => {
    if (isRotating) return;
    if (history.length === 0) {
      alert('Cube is already solved or not scrambled through controls!');
      return;
    }

    // Play moves in reverse order with inverse directions
    const solveMoves = [...history].reverse();
    let index = 0;

    const nextSolveMove = () => {
      if (index >= solveMoves.length) {
        setHistory([]);
        setIsRotating(false);
        alert('Solved!');
        return;
      }

      const moveStr = solveMoves[index];
      const baseMove = moveStr[0];
      const isPrime = moveStr.includes("'");

      let axis = 'y';
      let val = 1;
      
      if (baseMove === 'U') { axis = 'y'; val = 1; }
      else if (baseMove === 'D') { axis = 'y'; val = -1; }
      else if (baseMove === 'R') { axis = 'x'; val = 1; }
      else if (baseMove === 'L') { axis = 'x'; val = -1; }
      else if (baseMove === 'F') { axis = 'z'; val = 1; }
      else if (baseMove === 'B') { axis = 'z'; val = -1; }

      // Inverse direction for solving
      const angle = (Math.PI / 2) * (isPrime ? 1 : -1);
      
      rotateLayer(axis, val, angle, null);
      index++;
      setTimeout(nextSolveMove, 550);
    };

    nextSolveMove();
  };

  // Rotate layer shortcuts
  const rotateU = () => rotateLayer('y', 1, -Math.PI / 2, 'U');
  const rotateUi = () => rotateLayer('y', 1, Math.PI / 2, "U'");
  const rotateD = () => rotateLayer('y', -1, Math.PI / 2, 'D');
  const rotateDi = () => rotateLayer('y', -1, -Math.PI / 2, "D'");
  
  const rotateR = () => rotateLayer('x', 1, -Math.PI / 2, 'R');
  const rotateRi = () => rotateLayer('x', 1, Math.PI / 2, "R'");
  const rotateL = () => rotateLayer('x', -1, Math.PI / 2, 'L');
  const rotateLi = () => rotateLayer('x', -1, -Math.PI / 2, "L'");
  
  const rotateF = () => rotateLayer('z', 1, -Math.PI / 2, 'F');
  const rotateFi = () => rotateLayer('z', 1, Math.PI / 2, "F'");
  const rotateB = () => rotateLayer('z', -1, Math.PI / 2, 'B');
  const rotateBi = () => rotateLayer('z', -1, -Math.PI / 2, "B'");

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-0">
      {/* 3D Canvas Side */}
      <div className="flex-1 min-h-[300px] md:min-h-0 relative bg-black/35 flex items-center justify-center">
        {webglError ? (
          <div className="flex flex-col items-center gap-2 p-6 text-center text-red-400">
            <AlertTriangle size={32} />
            <span className="text-sm font-semibold">WebGL Unavailable</span>
            <span className="text-xs text-gray-400 max-w-xs">Your browser or device does not support WebGL. Please test in a modern browser with GPU acceleration.</span>
          </div>
        ) : (
          <>
            <Canvas camera={{ position: [4, 4, 4], fov: 45 }}>
              <ambientLight intensity={1.2} />
              <pointLight position={[10, 10, 10]} intensity={1.5} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} />
              <Suspense fallback={null}>
                <Cube cubeRef={cubeRef} setRotating={setIsRotating} />
              </Suspense>
              <OrbitControls enableZoom={true} enablePan={false} minDistance={3} maxDistance={10} />
            </Canvas>
            <div className="absolute bottom-3 right-3 text-[10px] text-gray-500 font-medium select-none pointer-events-none">
              Drag to orbit cube | Scroll to zoom
            </div>
          </>
        )}
      </div>

      {/* Control Panel Side */}
      <div className={`w-full md:w-80 border-t md:border-t-0 md:border-l p-4 flex flex-col gap-4 ${
        isDarkMode ? 'border-white/5 bg-zinc-950/45' : 'border-black/5 bg-white/45'
      }`}>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Project 1 Showcase</span>
          <h2 className="text-sm font-bold text-gray-900 dark:text-white my-0.5">3D Rubik's Cube Solver</h2>
          <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono">React Three Fiber, GSAP, CSS</span>
        </div>

        <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-normal">
          Interactive digital twin of a Rubik's Cube. Scramble it randomly, make manual turns, or trigger the reverse solve routine using GSAP timelines.
        </p>

        {/* Quick controls */}
        <div className="flex gap-2">
          <button 
            onClick={scramble}
            disabled={isRotating}
            className="flex-1 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <RotateCcw size={12} /> Scramble
          </button>
          <button 
            onClick={autoSolve}
            disabled={isRotating || history.length === 0}
            className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Play size={12} /> Auto Solve
          </button>
        </div>

        {/* Manual face turn buttons grid */}
        <div className="flex flex-col gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-400">Manual Layer Controls</span>
          
          <div className="grid grid-cols-3 gap-1.5">
            <button onClick={rotateU} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">U (Top)</button>
            <button onClick={rotateR} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">R (Right)</button>
            <button onClick={rotateF} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">F (Front)</button>
            
            <button onClick={rotateUi} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">U'</button>
            <button onClick={rotateRi} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">R'</button>
            <button onClick={rotateFi} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">F'</button>

            <button onClick={rotateD} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">D (Bottom)</button>
            <button onClick={rotateL} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">L (Left)</button>
            <button onClick={rotateB} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">B (Back)</button>
            
            <button onClick={rotateDi} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">D'</button>
            <button onClick={rotateLi} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">L'</button>
            <button onClick={rotateBi} disabled={isRotating} className="py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[10px] font-bold text-gray-800 dark:text-gray-200 disabled:opacity-50 cursor-pointer">B'</button>
          </div>
        </div>

        {/* History / Move Log */}
        <div className="flex-1 flex flex-col min-h-0 border-t border-black/5 dark:border-white/5 pt-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-400">Scramble Log ({history.length} moves)</span>
          <div className={`flex-1 overflow-y-auto p-2 rounded-lg mt-1.5 font-mono text-[10px] leading-relaxed break-all max-h-24 md:max-h-none border ${
            isDarkMode ? 'bg-black/20 border-white/5 text-gray-300' : 'bg-white border-slate-200 text-gray-800'
          }`}>
            {history.length === 0 ? (
              <span className="text-gray-400 italic">No turns logged yet.</span>
            ) : (
              history.join(' → ')
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
