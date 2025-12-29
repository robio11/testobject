import React, { useState, useRef, useEffect } from 'react';
import { FaPlay, FaHeart } from 'react-icons/fa';

const VideoCard = ({ video }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && videoRef.current) {
            // Load video preview
            setIsLoaded(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="relative rounded-xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={videoRef}
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gray-800">
        {isLoaded ? (
          <>
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            
            {/* Play overlay on hover */}
            {isHovered && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <FaPlay size={40} className="text-white" />
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="loading-spinner w-8 h-8 border-2 border-blue-500 rounded-full"></div>
          </div>
        )}
      </div>
      
      {/* Video info */}
      <div className="p-3 bg-gray-900">
        <h3 className="font-semibold truncate">{video.title}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-gray-400 truncate">{video.description}</span>
          <div className="flex items-center space-x-2">
            <FaHeart className="text-red-500" />
            <span className="text-sm">{video.likes || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;