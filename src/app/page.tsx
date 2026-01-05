"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  User,
  Map,
  Briefcase,
  Zap,
  Mail,
  Star,
  Terminal,
  Github,
  Linkedin,
} from "lucide-react";

/* -------------------------
   Types
   ------------------------- */
declare global {
  interface Window {
    startZoom?: () => void;
  }
}

type ResumeHeader = {
  name: string;
  title: string;
  uid: string;
  server: string;
  email: string;
  level: string;
  worldLevel: string;
};

type Experience = {
  company: string;
  role: string;
  period: string;
  element: string;
  desc: string;
  tech: string[];
};

type Project = {
  title: string;
  type: string;
  tech: string;
  desc: string;
};

type Skill = {
  name: string;
  level: number;
  constellation: string;
};

type Resume = {
  header: ResumeHeader;
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
};

/* -------------------------
   Mock Data (typed)
   ------------------------- */
const RESUME_DATA: Resume = {
  header: {
    name: "Jitin Raju",
    title: "Full Stack Developer",
    uid: "93808-92511",
    server: "Asia / Full Stack",
    email: "jitin4530@gmail.com",
    level: "LVL 81",
    worldLevel: "8",
  },
  experience: [
    {
      company: "Atria Foundation",
      role: "Full Stack Developer Intern",
      period: "Feb 2025 - Present",
      element: "Pyro",
      desc: "Enhanced cross-platform PWA using React.js & Native. Reduced API latency by 40%.",
      tech: ["React", "Node.js", "Sequelize"],
    },
    {
      company: "Krumble",
      role: "UI/UX Designer",
      period: "Apr 2024 - Sep 2024",
      element: "Hydro",
      desc: "Designed Unmute (mental health platform). Created design systems with 50+ components in Figma.",
      tech: ["Figma", "UI/UX", "Design Systems"],
    },
    {
      company: "LoklBiz",
      role: "Web Developer Intern",
      period: "Feb 2025 - Aug 2025",
      element: "Geo",
      desc: "Built scalable e-commerce platform (MERN). Improved load times by 45%.",
      tech: ["MERN", "SEO", "CI/CD"],
    },
  ],
  projects: [
    {
      title: "3D Tutor AI",
      type: "Legendary Quest",
      tech: "Next.js, Manim, LLMs",
      desc: "AI-driven education platform transforming PDFs into 7 interactive learning formats.",
    },
    {
      title: "Git Bounty Web3",
      type: "World Quest",
      tech: "React, Solidity, MongoDB",
      desc: "Bounty marketplace connecting 100+ orgs with devs via GitHub & Blockchain.",
    },
    {
      title: "TEDx AtriaIT",
      type: "Event",
      tech: "React, GSAP, Tailwind",
      desc: "Official website with motion-driven storytelling for 1000+ concurrent users.",
    },
  ],
  skills: [
    { name: "React.js / Next.js", level: 10, constellation: "C6" },
    { name: "Node.js / Express", level: 9, constellation: "C4" },
    { name: "Tailwind / UI Design", level: 10, constellation: "C6" },
    { name: "Python / AI Ops", level: 8, constellation: "C2" },
    { name: "Database (SQL/NoSQL)", level: 8, constellation: "C3" },
  ],
};

/* -------------------------
   ThreeLoginScreen
   ------------------------- */
type ThreeLoginScreenProps = {
  onStart: () => void;
};

