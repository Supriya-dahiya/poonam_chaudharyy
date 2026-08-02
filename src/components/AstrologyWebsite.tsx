import React, { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  Heart,
  Grid,
  Home as HomeIcon,
  Gem,
  Play,
  CheckCircle2,
  Instagram,
  Users,
  Award,
  ThumbsUp,
  Clock,
  Moon,
  Eye,
  Zap,
  Sparkles,
  Hexagon,
  X,
  Star,
  Mail,
  Phone
} from 'lucide-react';

const FloatingBackground = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-[0.15]">
    <Moon className="absolute top-10 left-[10%] w-16 h-16 text-amber-900 animate-ambient-float [animation-delay:0s]" />
    <Sparkles className="absolute top-40 right-[15%] w-12 h-12 text-amber-900 animate-ambient-float [animation-delay:1s]" />
    <Star className="absolute top-[40%] left-[5%] w-10 h-10 text-amber-900 animate-ambient-float [animation-delay:2s]" />
    <Hexagon className="absolute bottom-[30%] right-[20%] w-14 h-14 text-amber-900 animate-ambient-float [animation-delay:3s]" />
    <Grid className="absolute bottom-10 left-[30%] w-20 h-20 text-amber-900 animate-ambient-float [animation-delay:4s]" />
  </div>
);

interface EbookData {
  id: string;
  title: string;
  imageUrl: string;
  paymentLink: string;
}

const ebooks: EbookData[] = [
  {
    id: "cosmic",
    title: "Cosmic Decision-Making: Astrology",
    imageUrl: "/ebook-cosmic.jpeg",
    paymentLink: "https://rzp.io/rzp/atkIt7w"
  },
  {
    id: "birth-number",
    title: "Your Birth Number Blueprint",
    imageUrl: "/ebook-birth-number.jpeg",
    paymentLink: "https://rzp.io/rzp/KQgU3Qe9"
  },
  {
    id: "vastu",
    title: "The Complete Vastu Guide",
    imageUrl: "/ebook-vastu.jpeg",
    paymentLink: "https://rzp.io/rzp/wxJV17x"
  }
];

