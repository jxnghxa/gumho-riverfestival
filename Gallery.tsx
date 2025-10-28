
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    "https://picsum.photos/800/600?image=29",
    "https://picsum.photos/800/600?image=53",
    "https://picsum.photos/800/600?image=88",
    "https://picsum.photos/800/600?image=119",
    "https://picsum.photos/800/600?image=165",
    "https://picsum.photos/800/600?image=211",
  ];

  return (
    <section id="gallery" className="py-20 md:py-32 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">축제의 순간들</h2>
          <p className="text-lg text-gray-600 mt-4">
            지난 축제의 즐거웠던 순간들을 사진으로 만나보세요.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg group">
              <img
                src={src}
                alt={`Festival moment ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
