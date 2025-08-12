export interface Data {
  _id: string;
  id: string;
  name?: string;
  cluster?: string;
  StatusActive?: string;
  beginDate?: string;
  emailAreaMgr?: string;
  lastAccidentDate?: string;
  endDate?: string;
  emailPlantMgr?: string;
  startDate?: string;
  trans: Item[];
}

export interface HeaderProps {
  data: {
    _id: string;
    id: string;
    name?: string;
    cluster?: string;
    StatusActive?: string;
    beginDate?: string;
    emailAreaMgr?: string;
    lastAccidentDate?: string;
    endDate?: string;
    emailPlantMgr?: string;
    startDate?: string;
  };
}

export interface DetailProps {
  dataTr: Item[];
}

//Change only these Items
export interface Item {
  _id: string;
  id: string;
  date: string;
  inspector: string;
  subject?: string;
  feedback?: string;
  participant?: string;
  satisfaction?: string;
  satisfactionR?: string;
  remark?: string;
  lat?: number;
  lng?: number;
  url?: string;
}
