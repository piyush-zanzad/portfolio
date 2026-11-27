import React, { useState, useEffect } from 'react';
import { 
  Image as PhotoIcon, 
  Award, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink, 
  Download 
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

const mediaData = [
  // Certificates
  { 
    id: 'cert-1', 
    category: 'certificates', 
    title: 'Certificate of Achievement 1', 
    url: '/certificates/cert1.jpg',
    desc: 'Professional course completion credential.'
  },
  { 
    id: 'cert-2', 
    category: 'certificates', 
    title: 'Certificate of Achievement 2', 
    url: '/certificates/cert2.jpg',
    desc: 'Professional course completion credential.'
  },
  { 
    id: 'cert-3', 
    category: 'certificates', 
    title: 'Certificate of Achievement 3', 
    url: '/certificates/cert3.jpg',
    desc: 'Professional course completion credential.'
  },
  { 
    id: 'cert-4', 
    category: 'certificates', 
    title: 'Certificate of Achievement 4', 
    url: '/certificates/cert4.jpg',
    desc: 'Professional course completion credential.'
  },
  { 
    id: 'cert-5', 
    category: 'certificates', 
    title: 'Certificate of Achievement 5', 
    url: '/certificates/cert5.jpg',
    desc: 'Professional course completion credential.'
  },
  { 
    id: 'cert-6', 
    category: 'certificates', 
    title: 'Certificate of Achievement 6', 
    url: '/certificates/cert6.jpg',
    desc: 'Professional course completion credential.'
  },
  { 
    id: 'cert-7', 
    category: 'certificates', 
    title: 'Certificate of Achievement 7', 
    url: '/certificates/cert7.jpg',
    desc: 'Professional course completion credential.'
  },
  
  // Project Walkthroughs
  {
    id: 'proj-cube-1',
    category: 'projects',
    title: 'Cube Solver — 3D Interactive View',
    url: '/projects/cube_start.png',
    desc: 'WebGL 3D twin of a physical Rubik\'s cube rendered with Three.js and React Three Fiber.'
  },
  {
    id: 'proj-cube-2',
    category: 'projects',
    title: 'Cube Solver — Face Mapping & Solve Engine',
    url: '/projects/cube_solve.png',
    desc: 'Interactive 6-face color configuration palette and automated solution sequence generator.'
  },
  {
    id: 'proj-scalp-1',
    category: 'projects',
    title: 'ScalpDiagnostix — Clinical Dashboard',
    url: '/projects/scalp_dashboard.png',
    desc: 'AI-powered diagnostic interface tracking scan history, disease frequency, and prediction confidence trends.'
  },
  {
    id: 'proj-scalp-2',
    category: 'projects',
    title: 'ScalpDiagnostix — Reference Center & Grad-CAM',
    url: '/projects/scalp_reference.jpg',
    desc: 'Norwood-Hamilton hair loss scale reference and Grad-CAM visual heatmaps documentation.'
  },
  {
    id: 'proj-flex-1',
    category: 'projects',
    title: 'FlexTrack — Attendance & Streak Calendar (Light)',
    url: '/projects/flextrack_light.png',
    desc: 'Daily workout logging, gym attendance analytics, and dynamic exercise summary calendar in light theme.'
  },
  {
    id: 'proj-flex-2',
    category: 'projects',
    title: 'FlexTrack — Dark Cyber Theme',
    url: '/projects/flextrack_dark.png',
    desc: 'High-contrast dark mode with neon attendance analytics and GSAP interactive controls.'
  },
  {
    id: 'proj-flex-3',
    category: 'projects',
    title: 'FlexTrack — Gold Minimalist Theme',
    url: '/projects/flextrack_gold.png',
    desc: 'Warm amber aesthetic for workout logging and monthly gym streak tracking.'
  },
  {
    id: 'proj-flex-4',
    category: 'projects',
    title: 'FlexTrack — Deep Purple Theme',
    url: '/projects/flextrack_cyber.png',
    desc: 'Alternative vibrant purple color palette with full analytics suite.'
  }
];

export default function Gallery() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [zoomScale, setZoomScale] = useState(100);

  const categories = [
    { id: 'all', name: 'Library (All)', icon: <Layers size={15} /> },
    { id: 'projects', name: 'Project Walkthroughs', icon: <PhotoIcon size={15} /> },
    { id: 'certificates', name: 'Certificates', icon: <Award size={15} /> },
  ];

  const filteredMedia = activeCategory === 'all' 
    ? mediaData 
    : mediaData.filter((item) => item.category === activeCategory);

  const currentIndex = selectedPhoto 
    ? filteredMedia.findIndex((p) => p.id === selectedPhoto.id) 
    : -1;

  const handleOpenPhoto = (photo) => {
    setSelectedPhoto(photo);
    setZoomScale(100);
  };

  const handleClosePhoto = () => {
    setSelectedPhoto(null);
    setZoomScale(100);
  };

  const handleZoomIn = (e) => {
    e?.stopPropagation();
    setZoomScale((prev) => Math.min(prev + 25, 300));
  };

  const handleZoomOut = (e) => {
    e?.stopPropagation();
    setZoomScale((prev) => Math.max(prev - 25, 50));
  };

  const handleResetZoom = (e) => {
    e?.stopPropagation();
    setZoomScale(100);
  };

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    if (currentIndex > 0) {
      setSelectedPhoto(filteredMedia[currentIndex - 1]);
      setZoomScale(100);
    }
  };

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    if (currentIndex < filteredMedia.length - 1) {
      setSelectedPhoto(filteredMedia[currentIndex + 1]);
      setZoomScale(100);
    }
  };

  // Keyboard navigation & zoom shortcuts
  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClosePhoto();
      } else if (e.key === 'ArrowLeft') {
        handlePrevPhoto();
      } else if (e.key === 'ArrowRight') {
        handleNextPhoto();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-' || e.key === '_') {
        handleZoomOut();
      } else if (e.key === '0') {
        handleResetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, currentIndex, filteredMedia]);

  return (
    <div className="flex-1 flex min-h-0 select-none relative">
      {/* Sidebar (Photos Left Pane) */}
      <div className={`w-14 sm:w-48 shrink-0 flex flex-col p-2 sm:p-3 border-r ${
        isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-100/50'
      }`}>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-1 sm:px-2.5 mb-2 block truncate ${
          isDarkMode ? 'text-gray-500' : 'text-gray-400'
        }`}>
          <span className="hidden sm:inline">Photos</span>
        </span>
        <div className="flex flex-col space-y-0.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedPhoto(null);
              }}
              title={cat.name}
              className={`w-full text-left px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center sm:justify-start gap-2.5 transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : isDarkMode
                  ? 'text-gray-300 hover:bg-white/5'
                  : 'text-gray-700 hover:bg-black/5'
              }`}
            >
              {cat.icon}
              <span className="hidden sm:inline truncate">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid Content Pane */}
      <div className={`flex-1 overflow-auto p-6 flex flex-col ${
        isDarkMode ? 'bg-zinc-950/20' : 'bg-white/40'
      }`}>
        {filteredMedia.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 select-none">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-500 flex items-center justify-center mb-3 shadow-inner">
              <PhotoIcon size={30} />
            </div>
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">No Photos in this Category</h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 max-w-sm mt-1.5 leading-relaxed">
              No photos or project screenshots available in this section.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4.5">
            {filteredMedia.map((photo) => (
              <div
                key={photo.id}
                onClick={() => handleOpenPhoto(photo)}
                className={`group overflow-hidden rounded-xl border cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg flex flex-col ${
                  isDarkMode ? 'border-white/5 bg-black/25' : 'border-black/5 bg-white/60 shadow-sm'
                }`}
              >
                {/* Thumbnail card with object-contain so certificates are not cropped */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900/60 dark:bg-zinc-950/80 relative flex items-center justify-center p-2">
                  <img 
                    src={photo.url} 
                    alt={photo.title}
                    className="w-full h-full object-contain rounded-md transition-transform group-hover:scale-105 duration-300 shadow-sm"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-[11px] font-bold text-gray-800 dark:text-gray-200 truncate">{photo.title}</h3>
                  <p className="text-[9px] text-gray-400 dark:text-gray-500 mt-1 truncate">{photo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-view Lightbox Modal with Zoom Controls (macOS Preview style) */}
      {selectedPhoto && (
        <div 
          className="absolute inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col select-none animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClosePhoto();
            }
          }}
        >
          {/* Top Preview Controls Toolbar */}
          <div className="h-12 px-4 flex items-center justify-between border-b border-white/10 bg-black/50 shrink-0 z-30">
            {/* Left Info & Close Button */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={handleClosePhoto}
                className="p-1.5 rounded-lg hover:bg-white/15 text-gray-300 hover:text-white transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                <X size={17} />
              </button>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-md">
                  {selectedPhoto.title}
                </span>
                <span className="text-[10px] text-gray-400 font-medium">
                  {currentIndex + 1} of {filteredMedia.length} &bull; {selectedPhoto.category.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Center Zoom Controls */}
            <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1 border border-white/10">
              <button
                onClick={handleZoomOut}
                disabled={zoomScale <= 50}
                className="p-1.5 rounded-md hover:bg-white/15 text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Zoom Out (-)"
              >
                <ZoomOut size={14} />
              </button>
              <button
                onClick={handleResetZoom}
                className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold text-gray-200 hover:bg-white/15 transition-colors cursor-pointer"
                title="Click to reset (100%)"
              >
                {zoomScale}%
              </button>
              <button
                onClick={handleZoomIn}
                disabled={zoomScale >= 300}
                className="p-1.5 rounded-md hover:bg-white/15 text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Zoom In (+)"
              >
                <ZoomIn size={14} />
              </button>
              {zoomScale !== 100 && (
                <button
                  onClick={handleResetZoom}
                  className="p-1.5 rounded-md hover:bg-white/15 text-blue-400 transition-colors cursor-pointer"
                  title="Reset Zoom (0)"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>

            {/* Right External Tab & Download Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={selectedPhoto.url}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg hover:bg-white/15 text-gray-300 hover:text-white transition-colors cursor-pointer"
                title="Open original image in new tab"
              >
                <ExternalLink size={15} />
              </a>
              <a
                href={selectedPhoto.url}
                download
                className="p-1.5 rounded-lg hover:bg-white/15 text-gray-300 hover:text-white transition-colors cursor-pointer"
                title="Download original image"
              >
                <Download size={15} />
              </a>
            </div>
          </div>

          {/* Central Image Viewport with Pan / Zoom */}
          <div 
            className="flex-1 w-full h-full overflow-auto flex items-center justify-center p-4 relative"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleClosePhoto();
              }
            }}
          >
            {/* Previous Navigation Button */}
            {currentIndex > 0 && (
              <button
                onClick={handlePrevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white/80 hover:text-white border border-white/15 backdrop-blur-sm shadow-2xl z-30 transition-all hover:scale-110 cursor-pointer"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            {/* Next Navigation Button */}
            {currentIndex < filteredMedia.length - 1 && (
              <button
                onClick={handleNextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white/80 hover:text-white border border-white/15 backdrop-blur-sm shadow-2xl z-30 transition-all hover:scale-110 cursor-pointer"
                title="Next (Right Arrow)"
              >
                <ChevronRight size={22} />
              </button>
            )}

            {/* Image Canvas with Scale Transformation */}
            <div 
              className="max-w-full max-h-full flex items-center justify-center transition-transform duration-150 ease-out"
              style={{
                transform: `scale(${zoomScale / 100})`,
                transformOrigin: 'center center'
              }}
            >
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                className="max-w-[90vw] max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/10 select-none bg-black/40"
                draggable={false}
              />
            </div>
          </div>

          {/* Bottom Caption Bar */}
          <div className="p-3 border-t border-white/10 bg-black/50 flex items-center justify-center shrink-0 px-6 z-20">
            <p className="text-xs text-gray-300 leading-normal max-w-2xl text-center truncate">
              {selectedPhoto.desc}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
