'use client';

import React from 'react';
import { BeneficiaryRecord } from '@/types/form';
import Image from 'next/image';

interface DocumentViewProps {
  record: BeneficiaryRecord;
  pageNumber: number; // 1, 2, or 3
}

export default function DocumentView({ record, pageNumber }: DocumentViewProps) {
  const isFourth = record.installmentType === '4th';

  return (
    <div className="bg-white text-black font-['Noto_Sans_Gujarati',sans-serif] p-8 md:p-12 w-[210mm] min-h-[297mm] mx-auto shadow-2xl relative flex flex-col justify-between print-page box-border text-[13px] leading-relaxed">
      {/* Top Header common to all forms */}
      <div>
        <div className="border-2 border-black p-3 mb-6 relative">
          <div className="flex items-center justify-between">
            {/* Logo area */}
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-full border-2 border-black flex flex-col items-center justify-center p-1 text-[9px] font-bold text-center bg-slate-50">
                <span className="text-orange-600 font-extrabold leading-tight">પ્રધાન મંત્રી</span>
                <span className="leading-tight">આવાસ યોજના</span>
                <span className="text-[7px] text-slate-600">ગ્રામીણ</span>
              </div>
            </div>

            {/* Central Government Header */}
            <div className="text-center flex-1 px-4">
              <h1 className="text-lg font-bold tracking-wide">
                પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) વર્ષ: {record.schemeYear || '૨૦૨૪-૨૫'}
              </h1>
              <h2 className="text-sm font-medium mt-0.5">
                જિલ્લા ગ્રામ વિકાસ એજન્સી નર્મદા ડી.આર.ડી.એ-શાખા-ચિકદા
              </h2>
              <h3 className="text-sm font-medium mt-0.5">
                તાલુકા પંચાયત કચેરી ચિકદા. જી.નર્મદા
              </h3>
            </div>
          </div>
        </div>

        {/* ==================== 4TH INSTALLMENT - PAGE 1 (TALATI REPORT & CHECKLIST) ==================== */}
        {isFourth && pageNumber === 1 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="font-bold underline">અહેવાલ</div>
              <div className="text-right">
                તા. <span className="inline-block border-b border-dotted border-black w-12 text-center">{record.reportDate.split('/')[0] || '૧૨'}</span> / <span className="inline-block border-b border-dotted border-black w-12 text-center">{record.reportDate.split('/')[1] || '૧૦'}</span> / <span className="inline-block border-b border-dotted border-black w-16 text-center">૨૦૨૫</span>
              </div>
            </div>

            <div className="text-center font-bold text-base underline my-3">
              આવાસનું બાંધકામ પૂર્ણ થવા અંગેનો તલાટી કમ મંત્રીશ્રીનો અહેવાલ
            </div>

            <div className="space-y-4 text-justify mt-4 indent-6">
              <p>
                આથી અહેવાલ આપવામાં આવે છે કે શ્રીમતિ/શ્રી <span className="font-bold underline px-1">{record.beneficiaryName || '................................................'}</span> મોજે-ગામ <span className="font-bold underline px-1">{record.village || 'ચિકદા'}</span> તા. નર્મદા એ પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) વર્ષ- ૨૦૨૪/૨૦૨૫ હેઠળ મકાન લાભ સહાય મંજૂર થતા તા. <span className="font-bold underline px-1">{record.firstInstallmentDate || '૧૫/૦૫/૨૦૨૪'}</span> ના રોજ બાંધકામ પૂર્ણ કરેલ છે. જે બાબતે તા. <span className="font-bold underline px-1">{record.inspectionDate || '૧૧/૧૦/૨૦૨૪'}</span> ના રોજ જાતે સ્થળ ઉપર ખાતરી કરતાં બાંધકામ કરેલ હોવાનું સ્પષ્ટ છે.
              </p>

              <div className="my-4 space-y-1.5 pl-4 text-xs">
                <div className="flex justify-between items-center border-b border-dotted border-slate-300 py-1">
                  <span>૧. લાભાર્થીએ શૌચાલય બનાવેલ છે.</span>
                  <span className="font-bold">{record.toiletCompleted ? '.................હા ..................ના' : '.................હા ................ના'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-dotted border-slate-300 py-1">
                  <span>૨. યોજનાનો લોગો,બોર્ડ કે તક્તિનાં સ્વરૂપમાં આવાસ ઉપર રેકર્ડ માટે સામેલ છે,</span>
                  <span className="font-bold">{record.logoBoardDisplayed ? '.................હા ..................ના' : '.................હા ................ના'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-dotted border-slate-300 py-1">
                  <span>૩. આવાસ બાંધકામના લાભાર્થી સાથેના ફોટા કચેરી રેકર્ડ માટે સામેલ છે.</span>
                  <span className="font-bold">{record.photoAttached ? '.................હા ..................ના' : '.................હા ................ના'}</span>
                </div>
              </div>

              <p className="text-xs">
                પ્રધાનમંત્રી આવાસનું બાંધકામ પૂર્ણ થયેથી, સદર આવાસ, (૧) ગ્રામ પંચાયતના દફતરે આકારણી રજિસ્ટરમાં <span className="font-bold underline px-1">{record.acaraniPage || '૨૫'}</span> પાના ઉપર <span className="font-bold underline px-1">{record.acaraniAnukram || '૧૦૨'}</span> અનુક્રમ ઉપર નોધવામાં આવેલ છે. લાભાર્થીએ પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ)નું બાંધકામ પૂર્ણ કરેલ હોવાથી લાભ સહાયના ચોથા અને અંતિમ હપ્તાની ગ્રાન્ટ આપવા પાત્ર થાય છે. અહેવાલ મુજબ શૌચાલય જો પૂર્ણ કરેલ ના હોય તો તે સિવાયની બાકી રકમ માટે તેઓ પાત્ર થાય છે.
              </p>
            </div>

            {/* Signature */}
            <div className="flex justify-end mt-4">
              <div className="text-center">
                <p className="font-bold text-xs">તલાટી-કમ-મંત્રી</p>
                <p className="text-[11px]">{record.gramPanchayat || 'ગ્રામ પંચાયત ચિકદા'}</p>
              </div>
            </div>

            {/* Photo Box - 6x4 Proportion (3:2 Landscape) */}
            <div className="mt-3 border-t border-black pt-2">
              <p className="text-center font-bold text-xs mb-1">લાભાર્થીનો પૂર્ણ આવાસનો ફોટો (6x4 ઇંચ સાઇઝ)</p>
              <div className="border-2 border-black w-full aspect-[3/2] max-h-[220px] relative flex flex-col items-center justify-center bg-slate-50 mx-auto overflow-hidden">
                {record.beneficiaryPhoto ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={record.beneficiaryPhoto}
                      alt="Beneficiary 6x4 Photo"
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="text-center p-2">
                    <p className="text-xs font-bold text-slate-500">લાભાર્થીનો પૂર્ણ આવાસનો 6x4 ફોટો ચોંટાડવો</p>
                    <p className="text-[10px] text-red-600 mt-1">ફોટો ચોંટાડવા સ્ટેપલર પીનનો ઉપયોગ કરવો નહીં.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 4TH INSTALLMENT - PAGE 2 (TDO APPLICATION) ==================== */}
        {isFourth && pageNumber === 2 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="font-bold underline">સાદર રજૂ:</div>
              <div className="text-right">
                તા. <span className="inline-block border-b border-dotted border-black w-12 text-center">{record.reportDate.split('/')[0] || '૧૨'}</span> / <span className="inline-block border-b border-dotted border-black w-12 text-center">{record.reportDate.split('/')[1] || '૧૦'}</span> / <span className="inline-block border-b border-dotted border-black w-16 text-center">૨૦૨૫</span>
              </div>
            </div>

            <div className="text-center font-bold text-base underline my-3">
              વિષય: લાભાર્થીને પૂર્ણ આવાસની સહાયનો ચોથો હપ્તો ચુકવવા અંગે.
            </div>

            <div className="space-y-4 text-justify mt-4 indent-6 text-[12px]">
              <p>
                સિવનય સાદર કે પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) ૨૦૨૪/૨૦૨૫ના લાભાર્થી શ્રીમતિ/શ્રી <span className="font-bold underline px-1">{record.beneficiaryName || '................................'}</span> મોજે <span className="font-bold underline px-1">{record.village || 'ચિકદા'}</span> તા.નર્મદાની લાભ સહાયની પ્રથમ હપ્તાની રકમ રૂા.૩૦,૦૦૦/-(અંકે રૂપીયા ત્રીસ હજાર પુરા) તારીખ <span className="font-bold underline px-1">{record.firstInstallmentDate || '૧૫/૦૫/૨૦૨૪'}</span> થી મંજૂર કરી ચૂકવવામાં આવેલ છે. તેઓને બીજા હપ્તાની રકમ રૂા.૮૦,૦૦૦/-(અંકે રૂપીયા એંશી હજાર પુરા) તા. <span className="font-bold underline px-1">{record.secondInstallmentDate || '૨૦/૦૮/૨૦૨૪'}</span> થી મંજૂર કરી ચૂકવવામાં આવેલ છે. તેઓને ત્રીજા હપ્તાની રકમ રૂા.૫૦,૦૦૦/-(અંકે રૂપીયા પચાસ હજાર પુરા) તા. <span className="font-bold underline px-1">{record.thirdInstallmentDate || '૧૫/૧૧/૨૦૨૪'}</span> થી મંજૂર કરી ચૂકવવામાં આવેલ છે.
              </p>
              <p>
                લાભાર્થીએ બાંધકામ પૂર્ણ કરેલ છે. જે બાબતે તલાટી કમ મંત્રીશ્રી <span className="font-bold underline px-1">{record.gramPanchayat || 'ચિકદા'}</span> નો આવાસ બાંધકામ પૂર્ણ થવા અંગેનો અહેવાલ તા. <span className="font-bold underline px-1">{record.inspectionDate || '૧૧/૧૦/૨૦૨૪'}</span> રજૂ થયેલ છે. લાભાર્થીએ યોજનાના માર્ગદર્શિકા અને વર્ક ઓર્ડરની શરતો મુજબ બાંધકામ પૂર્ણ કરવાનું હતું. જેથી લાભાર્થીને લાભ સહાયની છેલ્લી હપ્તાની ગ્રાન્ટ છૂટી કરવાનો આદેશ ઉપર અને સાદીલવાર ખર્ચનું બિલ (નમૂના ક્રમાંક ૫૭) ઉપર સહી થવા વિનંતી છે.
              </p>
            </div>

            {/* Signatures 1 */}
            <div className="grid grid-cols-4 gap-4 mt-6 text-center text-xs">
              <div className="border-t border-black pt-2"><p className="font-bold">ગ્રામ સેવક</p><p className="text-[10px]">ચિકદા</p></div>
              <div className="border-t border-black pt-2"><p className="font-bold">અ.મ.ઇ.</p><p className="text-[10px]">ચિકદા</p></div>
              <div className="border-t border-black pt-2"><p className="font-bold">વિસ્તરણ અધિકારી</p><p className="text-[10px]">ચિકદા</p></div>
              <div className="border-t border-black pt-2"><p className="font-bold">તાલુકા વિકાસ અધિકારી</p><p className="text-[10px]">ચિકદા</p></div>
            </div>

            <div className="mt-4 space-y-2 text-justify text-[12px]">
              <p>
                ઉપર મુજબ લાભાર્થીએ બાંધકામ પૂર્ણ કરેલ છે. છેલ્લા હપ્તાની રકમ રૂા.૧૦,૦૦૦/-(અંકે રૂપિયા દસ હજાર પુરા) મંજૂર કરવાપાત્ર થાય છે. નોંધ મંજૂર હોય તો ગ્રાન્ટ છૂટી કરવાનો આદેશ ઉપર અને સાદીલવાર ખર્ચનું બિલ (નમૂના ક્રમાંક ૫૭) ઉપર સહી થવા વિનંતી છે. પ્રધાનમંત્રી આવાસનું બાંધકામ પૂર્ણ થયેલ છે. સદર આવાસની નોંધ ગ્રામ પંચાયતના દફતરે આકારણી રજિસ્ટરમાં <span className="font-bold underline px-1">{record.acaraniPage || '૨૫'}</span> પાના ઉપર <span className="font-bold underline px-1">{record.acaraniAnukram || '૧૦૨'}</span> અનુક્રમ ઉપર નોંધવામાં આવેલ છે.
              </p>
            </div>

            <div className="flex justify-end mt-8">
              <div className="text-center">
                <p className="font-bold text-xs">તાલુકા વિકાસ અધિકારી</p>
                <p className="text-[11px]">તાલુકા પંચાયત ચિકદા</p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 4TH INSTALLMENT - PAGE 3 (COMPLETION CERTIFICATE / પ્રમાણપત્ર) ==================== */}
        {isFourth && pageNumber === 3 && (
          <div>
            <div className="flex justify-between items-start mb-4 text-xs border-b border-black pb-2">
              <div>
                <p><span className="font-bold">ક્રમાંક:તા.પં/જિ.ગ્રા.વિ.એ/પી.એમ.એ.વાય/વશી/</span> ૪૮૨ /૨૦૨૫</p>
                <p>તાલુકા પંચાયત કચેરી, ચિકદા,તા.નર્મદા(રાજ)</p>
              </div>
              <div className="text-right">
                <p><span className="font-bold">તારીખ:</span> <span className="border-b border-dotted border-black px-2">{record.reportDate || '૧૨/૧૦/૨૦૨૫'}</span></p>
              </div>
            </div>

            <div className="mb-3 text-xs space-y-1">
              <p className="font-bold">પ્રતિ,</p>
              <p>શ્રીમતિ/શ્રી <span className="font-bold underline">{record.beneficiaryName || '................................................'}</span></p>
              <p>મોજે: <span className="underline">{record.village || 'ચિકદા'}</span> તા. ચિકદા</p>
              <p>જિ.નર્મદા.</p>
            </div>

            <div className="text-center font-bold text-sm underline my-3">
              વિષય: પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ)માં બાંધકામ પૂર્ણ કર્યા અંગેનું પ્રમાણપત્ર
            </div>

            <div className="space-y-3 text-justify mt-3 indent-6 text-[12.5px]">
              <p>
                ઉપરોક્ત વિષય અન્વયે જણાવવાનું કે, પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) વર્ષ ૨૦૨૪/૨૦૨૫ હેઠળ આવાસ બાંધકામ પૂર્ણ કરેલ છે જે બાબતે નીચે મુજબ પ્રમાણપત્ર આપવામાં આવે છે.
              </p>
            </div>

            <div className="text-center font-bold text-base underline my-4">
              પ્રમાણપત્ર
            </div>

            <div className="space-y-4 text-justify mt-3 indent-6 leading-loose text-[12.5px]">
              <p>
                શ્રીમતિ/શ્રી <span className="font-bold underline px-1">{record.beneficiaryName || '................................................'}</span> મોજે <span className="font-bold underline px-1">{record.village || 'ચિકદા'}</span> તા. ચિકદા જિ.નર્મદા એ પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) વર્ષ ૨૦૨૪/૨૦૨૫ હેઠળ તેમની પોતાની જમીન ઉપર/ ૧૦૦ ચો.મી. ના મફત મળેલ પ્લોટ ઉપર આવાસ બાંધકામ પૂર્ણ કરેલ છે.
              </p>
              <p>
                સદર આવાસ ગ્રામ પંચાયત <span className="font-bold underline px-1">{record.gramPanchayat || 'ચિકદા'}</span> ના દફતરે આકારણી રજિસ્ટરમાં <span className="font-bold underline px-1">{record.acaraniPage || '૨૫'}</span> પાના ઉપર <span className="font-bold underline px-1">{record.acaraniAnukram || '૧૦૨'}</span> અનુક્રમ ઉપર નોંધવામાં આવેલ છે. પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) હેઠળ તેઓને કુલ રૂા.૧,૭૦,૦૦૦/-(અંકે રૂપીયા એક લાખ સિત્તેર હજાર પુરા)ની લાભ સહાય આપવામાં આવેલ છે.
              </p>
            </div>

            <div className="flex justify-end mt-16">
              <div className="text-center">
                <p className="font-bold text-xs">તાલુકા વિકાસ અધિકારી</p>
                <p className="text-[11px]">તાલુકા પંચાયત ચિકદા</p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2ND & 3RD INSTALLMENTS (PAGES 1 & 2) ==================== */}
        {!isFourth && pageNumber === 1 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="font-bold underline">સાદર રજૂ</div>
              <div className="text-right">
                તા. <span className="inline-block border-b border-dotted border-black w-12 text-center">{record.reportDate.split('/')[0] || '૦૧'}</span> / <span className="inline-block border-b border-dotted border-black w-12 text-center">{record.reportDate.split('/')[1] || '૧૦'}</span> / <span className="inline-block border-b border-dotted border-black w-16 text-center">૨૦૨૫</span>
              </div>
            </div>

            <div className="text-center font-bold text-base underline my-3">
              વિષય : લાભાર્થીને {record.installmentType === '3rd' ? 'ત્રીજા' : 'બીજા'} હપ્તાની સહાય ચૂકવવા અંગે.
            </div>

            <div className="space-y-4 text-justify mt-4 indent-6">
              <p>
                સિવનય સહ સાદર કે પ્રધાન મંત્રી આવાસ યોજના (ગ્રામીણ) {record.schemeYear} ના લાભાર્થી શ્રી/શ્રીમતી <span className="font-bold underline px-1">{record.beneficiaryName || '................................................'}</span> મોજે <span className="font-bold underline px-1">{record.village || 'ચિકદા'}</span> તા. ચિકદા ને લાભ સહાયનો પ્રથમ હપ્તાની રકમ રૂ. ૩૦,૦૦૦/- (અંકે રૂપિયા ત્રીસ હજાર પુરા) તા. <span className="font-bold underline px-1">{record.firstInstallmentDate || '૧૫/૦૫/૨૦૨૪'}</span> {record.installmentType === '3rd' ? `અને બીજા હપ્તાની રકમ રૂ. ૮૦,૦૦૦/- (અંકે રૂપિયા એંશી હજાર પુરા) તા. ${record.secondInstallmentDate || '૨૦/૦૮/૨૦૨૪'}` : ''} થી મંજૂર કરી ચૂકવવામાં આવેલ છે.
              </p>
              <p>
                {record.installmentType === '3rd' ? (
                  <>
                    તેઓએ રૂફ લેવલ સુધી બાંધકામ પૂર્ણ કરેલ છે. જે બાબતે ત.ક.મંત્રીશ્રીનો આવાસ બાંધકામનો ત્રીજા તબક્કાનું બાંધકામ પૂર્ણ અંગેનો અહેવાલ તા. <span className="font-bold underline px-1">{record.stageCompletionDate || '૧૮/૦૮/૨૦૨૪'}</span> થી રજૂ થયેલ છે. જેથી લાભાર્થીને લાભ સહાયનો ત્રીજા તબક્કાની ગ્રાન્ટ રૂ. ૫૦,૦૦૦/- (અંકે રૂપિયા પચાસ હજાર પુરા ) મંજૂર કરીએ ? નોંધ મંજૂર હોય તો ત્રીજા હપ્તાની ગ્રાન્ટ છૂટી કરવાનો આદેશ અને સાદીલવાર ખર્ચનું બિલ (નમૂના ક્રમાંક ૫૭) ઉપર સહી થવા વિનંતી.
                  </>
                ) : (
                  <>
                    તેઓએ પ્લિન્થ / લિન્ટલ લેવલ સુધી બાંધકામ પૂર્ણ કરેલ છે. જે બાબતે ત. ક. મંત્રીશ્રીનો આવાસ બાંધકામનો બીજા તબક્કાનું બાંધકામ પૂર્ણ થયા અંગેનો અહેવાલ તા. <span className="font-bold underline px-1">{record.stageCompletionDate || '૧૦/૧૦/૨૦૨૪'}</span> થી રજૂ થયેલ છે. જેથી લાભાર્થીને લાભ સહાયનો બીજા તબક્કાની ગ્રાન્ટ રૂ. ૮૦,૦૦૦/- (અંકે રૂપિયા એંશી હજાર પુરા) મંજૂર કરીએ ? નોંધ મંજૂર હોય તો બીજા હપ્તાની ગ્રાન્ટ છૂટી કરવાનો આદેશ અને સાદીલવાર ખર્ચનું બિલ (નમૂના ક્રમાંક ૫૭) ઉપર સહી થવા વિનંતી.
                  </>
                )}
              </p>
            </div>

            {/* Signature Blocks */}
            <div className="grid grid-cols-4 gap-4 mt-12 text-center text-xs">
              <div className="border-t border-black pt-2"><p className="font-bold">ગ્રામ સેવક</p></div>
              <div className="border-t border-black pt-2"><p className="font-bold">અ.મ.ઇ.</p></div>
              <div className="border-t border-black pt-2"><p className="font-bold">વિસ્તરણ અધિકારી</p></div>
              <div className="border-t border-black pt-2"><p className="font-bold">તાલુકા વિકાસ અધિકારી</p></div>
            </div>

            {/* Bottom details box */}
            <div className="mt-8 border-t border-dashed border-slate-400 pt-4 space-y-2 text-xs">
              <div className="flex items-center">
                <span className="font-bold">નોંધ : બાંધકામનો ફોટોગ્રાફ ફરજિયાત સામેલ કરવાનો રહેશે.</span>
              </div>
              <div className="flex items-center space-x-6">
                <div><span className="font-bold">આવાસ આઈ. દી. નંબર :</span> <span className="border-b border-dotted border-black px-2 font-mono">{record.awasId}</span></div>
                <div><span className="font-bold">મોબાઇલ નંબર :</span> <span className="border-b border-dotted border-black px-2">{record.mobile}</span></div>
              </div>
              <div className="flex items-center space-x-6">
                <div><span className="font-bold">બેંક ખાતા નંબર :</span> <span className="border-b border-dotted border-black px-2 font-mono">{record.bankAccount}</span></div>
                <div><span className="font-bold">બેંકનું નામ :</span> <span className="border-b border-dotted border-black px-2">{record.bankName}</span></div>
              </div>
              <div className="flex items-center">
                <div><span className="font-bold">આધાર નંબર :</span> <span className="border-b border-dotted border-black px-3 font-mono tracking-widest">{record.aadhaar}</span></div>
              </div>
            </div>
          </div>
        )}

        {!isFourth && pageNumber === 2 && (
          <div>
            <div className="text-center font-bold text-base underline my-3">
              પ્રધાનમંત્રી આવાસ યોજના (ગ્રા.) આવાસ બાંધકામનો {record.installmentType === '3rd' ? 'ત્રીજો' : 'બીજો'} તબક્કો પૂર્ણ થવા અંગેનો અહેવાલ
            </div>

            <div className="space-y-4 text-justify mt-4 indent-6">
              <p>
                આથી અહેવાલ લખી આપવામાં આવે છે કે, શ્રી/શ્રીમતી <span className="font-bold underline px-1">{record.beneficiaryName}</span> મોજે <span className="font-bold underline px-1">{record.village}</span>, તા. ચિકદા, જી. નર્મદા એ પ્રધાન મંત્રી આવાસ યોજના (ગ્રા) વર્ષ {record.schemeYear} હેઠળ મકાન લાભ સહાય પુરૂ થતાં તા. <span className="font-bold underline px-1">{record.firstInstallmentDate}</span> ના રોજ {record.installmentType === '3rd' ? 'રૂફ લેવલ' : 'પ્લિન્થ / લિન્ટલ લેવલ'} સુધી બાંધકામ પૂર્ણ કરેલ છે. જે બાબતે તા. <span className="font-bold underline px-1">{record.inspectionDate}</span> ના રોજ સ્થળ ઉપર ખાતરી કરતાં બાંધકામ કરેલ હોવાનું સ્પષ્ટ છે જેથી તેઓને લાભ સહાય {record.installmentType === '3rd' ? 'ત્રીજા' : 'બીજા'} હપ્તાની ગ્રાન્ટ રૂ. <span className="font-bold underline px-1">{record.grantAmount}</span> ({record.installmentType === '3rd' ? 'અંકે રૂપિયા પચાસ હજાર પુરા' : 'અંકે રૂપિયા એંશી હજાર પુરા'}) આપવા પાત્ર છે.
              </p>
            </div>

            {/* Date and Seal */}
            <div className="flex justify-between items-start mt-6">
              <div>
                <p>તા. <span className="border-b border-dotted border-black px-2">{record.reportDate}</span> / ૨૦૨૫</p>
              </div>
              <div className="text-center border border-black p-4 w-36 h-24 flex flex-col items-center justify-center">
                <p className="text-[11px] font-bold text-slate-700">ગોળ સિક્કા માટે જગ્યા</p>
              </div>
              <div className="text-right">
                <p className="font-bold mt-6">તલાટી કમ મંત્રી</p>
                <p className="text-xs">{record.gramPanchayat || 'ચિકદા જૂથ ગ્રામ પંચાયત'}</p>
              </div>
            </div>

            {/* Photo Box section - 6x4 Proportion (3:2 Landscape) */}
            <div className="mt-4 border-t border-black pt-3">
              <p className="text-center font-bold text-xs mb-2">
                પ્રધાન મંત્રી આવાસ યોજના (ગ્રા.) આવાસ બાંધકામનો {record.installmentType === '3rd' ? 'ત્રીજો' : 'બીજો'} તબક્કો પૂર્ણ થવા અંગેનો 6x4 ફોટો ચોંટાડવો.
              </p>
              <div className="border-2 border-black w-full aspect-[3/2] max-h-[280px] relative flex flex-col items-center justify-center bg-slate-50 mx-auto overflow-hidden">
                {record.beneficiaryPhoto ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={record.beneficiaryPhoto}
                      alt="Beneficiary 6x4 Construction Photo"
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="text-center p-4 space-y-1">
                    <p className="text-sm font-bold text-slate-500">લાભાર્થીનો પૂર્ણ આવાસનો 6x4 ફોટો</p>
                    <p className="text-xs font-bold text-red-600 bg-red-50 py-1 px-2 rounded border border-red-200">
                      ફોટો ચોંટાડવા સ્ટેપલર પીનનો ઉપયોગ કરવો નહીં.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="mt-6 pt-3 border-t border-slate-300 text-[10px] text-slate-500 flex justify-between items-center">
          <span>દસ્તાવેજ સંદર્ભ: PMAY-G Narmada (Form {pageNumber}/{isFourth ? 3 : 2})</span>
          <span>જિલ્લા ગ્રામ વિકાસ એજન્સી, નર્મદા</span>
        </div>
      </div>
    </div>
  );
}
