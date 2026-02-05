import { useRef, useState, useEffect } from "react";
import { FiSend } from "react-icons/fi";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import ShinyText from "./components/ShinyText/ShinyText";
import BlurText from "./components/BlurText/BlurText";
import ScrambledText from "./components/ScrambledText/ScrambledText";
import SplitText from "./components/SplitText/SplitText";
import Lanyard from "./components/Lanyard/Lanyard";
import GlassIcons from "./components/GlassIcons/GlassIcons";


import { listTools, listProyek, listSertifikat } from "./data";
import ChromaGrid from "./components/ChromaGrid/ChromaGrid";
import SertifikatGrid from "./components/SertifikatGrid/SertifikatGrid";

import ProjectModal from "./components/ProjectModal/ProjectModal"; // <-- IMPORT MODAL
import SertifikatModal from "./components/SertifikatModal/SertifikatModal"; // <-- IMPORT SERTIFIKAT MODAL
import AOS from 'aos';
import ChatRoom from "./components/ChatRoom";
import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init();

function App() {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);


  const [selectedProject, setSelectedProject] = useState(null); // null = modal tertutup
  const [selectedSertifikat, setSelectedSertifikat] = useState(null); // null = modal tertutup
  const [profileImage, setProfileImage] = useState("./assets/faris.png");

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleSertifikatClick = (sertifikat) => {
    setSelectedSertifikat(sertifikat);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const handleCloseSertifikatModal = () => {
    setSelectedSertifikat(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  // -------------------------

  useEffect(() => {
    const isReload =
      performance.getEntriesByType("navigation")[0]?.type === "reload";

    if (isReload) {
      // Ambil path tanpa hash
      const baseUrl = window.location.origin + "/portofolio/";
      window.location.replace(baseUrl);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="container mx-auto px-6">
      {/* Video Background - Fixed, Full Screen, Lowest Z-Index */}
      <video
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/portofolio/assets/Video/baground.mp4" type="video/mp4" />
      </video>
      {/* Overlay untuk kejelasan konten di atas video */}
      <div className="fixed top-0 left-0 w-full h-full bg-black/50 -z-10 pointer-events-none"></div>
      
      {/* Navbar */}
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
          <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-6 bg bg-zinc-800 w-fit p-4 rounded-2xl">
              <img src="./assets/faris1.png" className="w-10 rounded-md" />
              <q>Capture this moment with me</q>
            </div>
            <h1 className="text-5xl font-bold mb-6">
              <ShinyText text="Hi I'm Ihsan" disabled={false} speed={3} className='custom-class' />
            </h1>
            <BlurText
              text="A professional Photographer and Videographer with a keen eye for capturing moments and telling stories through visual media. Dedicated to creating cinematic and memorable experiences."
              delay={150}
              animateBy="words"
              direction="top"
              className=" mb-6"
            />
            <div className="flex items-center sm:gap-4 gap-2">
              <a
                href="#contact"
                className="font-semibold bg-[#1a1a1a] p-4 px-6 rounded-full border border-gray-700 hover:bg-[#222] transition-colors"
              >
                <ShinyText text="Contact Me" disabled={false} speed={3} className="custom-class" />
              </a>

              <a href="/portofolio/assets/CV.pdf" download className="font-semibold bg-[#1a1a1a] p-4 px-6 rounded-full border border-gray-700 hover:bg-[#222] transition-colors">
                <ShinyText text="CV" disabled={false} speed={3} className="custom-class" />
              </a>
            </div>

          </div>
          <div className="md:ml-auto animate__animated animate__fadeInUp animate__delay-4s">
            <div className="relative group">
              <input
                type="file"
                id="profile-upload"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <ProfileCard
                name="Falyanzuril Ihsan"
                title="Creative Director"
                handle="its.fyzi"
                status="Open for Bookings"
                contactText="Hire Me"
                avatarUrl={profileImage}
                showUserInfo={true}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                }}
              />
              <label
                htmlFor="profile-upload"
                className="absolute bottom-2 right-2 bg-violet-600 hover:bg-violet-700 text-white text-xs px-3 py-1.5 rounded-full cursor-pointer transition-colors shadow-lg opacity-0 group-hover:opacity-100 z-10"
              >
                Ganti Foto
              </label>
            </div>
          </div>
        </div>
        {/* tentang */}
        <div className="mt-15 mx-auto w-full max-w-[1600px] rounded-3xl border-[5px] border-violet-500/40 shadow-[0_0_30px_rgba(168,85,247,0.4)] bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#1a1a1a] p-6" id="about">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-0 px-8" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            <div className="basis-full md:basis-7/12 pr-0 md:pr-8 border-b md:border-b-0 md:border-r border-violet-500/30">
              {/* Kolom kiri */}
              <div className="flex-1 text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                  About Me
                </h2>

                <BlurText
                  text="Hello! I am Falyanzuril Ihsan, commonly known as Ihsan. I am an Indonesian-based Photographer and Videographer dedicated to capturing the essence of every moment. Currently, I am a student at Universitas Negeri Padang, majoring in Remote Sensing and Geographic Information Systems (GIS) 
The combination of my technical studies and creative passion provides me with a unique perspective in my work. Whether it is capturing the sacred moments of a wedding, building a brand narrative, or working on other creative projects, I am committed to delivering high-quality visuals with a distinctive artistic touch."
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="text-base md:text-lg leading-relaxed mb-10 text-gray-300"
                />

                <div className="flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left gap-y-8 sm:gap-y-0 mb-4 w-full">
                  <div>
                    <h1 className="text-3xl md:text-4xl mb-1">
                      50<span className="text-violet-500">+</span>
                    </h1>
                    <p>Projects Completed</p>
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl mb-1">
                      5<span className="text-violet-500">+</span>
                    </h1>
                    <p>Years Experience</p>
                  </div>
                  <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600" data-aos-once="true">
                    <h1 className="text-3xl md:text-4xl mb-1">
                      100<span className="text-violet-500">%</span>
                    </h1>
                    <p>Client Satisfaction</p>
                  </div>
                </div>


                <ShinyText
                  text="Capturing life, one frame at a time."
                  disabled={false}
                  speed={3}
                  className="text-sm md:text-base text-violet-400"
                />
              </div>
            </div>

            {/* Kolom kanan */}
            <div className="basis-full md:basis-5/12 pl-0 md:pl-8 overflow-hidden max-w-full flex justify-center ">
              <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} />
            </div>
          </div>

        </div>
        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" >Gear & Software</h1>
          <p className="w-2/5 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">My Professional Equipment</p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">

            {listTools.map((tool) => (
              <div
                key={tool.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} data-aos-once="true"
                className="flex items-center gap-4 p-4 border border-zinc-700 rounded-xl bg-zinc-900/60 backdrop-blur-md hover:bg-zinc-800/80 transition-all duration-300 group shadow-lg"
              >
                <img
                  src={tool.gambar}
                  alt="Tools Image"
                  className="w-16 h-16 object-contain bg-zinc-800 p-2 rounded-lg group-hover:bg-zinc-900 transition-all duration-300"
                />
                <div className="flex flex-col overflow-hidden">
                  <div className="truncate">
                    <ShinyText
                      text={tool.nama}
                      disabled={false}
                      speed={3}
                      className="text-lg font-semibold block"
                    />
                  </div>
                  <p className="text-sm text-zinc-400 truncate">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* tentang */}

        {/* Proyek */}
        <div className="proyek mt-32" id="project">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Project</h1>
          <p className="w-2/5 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">"Turning fleeting moments into timeless visual stories."</p>
          <div className="proyek-box mt-14">
            <div style={{ height: 'auto', position: 'relative' }} data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" data-aos-once="true" >
              <ChromaGrid
                items={listProyek}
                onItemClick={handleProjectClick}
                radius={500}
                damping={0.45}
                fadeOut={0.6}
                ease="power3.out"
              />
            </div>
          </div>
        </div>

        {/* Proyek */}


        {/* Sertifikat */}
        <div className="sertifikat mt-32" id="sertifikat">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Sertifikat</h1>
          <p className="w-2/5 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Validated Skills, Professional Excellence.</p>
          <div className="sertifikat-box mt-14">
            <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" data-aos-once="true" >
              <SertifikatGrid
                items={listSertifikat}
                onItemClick={handleSertifikatClick}
              />
            </div>
          </div>
        </div>
        {/* Sertifikat */}

        {/* Kontak */}
        <div className="kontak mt-32" id="contact">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Contact Me</h1>
          <p className="w-2/5 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Turning fleeting moments into timeless visual stories.</p>
          <div className="kontak-box mt-14">
            <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200" data-aos-once="true">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Kolom Kiri - ChatRoom (Contact Info + Maps) */}
                <div className="lg:w-5/12">
                  <div className="bg-zinc-800/80 backdrop-blur-xl rounded-2xl p-5 border border-zinc-700/50 h-full">
                    <ChatRoom />
                  </div>
                </div>

                {/* Kolom Kanan - Contact Form */}
                <div className="lg:w-7/12">
                  <form
                    action="https://formsubmit.co/falyanzurilihsan21@gmail.com"
                    method="POST"
                    className="bg-zinc-800/80 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-zinc-700/50 h-full"
                    autoComplete="off"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div className="space-y-5">
                        <div className="text-center mb-2">
                          <h3 className="text-xl font-semibold text-white">Send a Message</h3>
                          <p className="text-zinc-500 text-sm">I'll get back to you as soon as possible</p>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-zinc-300 text-sm">Full Name</label>
                          <input
                            type="text"
                            name="Name"
                            placeholder="Your name..."
                            className="bg-zinc-900/50 border border-zinc-600 p-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors text-white placeholder-zinc-500"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-zinc-300 text-sm">Email</label>
                          <input
                            type="email"
                            name="Email"
                            placeholder="your@email.com..."
                            className="bg-zinc-900/50 border border-zinc-600 p-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors text-white placeholder-zinc-500"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-zinc-300 text-sm">Message</label>
                          <textarea
                            name="message"
                            placeholder="Write your message here..."
                            rows="5"
                            className="bg-zinc-900/50 border border-zinc-600 p-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors text-white placeholder-zinc-500 resize-none"
                            required
                          ></textarea>
                        </div>
                      </div>
                      
                      <button
                        type="submit"
                        className="mt-6 font-semibold bg-gradient-to-r from-violet-600 to-purple-600 p-4 rounded-xl cursor-pointer border border-violet-500 hover:from-violet-500 hover:to-purple-500 transition-all flex items-center justify-center gap-2 group"
                      >
                        <FiSend className="group-hover:translate-x-1 transition-transform" />
                        <ShinyText text="Send Message" disabled={false} speed={3} className="custom-class" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Kontak */}
      </main>


      <ProjectModal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        project={selectedProject}
      />

      <SertifikatModal
        isOpen={!!selectedSertifikat}
        onClose={handleCloseSertifikatModal}
        sertifikat={selectedSertifikat}
      />
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App

