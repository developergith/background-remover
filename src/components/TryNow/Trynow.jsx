  import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

const TryNow = () => {

  const [fileName, setFileName] = useState("No file chosen");
  const [selectedImage, setSelectedImage] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Call Netlify function
  const removeBackground = async (file) => {

    const formData = new FormData();
    formData.append("image_file", file);

    const response = await fetch("/.netlify/functions/remove-bg", {
      method: "POST",
      body: formData
    });

    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);

    return imageUrl;
  };

  const handleFileChange = async (e) => {

    if (e.target.files.length > 0) {

      const file = e.target.files[0];

      setFileName(file.name);

      // show preview
      setSelectedImage(URL.createObjectURL(file));

      setLoading(true);

      const result = await removeBackground(file);

      setResultImage(result);

      setLoading(false);

    } else {
      setFileName("No file chosen");
    }
  };

  return (
    <section className="w-full bg-gray-50 py-16 px-6 sm:px-10 lg:px-28">

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          Remove Image Background
        </h2>

        <p className="text-gray-600 text-lg mb-10">
          Upload an image and remove its background in seconds using AI.
        </p>

        {/* Upload Card */}
        <div className="relative bg-white shadow-lg rounded-2xl px-6 py-10 max-w-md mx-auto cursor-pointer hover:scale-[1.03] transition">

          <label
            htmlFor="fileUpload"
            className="flex flex-col items-center justify-center gap-4"
          >

            <div className="bg-indigo-100 p-4 rounded-full shadow-md">
              <UploadCloud className="w-8 h-8 text-indigo-600" />
            </div>

            <span className="text-lg text-gray-700 font-semibold">
              Click to upload your image
            </span>

            <input
              type="file"
              id="fileUpload"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

          </label>

          <p className="text-sm text-gray-500 mt-6 truncate text-center">
            {fileName}
          </p>

        </div>

        {/* Original Image Preview */}
        {selectedImage && (
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-4">Original Image</h3>

            <img
              src={selectedImage}
              alt="Original"
              className="mx-auto max-w-md rounded-lg shadow"
            />
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="mt-8 text-indigo-600 font-semibold">
            Processing image...
          </p>
        )}

        {/* Result Image */}
        {resultImage && (
          <div className="mt-10 flex flex-col items-center gap-4">

            <h3 className="text-xl font-semibold">Background Removed</h3>

            <img
              src={resultImage}
              alt="Result"
              className="max-w-md rounded-lg shadow-lg"
            />

            <a
              href={resultImage}
              download="no-bg.png"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
            >
              Download Image
            </a>

          </div>
        )}

      </div>

    </section>
  );
};

export default TryNow;