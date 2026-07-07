import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DDeviceProps {
  scrollProgress?: number;
}

export const Hero3DDevice: React.FC<Hero3DDeviceProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight || 800;
      // Calculate normalized scroll progress for the hero section (0 to 1+)
      const progress = Math.min(Math.max(scrollY / (viewportHeight * 1.2), 0), 1);
      scrollRef.current = progress;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current = {
        x: (e.clientX / innerWidth) * 2 - 1,
        y: -(e.clientY / innerHeight) * 2 + 1
      };
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- Three.js Setup ---
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xff9900, 2.5); // Amazon Orange Accent
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x00e676, 2.0); // Clean Green Accent
    dirLight2.position.set(-5, -5, 3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 1.5, 10);
    pointLight.position.set(0, 0, 4);
    scene.add(pointLight);

    // --- Build 3D Smartphone / Scanner Device ---
    const deviceGroup = new THREE.Group();

    // Body (Rounded box simulation using standard box + cylinder edges or rounded box geometry)
    const bodyGeo = new THREE.BoxGeometry(2.4, 4.8, 0.25);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a2332, // Deep surface #232F3E
      metalness: 0.8,
      roughness: 0.2,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9
    });
    const phoneBody = new THREE.Mesh(bodyGeo, bodyMat);
    deviceGroup.add(phoneBody);

    // Screen (Front OLED display)
    const screenGeo = new THREE.PlaneGeometry(2.2, 4.6);
    const screenMat = new THREE.MeshBasicMaterial({
      color: 0x0f1111, // Deep Dark bg #0F1111
    });
    const phoneScreen = new THREE.Mesh(screenGeo, screenMat);
    phoneScreen.position.z = 0.13;
    deviceGroup.add(phoneScreen);

    // Scanner UI on Screen (Glowing green laser scanner box)
    const uiBoxGeo = new THREE.RingGeometry(0.5, 0.55, 32);
    const uiBoxMat = new THREE.MeshBasicMaterial({ color: 0x00e676, side: THREE.DoubleSide });
    const uiRing = new THREE.Mesh(uiBoxGeo, uiBoxMat);
    uiRing.position.set(0, 0.5, 0.14);
    deviceGroup.add(uiRing);

    // Opluma Score Badge 3D mockup on screen
    const badgeGeo = new THREE.PlaneGeometry(1.4, 0.5);
    const badgeMat = new THREE.MeshBasicMaterial({ color: 0x00e676 });
    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.position.set(0, -1.0, 0.14);
    deviceGroup.add(badgeMesh);

    // Rear Camera Module (High-tech triple lens cluster)
    const camIslandGeo = new THREE.BoxGeometry(1.1, 1.3, 0.1);
    const camIslandMat = new THREE.MeshPhysicalMaterial({ color: 0x0f1111, metalness: 0.9, roughness: 0.1 });
    const camIsland = new THREE.Mesh(camIslandGeo, camIslandMat);
    camIsland.position.set(-0.5, 1.5, -0.15);
    deviceGroup.add(camIsland);

    // Glowing Lenses
    const lensGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.15, 32);
    const lensMat1 = new THREE.MeshStandardMaterial({ color: 0x00e676, emissive: 0x00e676, emissiveIntensity: 0.6 });
    const lensMat2 = new THREE.MeshStandardMaterial({ color: 0xff9900, emissive: 0xff9900, emissiveIntensity: 0.6 });

    const lens1 = new THREE.Mesh(lensGeo, lensMat1);
    lens1.rotation.x = Math.PI / 2;
    lens1.position.set(-0.5, 1.8, -0.2);
    deviceGroup.add(lens1);

    const lens2 = new THREE.Mesh(lensGeo, lensMat2);
    lens2.rotation.x = Math.PI / 2;
    lens2.position.set(-0.5, 1.2, -0.2);
    deviceGroup.add(lens2);

    // Floating Holographic Rings around the device
    const ringGeo1 = new THREE.TorusGeometry(3.2, 0.02, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xff9900, transparent: true, opacity: 0.4 });
    const haloRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    haloRing1.rotation.x = Math.PI / 3;
    deviceGroup.add(haloRing1);

    const ringGeo2 = new THREE.TorusGeometry(3.8, 0.015, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x00e676, transparent: true, opacity: 0.3 });
    const haloRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    haloRing2.rotation.y = Math.PI / 4;
    deviceGroup.add(haloRing2);

    scene.add(deviceGroup);

    // Initial tilt
    deviceGroup.rotation.x = 0.2;
    deviceGroup.rotation.y = -0.4;

    // --- Animation Loop ---
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      const scrollP = scrollRef.current;
      const mouse = mouseRef.current;

      // 1. Dynamic Rotation on Y and Z axes linked to scroll!
      // As scroll progresses from 0 to 1, Y rotates full 360 deg (2*PI) and Z tilts
      const targetRotY = -0.4 + scrollP * Math.PI * 2.2 + mouse.x * 0.3;
      const targetRotZ = scrollP * Math.PI * 0.4 - mouse.y * 0.15;
      const targetRotX = 0.2 + Math.sin(elapsedTime * 1.5) * 0.08 + scrollP * 0.6;

      // Smooth lerp for 60fps feel
      deviceGroup.rotation.y += (targetRotY - deviceGroup.rotation.y) * 0.08;
      deviceGroup.rotation.z += (targetRotZ - deviceGroup.rotation.z) * 0.08;
      deviceGroup.rotation.x += (targetRotX - deviceGroup.rotation.x) * 0.08;

      // 2. Scale Up and Seamlessly Transition to background!
      // When scroll advances, scale increases from 1.0 up to 2.4 while shifting Z position
      const targetScale = 1.0 + scrollP * 1.5;
      deviceGroup.scale.set(targetScale, targetScale, targetScale);

      // Shift position slightly as user scrolls to make room for fading in text
      deviceGroup.position.y = Math.sin(elapsedTime * 2) * 0.15 - scrollP * 1.2;
      deviceGroup.position.x = scrollP * 1.5; // shift to background right as text fades in left

      // Animate rings
      haloRing1.rotation.z = elapsedTime * 0.4;
      haloRing2.rotation.x = elapsedTime * 0.3 + Math.PI / 4;
      uiRing.scale.set(1 + Math.sin(elapsedTime * 5) * 0.1, 1 + Math.sin(elapsedTime * 5) * 0.1, 1);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const newW = containerRef.current.clientWidth;
      const newH = containerRef.current.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[600px] relative flex items-center justify-center">
      {/* Glow Backdrop */}
      <div className="absolute w-64 md:w-96 h-64 md:h-96 bg-[#00E676]/15 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute w-64 md:w-96 h-64 md:h-96 bg-[#FF9900]/15 rounded-full blur-3xl -z-10 translate-x-20 translate-y-20 animate-pulse"></div>
      
      {/* Three.js Canvas mount */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing z-10" />
    </div>
  );
};
