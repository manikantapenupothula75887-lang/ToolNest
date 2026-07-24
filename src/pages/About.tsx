import React from 'react';
import { Shield, Zap, Box } from 'lucide-react';

export const About = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">About ToolNest</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium">
          The secure, private, and lightning-fast way to process your files.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none prose-lg">
        <p className="leading-relaxed">
          ToolNest was created with a simple mission: to provide high-quality document and image utilities without compromising user privacy. In an era where most online tools require you to upload your sensitive documents to remote servers, I took a different approach.
        </p>
        
        <div className="my-12 grid grid-cols-1 md:grid-cols-3 gap-8 not-prose">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm text-center">
            <div className="mx-auto w-16 h-16 bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Privacy First</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Everything happens in your browser. Your files never touch a remote server.</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm text-center">
            <div className="mx-auto w-16 h-16 bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-4">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Lightning Fast</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">No upload or download wait times. Processing uses your device's power.</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm text-center">
            <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-4">
              <Box className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Free Forever</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">No paywalls, no hidden fees, and no artificial limits on file sizes.</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-12 mb-6">How it Works</h2>
        <p className="leading-relaxed">
          Modern web browsers are incredibly powerful. By utilizing technologies like WebAssembly (WASM) and advanced JavaScript APIs, ToolNest brings desktop-class processing power directly to your web browser. 
        </p>
        <p className="leading-relaxed">
          When you select a file to merge, compress, or convert, the processing logic executes entirely on your device's CPU. This eliminates the need for data transfer, resulting in instantaneous results and absolute data privacy.
        </p>

      </div>
    </div>
  );
};