const ThreeLoginScreen: React.FC<ThreeLoginScreenProps> = ({ onStart }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Local references that the cleanup will close over
    let renderer: THREE.WebGLRenderer | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let scene: THREE.Scene | null = null;
    let frameId = 0;
    let isZooming = false;
    const createdObjects: THREE.Object3D[] = []; // to dispose later

    const initThree = () => {
      const mount = mountRef.current;
      if (!mount) return;

      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;

      // Scene
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x87ceeb);
      scene.fog = new THREE.FogExp2(0x87ceeb, 0.002);

      // Camera
      camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
      camera.position.set(0, 5, 20);

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.appendChild(renderer.domElement);

      // Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffd700, 0.8);
      dirLight.position.set(50, 50, -50);
      dirLight.castShadow = true;
      scene.add(dirLight);

      // Path
      const pathGeometry = new THREE.BoxGeometry(4, 0.5, 100);
      const pathMaterial = new THREE.MeshStandardMaterial({ color: 0xf5f5f5 });
      const path = new THREE.Mesh(pathGeometry, pathMaterial);
      path.position.set(0, -2, -30);
      path.receiveShadow = true;
      scene.add(path);
      createdObjects.push(path);

      // Floating Stones
      for (let i = 0; i < 8; i++) {
        const size = Math.random() * 2 + 1;
        const stoneGeo = new THREE.BoxGeometry(size, 0.5, size);
        const stone = new THREE.Mesh(stoneGeo, pathMaterial);
        stone.position.set(
          (Math.random() - 0.5) * 25,
          Math.random() * 5 - 2,
          -Math.random() * 40 + 10,
        );
        stone.rotation.set(Math.random(), Math.random(), Math.random());
        scene.add(stone);
        createdObjects.push(stone);
      }

      // Pillars
      const pillarGeometry = new THREE.CylinderGeometry(1, 1, 15, 32);
      const pillarMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
      });
      const ringGeo = new THREE.TorusGeometry(1.2, 0.1, 16, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });

      const pillars: THREE.Mesh[] = [];
      for (let i = 0; i < 10; i++) {
        const zPos = -i * 15 - 10;

        const pLeft = new THREE.Mesh(pillarGeometry, pillarMaterial);
        pLeft.position.set(-8, 4, zPos);
        pLeft.castShadow = true;
        scene.add(pLeft);
        pillars.push(pLeft);
        createdObjects.push(pLeft);

        const rLeft = new THREE.Mesh(ringGeo, ringMat);
        rLeft.rotation.x = Math.PI / 2;
        rLeft.position.set(-8, 10, zPos);
        scene.add(rLeft);
        createdObjects.push(rLeft);

        const pRight = new THREE.Mesh(pillarGeometry, pillarMaterial);
        pRight.position.set(8, 4, zPos);
        pRight.castShadow = true;
        scene.add(pRight);
        pillars.push(pRight);
        createdObjects.push(pRight);

        const rRight = new THREE.Mesh(ringGeo, ringMat);
        rRight.rotation.x = Math.PI / 2;
        rRight.position.set(8, 10, zPos);
        scene.add(rRight);
        createdObjects.push(rRight);
      }

      // Door + glow
      const doorGeo = new THREE.CircleGeometry(5, 32);
      const doorMat = new THREE.MeshBasicMaterial({
        color: 0xffffaa,
        side: THREE.DoubleSide,
      });
      const door = new THREE.Mesh(doorGeo, doorMat);
      door.position.set(0, 5, -80);
      scene.add(door);
      createdObjects.push(door);

      const glowGeo = new THREE.CircleGeometry(12, 32);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0xffffee,
        transparent: true,
        opacity: 0.4,
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.set(0, 5, -81);
      scene.add(glow);
      createdObjects.push(glow);

      setIsLoaded(true);

      // Animation loop
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);

        if (!camera || !renderer || !scene) return;

        if (!isZooming) {
          const time = Date.now() * 0.0005;
          camera.position.x = Math.sin(time) * 0.5;
          camera.position.y = 5 + Math.cos(time * 0.8) * 0.2;
        } else {
          // clamp zoom so camera doesn't pass through near plane
          camera.position.z = Math.max(camera.position.z - 1.5, -200);
        }

        camera.lookAt(0, 5, -80);
        renderer.render(scene, camera);
      };
      animate();

      // Provide a global trigger to start zooming (safe; typed)
      window.startZoom = () => {
        isZooming = true;
      };

      // Responsive handler
      const handleResize = () => {
        if (!mountRef.current || !renderer || !camera) return;
        const w = mountRef.current.clientWidth || window.innerWidth;
        const h = mountRef.current.clientHeight || window.innerHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      window.addEventListener("resize", handleResize);
    }; // end initThree

    initThree();

    // Cleanup on unmount
    return () => {
      // Remove global
      delete window.startZoom;

      // cancel animation
      if (frameId) cancelAnimationFrame(frameId);

      // remove renderer DOM
      if (mountRef.current) {
        const el = mountRef.current;
        // renderer may be null if init failed
        const canvas = el.querySelector("canvas");
        if (canvas) el.removeChild(canvas);
      }

      // Dispose objects and materials to free GPU memory
      try {
        // traverse and dispose
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (/* renderer exists */ true) {
          // We cannot reliably access scene here due to closures if init failed,
          // but createdObjects contains all objects we added.
          for (const obj of createdObjects) {
            if ((obj as THREE.Mesh).geometry) {
              (obj as THREE.Mesh).geometry?.dispose?.();
            }
            const mat = (obj as THREE.Mesh).material;
            if (Array.isArray(mat)) {
              mat.forEach((m) => m.dispose && m.dispose());
            } else {
              mat?.dispose && mat.dispose();
            }
          }
        }
      } catch (e) {
        // ignore disposal errors - best-effort
        // console.warn("dispose error", e);
      }
      window.removeEventListener("resize", () => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStartClick = () => {
    if (window.startZoom) window.startZoom();
    onStart();
  };

  return (
    <div className="relative w-full h-screen bg-blue-200">
      <div ref={mountRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-white/60 pointer-events-none z-0" />

      {isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
          <div className="mb-16 text-center pointer-events-auto transform transition-transform hover:scale-105 duration-500">
            <h1
              className="text-6xl md:text-8xl font-bold text-white drop-shadow-lg tracking-wider"
              style={{
                fontFamily: "serif",
                textShadow: "0 4px 20px rgba(0,100,255,0.3)",
              }}
            >
              JITIN RAJU
            </h1>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="h-2px w-12 bg-white/50" />
              <p className="text-blue-900 font-bold tracking-[0.5em] text-sm bg-white/80 py-1 px-4 rounded-sm shadow-lg backdrop-blur-sm">
                THE ADVENTURE
              </p>
              <div className="h-2px w-12 bg-white/50" />
            </div>
          </div>

          <div
            onClick={handleStartClick}
            className="pointer-events-auto cursor-pointer group relative mt-8"
          >
            <div className="w-80 h-16 bg-white/10 backdrop-blur-md border-y border-white/60 flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:bg-white/20 group-hover:w-96">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent translate-x-full group-hover:animate-shine" />
              <span className="text-2xl text-slate-800 font-serif font-bold tracking-widest drop-shadow-sm group-hover:text-white transition-colors">
                CLICK TO BEGIN
              </span>
            </div>

            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-10 bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,1)]" />
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-2 h-10 bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,1)]" />
          </div>

          <div className="mt-12 pointer-events-auto bg-black/30 backdrop-blur-md px-6 py-2 rounded flex items-center gap-4 border border-white/10 hover:bg-black/50 transition-colors">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,1)]" />
            <span className="text-yellow-100 font-serif tracking-widest text-xs uppercase">
              {RESUME_DATA.header.server}
            </span>
            <span className="text-slate-400 text-xs border-l border-white/20 pl-4">
              UID: {RESUME_DATA.header.uid}
            </span>
          </div>
        </div>
      )}

      {!isLoaded && (
        <div className="absolute inset-0 z-50 bg-white flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-yellow-500 rounded-full animate-spin" />
            <p className="text-slate-500 font-serif tracking-widest text-sm">
              Constructing Teyvat...
            </p>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%) skewX(-15deg);
          }
          100% {
            transform: translateX(100%) skewX(-15deg);
          }
        }
        .group-hover\\:animate-shine:hover {
          animation: shine 1s infinite;
        }
      `}</style>
    </div>
  );
};

/* -------------------------
   Dashboard & Panels
   ------------------------- */

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "profile" | "experience" | "projects" | "skills" | "contact"
  >("profile");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const menuItems = [
    { id: "profile", label: "Profile", icon: User, color: "text-yellow-400" },
    {
      id: "experience",
      label: "Quests",
      icon: Briefcase,
      color: "text-red-400",
    },
    { id: "projects", label: "Archive", icon: Map, color: "text-green-400" },
    { id: "skills", label: "Talents", icon: Zap, color: "text-purple-400" },
    { id: "contact", label: "Mail", icon: Mail, color: "text-blue-400" },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfilePanel />;
      case "experience":
        return <ExperiencePanel />;
      case "projects":
        return <ProjectsPanel />;
      case "skills":
        return <SkillsPanel />;
      case "contact":
        return <ContactPanel />;
      default:
        return <ProfilePanel />;
    }
  };

  return (
    <div
      className={`relative w-full h-screen bg-slate-900 overflow-hidden flex transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
    >
      <div className="absolute inset-0 bg-linear-to-br from-slate-800 to-slate-900 z-0">
        <div className="absolute w-full h-full opacity-20 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-length:20px_20px" />
      </div>

      <div className="w-20 md:w-24 lg:w-64 h-full bg-slate-900/90 backdrop-blur-xl border-r border-white/10 z-20 flex flex-col pt-8 relative shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-yellow-500 to-transparent opacity-50" />
        <div className="hidden lg:flex flex-col items-center mb-8 px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-linear-to-br from-yellow-200 to-yellow-500 p-1 shadow-lg mb-3">
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
              <User size={40} className="text-yellow-100" />
            </div>
          </div>
          <h2 className="text-yellow-100 font-bold text-lg">
            {RESUME_DATA.header.name}
          </h2>
          <p className="text-slate-400 text-xs uppercase tracking-wider">
            {RESUME_DATA.header.level}
          </p>
        </div>

        <nav className="flex-1 flex flex-col gap-2 px-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`group relative flex items-center p-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id
                  ? "bg-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.1)]"
                  : "hover:bg-white/5"
              }`}
            >
              {activeTab === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-yellow-400 rounded-r-full shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
              )}
              <div
                className={`p-2 rounded-full bg-slate-800 ${activeTab === item.id ? "ring-2 ring-yellow-500/50" : ""}`}
              >
                <item.icon size={20} className={item.color} />
              </div>
              <span
                className={`hidden lg:block ml-4 font-medium tracking-wide ${activeTab === item.id ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="p-4 text-center lg:text-left">
          <span className="text-xs text-slate-600 font-mono hidden lg:block">
            UID: {RESUME_DATA.header.uid}
          </span>
        </div>
      </div>

      <div className="flex-1 relative overflow-y-auto overflow-x-hidden p-4 md:p-8 z-10 scrollbar-hide">
        <div className="flex justify-end items-center mb-6 text-white/80 gap-6 px-4">
          <div className="flex items-center gap-2 bg-black/30 px-4 py-1 rounded-full border border-white/10">
            <div className="w-4 h-4 rounded-full border-2 border-yellow-400 bg-yellow-400/20" />
            <span className="text-sm font-serif tracking-wider">
              Primogems: ∞
            </span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto animate-fadeIn">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

/* -------------------------
   Panels
   ------------------------- */

const ProfilePanel: React.FC = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="col-span-1 bg-slate-800/80 backdrop-blur-md border border-white/10 rounded-2xl p-1 relative overflow-hidden group">
      <div className="bg-slate-900/50 h-full rounded-xl p-6 flex flex-col items-center text-center">
        <div className="w-32 h-32 rounded-full bg-yellow-100/10 mb-4 flex items-center justify-center border-2 border-yellow-500/30 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
          <User size={64} className="text-yellow-100" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-white mb-1">
          {RESUME_DATA.header.name}
        </h2>
        <p className="text-yellow-500 text-sm tracking-widest uppercase mb-6">
          {RESUME_DATA.header.title}
        </p>

        <div className="w-full space-y-3">
          <div className="flex justify-between items-center text-sm bg-white/5 p-2 rounded">
            <span className="text-slate-400">Adventure Rank</span>
            <span className="text-yellow-400 font-bold">AR 60</span>
          </div>
          <div className="flex justify-between items-center text-sm bg-white/5 p-2 rounded">
            <span className="text-slate-400">World Level</span>
            <span className="text-white font-bold">8</span>
          </div>
        </div>
      </div>
    </div>

    <div className="col-span-1 lg:col-span-2 bg-slate-800/80 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col justify-center">
      <h3 className="text-xl text-yellow-200 font-serif mb-4 flex items-center gap-2">
        <Star className="fill-yellow-500 text-yellow-500" size={20} />
        Character Story 1
      </h3>
      <p className="text-slate-300 leading-relaxed text-lg italic font-serif">
        &quot;Versatile and innovative Traveler from the region of Bangalore.
        Wields the power of the Full Stack elements. Specializes in scalable web
        applications and Progressive Web Apps. Currently exploring the realms of
        Next.js and Node.js to uncover the secrets of seamless user
        experiences.&quot;
      </p>
      <div className="mt-8 flex gap-4">
        <div className="bg-blue-500/20 border border-blue-500/40 px-4 py-2 rounded text-blue-200 text-sm flex items-center gap-2">
          <Terminal size={16} /> Full Stack
        </div>
        <div className="bg-purple-500/20 border border-purple-500/40 px-4 py-2 rounded text-purple-200 text-sm flex items-center gap-2">
          <Zap size={16} /> Fast Learner
        </div>
      </div>
    </div>
  </div>
);

