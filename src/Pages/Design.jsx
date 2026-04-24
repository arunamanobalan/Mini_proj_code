import React from 'react'
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';

const Design = () => {
  const articles = useSelector((state) => state.articles.articles);
  console.log(articles);
  const search = useSelector((state) => state.articles.search);

  const filteredArticles = articles.filter((article) => {
    const q = search.toLowerCase();

    return (
      article.title.toLowerCase().includes(q) ||
      article.tags?.some((tag) => tag.toLowerCase().includes(q))
    );
  });
 
  const navigate = useNavigate();
  const handleGoDetails = (index) => {
    navigate(`/app/details/${index}`);
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {filteredArticles?.map((article, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={article.image}
                alt={article.title}
                className="h-48 w-full object-cover"
              />

              {/* AI badge */}
              {article.summary && (
                <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs px-3 py-1 rounded-full shadow">
                  ✨ AI Summary
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Author row */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div   className="w-8 h-8 cursor-pointer rounded-full bg-gradient-to-r
                 from-purple-500 to-pink-500 text-white flex items-center justify-center font-bold shadow-md" >
                        {article.author?.username
                        ? article.author?.username.charAt(0).toUpperCase()
                        : "G"}
                </div>
                <span>{article.author?.username}</span>
                <span>•</span>
                <span className="md:text-sm text-gray-600">
                  {article.publishedAt
                    ? new Date(article.publishedAt).toLocaleString()
                    : "Not available"}
                </span>
              </div>

              {/* Title */}
              <h2 onClick={() => handleGoDetails(index)} className="font-semibold text-lg mt-2 leading-snug hover:text-indigo-600 transition cursor-pointer">
                {article.title}
              </h2>

              {/* Description */}
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {article.content.slice(0, 90)}.....
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {article.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer */}
              {/* <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                <span>{article.readTime}</span>
                <span>{article.views} views</span>
              </div> */}
            </div>
          </div>
        ))}
      </div>
  )
}

export default Design
