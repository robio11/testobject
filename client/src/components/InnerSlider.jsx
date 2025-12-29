import React, { useState, useEffect, useRef } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaHeart, FaShareAlt, FaTimes } from 'react-icons/fa';
import { likeVideo, shareVideo, addComment } from '../api';
import CommentSection from './CommentSection';

const InnerSlider = ({ videos, initialVideo, onClose }) => {
  const [currentVideo, setCurrentVideo] = useState(initialVideo);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [userLiked, setUserLiked] = useState(false);
  const [shareCount, setShareCount] = useState(0);
  const [showShareOptions, setShowShareOptions] = useState(false);
  
  const videoRef = useRef(null);
  const currentIndex = videos.findIndex(v => v.id === currentVideo.id);

  useEffect(() => {
    setUserLiked(false); // In real app, check from localStorage/backend
    setShareCount(currentVideo.shares || 0);
    
    // Play video when loaded
    if (videoRef.current) {
      videoRef.current.play().catch(console.error);
    }
    
    // Handle escape key
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [currentVideo, onClose]);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(progress);
    }
  };

  const handleProgressClick = (e) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * videoRef.current.duration;
    }
  };

  const handleLike = async () => {
    try {
      const userId = `user_${Date.now()}`; // In real app, use actual user ID
      const response = await likeVideo(currentVideo.id, { userId });
      setUserLiked(!userLiked);
      setCurrentVideo(prev => ({ ...prev, likes: response.likes }));
    } catch (error) {
      console.error('Error liking video:', error);
    }
  };

  const handleShare = async (platform) => {
    try {
      await shareVideo(currentVideo.id, { platform });
      setShareCount(prev => prev + 1);
      setShowShareOptions(false);
      
      // Copy link to clipboard
      const link = `${window.location.origin}/video/${currentVideo.id}`;
      navigator.clipboard.writeText(link);
      alert(`Link copied to clipboard! Shared on ${platform}`);
    } catch (error) {
      console.error('Error sharing video:', error);
    }
  };

  const handleCommentSubmit = async (comment) => {
    try {
      const user = `User_${Math.floor(Math.random() * 1000)}`;
      await addComment(currentVideo.id, { user, text: comment });
      setCurrentVideo(prev => ({
        ...prev,
        comments: [...(prev.comments || []), { user, text: comment }]
      }));
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const navigateVideo = (direction) => {
    const newIndex = (currentIndex + direction + videos.length) % videos.length;
    setCurrentVideo(videos[newIndex]);
    setIsPlaying(true);
    setIsLoading(true);
  };

  return (
    <div className="fixed inset-0 modal-overlay z-50 flex items-center justify-center">
      <div className="relative w-full max-w-6xl h-5/6 bg-gray-800 rounded-2xl overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-gray-900 rounded-full hover:bg-gray-700"
        >
          <FaTimes size={24} />
        </button>

        <div className="flex flex-col overflow-scroll h-full">
          {/* Video section */}
          <div className="flex-1 flex flex-col p-6">
            <div className="relative flex-1 rounded-xl overflow-hidden">
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="loading-spinner w-16 h-16 border-4 border-gray-300 rounded-full"></div>
                </div>
              )}
              
              <video
                ref={videoRef}
                src={currentVideo.videoUrl}
                className="w-full h-full object-contain"
                onClick={handleVideoClick}
                onTimeUpdate={handleTimeUpdate}
                onLoadedData={() => setIsLoading(false)}
                muted={isMuted}
                autoPlay
                loop
              />
              
              {/* Video controls */}
              <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-lg">
                <div 
                  className="h-1 bg-gray-600 rounded-full mb-3 cursor-pointer"
                  onClick={handleProgressClick}
                >
                  <div 
                    className="h-full bg-blue-500 rounded-full video-progress"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => {
                        if (videoRef.current) {
                          if (isPlaying) videoRef.current.pause();
                          else videoRef.current.play();
                          setIsPlaying(!isPlaying);
                        }
                      }}
                      className="p-2 bg-white/20 rounded-full hover:bg-white/30"
                    >
                      {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
                    </button>
                    
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2 bg-white/20 rounded-full hover:bg-white/30"
                    >
                      {isMuted ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
                    </button>
                    
                    <span className="text-sm">
                      {videoRef.current ? 
                        `${Math.floor(videoRef.current.currentTime)}s / ${Math.floor(videoRef.current.duration)}s` 
                        : '0s / 0s'}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleLike}
                      className={`flex items-center space-x-2 p-2 rounded-lg ${userLiked ? 'bg-red-500' : 'bg-white/20 hover:bg-white/30'}`}
                    >
                      <FaHeart className={userLiked ? 'text-white' : ''} />
                      <span>{currentVideo.likes || 0}</span>
                    </button>
                    
                    <div className="relative">
                      <button
                        onClick={() => setShowShareOptions(!showShareOptions)}
                        className="flex items-center space-x-2 p-2 bg-white/20 rounded-lg hover:bg-white/30"
                      >
                        <FaShareAlt />
                        <span>{shareCount}</span>
                      </button>
                      
                      {showShareOptions && (
                        <div className="absolute bottom-full right-0 mb-2 bg-gray-900 rounded-lg shadow-xl p-2 min-w-[120px]">
                          <button
                            onClick={() => handleShare('facebook')}
                            className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded"
                          >
                            Facebook
                          </button>
                          <button
                            onClick={() => handleShare('twitter')}
                            className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded"
                          >
                            Twitter
                          </button>
                          <button
                            onClick={() => handleShare('copy')}
                            className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded"
                          >
                            Copy Link
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <h2 className="text-xl font-bold">{currentVideo.title}</h2>
              <p className="text-gray-300 mt-2">{currentVideo.description}</p>
            </div>
          </div>
          
          {/* Comments section */}
          <div className="border-l border-gray-700">
            <CommentSection 
              comments={currentVideo.comments || []}
              onSubmit={handleCommentSubmit}
            />
          </div>
        </div>
        
        {/* Navigation arrows */}
        <button
          onClick={() => navigateVideo(-1)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-gray-900/80 rounded-full hover:bg-gray-700"
        >
          ←
        </button>
        <button
          onClick={() => navigateVideo(1)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-gray-900/80 rounded-full hover:bg-gray-700"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default InnerSlider;