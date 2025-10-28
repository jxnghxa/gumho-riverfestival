
import React from 'react';

interface ProgramCardProps {
  image: string;
  title: string;
  description: string;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ image, title, description }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group">
        <div className="overflow-hidden">
            <img src={image} alt={title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-6">
            <h3 className="text-2xl font-bold mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    </div>
);


const Programs: React.FC = () => {
    const programsData = [
        {
            image: "https://picsum.photos/600/400?image=1050",
            title: "바람 테마 체험",
            description: "바람으로 가는 자동차 랭킹대회, 연날리기, 무동력 비행기 제작 등 축제의 이름에 걸맞은 '바람'을 주제로 한 독특한 체험 프로그램입니다.",
        },
        {
            image: "https://picsum.photos/600/400?image=1072",
            title: "수상 레포츠",
            description: "RC 요트, 카약, 윈드서핑 등 금호강에서 즐길 수 있는 다양한 수상 레포츠 체험 및 시연이 인기를 얻고 있습니다.",
        },
        {
            image: "https://picsum.photos/600/400?image=10",
            title: "강변 힐링 및 놀이",
            description: "강변 도서관, 특화 놀이터, 강멍(강을 멍하니 바라보기) 공간 등 힐링과 놀이를 결합한 프로그램도 마련되어 있습니다.",
        },
        {
            image: "https://picsum.photos/600/400?image=1062",
            title: "종합 문화 예술 공연",
            description: "개막/폐막 콘서트, 금호강 가요제, 프린지 공연 등 지역 문화 예술인과 유명 초청 가수가 함께하는 다채로운 무대를 선보입니다.",
        },
    ]
  return (
    <section id="programs" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">다채로운 체험 프로그램</h2>
          <p className="text-lg text-gray-600 mt-4">
            자연 속에서 즐기는 특별한 활동들로 잊지 못할 추억을 만들어보세요.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {programsData.map((program, index) => (
            <ProgramCard key={index} {...program} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
