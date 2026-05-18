import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutGrid, 
  Calculator, 
  BookOpen, 
  Sparkles, 
  Plus, 
  ChevronRight,
  TrendingUp,
  Package,
  Wand2,
  Trash2,
  Save,
  Search,
  Bell,
  Settings,
  LogOut,
  FolderKanban,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Briefcase,
  Menu,
  X
} from 'lucide-react';
import { suggestFurnitureDesigns, FurnitureDesign, DesignModel } from './services/geminiService';
import { PortfolioItem, WOOD_TYPES, FURNITURE_CATEGORIES, CATEGORY_IMAGES } from './types';

const FURNITURE_STYLES = ['Modern', 'Rustic', 'Industrial', 'Scandinavian', 'Art Deco', 'Minimalist', 'Bohemian', 'Mid-Century'];

// --- Components ---

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }: { 
  activeTab: string, 
  setActiveTab: (t: string) => void,
  isOpen: boolean,
  setIsOpen: (o: boolean) => void
}) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutGrid, label: 'Dashboard' },
    { id: 'projects', icon: FolderKanban, label: 'Projects' },
    { id: 'catalog', icon: Sparkles, label: 'Design Catalog' },
    { id: 'estimator', icon: Calculator, label: 'Material Estimator' },
    { id: 'portfolio', icon: BookOpen, label: 'My Portfolio' },
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed left-0 top-0 h-screen w-72 bg-white border-r border-wood-border flex flex-col z-[70] transition-transform duration-500 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-wood-primary p-2 rounded-xl shadow-lg shadow-wood-primary/20">
              <Package className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold text-wood-dark tracking-tight">Kashta-Kala</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-gray-400 hover:text-wood-dark">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-grow px-4 space-y-2 mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`sidebar-item w-full ${activeTab === item.id ? 'sidebar-item-active' : 'hover:bg-wood-cream'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 pt-4 border-t border-wood-border space-y-2">
          <button className="sidebar-item w-full hover:bg-wood-cream">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <button className="sidebar-item w-full text-red-600 hover:bg-red-50">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <header className="h-20 lg:h-24 bg-wood-base px-5 lg:px-8 flex items-center justify-between border-b border-wood-border sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 bg-white border border-wood-border rounded-xl text-wood-dark shadow-sm active:scale-95 transition-transform"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
          <span className="hover:text-wood-primary cursor-pointer hidden md:inline">Platform</span>
          <ChevronRight className="w-4 h-4 opacity-30 hidden md:inline" />
          <span className="text-wood-dark">Dashboard</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-white border border-wood-border rounded-full pl-12 pr-6 py-2.5 w-72 focus:outline-none focus:ring-4 focus:ring-wood-primary/5 text-sm transition-all shadow-sm"
          />
        </div>
        
        <button className="relative p-2 text-gray-400 hover:text-wood-dark transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-wood-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-wood-dark leading-tight">Pavan V.</p>
            <p className="text-[10px] font-bold text-wood-accent uppercase tracking-wider">Master Carpenter</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-wood-primary flex items-center justify-center text-white font-bold shadow-md">
            P
          </div>
        </div>
      </div>
    </header>
  );
};

// --- View Components ---

const DashboardView = ({ onNavigate }: { onNavigate: (t: string) => void }) => {
  const stats = [
    { label: 'Active Projects', value: '12', icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Completed', value: '48', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Pending Estimates', value: '3', icon: AlertCircle, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Total Revenue', value: '₹1.2L', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const recentProjects = [
    { title: 'Royal Teak Bed', client: 'Mr. Sharma', date: 'May 8, 2024', status: 'In Progress', progress: 65 },
    { title: 'Modern Walnut Desk', client: 'Startup Inc', date: 'May 10, 2024', status: 'Planning', progress: 20 },
    { title: 'Rustic Oak Shelves', client: 'Mrs. Kapoor', date: 'May 5, 2024', status: 'Review', progress: 90 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif font-bold text-wood-dark tracking-tight">Welcome back, Pavan!</h1>
          <p className="text-wood-accent font-medium mt-1">Your workshop is busy today. Here's what's happening.</p>
        </div>
        <button 
          onClick={() => onNavigate('estimator')}
          className="bg-wood-primary text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-wood-dark transition-all shadow-lg shadow-wood-primary/20"
        >
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
            className="dashboard-card group relative"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <button className="text-gray-300 hover:text-gray-600">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-serif font-bold text-wood-dark mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif font-bold text-wood-dark">Recent Projects</h3>
            <button className="text-wood-primary text-sm font-bold flex items-center gap-1 hover:underline">
              View all <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {recentProjects.map((project, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (idx * 0.1) }}
                key={idx} 
                className="dashboard-card flex items-center gap-6 group hover:border-wood-primary/30"
              >
                <div className="bg-wood-cream p-4 rounded-2xl text-wood-accent group-hover:bg-wood-primary/10 transition-colors">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif font-bold text-xl text-wood-dark">{project.title}</h4>
                      <p className="text-sm text-gray-400 font-medium">{project.client} • {project.date}</p>
                    </div>
                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      project.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 
                      project.status === 'Planning' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex-grow bg-wood-cream h-2 rounded-full overflow-hidden">
                      <div className="bg-wood-primary h-full rounded-full" style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-200 group-hover:text-wood-primary transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-serif font-bold text-wood-dark">Quick Tools</h3>
          <div className="dashboard-card bg-white/50 border-dashed border-2 border-wood-border flex flex-col items-center justify-center py-12 text-center space-y-4 hover:border-wood-primary/30 transition-colors">
             <p className="text-sm text-gray-400 max-w-[200px] font-medium leading-relaxed">
               Quickly calculate wood requirements and project costs.
             </p>
             <button 
              onClick={() => onNavigate('estimator')}
              className="text-wood-dark font-bold text-sm bg-white px-6 py-2 rounded-xl shadow-sm border border-wood-border hover:bg-wood-cream transition-all"
             >
               Open Calculator
             </button>
          </div>
          
          <div className="dashboard-card space-y-6">
            <h4 className="font-bold text-sm text-gray-400 uppercase tracking-widest">Recent Activity</h4>
             <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-4">
                    <div className="w-1.5 h-1.5 bg-wood-accent rounded-full mt-2 shrink-0"></div>
                    <div>
                      <p className="text-sm font-bold text-wood-dark">New estimate created</p>
                      <p className="text-xs text-gray-400">Design for teak bookshelf ready</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CatalogView = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('Modern');
  const [selectedModel, setSelectedModel] = useState<DesignModel>('gemini-3-flash-preview');
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'category'>('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiDesigns, setAiDesigns] = useState<FurnitureDesign[]>([]);
  const [loading, setLoading] = useState(false);

  const categories = ['All', ...FURNITURE_CATEGORIES];

  const getAiSuggestions = async () => {
    setLoading(true);
    const query = searchQuery.trim() || (selectedCategory === 'All' ? 'creative furniture' : `${selectedCategory} design`);
    const designs = await suggestFurnitureDesigns(query, selectedModel, selectedStyle);
    setAiDesigns(prev => [...designs, ...prev].slice(0, 24)); 
    setLoading(false);
  };

  const filteredAndSortedDesigns = aiDesigns
    .filter(d => {
      const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
      const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'popular') return b.popularity - a.popularity;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });

  return (
    <div className="space-y-8 pb-20">
       <div className="dashboard-card bg-white/50 backdrop-blur-md rounded-[2.5rem] p-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-serif font-bold text-wood-dark tracking-tight">Design Gallery</h1>
              <p className="text-wood-accent text-sm font-medium opacity-70 italic">Curated modern styles for your craftsmanship</p>
            </div>
            <button 
              onClick={getAiSuggestions}
              disabled={loading}
              className="flex items-center justify-center gap-3 bg-wood-dark text-white px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-stone-800 hover:shadow-2xl transition-all active:scale-95 disabled:opacity-50 group shrink-0"
            >
              <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>{loading ? 'Sketching...' : 'Generate AI Idea'}</span>
            </button>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-wood-accent opacity-30" />
              <input 
                type="text" 
                placeholder="Search styles or materials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-wood-border rounded-[1.5rem] pl-16 pr-8 py-4 focus:outline-none focus:ring-8 focus:ring-wood-primary/5 transition-all text-sm font-medium shadow-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-grow flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all whitespace-nowrap ${
                      selectedCategory === cat 
                        ? 'bg-wood-primary text-white shadow-lg' 
                        : 'bg-white text-wood-accent hover:bg-wood-cream border border-wood-border'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
       </div>

       <div className="grid grid-cols-1 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedDesigns.map((design, idx) => (
              <motion.div
                layout
                key={design.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (idx % 4) * 0.1 }}
                className="group relative bg-white rounded-[3rem] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-wood-border flex flex-col md:flex-row h-auto md:h-[420px]"
              >
                <div className="w-full md:w-5/12 relative h-72 md:h-full">
                  <img 
                    src={CATEGORY_IMAGES[design.category] || CATEGORY_IMAGES['Sofa']} 
                    alt={design.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute top-8 left-8">
                    <span className="px-5 py-2 bg-white/90 backdrop-blur-xl text-wood-dark text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg">
                      {design.category}
                    </span>
                  </div>
                </div>

                <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-mono text-wood-accent opacity-50 uppercase tracking-widest">Model: {selectedModel.split('-')[2]}</span>
                       <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-emerald-500" />
                          <span className="text-xs font-bold text-emerald-600">{design.popularity}% Market Demand</span>
                       </div>
                    </div>
                    <h2 className="text-4xl font-serif font-bold text-wood-dark leading-tight">{design.name}</h2>
                    <p className="text-gray-500 italic leading-relaxed text-lg">"{design.description}"</p>
                  </div>

                  <div className="mt-8 pt-8 border-t border-wood-border flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-wood-accent mb-2">Est. Cost</p>
                      <p className="text-2xl font-serif font-bold text-wood-dark">{design.estimatedPriceRange}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-end max-w-[200px]">
                      {design.materialsNeeded.map(m => (
                        <span key={m} className="px-3 py-1 bg-wood-cream text-wood-dark text-[10px] font-bold uppercase tracking-widest rounded-lg border border-wood-border">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
       </div>
    </div>
  );
};

const EstimatorView = () => {
  const [clientName, setClientName] = useState('');
  const [furnitureType, setFurnitureType] = useState(FURNITURE_CATEGORIES[0]);
  const [woodType, setWoodType] = useState(WOOD_TYPES[0].name);
  const [dimensions, setDimensions] = useState({ length: 0, width: 0, height: 0, unit: 'inches' as const });
  const [laborCost, setLaborCost] = useState(1500);

  const calculateEstimate = () => {
    const { length, width, height, unit } = dimensions;
    let volume = 0;
    if (unit === 'inches') volume = (length * width * height) / 1728;
    else if (unit === 'cm') volume = (length * width * height) / 28317;
    else volume = length * width * height;

    const selectedWood = WOOD_TYPES.find(w => w.name === woodType);
    const materialCost = volume * (selectedWood?.pricePerUnit || 0);
    const total = materialCost + laborCost;

    return { volume, materialCost, total };
  };

  const { volume, materialCost, total } = calculateEstimate();

  const handleSave = () => {
    if (!clientName) return alert('Please enter client name');
    const portfolio = JSON.parse(localStorage.getItem('kashta_portfolio') || '[]');
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      clientName,
      furnitureType,
      dimensions,
      woodType,
      volume,
      estimatedPrice: total,
      date: new Date().toLocaleDateString(),
    };
    localStorage.setItem('kashta_portfolio', JSON.stringify([newItem, ...portfolio]));
    alert('Estimate saved to Portfolio!');
    setClientName('');
  };

  return (
    <div className="max-w-4xl space-y-8 pb-20">
      <div className="space-y-1">
        <h1 className="text-4xl font-serif font-bold text-wood-dark">Project Estimator</h1>
        <p className="text-wood-accent font-medium">Calculate exact wood volume and generate professional quotes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="dashboard-card space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-wood-accent ml-1">Client Contact</label>
              <input 
                type="text" 
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Name or Phone"
                className="w-full bg-white border border-wood-border rounded-2xl px-5 py-4 focus:outline-none focus:ring-8 focus:ring-wood-primary/5 transition-all font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-wood-accent ml-1">Furniture</label>
                <select 
                  value={furnitureType}
                  onChange={(e) => setFurnitureType(e.target.value)}
                  className="w-full bg-white border border-wood-border rounded-2xl px-5 py-4 focus:outline-none cursor-pointer font-medium appearance-none"
                >
                  {FURNITURE_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-wood-accent ml-1">Material</label>
                <select 
                  value={woodType}
                  onChange={(e) => setWoodType(e.target.value)}
                  className="w-full bg-white border border-wood-border rounded-2xl px-5 py-4 focus:outline-none cursor-pointer font-medium appearance-none"
                >
                  {WOOD_TYPES.map(wood => <option key={wood.name} value={wood.name}>{wood.name}</option>)}
                </select>
              </div>
            </div>

            <div className="bg-wood-cream/50 p-8 rounded-[2rem] border border-wood-border space-y-6">
               <div className="flex items-center justify-between">
                 <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-wood-accent">Dimensions</label>
                 <div className="flex gap-1 bg-white p-1 rounded-xl border border-wood-border shadow-sm">
                   {(['inches', 'feet', 'cm'] as const).map(u => (
                     <button 
                      key={u}
                      onClick={() => setDimensions(d => ({ ...d, unit: u }))}
                      className={`px-4 py-1.5 text-[9px] uppercase font-bold rounded-lg transition-all ${dimensions.unit === u ? 'bg-wood-primary text-white shadow-md' : 'text-wood-accent hover:bg-wood-cream'}`}
                     >
                       {u}
                     </button>
                   ))}
                 </div>
               </div>
               <div className="grid grid-cols-3 gap-4">
                {(['length', 'width', 'height'] as const).map(dim => (
                  <div key={dim} className="space-y-2">
                    <span className="text-[10px] text-wood-accent/80 uppercase font-bold text-center block">{dim}</span>
                    <input 
                      type="number"
                      value={dimensions[dim] || ''}
                      onChange={(e) => setDimensions(d => ({ ...d, [dim]: parseFloat(e.target.value) || 0 }))}
                      className="w-full bg-white border border-wood-border rounded-xl px-3 py-4 text-center font-bold focus:border-wood-primary focus:outline-none transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-wood-accent ml-1">Labor Cost (INR)</label>
              <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-wood-accent font-bold">₹</span>
                <input 
                  type="number"
                  value={laborCost}
                  onChange={(e) => setLaborCost(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white border border-wood-border rounded-2xl pl-12 pr-6 py-4 focus:outline-none font-bold"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-wood-dark text-white p-10 rounded-[2.5rem] space-y-8 shadow-2xl shadow-wood-dark/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-center opacity-70">
                  <span className="text-xs uppercase tracking-[0.3em] font-bold">Volume</span>
                  <span className="font-mono text-xl">{volume.toFixed(2)} cu.ft</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-[0.3em] font-bold opacity-70">Material</span>
                  <span className="text-2xl font-serif font-bold">₹{Math.round(materialCost).toLocaleString()}</span>
                </div>
                <div className="pt-8 border-t border-white/10 flex justify-between items-end">
                  <div>
                    <span className="text-xs uppercase tracking-[0.3em] font-bold opacity-50 block mb-2">Total Quote</span>
                    <span className="text-5xl font-serif font-bold italic">₹{Math.round(total).toLocaleString()}</span>
                  </div>
                  <TrendingUp className="w-8 h-8 text-white/20" />
                </div>
              </div>
           </div>

           <button 
            onClick={handleSave}
            className="w-full bg-white border-2 border-wood-primary text-wood-primary py-5 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-3 hover:bg-wood-primary hover:text-white transition-all shadow-xl shadow-wood-primary/5 group"
           >
             <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
             Save Project Data
           </button>
        </div>
      </div>
    </div>
  );
};

const PortfolioView = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('kashta_portfolio') || '[]');
    setItems(data);
  }, []);

  const deleteItem = (id: string) => {
    if (!confirm('Delete this record?')) return;
    const updated = items.filter(i => i.id !== id);
    setItems(updated);
    localStorage.setItem('kashta_portfolio', JSON.stringify(updated));
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif font-bold text-wood-dark">Work Portfolio</h1>
          <p className="text-wood-accent font-medium">History of your completed projects and estimates.</p>
        </div>
      </div>
      
      {items.length === 0 ? (
        <div className="py-32 text-center opacity-30 italic font-serif text-2xl">
          Your portfolio is waiting for your first masterpiece.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              key={item.id} 
              className="dashboard-card flex gap-6 group hover:shadow-xl hover:border-wood-primary/30"
            >
              <div className="w-28 h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-wood-cream border border-wood-border">
                <img 
                  src={CATEGORY_IMAGES[item.furnitureType] || CATEGORY_IMAGES['Sofa']} 
                  alt={item.furnitureType}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-wood-dark">{item.clientName}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-wood-accent">{item.furnitureType} • {item.woodType}</p>
                  </div>
                  <button 
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-gray-200 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex justify-between items-end pt-4 border-t border-wood-border/50">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{item.date}</span>
                    <p className="text-xs font-semibold text-gray-500 italic">{item.dimensions.length}x{item.dimensions.width}x{item.dimensions.height} {item.dimensions.unit}</p>
                  </div>
                  <p className="text-2xl font-serif font-bold text-wood-dark">₹{item.estimatedPrice.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-wood-base">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      <div className="flex-grow lg:pl-72 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-grow p-4 md:p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'dashboard' && <DashboardView onNavigate={setActiveTab} />}
                {activeTab === 'catalog' && <CatalogView />}
                {activeTab === 'estimator' && <EstimatorView />}
                {activeTab === 'portfolio' && <PortfolioView />}
                {activeTab === 'projects' && (
                   <div className="py-20 text-center text-wood-accent font-serif text-2xl italic opacity-50">
                     Project management portal coming soon...
                   </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
