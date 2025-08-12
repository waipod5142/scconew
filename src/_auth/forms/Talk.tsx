import { useEffect, useState } from 'react';
import axios from 'axios';
import TalkHeader from '@/components/shared/TalkHeader';
import TalkDetail from '@/components/shared/TalkDetail';
import TalkForm from '@/components/shared/TalkForm';
import { useParams } from 'react-router-dom';
import { http } from '@/lib/http';
import { Data } from '@/lib/typeTalk';

const getDetail = async (id: string): Promise<Data | null> => {
  try {
    const res = await axios.get(`${http}talkTr_one?id=${id}`, {
      headers: {
        'Content-type': 'application/json',
      },
    });

    if (res.status === 200) {
      const data: Data = await res.data;
      return data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching data:', error);
    return null;
  }
};

const Talk = () => {
  const { id } = useParams();
  const [data, setData] = useState<Data | null>(null);
  const [dataNotFound, setDataNotFound] = useState(false);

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
          {data && <TalkHeader data={data} />}
          {data && <TalkDetail dataTr={data.trans || []} />}
          <TalkForm id={id} />
        </>
      )}
    </div>
  );
};

export default Talk;
