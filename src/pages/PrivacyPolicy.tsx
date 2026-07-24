import React from 'react';

export const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">Privacy Policy</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-blue-600 dark:prose-a:text-blue-400">
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 font-medium">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Local Processing Guarantee</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            ToolNest is designed with privacy as its foundational principle. Unlike traditional online tools, <strong>all processing happens locally within your web browser</strong>. 
          </p>
          <ul className="list-disc pl-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Your files (PDFs, images) are never uploaded to any remote server.</li>
            <li>I do not store, view, or have any access to the content of your files.</li>
            <li>All conversions, compressions, and modifications are executed using modern Web APIs on your own device's hardware.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Data Collection</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            Because the application runs entirely client-side, I do not collect personal data, file content, or usage analytics tied to your identity.
          </p>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            I may use basic, anonymized analytics (such as page views) to understand general website traffic patterns, but this never includes information about the files you process.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. Local Storage</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            I use your browser's LocalStorage strictly for saving UI preferences (such as your Light/Dark mode theme selection). I do not use cookies for tracking purposes.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">4. Third-Party Services</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            The application is hosted on standard static hosting platforms. While the code is delivered from these servers, the actual execution and processing of your files are strictly confined to your local browser environment.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">5. Changes to This Policy</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            I may update this Privacy Policy from time to time. I will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>
      </div>
    </div>
  );
};
