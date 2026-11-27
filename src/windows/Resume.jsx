import React, { useState } from 'react';
import { Download, Printer, ExternalLink, FileText } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

export default function Resume() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const resumePdfPath = '/resume.pdf';

  const handlePrint = () => {
    const printWindow = window.open(resumePdfPath, '_blank');
    if (printWindow) {
      printWindow.focus();
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePdfPath;
    link.download = 'Piyush_Zanzad_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenNewTab = () => {
    window.open(resumePdfPath, '_blank');
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 select-none">
      {/* Top Controls Toolbar (macOS Preview style) */}
      <div className={`h-11 px-4 flex items-center justify-between border-b shrink-0 ${
        isDarkMode ? 'border-white/5 bg-black/15' : 'border-black/5 bg-gray-50/70'
      }`}>
        <div className="flex gap-2 items-center">
          <FileText size={15} className="text-red-500" />
          <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">
            Piyush_Zanzad_Resume.pdf
          </span>
        </div>

        <div className="flex gap-2 items-center">
          <button 
            onClick={handleOpenNewTab}
            className="px-2.5 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300 flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
            title="Open in new browser tab"
          >
            <ExternalLink size={13} />
            <span className="hidden sm:inline">Open in Tab</span>
          </button>
          <button 
            onClick={handleDownload}
            className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download size={13} /> Download PDF
          </button>
          <button 
            onClick={handlePrint}
            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
            title="Print Document"
          >
            <Printer size={15} />
          </button>
        </div>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="flex-1 w-full h-full bg-zinc-900 overflow-hidden flex flex-col relative">
        <object
          data={resumePdfPath}
          type="application/pdf"
          className="w-full h-full"
        >
          <iframe
            src={`${resumePdfPath}#toolbar=1`}
            title="Resume PDF Preview"
            className="w-full h-full border-none"
          >
            <div className="flex flex-col items-center justify-center h-full p-8 text-center text-gray-200">
              <FileText size={48} className="text-blue-400 mb-3" />
              <p className="text-sm font-semibold mb-1">Piyush Zanzad — Resume</p>
              <p className="text-xs text-gray-400 mb-4">Your browser does not support inline PDF viewing.</p>
              <a
                href={resumePdfPath}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors"
              >
                Open Resume PDF
              </a>
            </div>
          </iframe>
        </object>
      </div>
    </div>
  );
}
