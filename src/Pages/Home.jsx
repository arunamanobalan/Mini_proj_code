import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Design from '../Pages/Design';

const Home = () => {
  const navigate = useNavigate();
  const articles = useSelector((state) => state.articles.articles);
  return (
    <div className="w-full min-h-screen bg-gray-100 px-4 sm:px-6 lg:px-12">

      
      <div className="flex flex-col items-center justify-center text-center pt-20">
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-sky-600">
          Discover Stories That Matter!
        </h1>

        <p className="text-sm sm:text-base md:text-lg mt-6 mb-10 max-w-2xl text-gray-600">
          Read, write, and share blog posts with AI-generated summaries.
          Get the essence of any article in seconds.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate("/app/view")}
            className="px-6 py-2 rounded-xl bg-blue-400 text-white hover:bg-white hover:text-blue-700 transition"
          >
            Start Reading ➡️
          </button>

          <button
            onClick={() => navigate("/app/write")}
            className="px-6 py-2 rounded-xl bg-lime-500 text-black hover:bg-white hover:text-green-700 transition"
          >
            Start Writing ✍️
          </button>
        </div>
      </div>

      
      <div className="mt-24 flex justify-center">
        <ul className="flex flex-wrap justify-center gap-4 text-sm sm:text-base font-medium rounded-xl bg-stone-200 px-6 py-3">
          <li className="cursor-pointer">All Articles</li>
          <li className="cursor-pointer">Followings</li>
          <li className="cursor-pointer">Trendings</li>
        </ul>
      </div>

      
      <div className="mt-10 mb-16 flex items-center justify-center">
          {articles.length > 0 ? (
            <Design/>
          ) : (
            <p className="text-gray-500 text-sm sm:text-base">
              No Articles found right now
            </p>
          )}

      </div>

      
      <div className="flex items-center justify-center flex-col bg-indigo-50 py-12 text-center px-4 rounded-xl w-full">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-4">
          Ready to Share Your Story?
        </h1>

        <p className="text-sm sm:text-base max-w-xl text-gray-600">
          Join thousands of writers using AI to enhance their content and reach more readers.
        </p>

        <button
          onClick={() => navigate("/app/write")}
          className="px-6 py-2 mt-6 rounded-xl bg-blue-400 text-white hover:bg-white hover:text-blue-700 transition"
        >
          Start Writing Today
        </button>
      </div>

    </div>
  );
};

export default Home;