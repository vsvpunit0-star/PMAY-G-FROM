'use client';

import React, { useState } from 'react';
import { BeneficiaryRecord } from '@/types/form';
import { Search, FileSpreadsheet, Edit, Trash2, Printer, FileText, PlusCircle } from 'lucide-react';
import * as XLSX from 'xlsx';

interface RecordsManagerProps {
  records: BeneficiaryRecord[];
  onSelectRecord: (record: BeneficiaryRecord) => void;
  onDeleteRecord: (id: string) => void;
  onNewForm: () => void;
  onGeneratePdf: (record: BeneficiaryRecord) => void;
  onPrint: (record: BeneficiaryRecord) => void;
}

export default function RecordsManager({
  records,
  onSelectRecord,
  onDeleteRecord,
  onNewForm,
  onGeneratePdf,
  onPrint,
}: RecordsManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredRecords = records.filter((rec) => {
    const matchesSearch =
      rec.beneficiaryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.aadhaar.includes(searchQuery) ||
      rec.awasId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === 'all' || rec.installmentType === filterType;

    return matchesSearch && matchesType;
  });

  const exportToExcel = () => {
    const worksheetData = records.map((r, index) => ({
      'અનુક્રમ': index + 1,
      'હપ્તાનો પ્રકાર': r.installmentType === '2nd' ? 'બીજો હપ્તો' : r.installmentType === '3rd' ? 'ત્રીજો હપ્તો' : 'ચોથો હપ્તો',
      'લાભાર્થીનું નામ': r.beneficiaryName,
      'પિતા/પતિનું નામ': r.relativeName,
      'મોબાઇલ નંબર': r.mobile,
      'ગામ': r.village,
      'તાલુકો': r.taluka,
      'જિલ્લો': r.district,
      'આવાસ આઈ.ડી.': r.awasId,
      'બેંક ખાતું': r.bankAccount,
      'બેંક નામ': r.bankName,
      'આધાર નંબર': r.aadhaar,
      'ગ્રાન્ટ રકમ': r.grantAmount,
      'તારીખ': r.reportDate,
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'PMAY Beneficiaries');
    XLSX.writeFile(workbook, 'PMAY_Gujarat_Beneficiaries_Report.xlsx');
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            સાચવેલ લાભાર્થી રેકોર્ડ્સ (Saved Beneficiary Records)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            તમામ સાચવેલ અરજીઓ જુઓ, શોધો, એડિટ કરો અને એક્સેલ ફાઇલ ડાઉનલોડ કરો.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportToExcel}
            className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            <FileSpreadsheet className="w-4 h-4" /> એક્સેલ એક્સપોર્ટ (Excel)
          </button>
          <button
            onClick={onNewForm}
            className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            <PlusCircle className="w-4 h-4" /> નવું ફોર્મ
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="નામ, ગામ, આધાર અથવા આવાસ આઈ.ડી. દ્વારા શોધો..."
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-semibold text-slate-600">હપ્તો:</span>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
          >
            <option value="all">તમામ (All)</option>
            <option value="2nd">બીજો હપ્તો</option>
            <option value="3rd">ત્રીજો હપ્તો</option>
            <option value="4th">ચોથો હપ્તો</option>
          </select>
        </div>
      </div>

      {/* Table of Records */}
      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <th className="p-3">અનુક્રમ</th>
              <th className="p-3">લાભાર્થીનું નામ</th>
              <th className="p-3">ગામ / તાલુકો</th>
              <th className="p-3">હપ્તાનો પ્રકાર</th>
              <th className="p-3">આવાસ આઈ.ડી.</th>
              <th className="p-3">મોબાઇલ</th>
              <th className="p-3 text-right">ક્રિયાઓ (Actions)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredRecords.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-500">
                  કોઈ રેકોર્ડ મળ્યો નથી.
                </td>
              </tr>
            ) : (
              filteredRecords.map((rec, index) => (
                <tr key={rec.id} className="hover:bg-slate-50 transition">
                  <td className="p-3 font-medium text-slate-600">{index + 1}</td>
                  <td className="p-3 font-bold text-slate-900">{rec.beneficiaryName}</td>
                  <td className="p-3 text-slate-600">{rec.village}, {rec.taluka}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        rec.installmentType === '2nd'
                          ? 'bg-blue-100 text-blue-800'
                          : rec.installmentType === '3rd'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {rec.installmentType === '2nd' ? 'બીજો હપ્તો' : rec.installmentType === '3rd' ? 'ત્રીજો હપ્તો' : 'ચોથો હપ્તો'}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-xs text-slate-700">{rec.awasId}</td>
                  <td className="p-3 text-slate-600">{rec.mobile}</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => onSelectRecord(rec)}
                      className="inline-flex items-center gap-1 bg-orange-50 hover:bg-orange-100 text-orange-700 px-2.5 py-1.5 rounded text-xs font-medium transition"
                      title="એડિટ કરો"
                    >
                      <Edit className="w-3.5 h-3.5" /> એડિટ
                    </button>
                    <button
                      onClick={() => onGeneratePdf(rec)}
                      className="inline-flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-2.5 py-1.5 rounded text-xs font-medium transition"
                      title="PDF જુઓ / ડાઉનલોડ"
                    >
                      <FileText className="w-3.5 h-3.5" /> PDF
                    </button>
                    <button
                      onClick={() => onPrint(rec)}
                      className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded text-xs font-medium transition"
                      title="પ્રિન્ટ કરો"
                    >
                      <Printer className="w-3.5 h-3.5" /> પ્રિન્ટ
                    </button>
                    <button
                      onClick={() => onDeleteRecord(rec.id)}
                      className="inline-flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 px-2.5 py-1.5 rounded text-xs font-medium transition"
                      title="ડિલિટ કરો"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
