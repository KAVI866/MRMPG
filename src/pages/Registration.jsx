import React from "react";
import { Upload } from "lucide-react";

export const Registration = () => {
  const sideImage =
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80";
const onSubmitHandle=(event)=>{
event.preventdefault();
}
  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Section - Registration + Payment */}
        <div className="space-y-10">
          
          {/* Registration Form */}
          <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Registration Form
            </h2>

            <form className="space-y-6" onSubmit={onSubmitHandle}>
              {/* Name */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter your location"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Age</label>
                <input
                  type="number"
                  placeholder="Enter your age"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* Work */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Workings</label>
                <input
                  type="text"
                  placeholder="Enter your work"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* Aadhaar Upload */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Aadhar Card</label>
                <label className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white cursor-pointer">
                  <span>Upload Aadhar card</span>
                  <Upload className="w-5 h-5" />
                  <input type="file" className="hidden" />
                </label>
              </div>

              {/* Passport Upload */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">
                  Passport Size Photo
                </label>
                <label className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white cursor-pointer">
                  <span>Upload passport size photo</span>
                  <Upload className="w-5 h-5" />
                  <input type="file" className="hidden" />
                </label>
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold shadow-md hover:opacity-90 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

          {/* Payment Form */}
          <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Payment Details
            </h2>

            <form className="space-y-6" onSubmit={onSubmitHandle}>
              {/* Name */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* ID Number */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">ID Number</label>
                <input
                  type="text"
                  placeholder="Enter your ID number"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* Room No */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Room No</label>
                <input
                  type="text"
                  placeholder="Enter your room no"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
              </div>

              {/* Rent Screenshot */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Rent Screenshot</label>
                <label className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white cursor-pointer">
                  <span>Upload rent screenshot</span>
                  <Upload className="w-5 h-5" />
                  <input type="file" className="hidden" />
                </label>
              </div>

              {/* Current Bill Screenshot */}
              <div>
                <label className="block font-medium text-gray-800 mb-2">Current Bill Screenshot</label>
                <label className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white cursor-pointer">
                  <span>Upload current bill screenshot</span>
                  <Upload className="w-5 h-5" />
                  <input type="file" className="hidden" />
                </label>
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold shadow-md hover:opacity-90 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Section - Image */}
        <div >
          <img
            src={sideImage}
            alt="Registration side"
            className="w-full h-full object-cover rounded-3xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};
