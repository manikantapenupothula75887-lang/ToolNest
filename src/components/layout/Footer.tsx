import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-400 py-12 dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-900/20">
                <Layers className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">ToolNest</span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 font-medium">
              Free, fast, and secure PDF and Image tools. Process your files entirely in your browser without uploading to any server.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">PDF Tools</h3>
            <ul className="space-y-3 font-medium text-sm">
              <li><Link to="/pdf-tools/merge-pdf" className="hover:text-white transition-colors">Merge PDF</Link></li>
              <li><Link to="/pdf-tools/split-pdf" className="hover:text-white transition-colors">Split PDF</Link></li>
              <li><Link to="/pdf-tools/compress-pdf" className="hover:text-white transition-colors">Compress PDF</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Image Tools</h3>
            <ul className="space-y-3 font-medium text-sm">
              <li><Link to="/image-tools/png-to-jpg" className="hover:text-white transition-colors">PNG to JPG</Link></li>
              <li><Link to="/image-tools/compress-image" className="hover:text-white transition-colors">Compress Image</Link></li>
              <li><Link to="/image-tools/resize-image" className="hover:text-white transition-colors">Resize Image</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3 font-medium text-sm">
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium">
          <div className="flex items-center gap-6 text-slate-500">
            <span>&copy; {new Date().getFullYear()} PENUPOTHULA VEERA MANIKANTA. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
