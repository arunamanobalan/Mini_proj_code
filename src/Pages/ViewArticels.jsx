import React from 'react'
import { useSelector } from "react-redux";
import Design from '../Pages/Design';

const ViewArticels = () => {
  
  const articles = useSelector((state) => state.articles.articles);
  console.log(articles);
  return (
    <>
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-6">

      <h1 className="text-2xl sm:text-3xl font-bold">Browse Articles</h1>
      <p className="text-gray-500 mt-1">
        Explore articles by topic and discover new content
      </p>

      <div className="flex flex-wrap gap-2 mb-6">

      </div>
      <p className="text-sm text-gray-500 mt-4">{articles.length} articles found</p>

      {/* Grid */}
      <Design/>

    </div>
    
    </>
  )
}

export default ViewArticels
