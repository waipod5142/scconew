import { useEffect, useState } from 'react';
import axios from 'axios';
import { Data as Talk } from '@/lib/typeTalk';
import { http } from '@/lib/http';
import { Link } from 'react-router-dom';
import timeDifferenceInMinutes from '@/uti/timeDiff';

type Man = Talk;

interface SubmissionProps {
  item: {
    id: string;
  };
}

const Report = ({ item }: SubmissionProps) => {
  const [dataTr, setDataTr] = useState<Man[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${http}${item.id.toLowerCase()}Tr_today`, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (res.status === 200 && res.data) {
          setDataTr(res.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [item]);

  return (
    <div className="p-2 rounded-sm">
      <table>
        <thead>
          <tr>
            <th className="pl-4">No</th>
            <th className="pl-4">ID</th>
            <th className="pl-4">Name</th>
            <th className="pl-4">ผู้พูด</th>
            <th className="pl-4">หัวเรื่อง</th>
            <th className="pl-4">จำนวนคนเข้าร่วม</th>
            <th className="pl-4">ความพึงพอใจ</th>
            <th className="pl-4">วันที่</th>
            <th className="pl-4">Cluster</th>
          </tr>
        </thead>
        <tbody>
          {dataTr
            .sort((a, b) => {
              // Initialize with the earliest possible date if no transactions exist
              let lastTransDateA =
                a.trans.length > 0 ? new Date(a.trans[0].date).getTime() : 0;
              let lastTransDateB =
                b.trans.length > 0 ? new Date(b.trans[0].date).getTime() : 0;

              // Find the most recent `trans.date` timestamp for each item
              a.trans.forEach((trans) => {
                const transDate = new Date(trans.date).getTime();
                if (transDate > lastTransDateA) {
                  lastTransDateA = transDate;
                }
              });
              b.trans.forEach((trans) => {
                const transDate = new Date(trans.date).getTime();
                if (transDate > lastTransDateB) {
                  lastTransDateB = transDate;
                }
              });

              // Sort in descending order; for ascending order, swap `lastTransDateB` and `lastTransDateA`
              return lastTransDateB - lastTransDateA;
            })
            .map((item, index) => {
              return (
                <tr
                  key={index}
                  className={`border-2 ${
                    item.trans.some(
                      (transItem) =>
                        timeDifferenceInMinutes(new Date(transItem.date)) <
                        60 * 24
                    )
                      ? 'bg-green-100'
                      : item.trans.some((transItem) => transItem.date !== '')
                      ? 'bg-yellow-100'
                      : 'bg-rose-100'
                  }`}
                >
                  <td className="pl-4">{index + 1}</td>
                  <td className="text-blue-500 hover:font-bold pl-4">
                    <Link
                      to={`/Talk/${item.id}`}
                      onClick={() => {
                        window.scrollTo(0, 0);
                        localStorage.setItem(
                          'offlineData',
                          JSON.stringify([{ id: item.id }])
                        );
                      }}
                    >
                      {item.id}
                    </Link>
                  </td>
                  <td className="pl-4">{item.name}</td>
                  <td className="pl-4">
                    {item.trans.map((transItem, transIndex) => (
                      <div
                        key={transIndex}
                        className={`${
                          transIndex !== 0 && 'border-t-2 border-rose-200'
                        }`}
                      >
                        {transItem.inspector}
                      </div>
                    ))}
                  </td>
                  <td className="pl-4">
                    {item.trans.map((transItem, transIndex) => (
                      <div
                        key={transIndex}
                        className={`${
                          transIndex !== 0 && 'border-t-2 border-rose-200'
                        }`}
                      >
                        {transItem.subject}
                      </div>
                    ))}
                  </td>                  <td className="pl-4">
                    {item.trans.map((transItem, transIndex) => (
                      <div
                        key={transIndex}
                        className={`${
                          transIndex !== 0 && 'border-t-2 border-rose-200'
                        }`}
                      >
                        {transItem.participant}
                      </div>
                    ))}
                  </td>
                  <td className="pl-4">
                    {item.trans.map((transItem, transIndex) => (
                      <div
                        key={transIndex}
                        className={`${
                          transIndex !== 0 && 'border-t-2 border-rose-200'
                        }`}
                      >
                        {transItem.satisfaction}
                      </div>
                    ))}
                  </td>
                  <td className="pl-4">
                    {item.trans.map((transItem, transIndex) => (
                      <div
                        className={`${
                          transIndex !== 0 && 'border-t-2 border-rose-200'
                        }`}
                        key={transIndex}
                      >
                        {Math.floor(
                          (timeDifferenceInMinutes(new Date(transItem.date)) +
                            10) /
                            60
                        )}{' '}
                        hour ago at{' '}
                        {new Date(transItem.date)
                          .toLocaleString('en-GB', {
                            hour12: false,
                          })
                          .toString()}
                      </div>
                    ))}
                  </td>
                  <td className="pl-4">{item.cluster}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default Report;
