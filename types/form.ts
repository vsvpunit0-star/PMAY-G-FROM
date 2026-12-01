export type InstallmentType = '2nd' | '3rd' | '4th';

export interface BeneficiaryRecord {
  id: string;
  installmentType: InstallmentType;
  beneficiaryName: string;
  relativeName: string;
  mobile: string;
  village: string;
  taluka: string;
  district: string;
  schemeYear: string;
  firstInstallmentDate: string;
  firstInstallmentAmount: string;
  secondInstallmentDate?: string;
  secondInstallmentAmount?: string;
  thirdInstallmentDate?: string;
  thirdInstallmentAmount?: string;
  stageCompletionDate: string;
  reportDate: string;
  inspectionDate: string;
  grantAmount: string;
  awasId: string;
  bankAccount: string;
  bankName: string;
  aadhaar: string;
  gramPanchayat: string;
  toiletCompleted: boolean;
  logoBoardDisplayed: boolean;
  photoAttached: boolean;
  acaraniPage: string;
  acaraniAnukram: string;
  landType: string;
  beneficiaryPhoto: string; // base64 or url
  createdAt: string;
}

export const defaultBeneficiary: Omit<BeneficiaryRecord, 'id' | 'createdAt'> = {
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
  secondInstallmentDate: '૨૦/૦૮/૨૦૨૪',
  secondInstallmentAmount: '૮૦,૦૦૦/-',
  thirdInstallmentDate: '૧૫/૧૧/૨૦૨૪',
  thirdInstallmentAmount: '૫૦,૦૦૦/-',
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
};
