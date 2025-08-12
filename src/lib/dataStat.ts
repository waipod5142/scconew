export const questions = [
  {
    id: '4',
    name: 'satisfaction',
    question: 'ความพึงพอใจในกิจกรรมความปลอดภัยครั้งนี้ Satisfaction Score?',
    howto: '',
    accept: '',
  },
];

export const headerFields = [
  { field: 'name', label: 'Name' },
  { field: 'id', label: 'ID' },
  { field: 'cluster', label: 'Cluster' },
  { field: 'StatusActive', label: 'Status' },
  {
    field: 'lastAccidentDate',
    label: '1. เกิดอุบัติเหตุครั้งสุดท้ายเมื่อ Last Accident Date ',
  },
  { field: 'beginDate', label: '2. เราทำงานมาแล้ว We have operated ' },
  { field: 'endDate', label: '3. เป้าหมาย Target ' },
  {
    field: 'startDate',
    label: '4. จำนวนวันสูงสุดที่ไม่มีอุบัติเหตุในอดีต The best record ',
  },
  // { field: 'emailAreaMgr', label: 'Email Area Manager' },
  // { field: 'emailPlantMgr', label: 'Email Plant Manager' },
];

export const detailFields = [
  { field: 'date', label: 'วันที่ Date' },
  { field: '_id', label: 'กดปุ่มหรือยัง ?' },
  { field: 'lat', label: '' },
  { field: 'url', label: '' },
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
    key: 5,
    value: '5',
    text: '5 - มากสุด Highest',
    color: 'green',
  },
  {
    key: 4,
    value: '4',
    text: '4 - มาก High',
    color: 'lime',
  },
  {
    key: 3,
    value: '3',
    text: '3 - ปานกลาง Medium',
    color: 'yellow',
  },
  {
    key: 2,
    value: '2',
    text: '2 - น้อย Less',
    color: 'orange',
  },
  {
    key: 1,
    value: '1',
    text: '1 - น้อยสุด Least',
    color: 'rose',
  },
];
