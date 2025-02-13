import React from 'react';

const videos = [
  { id: 1, embedUrl: 'https://www.youtube.com/embed/t3U4EoI3uvk' },
  { id: 2, embedUrl: 'https://www.youtube.com/embed/t3U4EoI3uvk' },
  { id: 3, embedUrl: 'https://www.youtube.com/embed/t3U4EoI3uvk' },
  { id: 4, embedUrl: 'https://www.youtube.com/embed/t3U4EoI3uvk' },
  // Add more videos as needed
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
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;
