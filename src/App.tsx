/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { MergePdf } from './pages/tools/MergePdf';
import { CompressPdf } from './pages/tools/CompressPdf';
import { SplitPdf } from './pages/tools/SplitPdf';
import { CompressImage } from './pages/tools/CompressImage';
import { PngToJpg } from './pages/tools/PngToJpg';
import { ResizeImage } from './pages/tools/ResizeImage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { ContactUs } from './pages/ContactUs';
import { About } from './pages/About';
import { ToolCategory } from './pages/ToolCategory';

// Placeholder for missing tools overview routes
const Placeholder = ({ title }: { title: string }) => (
  <div className="container mx-auto px-4 py-20 text-center">
    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{title}</h1>
    <p className="text-slate-500 dark:text-slate-400">Select a specific tool from the navigation menu or homepage.</p>
  </div>
);

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            
            {/* PDF Tools */}
            <Route path="pdf-tools">
              <Route index element={<ToolCategory category="PDF" title="PDF Tools" description="A complete suite of free and secure tools to modify, convert, and manage your PDF files locally in your browser." />} />
              <Route path="merge-pdf" element={<MergePdf />} />
              <Route path="split-pdf" element={<SplitPdf />} />
              <Route path="compress-pdf" element={<CompressPdf />} />
            </Route>

            {/* Image Tools */}
            <Route path="image-tools">
              <Route index element={<ToolCategory category="Image" title="Image Tools" description="Fast, private, and secure image processing tools that run entirely on your device." />} />
              <Route path="compress-image" element={<CompressImage />} />
              <Route path="png-to-jpg" element={<PngToJpg />} />
              <Route path="resize-image" element={<ResizeImage />} />
            </Route>

            {/* Static Pages */}
            <Route path="about" element={<About />} />
            <Route path="contact" element={<ContactUs />} />
            <Route path="privacy" element={<PrivacyPolicy />} />
            <Route path="terms" element={<TermsOfService />} />
            
            {/* 404 */}
            <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
