import { useEffect, useState } from 'react';
import axios from 'axios';
import { http } from '@/lib/http';
import { Link } from 'react-router-dom';

type Man = {
  _id: string;
  id: string;
  name?: string;
  cluster?: string;
  StatusActive?: string;
  beginDate?: string;
  emailAreaMgr?: string;
  lastAccidentDate?: string;
  endDate?: string;
  emailPlantMgr?: string;
  startDate?: string;
  count: number;
};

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
        const res = await axios.get(`${http}inTr_14`, {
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
            <th className="pl-4">จำนวนคนเข้าเยี่ยม Plant ใน 14 วันที่ผ่านมา</th>
            <th className="pl-4">Cluster</th>
          </tr>
        </thead>
        <tbody>
          {dataTr
            .sort((a, b) => b.count - a.count)
            .map((item, index) => {
              return (
                <tr
                  key={index}
                  className={`border-2 ${
                    item.count > 14
                      ? 'bg-green-100'
                      : item.count > 0
                      ? 'bg-yellow-100'
                      : 'bg-rose-100'
                  }`}
                >
                  <td className="pl-4">{index + 1}</td>
                  <td className="text-blue-500 hover:font-bold pl-4">
                    <Link
                      to={`/VisitorOut/${item.id}`}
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
                  <td className="pl-4 text-center">{item.count}</td>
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
