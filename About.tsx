
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          금호강 바람소리길 축제란?
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
          행복북구문화재단의 금호강 바람소리길 축제는 대구 북구를 대표하는 대형 문화축제입니다. 금호강의 아름다운 자연 환경을 배경으로, 지역의 특색과 대중적인 즐거움을 결합하여 모든 세대가 함께 즐길 수 있는 특별한 경험을 선사합니다.
        </p>
      </div>
    </section>
  );
};

export default About;
