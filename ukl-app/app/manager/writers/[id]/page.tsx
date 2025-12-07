'use client'; // Mengaktifkan client component karena menggunakan useParams

import { useParams } from 'next/navigation';

export default function WriterDetailPage() {
  // Mengambil parameter dinamis dari URL, contoh: /writers/1
  const params = useParams();
  const id = params?.id as string;

  // Data penulis (dummy)
  const writers = [
    {
      id: 1,
      name: "Ahmad Fauzi",
      bio: "Penulis teknologi dengan pengalaman 5 tahun...",
      followers: 1240,
      avatarUrl: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 2,
      name: "Rusdianto",
      bio: "Content creator dan UI/UX designer...",
      followers: 890,
      avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      name: "Budi Santoso",
      bio: "Full-stack developer dan penulis...",
      articlesCount: 35,
      followers: 1560,
      avatarUrl: "https://randomuser.me/api/portraits/men/44.jpg"
    }
  ];

  // Mencari data penulis berdasarkan id
  const writer = writers.find(w => w.id.toString() === id);

  // Jika penulis tidak ditemukan
  if (!writer) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-red-600">Penulis tidak ditemukan</h1>

        {/* Tombol kembali */}
        <a
          href="/manager/writers"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          ← Kembali ke Daftar Penulis
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">

      {/* Tombol kembali ke daftar penulis */}
      <a 
        href="/manager/writers" 
        className="inline-flex items-center text-[#113965] hover:text-[#0b2e5a] mb-6"
      >
        ← Kembali ke Daftar Penulis
      </a>
      
      {/* Card detail penulis */}
      <div className="bg-white rounded-xl shadow-lg p-8">

        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">

          {/* Avatar penulis */}
          <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-5xl font-bold text-[#113965]">
              <img
                src={writer.avatarUrl}
                alt={writer.name}
                className="w-32 h-32 rounded-full object-cover"
              />
            </span>
          </div>
          
          {/* Informasi utama penulis */}
          <div className="flex-1">

            <h1 className="text-4xl font-bold text-gray-900">{writer.name}</h1>

            <p className="text-xl text-gray-600 mt-2">{writer.followers}k Followers</p>

            <p className="text-gray-700 mt-4 text-lg">{writer.bio}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t">
              {/* (Bisa ditambah info lain seperti jumlah artikel, social media, dll.) */}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
