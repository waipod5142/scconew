export interface Data {
  _id: string;
  id: string;
  no: string;
  location: string;
  status: string;
  model: string;
  holder: string;
  expDate: string;
  registerDate: string;
  bu: string;
  sub_bu: string;
  driver: string;
  comment: string;
  engineNo: string;
  type: string;
  capacity: number;
  brand: string;
  trans: Item[];
}

export interface HeaderProps {
  data: {
    _id: string;
    id: string;
    no: string;
    location: string;
    status: string;
    model: string;
    holder: string;
    expDate: string;
    registerDate: string;
    bu: string;
    sub_bu: string;
    driver: string;
    comment: string;
    engineNo: string;
    type: string;
    capacity: number;
    brand: string;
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
  inspectionType: string;
  steering: string;
  horn: string;
  gear: string;
  footBrake: string;
  handBrake: string;
  belt: string;
  door: string;
  mirror: string;
  lamp: string;
  turnLight: string;
  nut: string;
  frontWheelL: string;
  frontWheelR?: string;
  lub: string;
  brakeOil: string;
  backSound: string;
  backLight: string;
  rearLampL: string;
  rearLampR?: string;
  rearWheelL: string;
  rearWheelR?: string;
  extinguisher: string;
  pvcChuteD: string;
  steeringR?: string;
  hornR?: string;
  gearR?: string;
  footBrakeR?: string;
  handBrakeR?: string;
  beltR?: string;
  doorR?: string;
  mirrorR?: string;
  lampR?: string;
  turnLightR?: string;
  nutR?: string;
  frontWheelLR?: string;
  frontWheelRR?: string;
  lubR?: string;
  brakeOilR?: string;
  backSoundR?: string;
  backLightR?: string;
  rearLampLR?: string;
  rearLampRR?: string;
  rearWheelLR?: string;
  rearWheelRR?: string;
  extinguisherR?: string;
  pvcChuteDR?: string;
  remark: string;
  lat: number;
  lng: number;
  url?: string;
}
