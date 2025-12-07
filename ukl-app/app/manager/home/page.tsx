export default function Home() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF2E7]">
            <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 p-8">
                {/* FOTO */}
                <div className="flex justify-center md:justify-start">
                    <div className="w-[500px] md:w-[600px]">
                        <img src="/ilustrasi.png" alt="ilustrasi" className="w-full" />
                    </div>
                </div>

                {/* TEXT */}
                <div className="flex flex-col justify-center">
                    <h1 className="text-6xl font-bold text-[#113965] mb-4">
                        Digital Library
                    </h1>

                    <p className="text-[#113965] leading-relaxed mb-6">
                        Selamat datang di Digital Library SMK Telkom Malang disini anda
                        dapat membaca buku dari berbagai penulis, dan menambah wawasan serta
                        literasi anda. qhedfbqIOUEDFGUiqehevfjhjqWEDVCUIHWEgrfuihqwrrfrhwbfjihwrjvhbwqkjrfhbcwnkhbfgiqhcg
                        uiffgwebcfgqirhkwegrfikbwcgfjkhwvekfjhbcwioefgbwciouwgeroniwu
                        ghewfnisghidhgfskhjhegdkfscjhgrfikshcfkjshgfksjchrguch
                    </p>    

                    <p className="text-2xl font-semibold text-[#113965]">
                        SMK Telkom Malang
                    </p>
                </div>
            </div>
        </div>
    );
}
