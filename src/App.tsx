import React, { useState } from 'react';
import { Download, Layout, FileText, Eye } from 'lucide-react';
import { ResumeForm } from './components/ResumeForm';
import { ResumePreview } from './components/ResumePreview';
import { ResumeData } from './types/resume';

const initialData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
};

function App() {
  const [data, setData] = useState<ResumeData>(initialData);
  const [view, setView] = useState<'edit' | 'preview'>('edit');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-10 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <FileText className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">ResumeCraft</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setView('edit')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition ${
                    view === 'edit'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Layout className="w-4 h-4" />
                  Editor
                </button>
                <button
                  onClick={() => setView('preview')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition ${
                    view === 'preview'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
              </div>

              <button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className={`${view === 'edit' ? 'block' : 'hidden'} lg:block print:hidden`}>
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Layout className="w-5 h-5" />
                Resume Editor
              </h2>
              <ResumeForm onChange={setData} initialData={data} />
            </div>

            <div className={`${view === 'preview' ? 'block' : 'hidden'} lg:block print:block lg:sticky lg:top-24`}>
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 print:hidden">
                <Eye className="w-5 h-5" />
                Live Preview
              </h2>
              <ResumePreview data={data} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-4 text-center text-sm text-gray-500 print:hidden">
        © {new Date().getFullYear()} ResumeCraft. All rights reserved.
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body {
            background-color: white;
          }
          main {
            padding: 0;
          }
          .max-w-7xl {
            max-width: none;
            padding: 0;
          }
          .grid {
            display: block;
          }
        }
      `}} />
    </div>
  );
}

export default App;
