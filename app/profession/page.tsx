"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight, TrendingUp } from "lucide-react";


function ProfessionCard({ id, title, salaryRange }: { 
  id: number;
  title: string;
  salaryRange: { min: number; max: number; currency: string };
}) {
  const [likeCount, setLikeCount] = useState(0);
  
  const handleLike = () => {
    setLikeCount(likeCount + 1);
  };

 
  const formatSalary = () => {
    
    if (salaryRange.min >= 1000000000 || salaryRange.max >= 1000000000) {
      const minFormatted = salaryRange.min >= 1000000000 
        ? `Rp ${(salaryRange.min / 1000000000).toFixed(1)} milyar`
        : `Rp ${(salaryRange.min / 1000000).toFixed(0)} juta`;
      
      const maxFormatted = salaryRange.max >= 1000000000 
        ? `Rp ${(salaryRange.max / 1000000000).toFixed(1)} milyar`
        : `Rp ${(salaryRange.max / 1000000).toFixed(0)} juta`;
      
      return `${minFormatted} - ${maxFormatted}`;
    }
    
    
    return `Rp ${(salaryRange.min / 1000000).toFixed(0)} juta - Rp ${(salaryRange.max / 1000000).toFixed(0)} juta`;
  };

  return (
    <div className="group bg-white border border-gray-300 rounded-xl p-5 mb-4 hover:border-orange-300 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-3">
        
        <div className="flex-1">
          <Link 
            href={`/profession/${id}`}
            className="flex items-center gap-2 text-lg font-bold text-orange-600 hover:text-orange-700 group-hover:underline"
          >
            {title}
            <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>
        
      
        <button
          onClick={handleLike}
          className="flex flex-col items-center group/like"
        >
          <div className="p-2 rounded-full group-hover/like:bg-red-50 transition-colors">
            <Heart 
              size={18} 
              className={`${likeCount > 0 ? 'text-red-500' : 'text-gray-400'} group-hover/like:text-red-500`} 
            />
          </div>
          <span className="text-xs text-gray-600 mt-1">Suka</span>
        </button>
      </div>
     
      <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={14} className="text-green-600" />
          <span className="text-sm font-medium text-gray-700">Kisaran Gaji:</span>
        </div>
        <div className="text-lg font-bold text-gray-900">
          {formatSalary()}
        </div>
        <div className="text-sm text-gray-600">{salaryRange.currency}</div>
      </div>
      
     
      <div className="flex justify-between items-center pt-3 border-t border-gray-200">
        <span className="text-sm text-gray-600">
          {likeCount === 0 ? 'Belum ada yang menyukai' : 'Disukai oleh'}
        </span>
        <div className={`px-3 py-1 rounded-full font-bold ${
          likeCount > 0 
            ? 'bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 border border-orange-200' 
            : 'text-gray-500'
        }`}>
          {likeCount} {likeCount === 1 ? 'orang' : 'orang'}
        </div>
      </div>
    </div>
  );
}


export default function ProfessionPage() {
  
  const professions = [
    { 
      id: 1, 
      title: "Software Engineer", 
      salaryRange: { 
        min: 1500000000, 
        max: 1800000000,   
        currency: "IDR/tahun" 
      } 
    },
    { 
      id: 2, 
      title: "Data Scientist", 
      salaryRange: { 
        min: 1350000000, 
        max: 1950000000, 
        currency: "IDR/tahun" 
      } 
    },
    { 
      id: 3, 
      title: "Product Manager", 
      salaryRange: { 
        min: 1650000000, 
        max: 2100000000, 
        currency: "IDR/tahun" 
      } 
    },
    { 
      id: 4, 
      title: "UI/UX Designer", 
      salaryRange: { 
        min: 1200000000, 
        max: 1500000000, 
        currency: "IDR/tahun" 
      } 
    },
    { 
      id: 5, 
      title: "Quality Assurance", 
      salaryRange: { 
        min: 1050000000, 
        max: 1350000000, 
        currency: "IDR/tahun" 
      } 
    },
    { 
      id: 6, 
      title: "Frontend Engineer", 
      salaryRange: { 
        min: 45000000, 
        max: 90000000, 
        currency: "IDR/bulan" 
      } 
    },
    { 
      id: 7, 
      title: "Backend Engineer", 
      salaryRange: { 
        min: 50000000, 
        max: 120000000,
        currency: "IDR/bulan" 
      } 
    },
    { 
      id: 8, 
      title: "DevOps Engineer", 
      salaryRange: { 
        min: 55000000, 
        max: 130000000, 
        currency: "IDR/bulan" 
      } 
    }
  ];

  const totalProfessions = professions.length;

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Daftar Profesi</h1>
          <p className="text-gray-600">
            Profesi di bidang Software Engineering dengan informasi gaji terkini
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full mt-3"></div>
        </div>

       
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-5 mb-6 border border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 mb-1">Peluang Karir Software Engineering</h2>
              <p className="text-sm text-gray-700">
                {totalProfessions} profesi tersedia dengan berbagai kisaran gaji
              </p>
            </div>
            <div className="text-center bg-white px-4 py-2 rounded-lg shadow-sm">
              <div className="text-xl font-bold text-orange-600">{totalProfessions}</div>
              <div className="text-sm text-gray-600">Profesi</div>
            </div>
          </div>
        </div>

        
        <div>
          {professions.map((profession) => (
            <ProfessionCard
              key={profession.id}
              id={profession.id}
              title={profession.title}
              salaryRange={profession.salaryRange}
            />
          ))}
        </div>
      </div>
    </div>
  );
}