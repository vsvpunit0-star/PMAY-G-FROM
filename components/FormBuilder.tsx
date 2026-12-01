'use client';

import React, { useState } from 'react';
import { BeneficiaryRecord } from '@/types/form';
import { Save, FileText, Printer, RotateCcw, Upload, Building } from 'lucide-react';
import Image from 'next/image';

interface FormBuilderProps {
  currentRecord: BeneficiaryRecord;
  onChange: (record: BeneficiaryRecord) => void;
  onSave: () => void;
  onGeneratePdf: () => void;
  onPrint: () => void;
  onReset: () => void;
}

export default function FormBuilder({
  currentRecord,
  onChange,
  onSave,
  onGeneratePdf,
  onPrint,
  onReset,
}: FormBuilderProps) {
  const [photoPreview, setPhotoPreview] = useState<string>(currentRecord.beneficiaryPhoto || '');

  const handleChange = (field: keyof BeneficiaryRecord, value: any) => {
    let updated = { ...currentRecord, [field]: value };
    if (field === 'installmentType') {
      if (value === '2nd') {
        updated.grantAmount = '૮૦,૦૦૦/-';
      } else if (value === '3rd') {
        updated.grantAmount = '૫૦,૦૦૦/-';
      } else if (value === '4th') {
        updated.grantAmount = '૧૦,૦૦૦/-';
      }
    }
    onChange(updated);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoPreview(result);
        handleChange('beneficiaryPhoto', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const isFourth = currentRecord.installmentType === '4th';

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Building className="w-6 h-6 text-orange-600" />
            લાભાર્થી ફોર્મ વિગતો અને સેટિંગ્સ (Beneficiary Form Data)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) હપ્તા અને અહેવાલ ફોર્મ ભરો.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onSave}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            <Save className="w-4 h-4" /> સેવ કરો
          </button>
          <button
            onClick={onGeneratePdf}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            <FileText className="w-4 h-4" /> PDF ડાઉનલોડ
          </button>
          <button
            onClick={onPrint}
            className="flex items-center gap-1.5 bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            <Printer className="w-4 h-4" /> પ્રિન્ટ કરો
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium transition"
          >
            <RotateCcw className="w-4 h-4" /> રીસેટ
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Installment Type Selection */}
        <div className="md:col-span-3 bg-orange-50 border border-orange-200 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <label className="block text-sm font-bold text-orange-900 mb-1">
              હપ્તાનો પ્રકાર પસંદ કરો (Installment Type)
            </label>
            <p className="text-xs text-orange-700">
              બીજો, ત્રીજો કે ચોથો (અંતિમ 3-પાનાંનું પ્રમાણપત્ર સાથે) હપ્તો પસંદ કરો.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleChange('installmentType', '2nd')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                currentRecord.installmentType === '2nd'
                  ? 'bg-orange-600 text-white shadow'
                  : 'bg-white text-orange-900 border border-orange-300 hover:bg-orange-100'
              }`}
            >
              બીજો હપ્તો (80,000/-)
            </button>
            <button
              type="button"
              onClick={() => handleChange('installmentType', '3rd')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                currentRecord.installmentType === '3rd'
                  ? 'bg-orange-600 text-white shadow'
                  : 'bg-white text-orange-900 border border-orange-300 hover:bg-orange-100'
              }`}
            >
              ત્રીજો હપ્તો (50,000/-)
            </button>
            <button
              type="button"
              onClick={() => handleChange('installmentType', '4th')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                currentRecord.installmentType === '4th'
                  ? 'bg-orange-600 text-white shadow'
                  : 'bg-white text-orange-900 border border-orange-300 hover:bg-orange-100'
              }`}
            >
              ચોથો/અંતિમ + પ્રમાણપત્ર (10,000/-)
            </button>
          </div>
        </div>

        {/* Beneficiary Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            લાભાર્થીનું પૂરું નામ (Beneficiary Name in Gujarati)
          </label>
          <input
            type="text"
            value={currentRecord.beneficiaryName}
            onChange={(e) => handleChange('beneficiaryName', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="દા.ત. રમેશભાઈ મનુભાઈ પરમાર"
          />
        </div>

        {/* Relative Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            પતિ / પિતાનું નામ (Relative Name)
          </label>
          <input
            type="text"
            value={currentRecord.relativeName}
            onChange={(e) => handleChange('relativeName', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="દા.ત. મનુભાઈ છગનભાઈ પરમાર"
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            મોબાઇલ નંબર (Mobile Number)
          </label>
          <input
            type="text"
            value={currentRecord.mobile}
            onChange={(e) => handleChange('mobile', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૯૮૭૬૫૪૩૨૧૦"
          />
        </div>

        {/* Village */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            ગામનું નામ (Village)
          </label>
          <input
            type="text"
            value={currentRecord.village}
            onChange={(e) => handleChange('village', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="ચિકદા"
          />
        </div>

        {/* Taluka */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            તાલુકો (Taluka)
          </label>
          <input
            type="text"
            value={currentRecord.taluka}
            onChange={(e) => handleChange('taluka', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="ચિકદા"
          />
        </div>

        {/* District */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            જિલ્લો (District)
          </label>
          <input
            type="text"
            value={currentRecord.district}
            onChange={(e) => handleChange('district', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="નર્મદા"
          />
        </div>

        {/* Scheme Year */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            આવાસ યોજના વર્ષ (Scheme Year)
          </label>
          <input
            type="text"
            value={currentRecord.schemeYear}
            onChange={(e) => handleChange('schemeYear', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૨૦૨૪-૨૦૨૫"
          />
        </div>

        {/* First Installment Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            પ્રથમ હપ્તો મંજૂર થયાની તારીખ (1st Date)
          </label>
          <input
            type="text"
            value={currentRecord.firstInstallmentDate}
            onChange={(e) => handleChange('firstInstallmentDate', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૧૫/૦૫/૨૦૨૪"
          />
        </div>

        {isFourth && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                બીજો હપ્તો મંજૂર થયાની તારીખ (2nd Date)
              </label>
              <input
                type="text"
                value={currentRecord.secondInstallmentDate || ''}
                onChange={(e) => handleChange('secondInstallmentDate', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                placeholder="૨૦/૦૮/૨૦૨૪"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ત્રીજો હપ્તો મંજૂર થયાની તારીખ (3rd Date)
              </label>
              <input
                type="text"
                value={currentRecord.thirdInstallmentDate || ''}
                onChange={(e) => handleChange('thirdInstallmentDate', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                placeholder="૧૫/૧૧/૨૦૨૪"
              />
            </div>
          </>
        )}

        {/* Stage Completion Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            બાંધકામ પૂર્ણ થયાની તારીખ (Completion Date)
          </label>
          <input
            type="text"
            value={currentRecord.stageCompletionDate}
            onChange={(e) => handleChange('stageCompletionDate', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૧૦/૧૦/૨૦૨૪"
          />
        </div>

        {/* Site Inspection Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            સ્થળ તપાસની તારીખ (Inspection Date)
          </label>
          <input
            type="text"
            value={currentRecord.inspectionDate}
            onChange={(e) => handleChange('inspectionDate', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૧૧/૧૦/૨૦૨૪"
          />
        </div>

        {/* Report Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            અહેવાલની તારીખ (Report Date)
          </label>
          <input
            type="text"
            value={currentRecord.reportDate}
            onChange={(e) => handleChange('reportDate', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૧૨/૧૦/૨૦૨૪"
          />
        </div>

        {/* Grant Amount */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            હપ્તાની ગ્રાન્ટ રકમ (Grant Amount)
          </label>
          <input
            type="text"
            value={currentRecord.grantAmount}
            onChange={(e) => handleChange('grantAmount', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="૮૦,૦૦૦/-"
          />
        </div>

        {/* Awas ID */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            આવાસ આઈ.ડી. નંબર (Awas ID Number)
          </label>
          <input
            type="text"
            value={currentRecord.awasId}
            onChange={(e) => handleChange('awasId', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none font-mono"
            placeholder="NARMADA-PMAG-98421"
          />
        </div>

        {/* Bank Account Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            બેંક ખાતા નંબર (Bank Account Number)
          </label>
          <input
            type="text"
            value={currentRecord.bankAccount}
            onChange={(e) => handleChange('bankAccount', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none font-mono"
            placeholder="૩૫૪૨૧૦૨૧૪૫૬"
          />
        </div>

        {/* Bank Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            બેંકનું નામ અને શાખા (Bank Name & Branch)
          </label>
          <input
            type="text"
            value={currentRecord.bankName}
            onChange={(e) => handleChange('bankName', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="બેંક ઓફ બરોડા, ચિકદા"
          />
        </div>

        {/* Aadhaar Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            આધાર નંબર (Aadhaar Number)
          </label>
          <input
            type="text"
            value={currentRecord.aadhaar}
            onChange={(e) => handleChange('aadhaar', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none font-mono"
            placeholder="૫૬૭૮ ૪૩૨૧ ૧૨૩૪"
          />
        </div>

        {/* Gram Panchayat Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            ગ્રામ પંચાયતનું નામ (Gram Panchayat Name)
          </label>
          <input
            type="text"
            value={currentRecord.gramPanchayat}
            onChange={(e) => handleChange('gramPanchayat', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="ચિકદા જૂથ ગ્રામ પંચાયત"
          />
        </div>

        {isFourth && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                આકારણી રજિસ્ટર પાના નંબર (Acarani Page No)
              </label>
              <input
                type="text"
                value={currentRecord.acaraniPage || ''}
                onChange={(e) => handleChange('acaraniPage', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                placeholder="૨૫"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                આકારણી રજિસ્ટર અનુક્રમ નંબર (Anukram No)
              </label>
              <input
                type="text"
                value={currentRecord.acaraniAnukram || ''}
                onChange={(e) => handleChange('acaraniAnukram', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                placeholder="૧૦૨"
              />
            </div>
          </>
        )}

        {/* Construction Photograph Upload */}
        <div className="md:col-span-3 border-2 border-dashed border-slate-300 rounded-lg p-6 bg-slate-50 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-40 h-40 bg-white border border-slate-300 rounded-lg flex items-center justify-center relative overflow-hidden shrink-0 shadow-inner">
            {photoPreview ? (
              <Image src={photoPreview} alt="Preview" fill className="object-cover" referrerPolicy="no-referrer" />
            ) : (
              <div className="text-center p-2 text-xs text-slate-400">
                ફોટો પ્રીવ્યુ નહીં
              </div>
            )}
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="text-sm font-bold text-slate-800">
              બાંધકામનો ફોટો અપલોડ કરો (House Construction Photograph)
            </h3>
            <p className="text-xs text-slate-500">
              અધિકૃત ફોર્મના પાના પર દર્શાવેલ પ્રશાસકીય નિયમો મુજબ ફોટો ચોંટાડવામાં આવશે. સ્ટેપલર પીનનો ઉપયોગ કરવો નહીં.
            </p>
            <div>
              <label className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer shadow transition">
                <Upload className="w-4 h-4" /> ફોટો પસંદ કરો
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photoPreview && (
                <button
                  type="button"
                  onClick={() => {
                    setPhotoPreview('');
                    handleChange('beneficiaryPhoto', '');
                  }}
                  className="ml-3 text-xs text-red-600 hover:underline font-medium"
                >
                  ફોટો દૂર કરો
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