const ExperiencePanel: React.FC = () => (
  <div className="space-y-4">
    <h2 className="text-2xl text-white font-serif mb-6 border-b border-white/10 pb-2">
      Quest Journal (Experience)
    </h2>
    <div className="grid gap-4">
      {RESUME_DATA.experience.map((job, idx) => (
        <div
          key={idx}
          className="bg-slate-800/60 hover:bg-slate-800/90 transition-colors border-l-4 border-l-yellow-500 rounded-r-xl p-6 flex flex-col md:flex-row gap-6 group cursor-default"
        >
          <div className="shrink-0 flex flex-col items-center justify-center w-16">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center bg-linear-to-br ${
                job.element === "Pyro"
                  ? "from-red-500 to-orange-600"
                  : job.element === "Hydro"
                    ? "from-blue-500 to-cyan-600"
                    : "from-yellow-600 to-yellow-800"
              } shadow-lg group-hover:scale-110 transition-transform`}
            >
              <span className="text-white font-bold text-xs">
                {job.element}
              </span>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl text-yellow-100 font-bold">
                {job.company}
              </h3>
              <span className="text-xs text-slate-400 bg-black/30 px-2 py-1 rounded">
                {job.period}
              </span>
            </div>
            <h4 className="text-blue-300 text-sm mb-3 font-medium">
              {job.role}
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              {job.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProjectsPanel: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl text-white font-serif mb-6 border-b border-white/10 pb-2">
      Domain Archives (Projects)
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {RESUME_DATA.projects.map((project, idx) => (
        <div
          key={idx}
          className="bg-slate-800 rounded-xl overflow-hidden border border-white/10 hover:border-yellow-500/50 transition-all group hover:-translate-y-1 shadow-xl"
        >
          <div className="h-32 bg-slate-700 relative overflow-hidden">
            <div
              className={`absolute inset-0 bg-linear-to-br opacity-60 ${idx === 0 ? "from-purple-600 to-blue-900" : idx === 1 ? "from-green-600 to-emerald-900" : "from-red-600 to-orange-900"}`}
            />
            <div className="absolute bottom-0 left-0 w-full p-3 bg-linear-to-t from-slate-900 to-transparent">
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-400 drop-shadow-md">
                {project.type}
              </span>
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-lg text-white font-bold mb-2 group-hover:text-yellow-200 transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm mb-4 h-12 line-clamp-2">
              {project.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SkillsPanel: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl text-white font-serif mb-6 border-b border-white/10 pb-2">
      Talents & Constellations
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {RESUME_DATA.skills.map((skill, idx) => (
        <div
          key={idx}
          className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-white/5"
        >
          <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center border-2 border-slate-600">
            <Zap size={20} className="text-yellow-500" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-end mb-1">
              <h4 className="text-white font-medium">{skill.name}</h4>
              <span className="text-yellow-400 text-xs font-bold">
                {skill.constellation}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-yellow-600 to-yellow-400"
                style={{ width: `${skill.level * 10}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-1 text-right">
              Level {skill.level}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ContactPanel: React.FC = () => (
  <div className="max-w-2xl mx-auto text-center pt-12">
    <div className="w-20 h-20 bg-white/10 rounded-full mx-auto flex items-center justify-center mb-6 animate-bounce">
      <Mail size={32} className="text-yellow-400" />
    </div>
    <h2 className="text-3xl text-white font-serif mb-2">Send a Message</h2>
    <p className="text-slate-400 mb-8">
      &quot;Ad Astra Abyssosque! Thank you for visiting my world.&quot;
    </p>

    <div className="grid gap-4">
      <a
        href={`mailto:${RESUME_DATA.header.email}`}
        className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center gap-2"
      >
        <Mail size={18} />
        Email Jitin
      </a>
      <div className="grid grid-cols-2 gap-4">
        <a
          href="https://github.com/Jrine0"
          target="_blank"
          rel="noreferrer"
          className="bg-slate-800 hover:bg-slate-700 text-white py-3 rounded border border-white/10 flex items-center justify-center gap-2 transition-colors"
        >
          <Github size={18} /> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/jitin-raju/"
          target="_blank"
          rel="noreferrer"
          className="bg-blue-700 hover:bg-blue-600 text-white py-3 rounded flex items-center justify-center gap-2 transition-colors"
        >
          <Linkedin size={18} /> LinkedIn
        </a>
      </div>
    </div>
  </div>
);

/* -------------------------
   App (main export)
   ------------------------- */

const App: React.FC = () => {
  const [stage, setStage] = useState<"intro" | "transition" | "dashboard">(
    "intro",
  );

  const handleStart = () => {
    setStage("transition");
    setTimeout(() => {
      setStage("dashboard");
    }, 2000);
  };

  return (
    <div className="font-sans text-slate-800 antialiased">
      {stage === "intro" && <ThreeLoginScreen onStart={handleStart} />}

      {stage === "transition" && (
        <div className="fixed inset-0 z-50 bg-white flex items-center justify-center animate-[fadeOut_2.5s_forwards]">
          <div className="w-full h-2 bg-yellow-200 absolute top-1/2 animate-[expandWidth_0.8s_ease-out_forwards]" />
          <style>{`
               @keyframes expandWidth {
                 0% { width: 0; opacity: 1; }
                 50% { width: 100%; opacity: 1; }
                 100% { width: 100%; opacity: 0; }
               }
               @keyframes fadeOut {
                 0% { background-color: white; }
                 70% { background-color: white; }
                 100% { background-color: transparent; pointer-events: none; }
               }
             `}</style>
        </div>
      )}

      {stage === "dashboard" && <Dashboard />}
    </div>
  );
};

export default App;
