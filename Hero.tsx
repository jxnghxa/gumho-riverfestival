
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=1018')" }}
      ></div>
      <div className="relative z-20 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-4 drop-shadow-lg">
          금호강, 바람과 소리의 향연
        </h1>
        <p className="text-lg md:text-2xl font-light mb-8 drop-shadow-md">
          대구 북구를 대표하는 자연 속 문화 축제, 금호강 바람소리길 축제
        </p>
        <a
          href="#about"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105"
        >
          자세히 알아보기
        </a>
      </div>
    </section>
  );
};

export default Hero;
