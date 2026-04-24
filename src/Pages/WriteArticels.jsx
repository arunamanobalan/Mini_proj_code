import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useDispatch } from "react-redux";
import { publishArticle, saveDraft, clearEditDraft } from "../features/articleSlice";
import { useSelector } from "react-redux";

const WriteArticels = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { editDraft } = useSelector((state) => state.articles);
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

  const [form, setForm] = useState({
    title: "",
    content: "",
    tags: [],
    imageFile: null,
    imageUrl: "",
    summary: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [tagInput, setTagInput] = useState("");

  
  const validateField = (name, value) => {
    const v = typeof value === "string" ? value.trim() : "";

    if (!v) return `${name} is required`;
    if (name === "content" && v.length < 50) {
      return "Content must be at least 50 characters";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleGenerate = async () => {
    try {
      let newErrors = {};

      ["title", "content"].forEach((key) => {
        const msg = validateField(key, form[key]);
        if (msg) newErrors[key] = msg;
      });

      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;

      setLoading(true);
      setSummary("");

      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const result = await model.generateContent(`
        Convert the following text into clean bullet points (max 5–7 bullets, short sentences only):

        ${form.content}
      `);

      const text = result.response.text();

      setForm((prev) => ({ ...prev, summary: text }));
      setSummary(text);
    } catch (error) {
      setSummary("");
      alert("AI is busy. Please try again in a few seconds.");
    } finally {
      setLoading(false);
    }
  };

  const handleTagKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const value = tagInput.trim();

      if (!value || form.tags.includes(value)) return;

      setForm((prev) => ({
        ...prev,
        tags: [...prev.tags, value],
      }));

      setTagInput("");
    }
  };

  const removeTag = (index) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  const handleImageFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({
        ...prev,
        imageFile: file,
        imageUrl: "",
      }));
    }
  };

  const handleImageUrl = (e) => {
    setForm((prev) => ({
      ...prev,
      imageUrl: e.target.value,
      imageFile: null,
    }));
  };

  const removeImage = () => {
    setForm((prev) => ({
      ...prev,
      imageFile: null,
      imageUrl: "",
    }));
  };

  const handlePublish = () => {
    const { title, content, summary, tags, imageFile, imageUrl } = form;
  
    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields before publishing!");
      return;
    }
  
    const data = {
      id: editDraft?.id ?? crypto.randomUUID(),
      title,
      content,
      summary,
      tags,
      image: imageFile ? URL.createObjectURL(imageFile) : imageUrl,
      status: "published",
      author: {
        username: user?.username,
        email: user?.email,
      },
      publishedAt: new Date().toISOString(),
    };
  
    dispatch(publishArticle(data));
  
    if (editDraft?.id) {
      dispatch(deleteDraft(editDraft.id));
      dispatch(clearEditDraft()); // ✅ IMPORTANT
    }
    resetForm();
    alert("Your articel published successfully!");
  };

  const handleSaveDraft = async () => {
    const { title, content, summary, tags, imageFile, imageUrl } = form;
    if (!title?.trim() || !content?.trim()) {
      alert("Please add atleast title and content!");
      return;
    }
    const data = {
      id: Date.now(),
      title,
      content,
      summary,
      tags,
      image: imageFile
        ? URL.createObjectURL(imageFile)
        : imageUrl,
      status: "draft",
      author: {
        username: user?.username,
        email: user?.email,
      },
      SavedDraftAt: new Date().toISOString(),
    };

    await dispatch(saveDraft(data));
    resetForm();
    navigate("/app/drafts");
  };

  const resetForm = () => {
    setForm({
      title: "",
      content: "",
      tags: [],
      imageFile: null,
      imageUrl: "",
      summary: "",
    });
    setTagInput("");
    setSummary("");
    setErrors({});
  };


  useEffect(() => {
    if (editDraft) {
      setForm((prev) => ({
        ...prev,
        title: editDraft.title || "",
        content: editDraft.content || "",
        tags: editDraft.tags || [],
        imageUrl: editDraft.image || "",
        summary: editDraft.summary || "",
      }));
  
      dispatch(clearEditDraft());
    }
  }, [editDraft, dispatch]);
  return (
    <div className="w-full min-h-screen bg-gray-100 px-4 sm:px-6 lg:px-12">
      <div className="flex items-center justify-center flex-col">

        <h2 className="text-2xl sm:text-3xl font-bold mt-10 mb-5 text-blue-600 text-center">
          Write New Article
        </h2>

        <p className="text-center text-sm sm:text-base">
          Create engaging content and let AI generate a summary
        </p>

        {/* FORM */}
        <div className="bg-white rounded shadow-xl w-full max-w-3xl mt-10 p-6 sm:p-8 md:p-10">

          {/* TITLE */}
          <div>
            <p className="font-bold">Title</p>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="add title"
              className="w-full mt-2 py-2 rounded focus:border focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
          </div>

          {/* CONTENT */}
          <div className="mt-4">
            <p className="font-bold">Content</p>
            <textarea
              rows={10}
              name="content"
              value={form.content}
              onChange={handleChange}
               placeholder="add content for your articel..."
              className="w-full mt-2 rounded focus:border focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.content && <p className="text-red-500 text-sm">{errors.content}</p>}
          </div>

          {/* AI */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-3">
            <div>
              <p className="font-bold">AI Summary</p>
              <p className="text-sm text-gray-600">Generate AI summary</p>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="px-5 py-2 bg-blue-400 text-white rounded disabled:opacity-50 w-full sm:w-auto"
            >
              {loading ? "Generating..." : "✨ Generate Summary"}
            </button>
          </div>

          {summary && (
            <div className="mt-4 p-4 bg-purple-100 rounded border-l-4 border-indigo-500">
              <pre className="whitespace-pre-wrap">{summary}</pre>
            </div>
          )}

          {/* TAGS */}
          <div className="mt-4">
            <p className="font-bold">Tags</p>
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
               placeholder="add tag and press enter"
              className="w-full mt-2 py-2 rounded focus:border focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
           <div className="flex flex-wrap gap-2 mt-2">
            {form.tags.map((tag, i) => (
              <p
                key={i}
                className="bg-purple-500 text-white px-3 py-1 rounded"
              >
                {tag}{" "}
                <span
                  onClick={() => removeTag(i)}
                  className="ml-2 cursor-pointer"
                >
                  ×
                </span>
              </p>
            ))}
          </div>
          </div>

          {/* IMAGE */}
          <div className="mt-4">
            <input type="file" onChange={handleImageFile} />

            <input
              type="text"
              value={form.imageUrl}
              onChange={handleImageUrl}
              placeholder="add image Url"
              className="w-full mt-2 py-2 rounded focus:border focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            {(form.imageFile || form.imageUrl) && (
              <div className="relative mt-2">
                <img
                  src={
                    form.imageFile
                      ? URL.createObjectURL(form.imageFile)
                      : form.imageUrl
                  }
                  className="w-full h-48 sm:h-64 object-cover rounded"
                />

                <span
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-black text-white px-2 py-1 rounded cursor-pointer"
                >
                  ×
                </span>
              </div>
            )}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="w-full max-w-3xl bg-white mt-10 mb-5 p-4 sm:p-5 flex flex-col sm:flex-row gap-3 justify-between rounded-xl shadow">
          <button
            className="w-full sm:w-auto px-6 py-2 hover:bg-yellow-400 rounded"
            onClick={() => navigate("/app")}
          >
            Cancel
          </button>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              className="w-full sm:w-auto border px-6 py-2 rounded-xl hover:bg-purple-300"
              onClick={handleSaveDraft}
            >
              Save Draft
            </button>

            <button
              className="w-full sm:w-auto bg-blue-400 text-white px-6 py-2 rounded-xl hover:bg-green-600"
              onClick={handlePublish}
            >
              Publish
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WriteArticels;