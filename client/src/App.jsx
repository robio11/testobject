import React, { useState, useEffect } from 'react';
import OuterSlider from './components/OuterSlider';
import InnerSlider from './components/InnerSlider';
import { getVideos } from './api';

function App() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const data = await getVideos();
      setVideos(data);
    } catch (error) {
      console.error('Error fetching videos:', error);
      // Fallback dummy data
      setVideos([]);
    }
  };

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-center">Socially Approved Carousel</h1>
        <p className="text-gray-400 text-center mt-2">
          Interactive video gallery with likes, comments, and sharing
        </p>
      </header>

      <main>
        <OuterSlider videos={videos} onVideoClick={handleVideoClick} />
      </main>

      {showModal && selectedVideo && (
        <InnerSlider
          videos={videos}
          initialVideo={selectedVideo}
          onClose={closeModal}
        />
      )}

      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>© 2024 Socially Approved Carousel. All videos from Google's sample videos.</p>
      </footer>
    </div>
  );
}

export default App;