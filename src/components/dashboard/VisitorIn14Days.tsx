import { QRCodeSVG } from 'qrcode.react';
import VisitorIn14Days1 from './VisitorIn14Days1';

const Visitor = [{ id: 'Visitor' }];

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-4 pt-5 items-center">
      <div className="flex justify-center my-4">
        <QRCodeSVG
          value="https://scco-niaeq.mongodbstitch.com/VisitorIn14Days"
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

      {Visitor.map((item, index) => (
        <div key={index} className="flex flex-col gap-4 pt-5 items-center">
          <h1 className="font-bold text-xl">{item.id} in the last 14 days </h1>
          <img
            src={`/assets/icons/enter.svg`}
            alt={item.id}
            width={100}
            height={100}
          />
          <VisitorIn14Days1 item={item} />
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
