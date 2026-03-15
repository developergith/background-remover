
import React, { useRef, useState } from 'react';
import { assets } from '../../assets/assets';
import { CloudUpload } from 'lucide-react';

const Header = () => {

  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      const imageURL = URL.createObjectURL(file);
      setImage(imageURL);
      console.log("Uploaded file:", file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  return (<section className="px-6 py-12 sm:px-10 lg:px-20 bg-white"> <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">

    ```
    {/* Video */}
    <div className="flex justify-center">
      <div className="rounded-3xl overflow-hidden shadow-2xl">
        <video
          src={assets.video_banner}
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-sm sm:max-w-md md:max-w-xs lg:max-w-md object-cover"
        />
      </div>
    </div>

    {/* Text + DropZone */}
    <div className="text-center md:text-left">

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
        The fastest <span className="text-indigo-700">background eraser</span>
      </h1>

      <p className="text-gray-600 text-base sm:text-lg lg:text-xl mb-6">
        Transform your photos with our smart background remover!
      </p>

      {/* DropZone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current.click()}
        className={`w-full max-w-md mx-auto md:mx-0 p-6 rounded-3xl border-2 border-dashed mt-10
        transition-all duration-300 cursor-pointer
        ${dragActive ? 'bg-indigo-50 border-indigo-600 shadow-xl' : 'bg-gray-50 border-gray-300 hover:bg-gray-100 hover:shadow-lg'}`}
      >

        <div className="flex flex-col items-center justify-center text-gray-600 space-y-2">
          <CloudUpload className="w-12 h-12 text-indigo-500" />
          <p className="text-sm sm:text-base font-medium">
            Drag & drop your image here
          </p>
          <p className="text-xs sm:text-sm text-gray-400">
            or click to browse
          </p>
        </div>

        <input
          type="file"
          accept="image/*"
          hidden
          ref={fileInputRef}
          onChange={(e) => handleFile(e.target.files[0])}
        />

      </div>

      {/* Image Preview */}
      {image && (
        <div className="mt-8 flex flex-col items-center md:items-start gap-4">

          <h3 className="text-lg font-semibold text-gray-800">
            Preview
          </h3>

          <img
            src={image}
            alt="preview"
            className="max-w-sm rounded-xl shadow-lg"
          />

          <a
            href={image}
            download="uploaded-image.png"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Download Image
          </a>

        </div>
      )}

    </div>
  </div>
  </section>
  )
};

export default Header;
