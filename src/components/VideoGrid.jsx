import React from 'react';

const videos = [
  { id: 1, embedUrl: 'https://www.youtube.com/embed/kaBq4i-s3g4' },
  { id: 2, embedUrl: 'https://www.youtube.com/embed/jD9wJwxdqko' },
  { id: 3, embedUrl: 'https://www.youtube.com/embed/OyG934eq3GY' },
  { id: 4, embedUrl: 'https://www.youtube.com/embed/2JCmrMmEiqE' },
];

const VideoGrid = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-10">VIDEOS</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-white border rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105"
          >
            <iframe
              src={video.embedUrl}
              className="w-full h-64"
              title={`Video ${video.id}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;
