import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Shield, Zap, Box } from 'lucide-react';
import { tools } from '../data/tools';
import { ToolCard } from '../components/ui/ToolCard';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'PDF' | 'Image'>('All');

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-white py-20 text-center dark:bg-slate-900">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl dark:bg-blue-900/20"></div>
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-purple-100/40 blur-3xl dark:bg-purple-900/20"></div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            The Ultimate <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Free Toolbox</span><br className="hidden md:block" />
            For Your Daily Tasks
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg font-medium text-slate-500 dark:text-slate-400">
            Complete collection of PDF and Image tools to edit, convert, and manage your files entirely in your browser. Private, secure, and fast.
          </p>
          
          <div className="group relative z-10 mx-auto max-w-xl">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-hover:text-blue-500">
              <Search className="h-6 w-6" />
            </div>
            <input
              type="text"
              className="block w-full rounded-2xl border-0 bg-white py-5 pl-14 pr-6 text-slate-700 font-medium shadow-2xl shadow-blue-100 transition-all group-hover:scale-[1.02] focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white dark:shadow-blue-900/20 dark:focus:ring-blue-500"
              placeholder="Search for any tool (e.g. Merge PDF, PNG to JPG)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="w-full py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {searchQuery ? 'Search Results' : 'Popular Tools'}
            </h2>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setActiveCategory('All')}
                className={`px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors ${activeCategory === 'All' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-500 hover:text-blue-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-blue-400'}`}>
                All
              </button>
              <button 
                onClick={() => setActiveCategory('PDF')}
                className={`px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors ${activeCategory === 'PDF' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-500 hover:text-blue-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-blue-400'}`}>
                PDF Tools
              </button>
              <button 
                onClick={() => setActiveCategory('Image')}
                className={`px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors ${activeCategory === 'Image' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-500 hover:text-blue-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-blue-400'}`}>
                Image Tools
              </button>
            </div>
          </div>
          
          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTools.map(tool => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-slate-500 dark:text-slate-400">No tools found matching "{searchQuery}"</p>
            </div>
          )}

          {!searchQuery && (
            <div className="mt-16 text-center">
              <Link to="/pdf-tools" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium dark:text-blue-400 dark:hover:text-blue-300">
                View all tools <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-20 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Why Choose ToolNest</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">We prioritize your privacy and performance.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">100% Secure</h3>
              <p className="text-slate-600 dark:text-slate-400">Your files never leave your device. All processing happens entirely within your web browser. No cloud uploads.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Lightning Fast</h3>
              <p className="text-slate-600 dark:text-slate-400">Powered by modern browser APIs, we deliver desktop-level performance instantly.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                <Box className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">All-in-One</h3>
              <p className="text-slate-600 dark:text-slate-400">Merge, split, compress, and convert. Everything you need for daily document and image tasks in one place.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
