import { HeaderProps } from '@/lib/typeVisitor';
import { QRCodeSVG } from 'qrcode.react';
import { headerFields } from '@/lib/dataVisitor';

const Header = ({ data }: HeaderProps) => {
  if (!data) {
    return <div />;
  }

  return (
    <div className="px-4 sm:px-10 grid grid-cols-4">
      <div className="col-span-3 my-4">
        <ul>
          {headerFields.map(({ field, label }) =>
            data[field as keyof HeaderProps['data']] ? (
              <li key={field} className="text-slate-400">
                {label}:{' '}
                <strong className="text-slate-900">
                  {data[field as keyof HeaderProps['data']]}
                </strong>
              </li>
            ) : null
          )}
        </ul>
      </div>
      <div className="col-span-1 my-4 md:h-48 md:w-48 lg:h-64 lg:w-64">
        <QRCodeSVG
          value={`https://scco-niaeq.mongodbstitch.com/VisitorIn/${data.id}`}
          size={75}
          bgColor={'#ffffff'}
          fgColor={'#000000'}
          level={'L'}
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
        <span className="text-green-500">กดปุ่มเขียวเพื่อ Enter sign in</span>
        <img
          className="cursor-pointer align-bottom pt-2"
          src={'/assets/icons/enter.svg'}
          alt="enter"
          width={100}
          onClick={() => (window.location.href = `/VisitorIn/${data.id}`)}
        />
        <span className="text-rose-500">กดปุ่มแดงพื่อ Exit sign out</span>
        <img
          className="cursor-pointer align-bottom shadow-xl"
          src={`/assets/icons/exit.svg`}
          alt="exit"
          width={50}
          height={50}
          onClick={() => (window.location.href = `/VisitorOut/${data.id}`)}
        />
      </div>
    </div>
  );
};

export default Header;
