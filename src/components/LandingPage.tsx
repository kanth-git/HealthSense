import { Activity, Heart, Package, Users } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (section: 'emergency' | 'order' | 'rescue' | 'community') => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#005A9C] via-[#2A9D8F] to-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Activity className="w-8 h-8 text-[#E63946] animate-pulse" />
              <span className="text-2xl font-bold text-[#005A9C]">HealthSense</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-gray-700 hover:text-[#005A9C] transition-colors">Home</button>
              <button onClick={() => onNavigate('emergency')} className="text-gray-700 hover:text-[#E63946] transition-colors">Emergency</button>
              <button onClick={() => onNavigate('order')} className="text-gray-700 hover:text-[#2A9D8F] transition-colors">Order</button>
              <button onClick={() => onNavigate('rescue')} className="text-gray-700 hover:text-[#2A9D8F] transition-colors">Rescue</button>
              <button onClick={() => onNavigate('community')} className="text-gray-700 hover:text-[#005A9C] transition-colors">Community</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Your Digital Health Responder
          </h1>
          <p className="text-2xl sm:text-3xl text-white/90 mb-4">
            Fast, Reliable, Human.
          </p>
          <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto">
            Instant emergency detection, quick medicine access, and real community-powered care.
          </p>

          {/* Quick Navigation Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <button
              onClick={() => onNavigate('emergency')}
              className="group bg-[#E63946] hover:bg-[#d62839] text-white p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl animate-pulse"></div>
              <Heart className="w-12 h-12 mb-4 mx-auto relative z-10" />
              <h3 className="text-xl font-bold mb-2 relative z-10">Emergency Help</h3>
              <p className="text-sm opacity-90 relative z-10">Get instant assistance</p>
            </button>

            <button
              onClick={() => onNavigate('order')}
              className="group bg-[#2A9D8F] hover:bg-[#238276] text-white p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <Package className="w-12 h-12 mb-4 mx-auto relative z-10" />
              <h3 className="text-xl font-bold mb-2 relative z-10">Order Medicines</h3>
              <p className="text-sm opacity-90 relative z-10">Fast & reliable delivery</p>
            </button>

            <button
              onClick={() => onNavigate('rescue')}
              className="group bg-[#2A9D8F] hover:bg-[#238276] text-white p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <Activity className="w-12 h-12 mb-4 mx-auto relative z-10" />
              <h3 className="text-xl font-bold mb-2 relative z-10">Rescue Network</h3>
              <p className="text-sm opacity-90 relative z-10">Share & save lives</p>
            </button>

            <button
              onClick={() => onNavigate('community')}
              className="group bg-[#005A9C] hover:bg-[#004a82] text-white p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <Users className="w-12 h-12 mb-4 mx-auto relative z-10" />
              <h3 className="text-xl font-bold mb-2 relative z-10">Community Impact</h3>
              <p className="text-sm opacity-90 relative z-10">See your difference</p>
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-sky-50">
        <div className="max-w-7xl mx-auto space-y-20">

          {/* Emergency AI */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-gradient-to-br from-[#E63946] to-[#d62839] p-12 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform">
                <Heart className="w-20 h-20 text-white mb-6" />
                <div className="text-white text-6xl font-bold mb-4">24/7</div>
                <div className="text-white text-xl">Always Available</div>
              </div>
            </div>
            <div className="order-1 md:order-2 bg-sky-50 p-10 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-[#005A9C] mb-6">Emergency AI — Detect instantly, act faster.</h2>
              <p className="text-lg text-gray-700 mb-4">
                Our intelligent emergency detection system analyzes your symptoms and vitals in real-time, providing instant guidance and connecting you to nearby hospitals.
              </p>
              <p className="text-lg text-gray-700">
                Get immediate first-aid instructions, locate emergency services, and call for help with a single tap.
              </p>
            </div>
          </div>

          {/* Smart Ordering */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-sky-50 p-10 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-[#2A9D8F] mb-6">Smart Ordering — Find, compare, and order safely.</h2>
              <p className="text-lg text-gray-700 mb-4">
                Discover nearby pharmacies with medicine availability, pricing, and generic alternatives at your fingertips.
              </p>
              <p className="text-lg text-gray-700">
                Upload prescriptions, get dosage guidance, and order with confidence knowing you're making informed decisions.
              </p>
            </div>
            <div>
              <div className="bg-gradient-to-br from-[#2A9D8F] to-[#238276] p-12 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform">
                <Package className="w-20 h-20 text-white mb-6" />
                <div className="text-white text-6xl font-bold mb-4">5+</div>
                <div className="text-white text-xl">Verified Pharmacies</div>
              </div>
            </div>
          </div>

          {/* Rescue Network */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-gradient-to-br from-[#2A9D8F] to-[#238276] p-12 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform">
                <Activity className="w-20 h-20 text-white mb-6" />
                <div className="text-white text-6xl font-bold mb-4">100+</div>
                <div className="text-white text-xl">Lives Impacted</div>
              </div>
            </div>
            <div className="order-1 md:order-2 bg-sky-50 p-10 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-[#2A9D8F] mb-6">Rescue Network — Share unused medicines and save lives.</h2>
              <p className="text-lg text-gray-700 mb-4">
                Turn unused, unexpired medicines into life-saving resources. Our community-driven platform connects donors with those in need.
              </p>
              <p className="text-lg text-gray-700">
                Earn points for every contribution, climb the leaderboard, and see the real impact of your generosity.
              </p>
            </div>
          </div>

          {/* Community Impact */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-sky-50 p-10 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-[#005A9C] mb-6">Community Impact — Your small act creates a big change.</h2>
              <p className="text-lg text-gray-700 mb-4">
                Track medicines rescued, people helped, and your contribution to community health in real-time.
              </p>
              <p className="text-lg text-gray-700">
                Earn badges, share your impact, and inspire others to join the movement toward accessible healthcare for all.
              </p>
            </div>
            <div>
              <div className="bg-gradient-to-br from-[#005A9C] to-[#004a82] p-12 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform">
                <Users className="w-20 h-20 text-white mb-6" />
                <div className="text-white text-6xl font-bold mb-4">500+</div>
                <div className="text-white text-xl">Active Members</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#005A9C] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Activity className="w-8 h-8 animate-pulse" />
            <span className="text-2xl font-bold">HealthSense</span>
          </div>
          <p className="text-white/80 mb-4">
            This is educational guidance only. Consult a qualified doctor for medical advice.
          </p>
          <p className="text-white/60 text-sm mb-4">
            Made for Community Health • HealthSense v2.3
          </p>
          <div className="border-t border-white/10 pt-6">
            <p className="text-white/60 text-sm">
              Created by: Jaideep, Chandrakanth, Bhahuguna, Vishnu Vardhan, and Saketh
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
