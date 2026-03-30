import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* nav */}
      <nav className="flex justify-between items-center px-8 py-4 bg-gray 900 text-white">

        <a href="#" className="text-2xl font-bold text-teal-400">
          Pemaron
        </a>

        <ul className="flex gap-6 text-lg">
          <li><a href="#" className="hover:text-teal-400 transition">Home</a></li>
          <li><a href="#" className="hover:text-teal-400 transition">About Me</a></li>
          <li><a href="#" className="hover:text-teal-400 transition">Contact</a></li>
        </ul>

      </nav>

{/* section1 */}
  <section className="flex items-center justify-between px-10 py-16 bg-black text-white min-h-screen">

    <div className="max-w-xl">
      <p className="text-gray-300 text-lg mb-2">Hi Everyone</p>

      <h1 className="text-5xl font-bold mb-2">Im <span className="text-teal-400">Pemaron</span></h1>

      <h2 className="text-2xl text-teal-400">XpLaner Dadong</h2>
    </div>

    <div className="w-72 h-72">
          <img src="/Tugus.png" alt="My Foto" className="w-full h-full object-cover rounded-full border-4 border-teal-400" />
    </div>

  </section>
{/* section1 */}

{/* section2 */}
<section className="flex items-center justify-between px-10 py-16 bg-#0d1117 text-white">

  {/* Foto kiri */}
  <div className="w-72 h-72">
    <img 
      src="Tugus.png"
      alt="My Foto"
      className="w-full h-full object-cover rounded-full border-4 border-teal-400"
    />
  </div>

  {/* Text kanan */}
  <div className="max-w-xl">
    <h2 className="text-4xl font-bold mb-4 text-teal-400">
      About Me
    </h2>

    <p className="text-gray-300 leading-relaxed">
      Halo! Nama saya{" "}
      <span className="text-teal-400 font-semibold">
        Ida Bagus Gede Angga Mahardika Pemaron
      </span>, lahir pada{" "}
      <span className="text-teal-400 font-semibold">
        03-Januari-2006
      </span>{" "}
      dan saat ini berusia{" "}
      <span className="text-teal-400 font-semibold">
        20
      </span>{" "}
      tahun. Saya berasal dari{" "}
      <span className="text-teal-400 font-semibold">
        Bali
      </span>. Saya merupakan alumni dari{" "}
      <span className="text-teal-400 font-semibold">
        SMK TI BALI GLOBAL DENPASAR
      </span>.
    </p>
  </div>

</section>
{/* section2 */}

{/* section3 */}

<footer className="bg-black text-white px-10 py-10">

  {/* Contact */}
  <div className="mb-8">
    <h2 className="text-xl font-semibold mb-4">
      Contact
    </h2>

    <p className="text-gray-300 mb-2">
      Instagram :
      <a 
        href="https://instagram.com/mahardika._"
        target="_blank"
        className="ml-2 text-white hover:text-teal-400 transition"
      >
        @mahardika._
      </a>
    </p>

    <p className="text-gray-300 mb-2">
      Email :
      <a 
        href="mailto:gusraiadyana@gmail.com"
        className="ml-2 text-white hover:text-teal-400 transition"
      >
        gusraiadyana@gmail.com
      </a>
    </p>

    <p className="text-gray-300">
      Phone :
      <a 
        href="https://wa.me/6281238078599"
        target="_blank"
        className="ml-2 text-white hover:text-teal-400 transition"
      >
        081238078599
      </a>
    </p>
  </div>

  {/* Garis */}
  <div className="border-t border-gray-700 my-6"></div>

  {/* Bottom */}
  <div className="flex justify-between items-center">
    
    <span className="text-white font-semibold">
      Pemaron
    </span>

    <span className="text-gray-400 text-sm">
      © 2026 Ida Bagus Gede Angga Mahardika Pemaron
    </span>

  </div>

</footer>

{/* section3 */}

    </>
  );
}