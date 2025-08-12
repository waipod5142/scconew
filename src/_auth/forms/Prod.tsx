import { useEffect, useState } from 'react';
import axios from 'axios';
import ProdHeader from '@/components/shared/ProdHeader';
import ProdDetail from '@/components/shared/ProdDetail';
import ProdForm from '@/components/shared/ProdForm';
import ProdFormWeek from '@/components/shared/ProdFormWeek';
import ProdFormMonth from '@/components/shared/ProdFormMonth';
import { useParams } from 'react-router-dom';
import { http } from '@/lib/http';
import { Data } from '@/lib/typeProd';

const getDetail = async (id: string): Promise<Data | null> => {
  try {
    const res = await axios.get(`${http}prodTr_one?id=${id}`, {
      headers: {
        'Content-type': 'application/json',
      },
    });

    if (res.status === 200) {
      return res.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching data:', error);
    return null;
  }
};

const Prod = () => {
  const { id } = useParams();
  const [data, setData] = useState<Data | null>(null);
  const [dataNotFound, setDataNotFound] = useState(false);
  const [selectedForm, setSelectedForm] = useState('daily');

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        const result = await getDetail(id);

        if (result?.id) {
          setData(result as Data);
          setDataNotFound(false);
        } else {
          setDataNotFound(true);
        }
      }
    };

    fetchData();
  }, [id]);

  return (
    <div className="py-2">
      {dataNotFound ? (
        <div className="p-4 text-rose-500 text-4xl font-bold">
          No find <span className="text-blue-500 text-4xl font-bold">{id}</span>{' '}
          in database <br />
          <br /> try again
        </div>
      ) : (
        <>
          {data && <ProdHeader data={data} />}
          {data && <ProdDetail dataTr={data.trans || []} />}
          <div className="inline-flex items-center">
            <span className="m-2 text-xl font-semibold">เลือกการตรวจ:</span>
            <select
              className={`px-4 py-3 mb-3 rounded text-black ${
                selectedForm === 'daily'
                  ? 'bg-purple-500'
                  : selectedForm === 'weekly'
                  ? 'bg-green-500'
                  : 'bg-blue-500'
              } shadow-lg hover:shadow-2xl cursor-pointer`}
              value={selectedForm}
              onChange={(e) => setSelectedForm(e.target.value)}
            >
              <option value="daily">Daily Inspection</option>
              <option value="weekly">Weekly Inspection</option>
              <option value="monthly">Monthly Inspection</option>
            </select>
          </div>
          {selectedForm === 'daily' && <ProdForm id={id} />}
          {selectedForm === 'weekly' && <ProdFormWeek id={id} />}
          {selectedForm === 'monthly' && <ProdFormMonth id={id} />}
        </>
      )}
    </div>
  );
};

export default Prod;
