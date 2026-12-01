import { BeneficiaryRecord } from '@/types/form';

export const STORAGE_KEY = 'pmay_gujarat_beneficiaries_v1';

export const initialRecords: BeneficiaryRecord[] = [
  {
    id: 'rec-1',
    installmentType: '2nd',
    beneficiaryName: 'રમેશભાઈ મનુભાઈ પરમાર',
    relativeName: 'મનુભાઈ છગનભાઈ પરમાર',
    mobile: '૯૮૭૬૫૪૩૨૧૦',
    village: 'ચિકદા',
    taluka: 'ચિકદા',
    district: 'નર્મદા',
    schemeYear: '૨૦૨૪-૨૦૨૫',
    firstInstallmentDate: '૧૫/૦૫/૨૦૨૪',
    firstInstallmentAmount: '૩૦,૦૦૦/-',
    stageCompletionDate: '૧૦/૧૦/૨૦૨૪',
    reportDate: '૧૨/૧૦/૨૦૨૪',
    inspectionDate: '૧૧/૧૦/૨૦૨૪',
    grantAmount: '૮૦,૦૦૦/-',
    awasId: 'NARMADA-PMAG-98421',
    bankAccount: '૩૫૪૨૧૦૨૧૪૫૬',
    bankName: 'બેંક ઓફ બરોડા, ચિકદા',
    aadhaar: '૫૬૭૮ ૪૩૨૧ ૧૨૩૪',
    gramPanchayat: 'ચિકદા જૂથ ગ્રામ પંચાયત',
    toiletCompleted: true,
    logoBoardDisplayed: true,
    photoAttached: true,
    acaraniPage: '૨૫',
    acaraniAnukram: '૧૦૨',
    landType: 'પોતાની જમીન ઉપર',
    beneficiaryPhoto: '',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rec-2',
    installmentType: '3rd',
    beneficiaryName: 'ગીતાબેન સુરેશભાઈ વસાવા',
    relativeName: 'સુરેશભાઈ કાળુભાઈ વસાવા',
    mobile: '૯૧૨૩૪૫૬૭૮૯',
    village: 'ચિકદા',
    taluka: 'ચિકદા',
    district: 'નર્મદા',
    schemeYear: '૨૦૨૪-૨૦૨૫',
    firstInstallmentDate: '૧૦/૦૪/૨૦૨૪',
    firstInstallmentAmount: '૩૦,૦૦૦/-',
    secondInstallmentDate: '૨૦/૦૭/૨૦૨૪',
    secondInstallmentAmount: '૮૦,૦૦૦/-',
    stageCompletionDate: '૧૮/૦૮/૨૦૨૪',
    reportDate: '૨૦/૦૮/૨૦૨૪',
    inspectionDate: '૧૯/૦૮/૨૦૨૪',
    grantAmount: '૫૦,૦૦૦/-',
    awasId: 'NARMADA-PMAG-98422',
    bankAccount: '૧૨૩૪૫૬૭૮૯૦૧',
    bankName: 'સ્ટેટ બેંક ઓફ ઇન્ડિયા, ચિકદા',
    aadhaar: '૧૨૩૪ ૫૬૭૮ ૯૦૧૨',
    gramPanchayat: 'ચિકદા જૂથ ગ્રામ પંચાયત',
    toiletCompleted: true,
    logoBoardDisplayed: true,
    photoAttached: true,
    acaraniPage: '૨૬',
    acaraniAnukram: '૧૦૫',
    landType: 'પોતાની જમીન ઉપર',
    beneficiaryPhoto: '',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rec-3',
    installmentType: '4th',
    beneficiaryName: 'બિપીનભાઈ રણછોડભાઈ તડવી',
    relativeName: 'રણછોડભાઈ મોતીભાઈ તડવી',
    mobile: '૯૯૮૮૭૭૬૬૫૫',
    village: 'ચિકદા',
    taluka: 'ચિકદા',
    district: 'નર્મદા',
    schemeYear: '૨૦૨૪-૨૦૨૫',
    firstInstallmentDate: '૦૧/૦૩/૨૦૨૪',
    firstInstallmentAmount: '૩૦,૦૦૦/-',
    secondInstallmentDate: '૧૫/૦૬/૨૦૨૪',
    secondInstallmentAmount: '૮૦,૦૦૦/-',
    thirdInstallmentDate: '૨૦/૦૮/૨૦૨૪',
    thirdInstallmentAmount: '૫૦,૦૦૦/-',
    stageCompletionDate: '૨૫/૦૯/૨૦૨૪',
    reportDate: '૨૮/૦૯/૨૦૨૪',
    inspectionDate: '૨૬/૦૯/૨૦૨૪',
    grantAmount: '૧૦,૦૦૦/-',
    awasId: 'NARMADA-PMAG-98423',
    bankAccount: '૯૮૭૬૫૪૩૨૧૦૯',
    bankName: 'દેના બેંક, ચિકદા',
    aadhaar: '૯૦૧૨ ૩૪૫૬ ૭૮૯૦',
    gramPanchayat: 'ચિકદા જૂથ ગ્રામ પંચાયત',
    toiletCompleted: true,
    logoBoardDisplayed: true,
    photoAttached: true,
    acaraniPage: '૨૮',
    acaraniAnukram: '૧૧૦',
    landType: 'પોતાની જમીન ઉપર',
    beneficiaryPhoto: '',
    createdAt: new Date().toISOString(),
  }
];

export function getStoredRecords(): BeneficiaryRecord[] {
  if (typeof window === 'undefined') return initialRecords;
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRecords));
      return initialRecords;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load records from storage', e);
    return initialRecords;
  }
}

export function saveStoredRecords(records: BeneficiaryRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (e) {
    console.error('Failed to save records to storage', e);
  }
}
