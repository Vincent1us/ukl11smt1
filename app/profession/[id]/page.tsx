import Image from "next/image";
import { notFound } from "next/navigation";
import { TrendingUp } from "lucide-react";

const professions = [
  
  {
    id: 1,
    title: "Software Engineer",
    description: "Software Engineer mengembangkan, menguji, dan memelihara perangkat lunak menggunakan berbagai bahasa pemrograman dan teknologi terkini.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 1500000000, 
      max: 1800000000, 
      currency: "IDR/tahun" 
    },
    importance: 95,
    demand: "Sangat Tinggi"
  },
  {
    id: 2,
    title: "Data Scientist",
    description: "Data Scientist menganalisis dan menginterpretasi data kompleks menggunakan statistik, machine learning, dan teknik analisis data.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 1350000000, 
      max: 1950000000, 
      currency: "IDR/tahun"
    },
    importance: 92,
    demand: "Sangat Tinggi"
  },
  {
    id: 3,
    title: "Product Manager",
    description: "Product Manager mengelola pengembangan produk, menentukan roadmap, dan memastikan produk memenuhi kebutuhan pengguna dan bisnis.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 1650000000, 
      max: 2100000000, 
      currency: "IDR/tahun"
    },
    importance: 88,
    demand: "Tinggi"
  },
  {
    id: 4,
    title: "UI/UX Designer",
    description: "UI/UX Designer merancang antarmuka dan pengalaman pengguna yang intuitif, menarik, dan mudah digunakan untuk aplikasi dan website.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 1200000000, 
      max: 1500000000, 
      currency: "IDR/tahun"
    },
    importance: 85,
    demand: "Tinggi"
  },
  {
    id: 5,
    title: "Quality Assurance",
    description: "Quality Assurance melakukan testing untuk memastikan kualitas perangkat lunak, menemukan bug, dan meningkatkan user experience.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 1050000000,
      max: 1350000000, 
      currency: "IDR/tahun"
    },
    importance: 82,
    demand: "Sedang"
  },
 
  {
    id: 6,
    title: "Frontend Engineer",
    description: "Frontend Engineer membangun antarmuka pengguna menggunakan TypeScript, React, HTML, dan CSS. Fokus pada performa UI dan user experience.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 45000000, 
      max: 90000000, 
      currency: "IDR/bulan"
    },
    importance: 95,
    demand: "Sangat Tinggi"
  },
  {
    id: 7,
    title: "Backend Engineer",
    description: "Backend Engineer membuat logika server-side, API, database, dan integrasi cloud. Memastikan keamanan, skalabilitas, dan performa sistem.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 50000000, 
      max: 120000000, 
      currency: "IDR/bulan"
    },
    importance: 90,
    demand: "Sangat Tinggi"
  },
  {
    id: 8,
    title: "DevOps Engineer",
    description: "DevOps Engineer mengelola pipeline CI/CD, infrastruktur cloud, otomatisasi, dan container orchestration menggunakan Docker dan Kubernetes.",
    illustrationUrl: "/kids.jpg",
    salaryRange: { 
      min: 55000000, 
      max: 130000000, 
      currency: "IDR/bulan"
    },
    importance: 88,
    demand: "Tinggi"
  }
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProfessionDetailPage({ params }: PageProps) {
  const { id } = await params;
  const professionId = parseInt(id);
  const profession = professions.find((p) => p.id === professionId);

  if (!profession) {
    notFound();
  }

 
  const formatSalary = (amount: number) => {
    
    if (amount >= 1000000000) {
      return `Rp ${(amount / 1000000000).toFixed(1)} milyar`;
    }
    
    return `Rp ${(amount / 1000000).toFixed(0)} juta`;
  };

  
  const getImportanceColor = (percent: number) => {
    if (percent >= 90) return "from-emerald-500 to-green-500";
    if (percent >= 85) return "from-blue-500 to-cyan-500";
    return "from-orange-500 to-amber-500";
  };

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Detail Profesi</h1>

        <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
          
         
          <div className="relative w-full h-64 bg-white">
            <Image
              src="/kids.jpg"
              alt={profession.title}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="p-5">
           
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-orange-600">
                {profession.title}
              </h2>
              
              
              <div className="flex flex-col items-center">
                <div className={`text-2xl font-bold bg-gradient-to-r ${getImportanceColor(profession.importance)} bg-clip-text text-transparent`}>
                  {profession.importance}%
                </div>
                <div className="text-xs text-gray-600">Tingkat Penting</div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-green-600" />
                <div>
                  <div className="font-medium text-gray-900">{profession.demand}</div>
                  <div className="text-xs text-gray-600">Tingkat Permintaan</div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">
                  {formatSalary(profession.salaryRange.min)} - {formatSalary(profession.salaryRange.max)}
                </div>
                <div className="text-xs text-gray-600">{profession.salaryRange.currency}</div>
              </div>
            </div>

           
            <div className="mb-4 p-3 bg-orange-50 rounded border border-orange-200">
              <div className="text-gray-700 font-medium mb-1">Kisaran Gaji:</div>
              <div className="text-lg font-bold text-orange-600">
                {formatSalary(profession.salaryRange.min)} -{" "}
                {formatSalary(profession.salaryRange.max)}
              </div>
              <div className="text-gray-600 text-sm">
                {profession.salaryRange.currency}
              </div>
            </div>

       
            <div className="mb-4">
              <div className="text-gray-700 font-medium mb-1">Deskripsi:</div>
              <p className="text-gray-700">{profession.description}</p>
            </div>

          
            <div className="pt-4 border-t border-gray-300">
              <a
                href="/profession"
                className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-300 text-sm"
              >
                Kembali
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}