import Image from 'next/image';
import { Code2, Network, Gamepad2 } from 'lucide-react';

export default function HomePage() {
  // Data program keahlian
  const programs = [
    {
      name: "RPL",
      fullName: "Rekayasa Perangkat Lunak",
      icon: <Code2 className="w-6 h-6" />,
      description: "Pengembangan aplikasi, website, dan sistem software"
    },
    {
      name: "TKJ", 
      fullName: "Teknik Komputer & Jaringan",
      icon: <Network className="w-6 h-6" />,
      description: "Jaringan komputer, server, dan infrastruktur IT"
    },
    {
      name: "PG",
      fullName: "Pengembangan Gim",
      icon: <Gamepad2 className="w-6 h-6" />,
      description: "Pembuatan game, grafis komputer, dan desain interaktif"
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header - Judul */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Software Engineering
          </h1>
          <h2 className="text-2xl text-gray-700">
            SMK Telkom Malang
          </h2>
          
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full mx-auto mt-4"></div>
        </div>

        {/* GAMBAR DI BAWAH JUDUL */}
        <div className="text-center mb-10">
          <div className="inline-block overflow-hidden rounded-lg">
            <Image
              src="/coding.jpg"
              alt="Software Engineering"
              width={600}
              height={400}
              className="w-full max-w-2xl mx-auto"
              priority
            />
          </div>
        </div>

        {/* Deskripsi */}
        <div className="text-center mb-10">
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Website ini menjelaskan tentang kompetensi jurusan, profesi di bidang IT, 
            dan penilaian diri untuk Ujian Kenaikan Level (UKL) Frontend Kelas XI RPL 5.
          </p>
        </div>

        {/* Program Keahlian */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Program Keahlian
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-300 rounded-xl p-5 text-center hover:shadow-md transition-shadow"
              >
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  program.name === "RPL" 
                    ? "bg-gradient-to-r from-orange-500 to-amber-500" 
                    : program.name === "TKJ"
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                      : "bg-gradient-to-r from-purple-500 to-pink-500"
                }`}>
                  <div className="text-white">
                    {program.icon}
                  </div>
                </div>
                
                <h4 className="font-bold text-gray-900 text-xl mb-1">
                  {program.name}
                </h4>
                <p className="text-gray-600 text-sm mb-3">
                  {program.fullName}
                </p>
                <p className="text-gray-700 text-sm">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-200">
          <div className="text-center">
            <h4 className="font-bold text-gray-900 text-lg mb-3">
              Jurusan Terakreditasi <span className="text-green-600">A</span>
            </h4>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">3</div>
                <div className="text-gray-600">Program</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">500+</div>
                <div className="text-gray-600">Siswa</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">95%</div>
                <div className="text-gray-600">Kerja</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}