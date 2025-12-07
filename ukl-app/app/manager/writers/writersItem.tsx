// Komponen untuk menampilkan 1 item penulis dalam list
export default function WriterItem({ writer }: any) {
  return (
    // Card utama penulis
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">

      <div className="flex items-start space-x-4">

        {/* Avatar berbentuk lingkaran (mengambil inisial nama) */}
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold text-blue-600">
            {/* Menampilkan huruf pertama dari nama */}
            {writer.name.charAt(0).toUpperCase()}
          </span>
        </div>
        
        {/* Informasi penulis */}
        <div className="flex-1">
          {/* Nama penulis */}
          <h3 className="text-xl font-semibold text-gray-800">
            {writer.name}
          </h3>

          {/* Email penulis */}
          <p className="text-gray-600 mt-1">{writer.email}</p>

          {/* Bio penulis (dipotong 100 karakter) */}
          <p className="text-sm text-gray-500 mt-2">
            {writer.bio?.substring(0, 100)}...
          </p>
          
          {/* Informasi tambahan: jumlah artikel & tanggal join */}
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm font-medium text-blue-600">
              {writer.articlesCount} Artikel
            </span>

            {/* Tanggal join ditampilkan sesuai format Indonesia */}
            <span className="text-sm text-gray-500">
              Bergabung: {new Date(writer.joinedAt).toLocaleDateString('id-ID')}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
