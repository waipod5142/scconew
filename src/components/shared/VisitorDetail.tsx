import { DetailProps, Item } from '@/lib/typeVisitor';
import { useState } from 'react';
import axios from 'axios';
import { http } from '@/lib/http';
import timeDifferenceInMinutes from '@/uti/timeDiff';
import { getStorage, ref, deleteObject } from 'firebase/storage';
import { detailFields } from '@/lib/dataVisitor';
import VisitorGraph from './VisitorGraph';

const Detail = ({ dataTr }: DetailProps) => {
  const [showAll, setShowAll] = useState(false);
  const storage = getStorage();

  const handleTimeStamp = async (id: string) => {
    // Merge the form data with the existing data
    window.scrollTo(0, 0);
    const updatedData = {
      _id: id,
    };

    try {
      const res = await axios.put(`${http}inTr_put`, updatedData, {
        headers: {
          'Content-type': 'application/json',
        },
      });
      if (res.status === 200) {
        window.location.reload();
      } else {
        throw new Error('Failed to put exit timestamp');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };
  const handleTimeStampReverse = async (id: string) => {
    // Merge the form data with the existing data
    window.scrollTo(0, 0);
    const updatedData = {
      _id: id,
    };

    try {
      const res = await axios.put(`${http}inTr_putReverse`, updatedData, {
        headers: {
          'Content-type': 'application/json',
        },
      });
      if (res.status === 200) {
        window.location.reload();
      } else {
        throw new Error('Failed to reverse exit timestamp');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDeleteClick = async (id: string, url?: string) => {
    try {
      const desertRef = ref(storage, url);
      {
        url &&
          deleteObject(desertRef)
            .then(() => {
              console.log('File delted successfully');
            })
            .catch((error) => {
              console.log(error.message);
            });
      }

      const res = await axios.delete(`${http}inTr_delete?id=${id}`, {
        headers: {
          'Content-type': 'application/json',
        },
      });

      console.log(res);

      if (res.status === 200) {
        window.location.reload();
      } else {
        throw new Error('Failed to delete');
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    }
  };

  if (!dataTr || dataTr.length === 0) {
    return <div />;
  }
  const displayedData = showAll
    ? dataTr.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      )
    : dataTr
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 1);

  return (
    <div className={`px-2 sm:px-10 pb-2`}>
      <VisitorGraph dataTr={dataTr} />
      {dataTr && (
        <div className="flex justify-center relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-500 transform -translate-y-1/2 z-0"></div>
          <div
            className={`${
              showAll ? 'bg-rose-200' : 'bg-yellow-200'
            } text-black py-1 px-4 rounded-md mb-2 shadow-md hover:shadow-lg relative z-10 cursor-pointer`}
            onClick={() => {
              window.scrollBy({ top: 300, left: 0, behavior: 'smooth' });
              dataTr.length > 1 && setShowAll(!showAll);
            }}
          >
            {dataTr.length > 1
              ? showAll
                ? '... See less <-'
                : `... See more -> ${dataTr.length} item ->`
              : `See ${dataTr.length} item`}
          </div>
        </div>
      )}

      <div className="py-0">
        <ul className="rounded-md flex flex-col">
          {displayedData.map((item) => (
            <li
              key={item._id}
              className={`mb-2 rounded-md text-slate-400 ${
                new Date(item?.date).toDateString() ===
                  new Date().toDateString() && 'bg-yellow-100'
              }`}
            >
              <div
                className={`flex justify-end ${
                  timeDifferenceInMinutes(new Date(item.date)) > 5 ||
                  item.date === 'Invalid Date'
                    ? 'hidden'
                    : null
                }`}
              >
                <button
                  className="m-2 p-2 bg-slate-300 text-white rounded-md shadow-md hover:shadow-lg"
                  onClick={() => handleDeleteClick(item._id)}
                >
                  <img
                    src={'/assets/icons/delete.svg'}
                    alt="delete"
                    width={24}
                    height={24}
                  />
                </button>
              </div>
              <div
                className={`flex justify-end ${
                  item.dateOut
                    ? timeDifferenceInMinutes(new Date(item?.dateOut)) > 5 ||
                      item?.dateOut === undefined
                      ? 'hidden'
                      : null
                    : 'hidden'
                }`}
              >
                <button
                  className="m-2 p-2 bg-slate-300 text-white rounded-md shadow-md hover:shadow-lg"
                  onClick={() => handleTimeStampReverse(item._id)}
                >
                  <img
                    src={'/assets/icons/delete.svg'}
                    alt="delete"
                    width={24}
                    height={24}
                  />
                </button>
              </div>
              <ul>
                {detailFields.map(({ field, label }) =>
                  // item[field as keyof Item] &&
                  item[field as keyof Item] !== 'null' ? (
                    <li key={field} className="text-slate-400 pl-2">
                      {label}{' '}
                      <strong
                        className={`${
                          item[field as keyof Item] === 'Pass' ||
                          item[field as keyof Item] === 'Understand'
                            ? 'bg-green-600 text-white rounded-sm px-2'
                            : item[field as keyof Item] === 'NotPass' ||
                              item[field as keyof Item] === 'NotUnderstand'
                            ? 'bg-rose-600 text-white rounded-sm px-2'
                            : item[field as keyof Item] === 'N/A'
                            ? 'bg-yellow-500 text-white rounded-sm px-2'
                            : 'text-slate-900'
                        } ${field === 'name' && 'text-3xl'}`}
                      >
                        {field === 'dateOut' ? (
                          item['dateOut' as keyof Item] ? (
                            //Duration
                            <div className="w-12 text-green-500 text-lg inline">
                              {(
                                (new Date(
                                  item['dateOut' as keyof Item] as string
                                ).getTime() -
                                  new Date(
                                    item['date' as keyof Item] as string
                                  ).getTime()) /
                                (1000 * 60 * 60)
                              ).toFixed(1)}{' '}
                              ชั่วโมง เดินทางออก{' '}
                              {new Date(
                                item['dateOut' as keyof Item] as string
                              ).toLocaleString('en-GB', {
                                hour12: false,
                              })}
                            </div>
                          ) : (
                            <div className="text-rose-500 font-bold flex items-center text-2xl gap-2">
                              <img
                                src={`/assets/icons/exit.svg`}
                                alt="Exit"
                                onClick={() =>
                                  handleTimeStamp(
                                    item['_id' as keyof Item] as string
                                  )
                                }
                                className="w-12 h-12 border-none cursor-pointer shadow-xl"
                              />{' '}
                              ให้ผู้มาเยี่ยมกดปุ่มออกด้วย
                            </div>
                          )
                        ) : field === 'date' ? (
                          `${Math.floor(
                            (timeDifferenceInMinutes(
                              new Date(item[field as keyof Item] as string)
                            ) +
                              10) /
                              (60 * 24)
                          )} day ago on ${new Date(
                            item[field as keyof Item] as string
                          )
                            .toLocaleString('en-GB', {
                              hour12: false,
                            })
                            .toString()}`
                        ) : field === 'tel' ? (
                          `${(item[field as keyof Item] as string)
                            .replace(/-|\s/g, '')
                            .replace(/.{0,4}$/, '****')}`
                        ) : (
                          `${item[field as keyof Item]}`
                        )}
                      </strong>
                    </li>
                  ) : null
                )}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      {dataTr && dataTr.length > 1 && showAll && (
        <div className="flex justify-center">
          <button
            className="flex bg-rose-200 text-black px-4 py-1 rounded-md mb-4 shadow-md hover:shadow-lg cursor-pointer"
            onClick={() => {
              setShowAll(!showAll);
              setTimeout(() => {
                window.scrollTo(0, 0);
              }, 100);
            }}
          >
            {'... See less <-'}
          </button>
        </div>
      )}
    </div>
  );
};
export default Detail;
