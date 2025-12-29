import React, { useRef, useState, useEffect } from 'react';
import VideoCard from './VideoCard';

const OuterSlider = ({ videos, onVideoClick }) => {
  const sliderRef = useRef(null);
  const [visibleVideos, setVisibleVideos] = useState(20);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Lazy load more videos on scroll
  useEffect(() => {
    const handleScroll = () => {
      const slider = sliderRef.current;
      if (slider) {
        const { scrollLeft, scrollWidth, clientWidth } = slider;
        if (scrollLeft + clientWidth >= scrollWidth - 100) {
          setVisibleVideos(prev => Math.min(prev + 10, videos.length));
        }
      }
    };

    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (slider) {
        slider.removeEventListener('scroll', handleScroll);
      }
    };
  }, [videos.length]);

  // Drag to scroll functionality
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
    sliderRef.current.style.cursor = 'grabbing';
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    sliderRef.current.style.cursor = 'grab';
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    sliderRef.current.style.cursor = 'grab';
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="relative md:w-[70%] mx-auto">
      <div 
        ref={sliderRef}
        className="video-slider flex overflow-x-auto space-x-4 p-4 cursor-grab"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {videos.slice(0, visibleVideos).map((video) => (
          <div 
            key={video.id} 
            className="flex-shrink-0 w-64"
            onClick={() => onVideoClick(video)}
          >
            <VideoCard video={video} />
          </div>
        ))}
      </div>
      
      {/* Scroll indicators */}
      <div className="flex justify-center mt-4 space-x-2">
        <button 
          onClick={() => sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' })}
          className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700"
        >
          ← Prev
        </button>
        <button 
          onClick={() => sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' })}
          className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700"
        >
          Next →
        </button>
      </div>
      
      <p className="text-center text-gray-400 mt-2">
        Showing {visibleVideos} of {videos.length} videos
      </p>
    </div>
  );
};

export default OuterSlider;