import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

const TryNow = () => {
  const [fileName, setFileName] = useState("No file chosen");

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName("No file chosen");
    }
  };

  return (
    <section className="w-full bg-gray-50 py-16 px-6 sm:px-10 lg:px-28">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-4xl font-extrabold text-gray-800 mb-4">
          Remove Image Background
        </h2>
        <p className="text-gray-600 text-lg mb-10">
          Upload an image and remove its background in just seconds using our AI.
        </p>

        <div className="relative bg-white shadow-[0_20px_40px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)] transition-all duration-300 ease-in-out rounded-2xl px-6 py-10 sm:px-10 sm:py-12 max-w-md mx-auto cursor-pointer transform hover:scale-[1.03]">
          <label
            htmlFor="fileUpload"
            className="flex flex-col items-center justify-center gap-4"
          >
            <div className="bg-indigo-100 p-4 rounded-full shadow-md">
              <UploadCloud className="w-8 h-8 text-indigo-600" />
            </div>
            <span className="text-base sm:text-lg text-gray-700 font-semibold">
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
          <p className="text-sm sm:text-base text-gray-500 mt-6 truncate text-center">
            {fileName}
          </p>
        </div>
      </div>
    </section>
  );
};

export default TryNow;
