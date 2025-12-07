"use client"; // Mengaktifkan komponen sebagai Client Component (dibutuhkan untuk useState)
import { useState } from 'react';

export default function WritersPage() {
  // State untuk menyimpan status 'follow' tiap penulis (berbasis id)
  const [following, setFollowing] = useState<{ [key: number]: boolean }>({});

  // Data penulis (dummy data)
  const writers = [
    {
      id: 1,
      name: "Ahmad Fauzi",
      followers: 10500,
      avatarUrl: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 2,
      name: "Rusdianto",
      followers: 890,
      avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      name: "Budi Santoso",
      followers: 1560,
      avatarUrl: "https://randomuser.me/api/portraits/men/44.jpg"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">

      {/* Judul halaman */}
      <h1 className="text-3xl font-bold mb-8 text-[#113965]">Daftar Penulis</h1>

      {/* List semua penulis */}
      <div className="flex flex-col gap-6">

        {writers.map((writer) => (
          
          <div
            key={writer.id}
            className="bg-[#113965] rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start gap-4">

              {/* Foto profil penulis */}
              <img
                src={writer.avatarUrl}
                alt={writer.name}
                className="w-16 h-16 rounded-full object-cover"
              />

              {/* Informasi penulis */}
              <div className="flex-1">

                {/* Link menuju detail penulis */}
                <a
                  href={`/manager/writers/${writer.id}`}
                  className="text-xl font-semibold text-white hover:underline"
                >
                  {writer.name}
                </a>

                {/* Jumlah followers */}
                <p className="text-sm text-white mt-2">
                  Followers {writer.followers}K
                </p>

              </div>

              {/* Tombol Follow/Following */}
              <button
                onClick={(e) => {
                  e.preventDefault(); // Mencegah redirect saat card diklik
                  
                  // Toggle state Follow/Unfollow berdasarkan id penulis
                  setFollowing((prev) => ({
                    ...prev,
                    [writer.id]: !prev[writer.id],
                  }));
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md border transition-all
                  ${
                    following[writer.id]
                      ? "bg-[#6596D7] text-white border-[#6596D7]"
                      : "bg-white text-[#113965] border-gray-300 hover:bg-gray-100"
                  }
                `}
              >
                {following[writer.id] ? "Following" : "Follow"}
              </button>

            </div>
          </div>

        ))}

      </div>
    </div>
  );
}
