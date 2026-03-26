import React, { useState, useEffect } from 'react';

// --- CONFIGURATION & SEO DATA ---
const SITE_NAME = "Digital Arif";
const CONTACT_EMAIL = "m.arifvns@gmail.com";
const CONTACT_PHONE = "9125928315";
const CONTACT_ADDRESS = "Ashok Vihar Colony, Varanasi, UP, India";

// --- FORMSPREE ENDPOINT ---
// Go to formspree.io, create a free form for "m.arifvns@gmail.com", 
// and replace 'YOUR_ID' with the code they give you.
const FORMSPREE_URL = "https://formspree.io/f/YOUR_ID"; 

const CITIES = [
  { 
    name: "Hyderabad", 
    slug: "digital-marketing-agency-hyderabad",
    title: "Best Digital Marketing Agency in Hyderabad | Digital Arif",
    content: "Digital Arif is a leading digital marketing agency in Hyderabad offering SEO, PPC, and social media marketing services. We help local businesses grow online and generate leads.",
    keywords: ["SEO Services in Hyderabad", "Google Ads Management", "Social Media Marketing"]
  },
  { 
    name: "Varanasi", 
    slug: "digital-marketing-services-varanasi",
    title: "Top Digital Marketing Services in Varanasi | Digital Arif",
    content: "Looking for expert digital marketing services in Varanasi? Digital Arif provides data-driven SEO and PPC strategies tailored for the Varanasi business landscape.",
    keywords: ["Varanasi SEO Experts", "PPC Services Varanasi", "Digital Branding"]
  },
  { 
    name: "Azamgarh", 
    slug: "digital-marketing-azamgarh",
    title: "Reliable Digital Marketing in Azamgarh | Digital Arif",
    content: "Grow your local business with the best digital marketing in Azamgarh. Digital Arif specializes in helping small to medium enterprises dominate the local search results.",
    keywords: ["Azamgarh Business Growth", "Local SEO Azamgarh", "Facebook Ads Azamgarh"]
  }
];

const useSEO = (title, description) => {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }
  }, [title, description]);
};

// --- COMPONENTS ---

