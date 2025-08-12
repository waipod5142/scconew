export const questions = [
  {
    id: '4',
    name: 'alcohol',
    question: 'ผลการตรวจแอลกอฮอลล?',
    howto: 'ใช้เครื่องเป่าแอลกอฮอล',
    accept: 'มีปริมาณแอลกอฮอล์ไม่เกิน 0 มิลลิกรัมเปอร์เซ็นต',
  },
];
export const questionsAlcohol = [
  {
    id: '6',
    name: 'rule',
    question:
      'ข้าพเจ้าเข้าใจความปลอดภัยในการเข้าพื้นที่หน่วยผลิต SCCO I understand safety rules of this plant',
    howto: 'ใช้เครื่องเป่าแอลกอฮอล',
    accept: 'มีปริมาณแอลกอฮอล์ไม่เกิน 0 มิลลิกรัมเปอร์เซ็นต',
  },
];

export const headerFields = [
  { field: 'name', label: 'Name' },
  { field: 'id', label: 'ID' },
  { field: 'cluster', label: 'Cluster' },
  { field: 'StatusActive', label: 'Status' },
  // { field: 'beginDate', label: 'Begin Date' },
  // { field: 'emailAreaMgr', label: 'Email Area Manager' },
  // { field: 'lastAccidentDate', label: 'Last Accident Date' },
  // { field: 'endDate', label: 'End Date' },
  // { field: 'emailPlantMgr', label: 'Email Plant Manager' },
  // { field: 'startDate', label: 'Start Date' },
];

export const detailFields = [
  { field: 'name', label: 'ชื่อ Name' },
  { field: 'dateOut', label: 'ใช้เวลาในโรงงาน' },
  { field: 'date', label: 'วันที่เข้า Date' },
  { field: 'tel', label: 'เบอร์โทร Tel' },
  { field: 'department', label: 'แผนก Department' },
  {
    field: 'alcohol',
    label: 'ผลการตรวจ Alcohol',
  },
  { field: 'contact', label: 'ผู้ทีติดต่อ' },
  { field: 'rule', label: 'กฎความปลอดภัย' },
  { field: 'remark', label: 'หมายเหตุ Remark' },
];

// Define the ChoiceType type
export type ChoiceType = {
  key: number;
  value: string;
  text: string;
  color: string;
};

export const choices: ChoiceType[] = [
  {
    key: 1,
    value: 'Pass',
    text: 'ผ่าน Pass',
    color: 'green',
  },
  {
    key: 2,
    value: 'NotPass',
    text: 'ไม่ผ่าน NotPass',
    color: 'rose',
  },
  {
    key: 3,
    value: 'N/A',
    text: 'ไม่เกี่ยวข้อง N/A',
    color: 'yellow',
  },
];

export const choices2: ChoiceType[] = [
  {
    key: 1,
    value: 'Understand',
    text: 'เข้าใจ Understand',
    color: 'green',
  },
  {
    key: 2,
    value: 'NotUnderstand',
    text: 'ไม่เข้าใจ Not Understand',
    color: 'rose',
  },
];
