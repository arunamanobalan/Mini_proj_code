import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteDraft, setEditDraft } from "../features/articleSlice";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const Drafts = () => {
  const drafts = useSelector((state) => state.articles.drafts);
  console.log(drafts);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = (item) => {
    if (!item?.id) return;
    dispatch(setEditDraft(item));
    navigate("/app/write");
    dispatch(deleteDraft(item.id))

  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-6">
      
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        Draft Articles
      </h1>

      <div className="space-y-4">
      <p className="text-sm text-gray-500 mt-4">{drafts.length} articles found</p>

        {drafts.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 sm:p-5 border hover:shadow-lg transition"
          >
            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">

              {/* LEFT CONTENT */}
              <div className="w-full">

                <p className="text-xs sm:text-sm text-gray-500">Title</p>
                <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                  {item.title}
                </h2>

                {/* IMAGE */}
                {item.image && (
                  <div className="mt-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-24 sm:h-28 sm:w-28 object-cover rounded"
                    />
                  </div>
                )}

                {/* CONTENT */}
                <p className="text-xs sm:text-sm text-gray-500 mt-3">
                  Content
                </p>
                <p className="text-gray-700 text-sm line-clamp-2">
                  {item.content}
                </p>

                {/* TAGS */}
                {item.tags?.length > 0 && (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* SUMMARY */}
                {item.summary && (
                  <div className="mt-4 p-3 sm:p-4 bg-purple-100 rounded border-l-4 border-indigo-500">
                    <pre className="whitespace-pre-wrap text-xs sm:text-sm">
                      {item.summary}
                    </pre>
                  </div>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex sm:flex-col flex-row gap-4 sm:gap-3 sm:items-end items-center justify-end">

                <button
                  onClick={() => handleEdit(item)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  <FaEdit size={22} />
                </button>

                <button
                  onClick={() => dispatch(deleteDraft(item.id))}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash size={22} />
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Drafts;