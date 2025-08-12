import { useEffect, useState } from 'react';
import axios from 'axios';
import { Data as Prod } from '@/lib/typeProd';
import { http } from '@/lib/http';
import { Link } from 'react-router-dom';
import timeDifferenceInMinutes from '@/uti/timeDiff';

type Vehicle = Prod;

interface SubmissionProps {
  item: {
    id: string;
  };
}

interface DefectCount {
  [id: string]: {
    total: number;
    notPass: number;
  };
}
const Report = ({ item }: SubmissionProps) => {
  const [dataTr, setDataTr] = useState<Vehicle[]>([]);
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

  const calculateData = () => {
    const defectCounts: DefectCount = {};

    dataTr.forEach((item) => {
      const id = item.id;
      if (!defectCounts[id]) {
        defectCounts[id] = { total: 0, notPass: 0 };
      }

      item.trans.forEach((trans) => {
        // Iterate over each property in the transaction
        Object.values(trans).forEach((value) => {
          // Assuming 'Pass' and 'NotPass' are direct values of the properties
          if (value === 'NotPass') {
            defectCounts[id].notPass += 1;
          }
          if (value === 'Pass' || value === 'NotPass') {
            defectCounts[id].total += 1;
          }
        });
      });
    });

    return defectCounts;
  };

  return (
    <div className="p-2 rounded-sm">
      <table>
        <thead>
          <tr>
            <th className="pl-4">No</th>
            <th className="pl-4">Name</th>
            <th className="pl-4">ID</th>
            <th className="pl-4">% Defect</th>
            <th className="pl-4">Submission today</th>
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
              const defectData = calculateData();
              const percentageOfDefects =
                item.id in defectData && defectData[item.id].total > 0
                  ? (
                      (defectData[item.id].notPass /
                        defectData[item.id].total) *
                      100
                    ).toFixed(1)
                  : '0'; // Use a string to consistently handle the display value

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
                  <td className="pl-4">{item.name}</td>

                  <td className="text-blue-500 hover:font-bold pl-4">
                    <Link
                      to={`/Prod/${item.id}`}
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
                  <td
                    className={`${
                      percentageOfDefects !== '0.0' &&
                      percentageOfDefects !== '0' &&
                      'bg-rose-100'
                    } pl-4`}
                  >
                    {percentageOfDefects !== '0'
                      ? `${percentageOfDefects}%`
                      : null}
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
