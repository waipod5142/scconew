import { HeaderProps } from '@/lib/typeTalk';
import { QRCodeSVG } from 'qrcode.react';
import { headerFields } from '@/lib/dataTalk';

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
          value={`https://scco-niaeq.mongodbstitch.com/Talk/${data.id}`}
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
        <img
          src={'/assets/icons/talk.svg'}
          alt="talk"
          width={100}
          height={100}
          className="pt-2"
        />
      </div>
    </div>
  );
};

export default Header;
