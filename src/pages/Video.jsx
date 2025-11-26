import React from "react";

const Video = () => {
  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          VIDEOS
        </h1>

        <div className="border-4 border-gray-950 bg-white p-12 text-center">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-4">
            VIDEO FEATURE COMING SOON
          </h2>
          <p className="text-gray-600 text-xl font-semibold mb-8 max-w-2xl mx-auto">
            We're working hard to bring you an amazing video experience. Soon
            you'll be able to watch and share farming tutorials, agricultural
            insights, and community videos.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="border-4 border-gray-950 bg-green-50 p-6">
              <h3 className="font-extrabold text-lg text-gray-800 mb-2">
                Farming Tutorials
              </h3>
              <p className="text-gray-600 font-semibold">
                Learn new techniques
              </p>
            </div>
            <div className="border-4 border-gray-950 bg-green-50 p-6">
              <h3 className="font-extrabold text-lg text-gray-800 mb-2">
                Crop Guides
              </h3>
              <p className="text-gray-600 font-semibold">
                Seasonal planting tips
              </p>
            </div>
            <div className="border-4 border-gray-950 bg-green-50 p-6">
              <h3 className="font-extrabold text-lg text-gray-800 mb-2">
                Community Videos
              </h3>
              <p className="text-gray-600 font-semibold">
                Share your experiences
              </p>
            </div>
          </div>

          <div className="border-4 border-gray-950 bg-yellow-100 p-6 mb-8">
            <h3 className="font-extrabold text-xl text-gray-800 mb-3">
              STAY TUNED FOR UPDATES
            </h3>
            <p className="text-gray-600 font-semibold">
              This feature will be available in our next update. Check back
              soon!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="bg-green-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-green-400 transition-all hover:-translate-y-1"
            >
              CHECK AGAIN
            </button>
            <button
              onClick={() => window.history.back()}
              className="bg-gray-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-gray-400 transition-all hover:-translate-y-1"
            >
              GO BACK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Video;
