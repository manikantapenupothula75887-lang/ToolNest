import React, { useState } from 'react';
import { UploadBox } from '../../components/ui/UploadBox';
import { Button } from '../../components/ui/Button';
import { File, Trash2, Download, ArrowUp, ArrowDown } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export const MergePdf = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = (selectedFiles: File[]) => {
    setError(null);
    const validFiles = selectedFiles.filter(f => f.type === 'application/pdf');
    if (validFiles.length !== selectedFiles.length) {
      setError('Some files were rejected. Please upload only PDF files.');
    }
    setFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    setFiles(prev => {
      const newFiles = [...prev];
      [newFiles[index - 1], newFiles[index]] = [newFiles[index], newFiles[index - 1]];
      return newFiles;
    });
  };

  const moveDown = (index: number) => {
    if (index === files.length - 1) return;
    setFiles(prev => {
      const newFiles = [...prev];
      [newFiles[index + 1], newFiles[index]] = [newFiles[index], newFiles[index + 1]];
      return newFiles;
    });
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      setError('Please upload at least 2 PDF files to merge.');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfFile = await mergedPdf.save();
      const blob = new Blob([mergedPdfFile], { type: 'application/pdf' });
      saveAs(blob, 'merged-document.pdf');
    } catch (err) {
      console.error(err);
      setError('An error occurred while merging the PDFs.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Merge PDF</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Combine multiple PDFs into one unified document entirely in your browser.
        </p>
      </div>

      <UploadBox
        onFileSelect={handleFiles}
        accept={{ 'application/pdf': ['.pdf'] }}
        acceptStr="PDF"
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
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Selected Files ({files.length})</h3>
          
          <div className="space-y-3 mb-6">
            {files.map((file, index) => (
              <div key={`${file.name}-${index}`} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/30 dark:text-blue-400">
                    <File className="h-5 w-5" />
                  </div>
                  <div className="truncate">
                    <p className="font-medium text-slate-900 dark:text-white truncate">{file.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => moveUp(index)} disabled={index === 0} className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-30">
                    <ArrowUp />
                  </button>
                  <button onClick={() => moveDown(index)} disabled={index === files.length - 1} className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-30">
                    <ArrowDown />
                  </button>
                  <button onClick={() => removeFile(index)} className="p-2 text-slate-400 hover:text-red-600">
                    <Trash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => setFiles([])}>
              Clear All
            </Button>
            <Button variant="primary" onClick={mergePdfs} isLoading={isProcessing} disabled={files.length < 2}>
              <Download className="mr-2 h-5 w-5" />
              Merge PDFs
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
