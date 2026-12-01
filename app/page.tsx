'use client';

import React, { useState } from 'react';
import { BeneficiaryRecord, defaultBeneficiary } from '@/types/form';
import { getStoredRecords, saveStoredRecords } from '@/lib/storage';
import FormBuilder from '@/components/FormBuilder';
import RecordsManager from '@/components/RecordsManager';
import DocumentView from '@/components/DocumentView';
import { FileText, Printer, Download, Users, PlusCircle, ArrowLeft } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Home() {
  const [records, setRecords] = useState<BeneficiaryRecord[]>(() => getStoredRecords());
  const [currentRecord, setCurrentRecord] = useState<BeneficiaryRecord>(() => ({
    ...defaultBeneficiary,
    id: 'rec-' + Date.now(),
    createdAt: new Date().toISOString(),
  }));
  const [activeTab, setActiveTab] = useState<'editor' | 'records' | 'preview'>('editor');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleSave = () => {
    const existingIndex = records.findIndex((r) => r.id === currentRecord.id);
    let updated: BeneficiaryRecord[];
    if (existingIndex >= 0) {
      updated = [...records];
      updated[existingIndex] = currentRecord;
    } else {
      updated = [currentRecord, ...records];
    }
    setRecords(updated);
    saveStoredRecords(updated);
    alert('લાભાર્થી ફોર્મ સફળતાપૂર્વક સેવ થઈ ગયું છે!');
  };

  const handleNewForm = () => {
    setCurrentRecord({
      ...defaultBeneficiary,
      id: 'rec-' + Date.now(),
      createdAt: new Date().toISOString(),
    });
    setActiveTab('editor');
  };

  const handleDeleteRecord = (id: string) => {
    if (confirm('શું તમે ખરેખર આ રેકોર્ડ ડિલિટ કરવા માંગો છો?')) {
      const updated = records.filter((r) => r.id !== id);
      setRecords(updated);
      saveStoredRecords(updated);
    }
  };

  const handleSelectRecord = (record: BeneficiaryRecord) => {
    setCurrentRecord(record);
    setActiveTab('editor');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleGeneratePdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const page1El = document.getElementById('pdf-page-1');
      const page2El = document.getElementById('pdf-page-2');
      const page3El = document.getElementById('pdf-page-3');

      if (!page1El || !page2El || (currentRecord.installmentType === '4th' && !page3El)) {
        alert('પ્રિવ્યુ એલિમેન્ટ મળ્યા નથી.');
        setIsGeneratingPdf(false);
        return;
      }

      const pdf = new jsPDF('p', 'mm', 'a4');

      // Capture Page 1
      const canvas1 = await html2canvas(page1El, { scale: 2, useCORS: true });
      const imgData1 = canvas1.toDataURL('image/jpeg', 0.95);
      pdf.addImage(imgData1, 'JPEG', 0, 0, 210, 297);

      // Capture Page 2
      pdf.addPage();
      const canvas2 = await html2canvas(page2El, { scale: 2, useCORS: true });
      const imgData2 = canvas2.toDataURL('image/jpeg', 0.95);
      pdf.addImage(imgData2, 'JPEG', 0, 0, 210, 297);

      // If 4th installment, capture Page 3 (Completion Certificate)
      if (currentRecord.installmentType === '4th' && page3El) {
        pdf.addPage();
        const canvas3 = await html2canvas(page3El, { scale: 2, useCORS: true });
        const imgData3 = canvas3.toDataURL('image/jpeg', 0.95);
        pdf.addImage(imgData3, 'JPEG', 0, 0, 210, 297);
      }

      const safeName = currentRecord.beneficiaryName.replace(/\s+/g, '_') || 'Beneficiary';
      pdf.save(`PMAY_${currentRecord.installmentType}_Installment_${safeName}.pdf`);
    } catch (e) {
      console.error('PDF generation error:', e);
      alert('PDF જનરેટ કરતી વખતે ભૂલ થઈ છે.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const isFourth = currentRecord.installmentType === '4th';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-['Noto_Sans_Gujarati',sans-serif]">
      {/* Top Header */}
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white text-lg shadow">
              ગુ
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold tracking-wide">
                ગુજરાત સરકારી આવાસ યોજના ફોર્મ જનરેટર
              </h1>
              <p className="text-xs text-slate-300">
                પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) - જિલ્લા ગ્રામ વિકાસ એજન્સી, નર્મદા
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => setActiveTab('editor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs md:text-sm font-medium transition ${
                activeTab === 'editor' ? 'bg-orange-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <PlusCircle className="w-4 h-4" /> ફોર્મ એડિટર
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs md:text-sm font-medium transition ${
                activeTab === 'preview' ? 'bg-orange-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" /> લાઈવ PDF પ્રિવ્યુ
            </button>
            <button
              onClick={() => setActiveTab('records')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs md:text-sm font-medium transition ${
                activeTab === 'records' ? 'bg-orange-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" /> રેકોર્ડ્સ ({records.length})
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full space-y-8 no-print">
        {activeTab === 'editor' && (
          <FormBuilder
            currentRecord={currentRecord}
            onChange={setCurrentRecord}
            onSave={handleSave}
            onGeneratePdf={handleGeneratePdf}
            onPrint={handlePrint}
            onReset={handleNewForm}
          />
        )}

        {activeTab === 'records' && (
          <RecordsManager
            records={records}
            onSelectRecord={handleSelectRecord}
            onDeleteRecord={handleDeleteRecord}
            onNewForm={handleNewForm}
            onGeneratePdf={(rec) => {
              setCurrentRecord(rec);
              setActiveTab('preview');
            }}
            onPrint={(rec) => {
              setCurrentRecord(rec);
              setActiveTab('preview');
              setTimeout(() => window.print(), 500);
            }}
          />
        )}

        {activeTab === 'preview' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
              <button
                onClick={() => setActiveTab('editor')}
                className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> ફોર્મ એડિટ કરો
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleGeneratePdf}
                  disabled={isGeneratingPdf}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow transition disabled:opacity-50"
                >
                  <Download className="w-4 h-4" /> {isGeneratingPdf ? 'PDF બનાવી રહ્યા છીએ...' : 'PDF ડાઉનલોડ કરો'}
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow transition"
                >
                  <Printer className="w-4 h-4" /> પ્રિન્ટ કરો
                </button>
              </div>
            </div>

            {/* Live PDF Preview */}
            <div className="flex flex-col items-center space-y-12 py-4">
              <div className="text-center">
                <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full">
                  {isFourth ? 'પાનું ૧ (Page 1) - તલાટી અહેવાલ અને શૌચાલય ચેકલિસ્ટ' : 'પાનું ૧ (Page 1) - અરજી ફોર્મ'}
                </span>
              </div>
              <div id="pdf-page-1">
                <DocumentView record={currentRecord} pageNumber={1} />
              </div>

              <div className="text-center pt-8">
                <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full">
                  {isFourth ? 'પાનું ૨ (Page 2) - ચોથા હપ્તાની અરજી' : 'પાનું ૨ (Page 2) - અહેવાલ અને ફોટો બૉક્સ'}
                </span>
              </div>
              <div id="pdf-page-2">
                <DocumentView record={currentRecord} pageNumber={2} />
              </div>

              {isFourth && (
                <>
                  <div className="text-center pt-8">
                    <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full">
                      પાનું ૩ (Page 3) - આવાસ પૂર્ણતા પ્રમાણપત્ર
                    </span>
                  </div>
                  <div id="pdf-page-3">
                    <DocumentView record={currentRecord} pageNumber={3} />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Print-only container */}
      <div className="hidden print:block">
        <div id="print-page-1"><DocumentView record={currentRecord} pageNumber={1} /></div>
        <div id="print-page-2"><DocumentView record={currentRecord} pageNumber={2} /></div>
        {isFourth && <div id="print-page-3"><DocumentView record={currentRecord} pageNumber={3} /></div>}
      </div>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-6 text-center text-xs no-print border-t border-slate-700 mt-12">
        <p>
          પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) | જિલ્લા ગ્રામ વિકાસ એજન્સી, નર્મદા – ગુજરાત સરકાર
        </p>
        <p className="mt-1">
          ઓફિશિયલ સરકારી ફોર્મ જનરેટર અને પ્રિન્ટિંગ પોર્ટલ
        </p>
      </footer>
    </div>
  );
}
