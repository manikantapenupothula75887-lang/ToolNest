import React, { useState } from 'react';
import { UploadBox } from '../../components/ui/UploadBox';
import { Button } from '../../components/ui/Button';
import { Image, Trash2, Download, CheckCircle } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

interface ProcessedImage {
  original: File;
  compressed: Blob;
  originalSize: number;
  compressedSize: number;
}

export const CompressImage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [processedFiles, setProcessedFiles] = useState<ProcessedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = (selectedFiles: File[]) => {
    setError(null);
    const validFiles = selectedFiles.filter(f => f.type.startsWith('image/'));
    if (validFiles.length !== selectedFiles.length) {
      setError('Some files were rejected. Please upload only image files.');
    }
    setFiles(prev => [...prev, ...validFiles]);
    setProcessedFiles([]); // Reset processed if new files added
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setProcessedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const compressImages = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setError(null);
    setProcessedFiles([]);

    try {
      const results: ProcessedImage[] = [];
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };

      for (const file of files) {
        const compressedFile = await imageCompression(file, options);
        results.push({
          original: file,
          compressed: compressedFile,
          originalSize: file.size,
          compressedSize: compressedFile.size,
        });
      }

      setProcessedFiles(results);
    } catch (err) {
      console.error(err);
      setError('An error occurred while compressing the images.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAll = async () => {
    if (processedFiles.length === 0) return;

    if (processedFiles.length === 1) {
      const file = processedFiles[0];
      saveAs(file.compressed, `compressed-${file.original.name}`);
    } else {
      const zip = new JSZip();
      processedFiles.forEach((file) => {
        zip.file(`compressed-${file.original.name}`, file.compressed);
      });
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'compressed-images.zip');
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Compress Image</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Reduce image file size without losing quality. Works locally in your browser.
        </p>
      </div>

      <UploadBox
        onFileSelect={handleFiles}
        accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] }}
        acceptStr="JPG, PNG, WEBP"
        multiple={true}
        className="mb-8"
      />

      {error && (
        <div className="mb-8 p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900/50">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Selected Files ({files.length})</h3>
            {processedFiles.length > 0 && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
                <CheckCircle className="h-4 w-4" /> Compression Complete
              </span>
            )}
          </div>
          
          <div className="space-y-3 mb-6">
            {files.map((file, index) => {
              const processed = processedFiles[index];
              const savings = processed ? ((processed.originalSize - processed.compressedSize) / processed.originalSize * 100).toFixed(0) : 0;
              
              return (
                <div key={`${file.name}-${index}`} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
                  <div className="flex items-center gap-4 overflow-hidden flex-1">
                    <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/30 dark:text-blue-400">
                      <Image className="h-5 w-5" />
                    </div>
                    <div className="truncate flex-1">
                      <p className="font-medium text-slate-900 dark:text-white truncate">{file.name}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatSize(file.size)}</span>
                        {processed && (
                          <>
                            <span>→</span>
                            <span className="text-emerald-600 font-medium dark:text-emerald-400">{formatSize(processed.compressedSize)}</span>
                            <span className="text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-md dark:bg-emerald-900/40 dark:text-emerald-300">-{savings}%</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => removeFile(index)} className="p-2 text-slate-400 hover:text-red-600">
                      <Trash2 />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => { setFiles([]); setProcessedFiles([]); }}>
              Clear All
            </Button>
            {processedFiles.length === 0 ? (
              <Button variant="primary" onClick={compressImages} isLoading={isProcessing}>
                Compress Images
              </Button>
            ) : (
              <Button variant="primary" onClick={downloadAll}>
                <Download className="mr-2 h-5 w-5" />
                Download {files.length > 1 ? 'ZIP' : 'All'}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
