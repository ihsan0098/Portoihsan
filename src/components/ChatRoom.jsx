import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from "react-icons/fi";

export default function ChatRoom() {
  const contactInfo = [
    {
      icon: FiMail,
      label: "Email",
      value: "",
      link: "mailto:falyanzurilihsan21@gmail.com",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: FiPhone,
      label: "WhatsApp",
      value: "",
      link: "https://wa.me/6281318782026",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: FiMapPin,
      label: "Location",
      value: "",
      link: "https://maps.app.goo.gl/EDgpXvnrMiUkemFM6",
      color: "from-blue-500 to-indigo-500"
    }
  ];

  const availability = [
    { day: "Monday - Saturday", time: "09:00 - 18:00", status: true },
    { day: "Sunday", time: "Closed", status: false }
  ];

  return (
    <div className="h-full">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Contact Info
          </span>
        </h2>
        <p className="text-zinc-500 text-sm">Get in touch with me through any of these channels</p>
      </div>

      {/* Contact Info Cards - 3 kolom di mobile, 3 kolom di desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {contactInfo.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target={item.icon === FiMapPin ? "_blank" : "_self"}
            rel={item.icon === FiMapPin ? "noopener noreferrer" : ""}
            className="group flex flex-col items-center text-center bg-gradient-to-br from-zinc-800/80 to-zinc-900/80 backdrop-blur-xl rounded-xl p-4 border border-zinc-700/50 hover:border-zinc-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
          >
            <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color} shadow-lg mb-3 group-hover:shadow-xl transition-shadow`}>
              <item.icon className="text-white" size={20} />
            </div>
            <p className="text-zinc-400 text-xs mb-1">{item.label}</p>
            <p className="text-white font-medium text-sm group-hover:text-violet-300 transition-colors line-clamp-1">
              {item.value}
            </p>
          </a>
        ))}
      </div>

      {/* Availability Section */}
      <div className="bg-gradient-to-br from-zinc-800/80 to-zinc-900/80 backdrop-blur-xl rounded-xl p-4 border border-zinc-700/50 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <FiClock className="text-violet-400" size={16} />
          <h3 className="text-white font-semibold text-sm">Availability</h3>
        </div>
        <div className="space-y-2">
          {availability.map((item, index) => (
            <div key={index} className="flex justify-between items-center text-sm">
              <span className="text-zinc-400">{item.day}</span>
              <span className={`font-medium ${item.status ? 'text-green-400' : 'text-zinc-500'}`}>
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Google Maps Embed - Located at bottom like footer */}
      <div className="rounded-xl overflow-hidden border border-zinc-700/50 shadow-lg">
        <div className="bg-gradient-to-r from-zinc-800 to-zinc-900 px-4 py-2 border-b border-zinc-700/50 flex items-center gap-2">
          <FiMapPin className="text-violet-400" size={14} />
          <span className="text-white text-sm font-medium">Padang, Indonesia</span>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d258638.80994326464!2d100.22645700104214!3d-0.9345797341260083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b942e2b117bb%3A0xb8468cb5c3046ba5!2sPadang%2C%20Padang%20City%2C%20West%20Sumatra!5e1!3m2!1sen!2sid!4v1769373189573!5m2!1sen!2sid"
          width="100%"
          height="180"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location - Padang"
          className="w-full h-[180px]"
        ></iframe>
      </div>
    </div>
  );
}