const Navbar = ({ onNav, activeView }) => (
  <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="text-2xl font-black text-blue-600 cursor-pointer tracking-tighter" onClick={() => onNav('home')}>
        DIGITAL ARIF
      </div>
      <div className="hidden md:flex space-x-6 font-semibold text-gray-600">
        {['Home', 'About', 'Services', 'Blog', 'Contact'].map(item => (
          <button 
            key={item} 
            onClick={() => onNav(item.toLowerCase())} 
            className={`hover:text-blue-600 transition-colors ${activeView === item.toLowerCase() ? 'text-blue-600' : ''}`}
          >
            {item}
          </button>
        ))}
        <div className="relative group">
          <button className="hover:text-blue-600">Locations ▾</button>
          <div className="absolute hidden group-hover:block bg-white shadow-xl border border-gray-100 rounded-xl py-2 w-48 mt-1">
            {CITIES.map(c => (
              <button 
                key={c.name} 
                onClick={() => onNav('location', c)} 
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 w-full text-left"
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button 
        onClick={() => onNav('contact')} 
        className="bg-blue-600 text-white px-5 py-2 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 text-sm"
      >
        Get Free Audit
      </button>
    </div>
  </nav>
);

const WhatsAppButton = () => (
  <a 
    href={`https://wa.me/${CONTACT_PHONE}`} 
    target="_blank" 
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.481 5.229 3.481 8.406c0 6.556-5.333 11.888-11.889 11.888-2.003 0-3.974-.505-5.722-1.467l-6.261 1.69zm6.59-4.046c1.554.921 3.16 1.383 4.885 1.383 5.176 0 9.388-4.212 9.388-9.388 0-2.508-.977-4.866-2.753-6.641-1.774-1.774-4.133-2.753-6.641-2.753-5.177 0-9.39 4.213-9.39 9.39 0 1.83.533 3.52 1.543 4.965l-1.01 3.692 3.778-1.02z"/></svg>
  </a>
);

// --- MAIN APPLICATION ---

export default function App() {
  const [view, setView] = useState('home');
  const [locationData, setLocationData] = useState(null);
  const [status, setStatus] = useState('');

  // SEO Handling
  const currentTitle = locationData ? locationData.title : `${SITE_NAME} | Best Digital Marketing Agency in India`;
  const currentDesc = locationData ? locationData.content : "Digital Arif helps businesses grow with SEO, PPC, and Social Media Marketing.";
  useSEO(currentTitle, currentDesc);

  const navigate = (v, data = null) => {
    setView(v);
    setLocationData(data);
    window.scrollTo(0, 0);
  };

  const handleForm = async (e) => {
    e.preventDefault();
    setStatus('Sending your request...');
    
    // In a real environment, you would use fetch(FORMSPREE_URL, ...)
    // For now, we simulate success
    setTimeout(() => {
      setStatus('Success! Arif will contact you soon.');
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="bg-white text-gray-900 selection:bg-blue-100 min-h-screen flex flex-col font-sans">
      <Navbar onNav={navigate} activeView={view} />
      <WhatsAppButton />

      <main className="pt-20 flex-grow">
        {/* HOME VIEW */}
        {view === 'home' && (
          <>
            <section className="px-6 py-24 text-center bg-gradient-to-b from-blue-50 to-white">
              <div className="max-w-5xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
                  Accelerate Your Business <br/><span className="text-blue-600 underline">Growth Digitally</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                  Digital Arif is your partner for ROI-driven marketing in India. We don't just provide services; we provide results.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => navigate('contact')} className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all">Start My Free Audit</button>
                  <button onClick={() => navigate('about')} className="bg-white border-2 border-gray-100 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all">Who We Are</button>
                </div>
              </div>
            </section>
            
            {/* TRUST SECTION */}
            <section className="py-12 bg-white border-y border-gray-50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by Local Businesses In</p>
                    <div className="flex flex-wrap justify-center gap-8 opacity-60">
                        {CITIES.map(c => <span key={c.name} className="text-xl font-bold grayscale hover:grayscale-0 transition-all cursor-default">{c.name}</span>)}
                    </div>
                </div>
            </section>
          </>
        )}

        {/* ABOUT VIEW */}
        {view === 'about' && (
          <section className="px-6 py-20 max-w-4xl mx-auto">
            <h1 className="text-5xl font-black mb-8">Empowering Brands Since 2020</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Digital Arif, we believe that every business, regardless of its size, deserves a powerful online presence. Founded by Arif, our agency has grown from a small consultancy to a full-service digital powerhouse based in Varanasi.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-blue-600 p-8 rounded-3xl text-white">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p>To provide transparent, effective, and affordable digital marketing solutions that help local Indian businesses compete globally.</p>
              </div>
              <div className="bg-gray-900 p-8 rounded-3xl text-white">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p>To become India's most trusted digital growth partner by focusing on data over opinions.</p>
              </div>
            </div>
          </section>
        )}

        {/* SERVICES VIEW */}
        {view === 'services' && (
          <section className="px-6 py-20 max-w-7xl mx-auto">
            <h1 className="text-5xl font-black mb-12 text-center">Result-Oriented Services</h1>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "SEO Optimization", text: "Organic growth that stays. We rank you for high-intent keywords in your city.", icon: "🚀" },
                { name: "PPC / Google Ads", text: "Instant traffic and leads. Certified Google Ads experts at your service.", icon: "💰" },
                { name: "Social Media", text: "Engagement that converts. We manage your presence on FB, IG, and LinkedIn.", icon: "📱" }
              ].map(s => (
                <div key={s.name} className="p-8 border border-gray-100 rounded-3xl hover:border-blue-500 transition-all shadow-sm">
                  <div className="text-4xl mb-4">{s.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{s.name}</h3>
                  <p className="text-gray-600">{s.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BLOG VIEW */}
        {view === 'blog' && (
          <section className="px-6 py-20 max-w-7xl mx-auto">
            <h1 className="text-5xl font-black mb-12">Latest Insights</h1>
            <div className="grid md:grid-cols-2 gap-12">
              {CITIES.map(c => (
                <div key={c.name} className="group cursor-pointer" onClick={() => navigate('location', c)}>
                  <div className="aspect-video bg-gray-100 rounded-3xl mb-6 overflow-hidden flex items-center justify-center text-4xl text-gray-300">
                    Image Placeholder
                  </div>
                  <h3 className="text-3xl font-bold mb-3 group-hover:text-blue-600 transition-colors">How to Grow Business in {c.name} (2024 Guide)</h3>
                  <p className="text-gray-600">Discover the specific marketing trends affecting the {c.name} market today...</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* DYNAMIC LOCATION PAGE */}
        {view === 'location' && locationData && (
          <section className="px-6 py-20 max-w-5xl mx-auto">
            <div className="mb-12">
              <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Location Specific Services</span>
              <h1 className="text-5xl md:text-6xl font-black mt-4 mb-8 leading-tight">{locationData.title}</h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">{locationData.content}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Services in {locationData.name}:</h2>
                <ul className="space-y-4">
                  {locationData.keywords.map(k => (
                    <li key={k} className="flex items-center gap-3 text-lg font-medium">
                      <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">✓</span>
                      {k}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-gray-500 italic">Contact us today for a free consultation in {locationData.name}.</p>
                <button onClick={() => navigate('contact')} className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg">Get Local Audit</button>
              </div>
              <div className="bg-gray-50 p-10 rounded-3xl border border-dashed border-gray-200 text-center">
                <div className="text-6xl mb-4">📍</div>
                <h3 className="text-xl font-bold mb-2">Local Support</h3>
                <p className="text-gray-500">Serving all major areas within {locationData.name} and surrounding districts.</p>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT VIEW */}
        {view === 'contact' && (
          <section className="px-6 py-20 max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
            <div className="md:w-1/2">
              <h1 className="text-5xl font-black mb-6">Contact Us</h1>
              <p className="text-xl text-gray-600 mb-10">We usually reply within 2 working hours. Let's talk about your project.</p>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-blue-600">EMAIL</h4>
                  <p className="text-lg">{CONTACT_EMAIL}</p>
                </div>
                <div>
                  <h4 className="font-bold text-blue-600">PHONE</h4>
                  <p className="text-lg">+91 {CONTACT_PHONE}</p>
                </div>
                <div>
                  <h4 className="font-bold text-blue-600">ADDRESS</h4>
                  <p className="text-lg">{CONTACT_ADDRESS}</p>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <form 
                action={FORMSPREE_URL} 
                method="POST"
                className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-50" 
                onSubmit={handleForm}
              >
                <div className="space-y-4">
                  <input required name="name" placeholder="Full Name" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-600 outline-none" />
                  <input required name="email" type="email" placeholder="Email Address" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-600 outline-none" />
                  <input required name="phone" placeholder="Mobile Number" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-600 outline-none" />
                  <textarea name="message" placeholder="Tell us about your business goals" rows="4" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-600 outline-none"></textarea>
                  <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all">Submit Inquiry</button>
                  {status && <p className={`text-center font-bold mt-4 ${status.includes('Success') ? 'text-green-600' : 'text-blue-600'}`}>{status}</p>}
                </div>
              </form>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-gray-900 text-white py-16 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="text-2xl font-black mb-6">DIGITAL ARIF</div>
            <p className="text-gray-400">Your trusted digital marketing partner in Hyderabad, Varanasi, and Azamgarh. Helping Indian brands grow since 2020.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-gray-500">
              <button onClick={() => navigate('home')} className="text-left hover:text-white transition-colors">Home</button>
              <button onClick={() => navigate('about')} className="text-left hover:text-white transition-colors">About Us</button>
              <button onClick={() => navigate('services')} className="text-left hover:text-white transition-colors">Services</button>
              <button onClick={() => navigate('blog')} className="text-left hover:text-white transition-colors">Marketing Blog</button>
              <button onClick={() => navigate('contact')} className="text-left hover:text-white transition-colors">Contact</button>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Service Areas</h4>
            <div className="flex flex-col gap-2 text-gray-500">
              {CITIES.map(c => (
                <button key={c.name} onClick={() => navigate('location', c)} className="text-left hover:text-white transition-colors">
                  Agency in {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-600 text-sm">
          © {new Date().getFullYear()} Digital Arif. All Rights Reserved. Designed for SEO Performance & Lead Generation.
        </div>
      </footer>
    </div>
  );
}
