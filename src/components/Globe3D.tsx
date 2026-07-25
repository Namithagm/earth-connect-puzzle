import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PuzzlePiece } from '../types';

interface Globe3DProps {
  puzzlePieces?: PuzzlePiece[];
  selectedPieceId?: string | null;
  onSlotClick?: (slotIndex: number) => void;
  autoRotate?: boolean;
  restorationPercentage?: number;
  highlightSlotIndex?: number | null;
  planetType?: string; // 'earth', 'mars', 'moon', 'jupiter', 'saturn'
}

export const Globe3D: React.FC<Globe3DProps> = ({
  puzzlePieces = [],
  selectedPieceId = null,
  onSlotClick,
  autoRotate = true,
  restorationPercentage = 70,
  highlightSlotIndex = null,
  planetType = 'earth',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const globeGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 340;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4.2;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Main Group
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);
    globeGroupRef.current = mainGroup;

    // Colors based on planet type
    let baseColor = 0x0a1931;
    let gridColor = 0x00f2fe;
    let atmosphereColor = 0x00f2fe;

    if (planetType === 'mars') {
      baseColor = 0x3d0c02;
      gridColor = 0xff4b1f;
      atmosphereColor = 0xff9068;
    } else if (planetType === 'moon') {
      baseColor = 0x1f2937;
      gridColor = 0x93c5fd;
      atmosphereColor = 0xe0eafc;
    } else if (planetType === 'jupiter') {
      baseColor = 0x31101e;
      gridColor = 0xf857a6;
      atmosphereColor = 0xff5858;
    } else if (planetType === 'saturn') {
      baseColor = 0x2b1e09;
      gridColor = 0xf7b733;
      atmosphereColor = 0xfc4a1a;
    }

    // Globe Base Sphere
    const globeGeometry = new THREE.SphereGeometry(1.5, 36, 36);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: baseColor,
      emissive: baseColor,
      emissiveIntensity: 0.2,
      shininess: 30,
      wireframe: false,
    });
    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial);
    mainGroup.add(globeMesh);

    // Tech Holographic Grid Overlay
    const gridGeometry = new THREE.SphereGeometry(1.51, 24, 24);
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: gridColor,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    mainGroup.add(gridMesh);

    // Atmosphere Outer Glow
    const atmosGeometry = new THREE.SphereGeometry(1.65, 32, 32);
    const atmosMaterial = new THREE.MeshBasicMaterial({
      color: atmosphereColor,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeometry, atmosMaterial);
    mainGroup.add(atmosMesh);

    // Particle Rings around Earth
    const ringParticlesCount = 80;
    const ringGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(ringParticlesCount * 3);
    for (let i = 0; i < ringParticlesCount; i++) {
      const angle = (i / ringParticlesCount) * Math.PI * 2;
      const radius = 2.1 + Math.random() * 0.3;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.2;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    ringGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ringMaterial = new THREE.PointsMaterial({
      color: gridColor,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const ringPoints = new THREE.Points(ringGeometry, ringMaterial);
    ringPoints.rotation.x = Math.PI * 0.15;
    mainGroup.add(ringPoints);

    // Generate Target Slot Sockets on Globe
    const slotGroup = new THREE.Group();
    mainGroup.add(slotGroup);

    const slotCoords = [
      { lat: 20, lng: -80 },  // North America
      { lat: -15, lng: -60 }, // South America
      { lat: 50, lng: 20 },   // Europe/Eurasia
      { lat: 0, lng: 20 },    // Africa
      { lat: -25, lng: 135 }, // Australia
      { lat: -75, lng: 0 },   // Antarctica
    ];

    slotCoords.forEach((coord, index) => {
      const phi = (90 - coord.lat) * (Math.PI / 180);
      const theta = (coord.lng + 180) * (Math.PI / 180);
      const radius = 1.52;

      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);

      const pieceForSlot = puzzlePieces.find((p) => p.slotIndex === index);
      const isPlaced = pieceForSlot?.placed ?? (index < Math.floor((restorationPercentage / 100) * slotCoords.length));
      const isHighlighted = highlightSlotIndex === index;

      // Socket Ring Marker
      const markerGeo = new THREE.RingGeometry(0.12, 0.16, 16);
      const markerMat = new THREE.MeshBasicMaterial({
        color: isPlaced ? 0x00f5a0 : isHighlighted ? 0xffd200 : gridColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isPlaced ? 0.9 : isHighlighted ? 1 : 0.6,
      });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.set(x, y, z);
      markerMesh.lookAt(0, 0, 0);
      slotGroup.add(markerMesh);

      // Placed Continent Fragment Node
      if (isPlaced) {
        const fragGeo = new THREE.SphereGeometry(0.18, 12, 12);
        const fragMat = new THREE.MeshPhongMaterial({
          color: 0x00f5a0,
          emissive: 0x00f5a0,
          emissiveIntensity: 0.5,
          shininess: 80,
        });
        const fragMesh = new THREE.Mesh(fragGeo, fragMat);
        fragMesh.position.set(x, y, z);
        slotGroup.add(fragMesh);
      }
    });

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // Mouse & Touch Drag Controls
    const handleMouseDown = (e: MouseEvent | TouchEvent) => {
      isDraggingRef.current = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePositionRef.current = { x: clientX, y: clientY };
    };

    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current || !mainGroup) return;

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - previousMousePositionRef.current.x;
      const deltaY = clientY - previousMousePositionRef.current.y;

      mainGroup.rotation.y += deltaX * 0.01;
      mainGroup.rotation.x += deltaY * 0.01;

      previousMousePositionRef.current = { x: clientX, y: clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handleMouseDown);
    domElement.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    domElement.addEventListener('touchstart', handleMouseDown);
    domElement.addEventListener('touchmove', handleMouseMove);
    window.addEventListener('touchend', handleMouseUp);

    // Animation Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (autoRotate && !isDraggingRef.current && mainGroup) {
        mainGroup.rotation.y += 0.003;
      }

      ringPoints.rotation.z += 0.001;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      domElement.removeEventListener('mousedown', handleMouseDown);
      domElement.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      domElement.removeEventListener('touchstart', handleMouseDown);
      domElement.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [puzzlePieces, planetType, autoRotate, restorationPercentage, highlightSlotIndex]);

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <div
        ref={mountRef}
        className="w-[320px] h-[320px] sm:w-[350px] sm:h-[350px] cursor-grab active:cursor-grabbing flex items-center justify-center"
      />

      {/* Orbit Gesture Indicator Overlay */}
      <div className="absolute bottom-1 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-cyan-500/20 text-[10px] text-cyan-300 font-mono flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span>Drag 360° to Rotate Globe</span>
      </div>
    </div>
  );
};
