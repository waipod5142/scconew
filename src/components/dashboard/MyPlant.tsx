import MyPlantMachine from './MyPlantMachine';
import { QRCodeSVG } from 'qrcode.react';

const Machine = [{ id: 'Mixer' }, { id: 'Frontend' }];

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-4 pt-5 items-center">
      <div className="flex justify-center my-4">
        <QRCodeSVG
          value="https://scco-niaeq.mongodbstitch.com/MyPlant"
          size={75}
          bgColor="#ffffff"
          fgColor="#000000"
          level="L"
          includeMargin={false}
          imageSettings={{
            src: 'https://companieslogo.com/img/orig/SCCC.BK-b25d0caf.png',
            x: undefined,
            y: undefined,
            height: 10,
            width: 10,
            excavate: true,
          }}
        />
      </div>
      <div className="text-center relative pt-4">
        <div className="top-1/2 left-0 w-screen h-0.5 bg-slate-900 transform -translate-y-1/2 z-0"></div>
        <h1 className="top-[-1rem] text-lg bg-white text-slate-900 relative z-10 py-2 px-4 rounded-lg inline">
          รถโม่ และ รถตัก
        </h1>
      </div>

      {Machine.map((item, index) => (
        <div key={index} className="flex flex-col gap-4 pt-5 items-center">
          <h1 className="font-bold">
            {item.id}{' '}
            {/* <span
              className="text-blue-500 font-normal cursor-pointer"
              onClick={() => (window.location.href = '/DefectGraph')}
            >
              ... see graph
            </span>{' '} */}
          </h1>
          <img
            src={`/assets/icons/${item.id.toLowerCase()}.svg`}
            alt={item.id}
            width={100}
            height={100}
          />
          <MyPlantMachine item={item} />
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
