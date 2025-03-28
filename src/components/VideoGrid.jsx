import React from "react";

const videos = [
  { id: 1, embedUrl: "https://www.youtube.com/embed/kaBq4i-s3g4" },
  { id: 2, embedUrl: "https://www.youtube.com/embed/jD9wJwxdqko" },
  { id: 3, embedUrl: "https://www.youtube.com/embed/OyG934eq3GY" },
  { id: 4, embedUrl: "https://www.youtube.com/embed/2JCmrMmEiqE" },
];

const VideoGrid = () => {
  return (
    <div className="container mx-auto p-6 pt-0 max-w-7xl ">
      <div class="flex items-center gap-4 justify-center m-10 mt-0">
        <hr class="flex-1 border-t-2 border-green-300" />
        <h1 class="text-4xl font-bold text-center text-green-400">VIDEOS </h1>
        <hr class="flex-1 border-t-2 border-green-300 " />
      </div>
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
