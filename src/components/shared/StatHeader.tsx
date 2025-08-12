import { HeaderProps } from '@/lib/typeStat';
import { QRCodeSVG } from 'qrcode.react';
import { headerFields } from '@/lib/dataStat';
import timeDifferenceInMinutes from '@/uti/timeDiff';

const Header = ({ data }: HeaderProps) => {
  if (!data) {
    return <div />;
  }

  return (
    <div className="px-4 sm:px-10 grid grid-cols-4">
      <div className="col-span-3 my-4">
        <ul>
          {headerFields.map(({ field, label }) => (
            <li key={field} className="text-slate-400">
              {label}:{' '}
              <strong className="text-slate-900">
                {data['lastAccidentDate' as keyof HeaderProps['data']]
                  ? field === 'lastAccidentDate'
                    ? `${new Date(
                        data[field as keyof HeaderProps['data']] as string
                      ).toLocaleDateString('en-GB', {
                        hour12: false,
                      })}`
                    : field === 'beginDate'
                    ? `${Math.floor(
                        timeDifferenceInMinutes(
                          new Date(
                            data[
                              'lastAccidentDate' as keyof HeaderProps['data']
                            ] as string
                          )
                        ) /
                          (60 * 24)
                      )} days ตั้งแต่ ${new Date(
                        data[
                          'lastAccidentDate' as keyof HeaderProps['data']
                        ] as string
                      ).toLocaleDateString('en-GB', {
                        hour12: false,
                      })} ถึงวันนี้ ${new Date().toLocaleDateString('en-GB', {
                        hour12: false,
                      })}`
                    : field === 'endDate'
                    ? `${
                        Math.floor(
                          timeDifferenceInMinutes(
                            new Date(
                              data[
                                'lastAccidentDate' as keyof HeaderProps['data']
                              ] as string
                            )
                          ) /
                            (60 * 24)
                        ) -
                        Math.floor(
                          timeDifferenceInMinutes(
                            new Date(
                              data[
                                'endDate' as keyof HeaderProps['data']
                              ] as string
                            )
                          ) /
                            (60 * 24)
                        )
                      } days ตั้งแต่ ${new Date(
                        data[
                          'lastAccidentDate' as keyof HeaderProps['data']
                        ] as string
                      ).toLocaleDateString('en-GB', {
                        hour12: false,
                      })} ถึงวันที่ตั้งไว้ที่ ${new Date(
                        data[field as keyof HeaderProps['data']] as string
                      ).toLocaleDateString('en-GB', {
                        hour12: false,
                      })}`
                    : field === 'startDate'
                    ? `${
                        new Date(
                          data[
                            'lastAccidentDate' as keyof HeaderProps['data']
                          ] as string
                        ).getTime() -
                          new Date(
                            data[
                              'startDate' as keyof HeaderProps['data']
                            ] as string
                          ).getTime() >
                        new Date().getTime() -
                          new Date(
                            data[
                              'lastAccidentDate' as keyof HeaderProps['data']
                            ] as string
                          ).getTime()
                          ? //if true
                            Math.floor(
                              (new Date(
                                data[
                                  'lastAccidentDate' as keyof HeaderProps['data']
                                ] as string
                              ).getTime() -
                                new Date(
                                  data[
                                    'startDate' as keyof HeaderProps['data']
                                  ] as string
                                ).getTime()) /
                                (1000 * 60 * 60 * 24)
                            )
                          : //if false
                            Math.floor(
                              (new Date(
                                data[
                                  'lastAccidentDate' as keyof HeaderProps['data']
                                ] as string
                              ).getTime() -
                                new Date(
                                  data[
                                    'beginDate' as keyof HeaderProps['data']
                                  ] as string
                                ).getTime()) /
                                (1000 * 60 * 60 * 24)
                            )
                      } days ตั้งแต่ ${new Date(
                        data['beginDate' as keyof HeaderProps['data']] as string
                      ).toLocaleDateString('en-GB', {
                        hour12: false,
                      })} ถึง ${new Date(
                        data[
                          'lastAccidentDate' as keyof HeaderProps['data']
                        ] as string
                      ).toLocaleDateString('en-GB', {
                        hour12: false,
                      })}`
                    : data[field as keyof HeaderProps['data']]
                  : // Below is do not have accident plant ****************************************************
                  field === 'lastAccidentDate'
                  ? `ไม่มีอุบัติเหตุตั้งแต่ ${new Date(
                      data['beginDate' as keyof HeaderProps['data']] as string
                    ).toLocaleDateString('en-GB', {
                      hour12: false,
                    })}`
                  : field === 'beginDate'
                  ? `${Math.floor(
                      timeDifferenceInMinutes(
                        new Date(
                          data[
                            'beginDate' as keyof HeaderProps['data']
                          ] as string
                        )
                      ) /
                        (60 * 24)
                    )} days ตั้งแต่ ${new Date(
                      data['beginDate' as keyof HeaderProps['data']] as string
                    ).toLocaleDateString('en-GB', {
                      hour12: false,
                    })} ถึงวันนี้ ${new Date().toLocaleDateString('en-GB', {
                      hour12: false,
                    })}`
                  : field === 'endDate'
                  ? `${Math.floor(
                      (new Date(
                        data['endDate' as keyof HeaderProps['data']] as string
                      ).getTime() -
                        new Date(
                          data[
                            'startDate' as keyof HeaderProps['data']
                          ] as string
                        ).getTime()) /
                        (1000 * 60 * 60 * 24)
                    )} days ตั้งแต่ ${new Date(
                      data['beginDate' as keyof HeaderProps['data']] as string
                    ).toLocaleDateString('en-GB', {
                      hour12: false,
                    })} ถึง ${new Date(
                      data['endDate' as keyof HeaderProps['data']] as string
                    ).toLocaleDateString('en-GB', {
                      hour12: false,
                    })}`
                  : field === 'startDate'
                  ? `${Math.floor(
                      timeDifferenceInMinutes(
                        new Date(
                          data[
                            'beginDate' as keyof HeaderProps['data']
                          ] as string
                        )
                      ) /
                        (60 * 24)
                    )} days ตั้งแต่ ${new Date(
                      data['beginDate' as keyof HeaderProps['data']] as string
                    ).toLocaleDateString('en-GB', {
                      hour12: false,
                    })} ถึงวันนี้ ${new Date().toLocaleDateString('en-GB', {
                      hour12: false,
                    })}`
                  : data[field as keyof HeaderProps['data']]}
              </strong>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-1 my-4 md:h-48 md:w-48 lg:h-64 lg:w-64">
        <QRCodeSVG
          value={`https://scco-niaeq.mongodbstitch.com/Stat/${data.id}`}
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
          src={'/assets/icons/stat.svg'}
          alt="stat"
          width={100}
          height={100}
          className="pt-2"
        />
      </div>
    </div>
  );
};

export default Header;
