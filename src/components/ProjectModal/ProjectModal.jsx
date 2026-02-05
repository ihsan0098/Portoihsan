import React, { useState, useEffect } from 'react';
import { FiX, FiGithub, FiPlay, FiImage, FiInfo, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ProjectModal = ({ isOpen, onClose, project }) => {
  // State untuk mengontrol animasi penutupan dan tab aktif
  const [isClosing, setIsClosing] = useState(false);
  const [activeTab, setActiveTab] = useState('video'); // 'video', 'gallery', 'details'
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Fungsi untuk menangani penutupan dengan animasi
  const handleClose = () => {
    setIsClosing(true);
    // Reset state
    setActiveTab('video');
    setCurrentImageIndex(0);
    setCurrentVideoIndex(0);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300);
  };

  // Mencegah scroll di background saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Reset image index when project changes
  useEffect(() => {
    if (project) {
      setCurrentImageIndex(0);
      setCurrentVideoIndex(0);
      // Set default active tab based on available content
      if (!project.videoUrl && !project.videoUrls) {
        setActiveTab('gallery');
      } else if (!project.gallery || project.gallery.length === 0) {
        setActiveTab('details');
      }
    }
  }, [project]);

  // Navigation functions untuk gallery
  const nextImage = () => {
    if (project?.gallery) {
      setCurrentImageIndex((prev) => 
        prev === project.gallery.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (project?.gallery) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? project.gallery.length - 1 : prev - 1
      );
    }
  };

  // Navigation functions untuk video slider
  const nextVideo = () => {
    if (project?.videoUrls && project.videoUrls.length > 0) {
      setCurrentVideoIndex((prev) => 
        prev === project.videoUrls.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevVideo = () => {
    if (project?.videoUrls && project.videoUrls.length > 0) {
      setCurrentVideoIndex((prev) => 
        prev === 0 ? project.videoUrls.length - 1 : prev - 1
      );
    }
  };

  // Render video slider dengan multiple videos
  const renderVideoSlider = () => {
    const videos = project?.videoUrls && project.videoUrls.length > 0 
      ? project.videoUrls 
      : (project?.videoUrl ? [project.videoUrl] : []);
    
    if (videos.length === 0) {
      return (
        <div className="flex items-center justify-center h-64 bg-zinc-800 rounded-lg">
          <div className="text-center">
            <FiPlay size={48} className="mx-auto mb-4 text-zinc-400" />
            <p className="text-zinc-400">Video tidak tersedia</p>
          </div>
        </div>
      );
    }

    return (
      <div className="video-slider-container">
        {/* Main Video Slider */}
        <div className="relative">
          <div className="relative w-full" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe
              src={videos[currentVideoIndex]}
              title={`${project.title} - Video ${currentVideoIndex + 1}`}
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Navigation Arrows for Video */}
          {videos.length > 1 && (
            <>
              <button
                onClick={prevVideo}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-all z-10"
              >
                <FiChevronLeft size={24} />
              </button>
              <button
                onClick={nextVideo}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-all z-10"
              >
                <FiChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Video Thumbnails / Indicators */}
        {videos.length > 1 && (
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 justify-center">
            {videos.map((videoUrl, index) => (
              <button
                key={index}
                onClick={() => setCurrentVideoIndex(index)}
                className={`flex-shrink-0 w-24 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentVideoIndex
                    ? 'border-violet-500 opacity-100'
                    : 'border-zinc-600 opacity-50 hover:opacity-80'
                }`}
              >
                <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                  <FiPlay size={20} className="text-zinc-400" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Video Counter */}
        <div className="text-center mt-2 text-zinc-400 text-sm">
          {currentVideoIndex + 1} / {videos.length} Videos
        </div>
      </div>
    );
  };

  if (!isOpen || !project) return null;

  const renderVideoTab = () => (
    <div className="video-container">
      {renderVideoSlider()}
    </div>
  );

  const renderGalleryTab = () => (
    <div className="gallery-container">
      {project.gallery && project.gallery.length > 0 ? (
        <div>
          {/* Check if gallery has video items */}
          {project.gallery.some(item => item.type === 'video') ? (
            /* Video Gallery Grid */
            <div className="grid grid-cols-2 gap-4">
              {project.gallery.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentImageIndex(index);
                    if (item.type === 'video' && item.videoIndex !== undefined) {
                      setCurrentVideoIndex(item.videoIndex);
                      setActiveTab('video');
                    }
                  }}
                  className="relative group overflow-hidden rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-violet-500/20"
                >
                  {/* Thumbnail */}
                  <div className="relative" style={{ paddingBottom: '56.25%' }}>
                    <img
                      src={item.src}
                      alt={item.title || `Video ${index + 1}`}
                      className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    
                    {/* Video Play Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-violet-600 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                        <FiPlay size={24} className="text-white ml-1" />
                      </div>
                    </div>

                    {/* Video Duration Badge */}
                    {item.duration && (
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 px-2 py-1 rounded text-xs text-white font-medium">
                        {item.duration}
                      </div>
                    )}

                    {/* Video Number */}
                    <div className="absolute top-2 left-2 bg-violet-600 px-2 py-1 rounded text-xs text-white font-bold">
                      {index + 1}
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="p-3 text-left">
                    <h4 className="text-white font-semibold text-sm group-hover:text-violet-300 transition-colors">
                      {item.title || `Video ${index + 1}`}
                    </h4>
                    {item.duration && (
                      <p className="text-zinc-400 text-xs mt-1">
                        Click to play
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Regular Image Gallery */
            <div className="relative">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-lg" style={{ paddingBottom: '56.25%' }}>
                <img
                  src={project.gallery[currentImageIndex]}
                  alt={`${project.title} - Image ${currentImageIndex + 1}`}
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                {project.gallery.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
                    >
                      <FiChevronLeft size={24} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
                    >
                      <FiChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Navigation */}
              {project.gallery.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                  {project.gallery.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? 'border-violet-500 opacity-100'
                          : 'border-zinc-600 opacity-60 hover:opacity-80'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Image Counter */}
              <div className="text-center mt-2 text-zinc-400 text-sm">
                {currentImageIndex + 1} / {project.gallery.length}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center h-64 bg-zinc-800 rounded-lg">
          <div className="text-center">
            <FiImage size={48} className="mx-auto mb-4 text-zinc-400" />
            <p className="text-zinc-400">Gallery tidak tersedia</p>
          </div>
        </div>
      )}
    </div>
  );

  const renderDetailsTab = () => (
    <div className="details-container space-y-6">
      {/* Description */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Deskripsi Project</h3>
        <p className="text-zinc-300 leading-relaxed">{project.fullDescription}</p>
      </div>

      {/* Technologies */}
      {project.technologies && project.technologies.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Teknologi yang Digunakan</h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-violet-600 bg-opacity-20 text-violet-300 rounded-full text-sm border border-violet-500 border-opacity-30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Project Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-800 p-4 rounded-lg">
          <h4 className="text-sm font-semibold text-zinc-400 mb-1">Kategori</h4>
          <p className="text-white">{project.subtitle}</p>
        </div>
        <div className="bg-zinc-800 p-4 rounded-lg">
          <h4 className="text-sm font-semibold text-zinc-400 mb-1">ID Project</h4>
          <p className="text-white">#{project.id}</p>
        </div>
      </div>
    </div>
  );

  return (
    // Overlay
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4 transition-opacity duration-300"
    >
      {/* Modal Content */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-zinc-900 border border-violet-500/50 rounded-2xl shadow-2xl shadow-violet-500/20 w-full max-w-4xl max-h-[90vh] overflow-hidden transform transition-transform duration-300 ${isClosing ? 'animate-out' : 'animate-in'}`}
      >
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b border-zinc-700">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-1">{project.title}</h2>
            <p className="text-zinc-400">{project.subtitle}</p>
          </div>
          <button
            onClick={handleClose}
            className="text-zinc-400 hover:text-white transition-colors p-2 rounded-full hover:bg-zinc-700 ml-4"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-zinc-700">
          {[
            // Only show Video tab if project has video content
            ...(project.videoUrl || project.videoUrls
              ? [{ id: 'video', label: 'Video', icon: FiPlay }]
              : []),
            ...(project.gallery && project.gallery.length > 0
              ? [{ id: 'gallery', label: 'Gallery', icon: FiImage }]
              : []),
            { id: 'details', label: 'Details', icon: FiInfo }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-violet-400 border-b-2 border-violet-500 bg-violet-500 bg-opacity-10'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'video' && renderVideoTab()}
          {activeTab === 'gallery' && renderGalleryTab()}
          {activeTab === 'details' && renderDetailsTab()}
        </div>

        {/* Footer with Actions */}
        <div className="border-t border-zinc-700 p-6">
          <div className="flex gap-4">
            {project.demoUrl && project.demoUrl !== '#' && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 font-semibold bg-violet-600 p-3 px-5 rounded-full cursor-pointer border border-transparent hover:bg-violet-700 transition-colors"
              >
                <FiPlay />
                <span>Watch Demo</span>
              </a>
            )}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                  // Close modal after a short delay
                  setTimeout(() => handleClose(), 300);
                }
              }}
              className="inline-flex items-center justify-center gap-2 font-semibold bg-zinc-700 p-3 px-5 rounded-full cursor-pointer border border-zinc-600 hover:bg-zinc-600 transition-colors w-full"
            >
              <contactSection />
              <span>Booking Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* CSS untuk animasi */}
      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
        
        @keyframes scaleOut {
          from { transform: scale(1); opacity: 1; }
          to { transform: scale(0.95); opacity: 0; }
        }
        .animate-out {
          animation: scaleOut 0.3s ease-in forwards;
        }

        /* Custom scrollbar */
        .max-h-\[60vh\]::-webkit-scrollbar {
          width: 6px;
        }
        .max-h-\[60vh\]::-webkit-scrollbar-track {
          background: #27272a;
          border-radius: 3px;
        }
        .max-h-\[60vh\]::-webkit-scrollbar-thumb {
          background: #52525b;
          border-radius: 3px;
        }
        .max-h-\[60vh\]::-webkit-scrollbar-thumb:hover {
          background: #71717a;
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;
