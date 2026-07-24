import React from 'react';

export const TermsOfService = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">Terms of Service</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold">
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 font-medium">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Acceptance of Terms</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            By accessing and using ToolNest, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Description of Service</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            ToolNest provides a suite of client-side web tools for manipulating PDF documents and images (the "Service"). 
          </p>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Because all processing is done locally on your device, the performance and capabilities of the Service are dependent on your device's hardware and web browser.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. User Responsibilities</h2>
          <ul className="list-disc pl-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li>You are solely responsible for the files you process using these tools.</li>
            <li>You agree not to use the Service for any unlawful purposes.</li>
            <li>Since processing is local, you are responsible for keeping backups of your original files before processing them.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">4. Disclaimer of Warranties</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            The Service is provided on an "AS IS" and "AS AVAILABLE" basis. I make no warranties, expressed or implied, regarding the accuracy, reliability, or completeness of the results obtained from using these tools. I disclaim all warranties including implied warranties of merchantability and fitness for a particular purpose.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">5. Limitation of Liability</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            In no event shall ToolNest or its developer be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Service.
          </p>
        </section>
      </div>
    </div>
  );
};
