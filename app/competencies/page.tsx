"use client";

import { useState } from "react";
import { Brain, Code, Database, Palette, Server, Smartphone } from "lucide-react";

function SkillItem({ skillName, description, initialRating, icon }: { 
  skillName: string; 
  description: string; 
  initialRating: number;
  icon: React.ReactNode;
}) {
  const [rating, setRating] = useState(initialRating);
  
  
  const getCategory = (rating: number) => {
    if (rating >= 9) return { label: "Master", color: "bg-gradient-to-r from-purple-600 to-pink-600" };
    if (rating >= 7) return { label: "Expert", color: "bg-gradient-to-r from-green-600 to-emerald-600" };
    if (rating >= 4) return { label: "Competent", color: "bg-gradient-to-r from-blue-600 to-cyan-600" };
    return { label: "Beginner", color: "bg-gradient-to-r from-gray-600 to-gray-500" };
  };
  
  const category = getCategory(rating);
  
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-5 mb-4">
    
      <div className="flex items-center gap-3 mb-3">
        <div className="text-orange-600">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-orange-600">{skillName}</h3>
      </div>
      
     
      <p className="text-gray-700 mb-4">
        {description}
      </p>
      
    
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
       
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium">Skill Level:</span>
            <span className="text-xl font-bold text-gray-900">{rating}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={rating}
            onChange={(e) => setRating(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        
        
        <div className={`${category.color} text-white px-4 py-2 rounded-lg text-center font-semibold min-w-[120px]`}>
          {category.label}
        </div>
      </div>
    </div>
  );
}


export default function CompetenciesPage() {
  const skills = [
    {
      name: "Programming",
      description: "Mempelajari dasar-dasar pemrograman menggunakan bahasa seperti JavaScript, Python, dan Java. Fokus pada logika pemrograman, struktur data, dan algoritma dasar.",
      initialRating: 8,
      icon: <Code className="w-6 h-6" />
    },
    {
      name: "Algorithms",
      description: "Memahami dan menerapkan algoritma untuk menyelesaikan masalah kompleks dalam pengembangan perangkat lunak seperti sorting, searching, dan optimization algorithms.",
      initialRating: 5,
      icon: <Brain className="w-6 h-6" />
    },
    {
      name: "Databases",
      description: "Mengelola dan merancang basis data menggunakan SQL dan NoSQL. Mempelajari normalisasi, query optimization, database design, dan management system.",
      initialRating: 9,
      icon: <Database className="w-6 h-6" />
    },
    {
      name: "UI/UX Design",
      description: "Merancang antarmuka pengguna yang menarik dan pengalaman pengguna yang optimal menggunakan tools seperti Figma, Adobe XD, dan principles of user-centered design.",
      initialRating: 10,
      icon: <Palette className="w-6 h-6" />
    },
    {
      name: "Backend Development",
      description: "Membangun server, API, dan logika bisnis menggunakan Node.js, Express, dan framework backend lainnya. Mempelajari REST API, authentication, dan server deployment.",
      initialRating: 7,
      icon: <Server className="w-6 h-6" />
    },
    {
      name: "Mobile Development",
      description: "Mengembangkan aplikasi mobile untuk Android dan iOS menggunakan React Native, Flutter, atau bahasa native seperti Kotlin dan Swift. Fokus pada UI mobile dan performance optimization.",
      initialRating: 6,
      icon: <Smartphone className="w-6 h-6" />
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Competencies</h1>
          <p className="text-gray-600 mt-1">
            Skill yang dipelajari di Jurusan Rekayasa Perangkat Lunak
          </p>
        </div>

        
        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <h3 className="font-medium text-gray-900 mb-2">Kategori Skill Level:</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-gray-600 to-gray-500"></div>
              <span className="text-sm text-gray-700">Beginner (1-3)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600"></div>
              <span className="text-sm text-gray-700">Competent (4-6)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-600 to-emerald-600"></div>
              <span className="text-sm text-gray-700">Expert (7-8)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600"></div>
              <span className="text-sm text-gray-700">Master (9-10)</span>
            </div>
          </div>
        </div>

        <div>
          {skills.map((skill, index) => (
            <SkillItem
              key={index}
              skillName={skill.name}
              description={skill.description}
              initialRating={skill.initialRating}
              icon={skill.icon}
            />
          ))}
        </div>

    
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-gray-700 text-center">
            GAISS!! bisa digeser slidernya untuk mengubah rating skill sesuai kemampuan kita
          </p>
        </div>
      </div>
    </div>
  );
}