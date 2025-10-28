
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="md:flex md:justify-between text-center md:text-left">
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">금호강 바람소리길 축제</h3>
            <p className="text-gray-400">
              자연과 문화, 사람이 하나되는 곳
            </p>
          </div>
          <div className="mb-8 md:mb-0">
            <h4 className="font-semibold uppercase text-gray-400 mb-3">
              주최/주관
            </h4>
            <p>행복북구문화재단</p>
          </div>
          <div className="mb-8 md:mb-0">
            <h4 className="font-semibold uppercase text-gray-400 mb-3">
              장소
            </h4>
            <p>금호강 산격대교 하단 둔치 일원</p>
          </div>
        </div>
        <hr className="my-8 border-gray-700" />
        <div className="text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Geumhogang Baramsorigil Festival. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
