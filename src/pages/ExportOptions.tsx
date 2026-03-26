import React, { useState } from 'react';
import { Download, FileText, Table, Copy, Check, FileDown, Printer } from 'lucide-react';
import jsPDF from 'jspdf';

const SAMPLE_CONTENT = {
  platform: 'Instagram',
  hook: 'The secret to viral content that nobody talks about...',
  mainContent: `Here's the truth about content creation:

Most creators are missing this ONE crucial element that could completely transform their results.

THE GAME-CHANGER:
Focus on emotional triggers, not just information.

Here's how to implement this TODAY:
1. First step: Identify your audience's pain points
2. Then: Create hooks that speak directly to those emotions
3. Finally: Deliver massive value that exceeds expectations

The results speak for themselves:
- Increased engagement by 300%
- Better conversion rates
- More authentic connections`,
  hashtags: ['#contentcreator', '#viralcontent', '#socialmedia', '#growthmindset', '#entrepreneur'],
};

const ExportOptions: React.FC = () => {
  const [content, setContent] = useState(SAMPLE_CONTENT.mainContent);
  const [platform, setPlatform] = useState(SAMPLE_CONTENT.platform);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [exporting, setExporting] = useState<string | null>(null);

  const handleCopy = async (text: string, section: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const exportToPDF = async () => {
    setExporting('pdf');
    
    try {
      const doc = new jsPDF();
      
      // Title
      doc.setFontSize(20);
      doc.setTextColor(255, 215, 0); // Golden color
      doc.text('Ice King AI - Content Export', 20, 20);
      
      // Platform
      doc.setFontSize(14);
      doc.setTextColor(100, 100, 100);
      doc.text(`Platform: ${platform}`, 20, 35);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 42);
      
      // Content
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      
      const splitContent = doc.splitTextToSize(content, 170);
      doc.text(splitContent, 20, 55);
      
      // Hashtags
      const hashtagsY = 55 + splitContent.length * 5 + 10;
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 200);
      doc.text('Hashtags: ' + SAMPLE_CONTENT.hashtags.join(' '), 20, hashtagsY);
      
      doc.save(`ice-king-content-${Date.now()}.pdf`);
    } catch (error) {
      console.error('PDF export failed:', error);
    }
    
    setExporting(null);
  };

  const exportToCSV = () => {
    setExporting('csv');
    
    const csvContent = [
      ['Platform', 'Hook', 'Main Content', 'Hashtags', 'Date'],
      [platform, SAMPLE_CONTENT.hook, content.replace(/\n/g, ' '), SAMPLE_CONTENT.hashtags.join(' '), new Date().toISOString()],
    ]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `ice-king-content-${Date.now()}.csv`;
    link.click();
    
    setExporting(null);
  };

  const exportToTXT = () => {
    setExporting('txt');
    
    const txtContent = `
ICE KING AI - CONTENT EXPORT
============================

Platform: ${platform}
Date: ${new Date().toLocaleDateString()}

HOOK:
${SAMPLE_CONTENT.hook}

MAIN CONTENT:
${content}

HASHTAGS:
${SAMPLE_CONTENT.hashtags.join(' ')}
    `.trim();
    
    const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `ice-king-content-${Date.now()}.txt`;
    link.click();
    
    setExporting(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Download className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Export Options</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Preview */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Content Preview</h3>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-1.5 text-white text-sm"
            >
              <option value="Instagram">Instagram</option>
              <option value="Twitter">Twitter</option>
              <option value="Pinterest">Pinterest</option>
              <option value="YouTube">YouTube</option>
            </select>
          </div>
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-64 bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 resize-none mb-4"
            placeholder="Paste your content here to export..."
          />
          
          {/* Quick Copy Sections */}
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-slate-900/50 rounded-lg p-3 border border-slate-600">
              <div>
                <p className="text-sm text-yellow-400 font-medium">Hook</p>
                <p className="text-sm text-blue-200 truncate max-w-md">{SAMPLE_CONTENT.hook}</p>
              </div>
              <button
                onClick={() => handleCopy(SAMPLE_CONTENT.hook, 'hook')}
                className="flex items-center gap-1 px-3 py-1 text-sm text-cyan-400 hover:text-cyan-300"
              >
                {copiedSection === 'hook' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedSection === 'hook' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            
            <div className="flex items-center justify-between bg-slate-900/50 rounded-lg p-3 border border-slate-600">
              <div>
                <p className="text-sm text-yellow-400 font-medium">Hashtags</p>
                <p className="text-sm text-blue-200 truncate max-w-md">{SAMPLE_CONTENT.hashtags.join(' ')}</p>
              </div>
              <button
                onClick={() => handleCopy(SAMPLE_CONTENT.hashtags.join(' '), 'hashtags')}
                className="flex items-center gap-1 px-3 py-1 text-sm text-cyan-400 hover:text-cyan-300"
              >
                {copiedSection === 'hashtags' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedSection === 'hashtags' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            
            <div className="flex items-center justify-between bg-slate-900/50 rounded-lg p-3 border border-slate-600">
              <div>
                <p className="text-sm text-yellow-400 font-medium">Full Content</p>
                <p className="text-sm text-blue-200">Copy everything including hook and hashtags</p>
              </div>
              <button
                onClick={() => handleCopy(`${SAMPLE_CONTENT.hook}\n\n${content}\n\n${SAMPLE_CONTENT.hashtags.join(' ')}`, 'all')}
                className="flex items-center gap-1 px-3 py-1 text-sm text-cyan-400 hover:text-cyan-300"
              >
                {copiedSection === 'all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedSection === 'all' ? 'Copied!' : 'Copy All'}
              </button>
            </div>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Export Format</h3>
            
            <div className="space-y-3">
              <button
                onClick={exportToPDF}
                disabled={exporting === 'pdf'}
                className="w-full flex items-center gap-3 p-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white hover:border-yellow-400/50 transition-colors disabled:opacity-50"
              >
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-red-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium">PDF Document</p>
                  <p className="text-sm text-blue-200">Formatted for printing</p>
                </div>
                <FileDown className="w-5 h-5 ml-auto text-slate-400" />
              </button>
              
              <button
                onClick={exportToCSV}
                disabled={exporting === 'csv'}
                className="w-full flex items-center gap-3 p-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white hover:border-yellow-400/50 transition-colors disabled:opacity-50"
              >
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Table className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium">CSV Spreadsheet</p>
                  <p className="text-sm text-blue-200">For data analysis</p>
                </div>
                <FileDown className="w-5 h-5 ml-auto text-slate-400" />
              </button>
              
              <button
                onClick={exportToTXT}
                disabled={exporting === 'txt'}
                className="w-full flex items-center gap-3 p-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white hover:border-yellow-400/50 transition-colors disabled:opacity-50"
              >
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Plain Text</p>
                  <p className="text-sm text-blue-200">Simple text file</p>
                </div>
                <FileDown className="w-5 h-5 ml-auto text-slate-400" />
              </button>
            </div>
          </div>

          {/* Quick Tips */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Tips</h3>
            <div className="space-y-3 text-sm text-blue-200">
              <p><span className="text-yellow-400">PDF:</span> Best for sharing with clients or printing</p>
              <p><span className="text-yellow-400">CSV:</span> Great for tracking in spreadsheets</p>
              <p><span className="text-yellow-400">TXT:</span> Quick copy-paste into any app</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportOptions;
