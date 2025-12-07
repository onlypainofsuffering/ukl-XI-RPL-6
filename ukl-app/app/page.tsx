export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-black bg-cover bg-center">

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <section className="flex-1 container mx-auto px-20 flex flex-col md:flex-row items-center justify-between text-white">

          <div data-aos="fade-right" className="max-w-xl space-y-6">
            <h2 className="text-4xl font-bold leading-snug">
              I am <span className="text-yellow-300">Benedictus Immanuel</span>
            </h2>

            <h3 className="text-2xl">
              Frontend Developer, UI/UX Designer <br />
              and Graphic Designer
            </h3>

            <p className="text-gray-300">
Saya seorang Frontend Developer yang suka membikin
website responsif dan interaktif. Selain itu, saya juga cukup 
mahir di UI/UX buat ngerancang pengalaman pengguna yang nyaman, 
dan di desain grafis untuk bikin konten yang visualnya rapi dan menarik.
            </p>

          </div>

  <h4 className="mt-10 md:mt-0">
<img src="/foto.png" alt="foto" className="max-w-100 h-auto rounded-full border-[8px] border-yellow-300" />
            </h4>

        </section>
      </div>
    </main>
  );
}
  