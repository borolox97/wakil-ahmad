
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Map as MapIcon, 
  Ticket, 
  Sparkles, 
  Leaf, 
  LayoutDashboard, 
  Menu, 
  X, 
  Bell, 
  Zap,
  Globe,
  Wifi,
  WifiOff
} from 'lucide-react';
import { Page } from './types';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import MapPage from './pages/MapPage';
import TicketPage from './pages/TicketPage';
import PlannerPage from './pages/PlannerPage';
import SustainabilityPage from './pages/SustainabilityPage';
import AdminPage from './pages/AdminPage';
import FeaturesPage from './pages/FeaturesPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [backendStatus, setBackendStatus] = useState<{connected: boolean, data: any | null}>({
    connected: false,
    data: null
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Fetch initial status from Node.js Backend
    const checkBackend = async () => {
      try {
        const res = await fetch('/api/park-status');
        if (res.ok) {
          const data = await res.json();
          setBackendStatus({ connected: true, data });
        }
      } catch (e) {
        console.warn("Backend not reachable yet - running in standalone mode");
      }
    };
    checkBackend();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'map', label: 'Navigation', icon: MapIcon },
    { id: 'tickets', label: 'Bookings', icon: Ticket },
    { id: 'planner', label: 'AI Planner', icon: Sparkles },
    { id: 'sustainability', label: 'Eco-Guide', icon: Leaf },
    { id: 'admin', label: 'Management', icon: LayoutDashboard },
  ];

  if (currentPage === 'landing') {
    return <LandingPage onEnter={() => navigate('home')} onFeatures={() => navigate('features')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('landing')}>
              <div className="w-10 h-10 bg-disney-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                <Sparkles size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight tracking-tight text-slate-800 hidden sm:block">SDEP <span className="text-disney-blue font-light">PRO</span></span>
                <div className="flex items-center gap-1">
                  {backendStatus.connected ? (
                    <span className="flex items-center gap-1 text-[10px] text-green-500 font-bold uppercase"><Wifi size={10} /> Node Active</span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-amber-500 font-bold uppercase"><WifiOff size={10} /> Local Mode</span>
                  )}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id as Page)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === item.id ? 'text-disney-blue bg-blue-50' : 'text-slate-600 hover:text-disney-blue hover:bg-slate-100'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <button className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300 hidden sm:block">
                <img src="https://picsum.photos/seed/user/100/100" alt="Profile" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-xl animate-in slide-in-from-top duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id as Page)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-disney-blue rounded-lg transition-colors"
                >
                  <item.icon size={20} />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {currentPage === 'home' && <HomePage backendData={backendStatus.data} />}
          {currentPage === 'map' && <MapPage />}
          {currentPage === 'tickets' && <TicketPage />}
          {currentPage === 'planner' && <PlannerPage />}
          {currentPage === 'sustainability' && <SustainabilityPage />}
          {currentPage === 'admin' && <AdminPage />}
          {currentPage === 'features' && <FeaturesPage />}
        </div>
      </main>

      {/* Persistent Bottom Nav (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => navigate('home')} className={`flex flex-col items-center gap-1 ${currentPage === 'home' ? 'text-disney-blue' : 'text-slate-400'}`}>
          <Home size={20} />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button onClick={() => navigate('map')} className={`flex flex-col items-center gap-1 ${currentPage === 'map' ? 'text-disney-blue' : 'text-slate-400'}`}>
          <MapIcon size={20} />
          <span className="text-[10px] font-medium">Map</span>
        </button>
        <button onClick={() => navigate('planner')} className="relative -top-6 flex flex-col items-center">
          <div className="bg-disney-blue p-3 rounded-full text-white shadow-lg shadow-blue-400/50">
            <Sparkles size={24} />
          </div>
        </button>
        <button onClick={() => navigate('tickets')} className={`flex flex-col items-center gap-1 ${currentPage === 'tickets' ? 'text-disney-blue' : 'text-slate-400'}`}>
          <Ticket size={20} />
          <span className="text-[10px] font-medium">Tickets</span>
        </button>
        <button onClick={() => navigate('sustainability')} className={`flex flex-col items-center gap-1 ${currentPage === 'sustainability' ? 'text-disney-blue' : 'text-slate-400'}`}>
          <Leaf size={20} />
          <span className="text-[10px] font-medium">Eco</span>
        </button>
      </div>

      <footer className="bg-slate-900 text-white py-12 px-6 mt-12 hidden md:block">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-blue-400" />
              <span className="text-xl font-bold">Smart Disney Experience Platform</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">
              A university innovation project dedicated to solving modern entertainment venue challenges through technology.
            </p>
            <div className="flex gap-4">
              <div className="bg-white/10 p-2 rounded-full cursor-pointer hover:bg-white/20 transition-colors">
                <Globe size={16} />
              </div>
              <div className="bg-white/10 p-2 rounded-full cursor-pointer hover:bg-white/20 transition-colors">
                <Zap size={16} />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-200">System</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer" onClick={() => navigate('features')}>Core Features</li>
              <li className="hover:text-white cursor-pointer" onClick={() => navigate('admin')}>Admin Portal</li>
              <li className="hover:text-white cursor-pointer">Security Protocol</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-200">Resources</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer" onClick={() => navigate('sustainability')}>Sustainability Report</li>
              <li className="hover:text-white cursor-pointer">API Documentation</li>
              <li className="hover:text-white cursor-pointer">Technical Specs</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-slate-500 text-xs text-center">
          &copy; 2024 SDEP Project. Conceptual Prototype for Academic Purposes. Node.js Backend Active.
        </div>
      </footer>
    </div>
  );
};

export default App;
