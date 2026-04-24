import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

  const Details = () => {
    const { index } = useParams();
    const articles = useSelector((state) => state.articles.articles);
  
    if (!articles || articles.length === 0) {
      return <p>Loading articles...</p>;
    }
  
    const article = articles[Number(index)];
  
    if (!article) {
      return <p>Article not found</p>;
    }
    console.log("index:", index);
console.log("articles:", articles);
console.log("selected article:", articles?.[Number(index)]);
  
    return (
      <>
        <div className="bg-gray-50 min-h-screen py-10 px-4">
          <div className="flex items-center justify-center flex-col mb-20">
       

        {/* Tags */}
        {article.tags?.length > 0 && (
          <div className="flex gap-2 mt-3 flex-wrap cursor-pointer">
            {article.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
         <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
          {article.title}
        </h1>
          </div>
      
      {/* Container */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-10">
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

        {/* Image */}
        {article.image && (
          <img
            src={article.image}
            alt="article"
            className="w-full h-64 object-cover rounded-xl mt-6 mb-10"
          />
        )}

          {article.summary && (
            <div className="mt-4 p-4 bg-purple-100 rounded mb-10 border-l-4 border-indigo-500">
              <pre className="whitespace-pre-wrap">
                {article.summary}
              </pre>
            </div>
          )}

        {/* Content */}
        <div className="text-gray-700 leading-relaxed space-y-4">
          {article.content
            .split("\n")
            .map((line, i) => (
              <p key={i}>{line}</p>
            ))}
        </div>

      </div>
    </div>
      </>

    );
  };


export default Details
