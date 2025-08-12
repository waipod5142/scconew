import DefectGraphDetail from './DefectGraphDetail';
import { QRCodeSVG } from 'qrcode.react';

const Vehicle = [{ id: 'Stat' }, { id: 'Talk' }, { id: 'Prod' }];

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-4 pt-5 items-center">
      <div className="flex justify-center my-4">
        <QRCodeSVG
          value="https://scco-niaeq.mongodbstitch.com/DefectGraph"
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

      {Vehicle.map((item, index) => (
        <div key={index} className="flex flex-col gap-4 pt-5 items-center">
          <h1 className="font-bold">
            {item.id}{' '}
            <span
              className="text-blue-500 font-normal cursor-pointer"
              onClick={() => (window.location.href = '/DefectReport')}
            >
              ... see today submission
            </span>{' '}
          </h1>
          <img
            src={`/assets/icons/${item.id.toLowerCase()}.svg`}
            alt={item.id}
            width={100}
            height={100}
          />
          <DefectGraphDetail item={item} />
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