export const AstrologyWebsite: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const currentVideo = videoRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            currentVideo?.play().catch(e => console.log("Auto-play prevented", e));
          } else {
            currentVideo?.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (currentVideo) {
      observer.observe(currentVideo);
    }

    return () => {
      if (currentVideo) {
        observer.unobserve(currentVideo);
      }
    };
  }, []);

  const [selectedRashi, setSelectedRashi] = useState<any>(null);
  const [loadingRashi, setLoadingRashi] = useState<boolean>(false);
  const [rashiError, setRashiError] = useState<string | null>(null);

  const fetchHoroscope = async (rashiData: any) => {
    setSelectedRashi(rashiData); // Open modal with basic info immediately
    setLoadingRashi(true);
    setRashiError(null);
    try {
      const apiKey = import.meta.env.VITE_API_NINJAS_KEY;
      if (!apiKey) {
        throw new Error("API Key is missing from .env");
      }

      const response = await fetch(`https://api.api-ninjas.com/v1/horoscope?zodiac=${rashiData.sign.toLowerCase()}&day=today`, {
        headers: {
          'X-Api-Key': apiKey
        }
      });

      if (!response.ok) {
        throw new Error("Failed to fetch horoscope");
      }

      const data = await response.json();
      setSelectedRashi({ ...rashiData, prediction: data.horoscope });
    } catch (err: any) {
      setRashiError(err.message || "Horoscope fetch karne mein samasya aayi.");
    } finally {
      setLoadingRashi(false);
    }
  };
  const services = [
    {
      icon: <Sparkles className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Astrology",
      description: "Apne jivan ke faislon ko grahon aur sitaron ki chaal ke sath align karein."
    },
    {
      icon: <Grid className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Numerology",
      description: "Apne bhagya aur udyaeshya ko janne ke liye numbers ke chhupe hue code ko unlock karein."
    },
    {
      icon: <Moon className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Tarot Reading",
      description: "Apne aane wale jivan ke badlavo ke liye intuitive clarity aur divine foresight prapt karein."
    },
    {
      icon: <Eye className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Face Reading",
      description: "Chehre ki banawat ke madhyam se gehri personality traits aur chhupe hue potential ko discover karein."
    },
    {
      icon: <Heart className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Spiritual Healing",
      description: "Apne andar ke energetic balance, shanti, aur spiritual well-being ko restore karein."
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Motivational Speaking",
      description: "Apne mind ko empower karein, limitations ko todein, aur apne true potential ko jagayein."
    },
    {
      icon: <Gem className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Crystal Healing",
      description: "Wellness manifest karne ke liye crystals ki prachin vibrational energies ka upyog karein."
    },
    {
      icon: <HomeIcon className="w-8 h-8 text-amber-700 stroke-1" />,
      title: "Vastu Consultant",
      description: "Apne ghar aur workspace ko natural aur cosmic forces ke sath harmonize karein."
    }
  ];

  const mockRashifalData = [
    { sign: "Aries", hindiName: "मेष", prediction: "A day of high energy and new beginnings. Trust your instincts in career matters." },
    { sign: "Taurus", hindiName: "वृषभ", prediction: "Focus on financial stability. A pleasant surprise awaits you in the evening." },
    { sign: "Gemini", hindiName: "मिथुन", prediction: "Communication is your strong suit today. Express your feelings clearly to loved ones." },
    { sign: "Cancer", hindiName: "कर्क", prediction: "Take time for self-care. Your intuition is heightened, listen to your inner voice." },
    { sign: "Leo", hindiName: "सिंह", prediction: "Your leadership skills will shine at work. Don't be afraid to take charge of a project." },
    { sign: "Virgo", hindiName: "कन्या", prediction: "Pay attention to details. A small adjustment to your routine brings major benefits." },
    { sign: "Libra", hindiName: "तुला", prediction: "Balance is key today. Seek harmony in your relationships and avoid unnecessary conflicts." },
    { sign: "Scorpio", hindiName: "वृश्चिक", prediction: "A transformative day. Embrace change and let go of what no longer serves you." },
    { sign: "Sagittarius", hindiName: "धनु", prediction: "Adventure calls! Whether learning something new or planning a trip, expand your horizons." },
    { sign: "Capricorn", hindiName: "मकर", prediction: "Hard work pays off. You may receive recognition or a reward for your recent efforts." },
    { sign: "Aquarius", hindiName: "कुंभ", prediction: "Innovative ideas flow effortlessly. Collaborate with others to bring your visions to life." },
    { sign: "Pisces", hindiName: "मीन", prediction: "Your creative energy is at its peak. Channel your emotions into art or meaningful conversations." }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#332A24] font-serif selection:bg-amber-100 selection:text-amber-900 relative">
      <FloatingBackground />

      {/* HEADER */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-amber-900/10">
        <div className="flex items-center gap-3">
          <div className="text-amber-700">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-widest text-amber-950 uppercase font-serif">DR. POONAM CHAUDHARY</h1>
            <p className="text-[10px] tracking-[0.3em] text-amber-800/80 uppercase font-sans">ASTROLOGY & HEALING</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-sans text-amber-950 font-medium">
          <a href="#home" className="hover:text-amber-700 transition border-b-2 border-amber-700 pb-0.5">Home</a>
          <a href="#about" className="hover:text-amber-700 transition">About</a>
          <a href="#services" className="hover:text-amber-700 transition">Services</a>
          <a href="#rashifal" className="hover:text-amber-700 transition">Rashifal</a>
          <a href="#contact" className="hover:text-amber-700 transition">Contact</a>
        </nav>

        <a href="#contact" className="bg-[#B8860B] hover:bg-[#966d08] text-white p-2.5 md:px-5 md:py-2.5 rounded-md text-sm font-sans font-medium transition duration-200 shadow-sm flex items-center gap-2 shrink-0">
          <Calendar className="w-5 h-5 md:w-4 md:h-4" />
          <span className="hidden md:inline">Book Appointment</span>
        </a>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 z-10">
          <p className="text-amber-800 text-xs tracking-[0.25em] font-sans font-semibold uppercase">
            GUIDING YOU TOWARDS A BRIGHTER FUTURE
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2A1E17] leading-tight font-serif">
            Discover the Power <br /> of Your Stars
          </h1>
          <p className="text-gray-600 font-sans text-sm md:text-base leading-relaxed max-w-lg">
            Get personalized astrology predictions and guidance from experienced astrologer to bring clarity, peace and positivity in your life.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#contact" className="bg-[#B8860B] hover:bg-[#966d08] text-white px-6 py-3 rounded-md font-sans text-sm font-medium transition shadow-md flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="absolute w-[340px] h-[340px] md:w-[450px] md:h-[450px] border border-amber-800/20 rounded-full animate-spin-slow flex items-center justify-center pointer-events-none">
            <div className="w-[85%] h-[85%] border border-dashed border-amber-800/30 rounded-full"></div>
          </div>

          <div className="relative z-10 max-w-md md:max-w-none">
            <img
              src="/astrologer.png"
              alt="Astrologer"
              className="rounded-t-full rounded-b-2xl object-cover border-4 border-white shadow-xl max-h-[500px] w-full"
            />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-16 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-amber-800 text-xs tracking-[0.2em] font-sans font-semibold uppercase">MERA PRASTAAV (WHAT I OFFER)</p>
          <h2 className="text-3xl font-serif font-bold text-[#2A1E17] mt-1 mb-2">Hamari Astrology Services</h2>
          <div className="w-16 h-0.5 bg-amber-700/40 mx-auto mb-10"></div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm p-8 rounded-lg border border-amber-900/10 hover:shadow-lg transition group cursor-pointer text-center flex flex-col items-center"
                >
                  <div className="mb-4 p-3 bg-amber-50 rounded-full group-hover:scale-110 transition duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#2A1E17] mb-2">{service.title}</h3>
                  <p className="text-gray-600 font-sans text-sm leading-relaxed mb-4">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-xl overflow-hidden shadow-xl border-4 border-white bg-gray-900 aspect-video flex items-center justify-center transition-all">
            <video
              ref={videoRef}
              src="/intro.mp4"
              className="absolute inset-0 w-full h-full object-cover"
              loop
              playsInline
            />
          </div>

          <div className="space-y-6">
            <p className="text-amber-800 text-xs tracking-[0.2em] font-sans font-semibold uppercase">ABOUT ME</p>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#2A1E17]">
              Empowering Lives Through <br /> Ancient Wisdom
            </h2>
            <p className="text-gray-600 font-sans text-sm leading-relaxed">
              I am a passionate astrologer with 8+ years of experience in Vedic Astrology, Numerology and Vastu. My mission is to help people find clarity, overcome challenges and lead a life full of happiness and success.
            </p>

            <ul className="space-y-3 font-sans text-sm text-gray-800 pt-2">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-700" />
                <span className="font-semibold">8+ Years of Experience</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-700" />
                <span className="font-semibold">5000+ Happy Clients</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-700" />
                <span className="font-semibold">Personalized Guidance</span>
              </li>
            </ul>


          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-[#F3ECE0] py-8 border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex items-center justify-center gap-4">
            <Award className="w-8 h-8 text-amber-700 stroke-1" />
            <div className="text-left font-sans">
              <h4 className="text-2xl font-bold font-serif text-[#2A1E17]">8+</h4>
              <p className="text-xs text-gray-600">Years of Experience</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <Users className="w-8 h-8 text-amber-700 stroke-1" />
            <div className="text-left font-sans">
              <h4 className="text-2xl font-bold font-serif text-[#2A1E17]">1000+</h4>
              <p className="text-xs text-gray-600">Happy Clients</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <Clock className="w-8 h-8 text-amber-700 stroke-1" />
            <div className="text-left font-sans">
              <h4 className="text-2xl font-bold font-serif text-[#2A1E17]">2500+</h4>
              <p className="text-xs text-gray-600">Consultations</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <ThumbsUp className="w-8 h-8 text-amber-700 stroke-1" />
            <div className="text-left font-sans">
              <h4 className="text-2xl font-bold font-serif text-[#2A1E17]">15+</h4>
              <p className="text-xs text-gray-600">Awards and Recognitions</p>
            </div>
          </div>
        </div>
      </section>

      {/* TODAY'S RASHIFAL */}
      <section id="rashifal" className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">

          <h2 className="text-3xl font-serif font-bold text-[#2A1E17] mt-1 mb-2">Aaj Ka Rashifal</h2>
          <div className="w-16 h-0.5 bg-amber-700/40 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {mockRashifalData.map((data, idx) => (
            <div
              key={idx}
              onClick={() => fetchHoroscope(data)}
              className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-amber-900/10 shadow-sm hover:shadow-md hover:bg-amber-50 cursor-pointer transition-all group flex flex-col items-center justify-center text-center"
            >
              <img src={`/zodiac/${data.sign}.png`} alt={data.sign} className="w-16 h-16 object-contain mb-2 group-hover:scale-110 transition-transform opacity-80" />
              <h3 className="font-serif font-bold text-lg text-[#2A1E17] leading-tight">{data.hindiName}</h3>
              <p className="font-sans text-sm text-gray-600 mt-1">{data.sign}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-[#FAF0E4] border border-amber-900/15 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <p className="text-amber-800 text-xs tracking-[0.2em] font-sans font-semibold uppercase mb-2">READY TO UNLOCK YOUR FUTURE?</p>
            <h2 className="text-3xl font-serif font-bold text-[#2A1E17] mb-3">Book Your Consultation Today</h2>
            <p className="text-gray-600 font-sans text-sm mb-6">Take the first step towards a better tomorrow.</p>
            <div>
              <a href="#contact" className="bg-[#B8860B] hover:bg-[#966d08] text-white px-6 py-3 rounded-md font-sans text-sm font-medium transition shadow-md inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Book Appointment
              </a>
            </div>
          </div>

          <div className="relative min-h-[200px] md:min-h-full flex items-center justify-center bg-gray-900">
            <video
              src="/astro.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* E-BOOKS SECTION */}
      <section className="py-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#2A1E17] mb-4">Explore e-books</h2>
            <p className="text-amber-800 text-xs md:text-sm tracking-[0.2em] font-sans font-semibold uppercase">
              DIVINE GUIDANCE. SACRED SPACES. BETTER CHOICES.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {ebooks.map((ebook) => (
              <div key={ebook.id} className="flex flex-col items-center space-y-6 group">
                <div className="w-full rounded-2xl overflow-hidden shadow-xl relative border border-amber-900/15 hover:border-amber-700/50 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img
                    src={ebook.imageUrl}
                    alt={ebook.title}
                    className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <a
                  href={ebook.paymentLink}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#B8860B] hover:bg-[#966d08] text-white px-12 py-3.5 rounded-full font-sans font-semibold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  Buy Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="relative pt-16 pb-12 mt-16 overflow-hidden">
        {/* Background Video */}
        <video
          src="/bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/90 z-10"></div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 text-white/90 font-sans">

          {/* Left Side: Dr. Poonam Chaudhary */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold tracking-wide text-amber-500">Dr. Poonam Chaudhary</h3>
            <p className="text-sm leading-relaxed opacity-90 text-justify">
              With profound knowledge in astrology, numerology, tarot, and spiritual healing, Dr. Poonam Chaudhary has dedicated her life to helping people discover their true path and unlock their highest potential. Through divine guidance and ancient wisdom, she offers transformative consultations that illuminate life's mysteries and provide clarity for your journey ahead. Whether you seek answers about love, career, health, or spiritual growth, her intuitive insights will guide you toward enlightenment.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/poonamchaudharyofficial" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-amber-500/20 text-white hover:text-amber-400 rounded-full transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:poonamisonline@gmail.com" className="inline-flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-amber-500/20 text-white hover:text-amber-400 rounded-full transition-all">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:+919990067709" className="inline-flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-amber-500/20 text-white hover:text-amber-400 rounded-full transition-all">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Side: SELLIXA */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-serif font-bold tracking-widest uppercase">SELLIXA</h3>
              <span className="text-[10px] uppercase tracking-wider text-amber-400/80 border border-amber-400/30 px-2 py-0.5 rounded-full">Made In Collaboration</span>
            </div>
            <p className="text-sm leading-relaxed opacity-90">
              Sellixa helps coaches and teachers to offer their income through courses, ebooks, webinars, and growth speakers.
            </p>
            <a href="https://instagram.com/sellixa._hq" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-amber-500/20 text-white hover:text-amber-400 rounded-full transition-all">
              <Instagram className="w-5 h-5" />
            </a>
          </div>

        </div>
      </footer>

      {/* MODAL */}
      {selectedRashi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white/70 backdrop-blur-md rounded-2xl max-w-md w-full p-8 shadow-2xl relative border border-white/40">
            <button
              onClick={() => setSelectedRashi(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-amber-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <img src={`/zodiac/${selectedRashi.sign}.png`} alt={selectedRashi.sign} className="w-24 h-24 object-contain mx-auto mb-4 opacity-80" />
              <h3 className="text-3xl font-serif font-bold text-[#2A1E17] leading-tight">{selectedRashi.hindiName}</h3>
              <p className="font-sans text-base text-gray-500 mb-2">{selectedRashi.sign}</p>
              <div className="w-12 h-0.5 bg-amber-700/40 mx-auto mt-2"></div>
            </div>

            <div className="min-h-[100px] flex items-center justify-center">
              {loadingRashi ? (
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 border-2 border-amber-700 border-t-transparent rounded-full animate-spin mb-3"></div>
                  <p className="text-sm text-gray-500 font-sans">Sitaron ko padh rahe hain...</p>
                </div>
              ) : rashiError ? (
                <p className="text-red-500 font-sans text-center">{rashiError}</p>
              ) : (
                <p className="text-gray-800 font-sans leading-relaxed text-center font-medium">
                  {selectedRashi.prediction}
                </p>
              )}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setSelectedRashi(null)}
                className="bg-amber-900/10 hover:bg-amber-900/20 text-amber-950 px-8 py-2.5 rounded-md font-sans text-sm font-semibold transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AstrologyWebsite;