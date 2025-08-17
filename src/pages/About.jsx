import React from "react";

export const About = () => {
  const image1 =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSST8kQ_RkklRu6AOHVOpZhR5pAlKTyzx8gBw&s";
  const image2 =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtdVyvensGAPWt0FtBDK2-rTzPHTO0k3s5pQ&s";
  const image3 =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROEIfFzcdVr4vbMf1AdklxW1x1SmiiHteQQg&s";

  return (
    <section className="px-6 py-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5">
      {/* Title */}
      <div className="flex flex-col gap-10">
        <div className="relative  overflow-hidden">
           <h2 className="absolute bg-white text-xl sm:text-2xl font-bold mb-6 px-9 py-2 rounded-2xl left-[-10px] top-[-10px] text-gray-900">
        About Us
      </h2>
      <p className="h-12 w-1/2 sm:w-72 bg-white absolute right-[-10px]  bottom-[-10px] rounded-2xl"></p>
       <img
          src={image1}
          alt="PG Room 1"
          className="w-full h-64 object-cover rounded-tl-3xl rounded-bl-3xl sm:col-span-2"
        /> 
        
        </div>
        
        <blockquote className="bg-white shadow-sm rounded-xl p-6 border-l-4 border-primary">
        <p className="text-gray-700 text-lg italic mb-4">
          “At our MRM PG we believe in creating a space where you can live, study,
          and relax with ease. Our PG is designed with comfort, safety, and
          convenience in mind. We offer well-maintained rooms, round-the-clock
          security, and a supportive environment. Whether you’re here for studies
          or work, you’ll always feel welcome.”
        </p>
        <footer className="text-primary font-semibold">
          – The Heartful Warden
        </footer>
      </blockquote>
      <div className="relative grid sm:grid-cols-3 gap-4 overflow-hidden bg-amber-300 mb-8">
       <p className="absolute h-12  w-4/6 sm:w-72 bg-white right-[-10px] rounded-2xl top-[-10px]"></p>
        <img
          src={image2}
          alt="PG Room 2"
          className="w-full  h-64 object-cover rounded-tl-3xl rounded-bl-3xl sm:col-span-2"
        />
      </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mt-8 bg-amber-300">
        <img
          src={image3}
          alt="PG Room 3"
          className="w-full h-64 object-cover rounded-tl-3xl rounded-bl-3xl"
        />
        
      </div>
    </section>
  );
};

