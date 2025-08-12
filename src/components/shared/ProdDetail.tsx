import { DetailProps, Item } from '@/lib/typeProd';
import { useState } from 'react';
import axios from 'axios';
import { http } from '@/lib/http';
import timeDifferenceInMinutes from '@/uti/timeDiff';
import ModalMap from '@/uti/ModalMap';
import { getStorage, ref, deleteObject } from 'firebase/storage';
import { detailFields } from '@/lib/dataProd';

type MapItem = {
  lat: number | undefined;
  lng: number | undefined;
  id: string;
};

const defectPercentForItem = (item: Item): number => {
  let total = 0;
  let notPass = 0;

  // Simplified example calculation
  Object.values(item).forEach((value) => {
    if (value === 'NotPass') notPass += 1;
    if (value === 'Pass' || value === 'NotPass') total += 1;
  });

  return total > 0 ? (notPass / total) * 100 : 0;
};

const Detail = ({ dataTr }: DetailProps) => {
  const [showAll, setShowAll] = useState(false);
  const [formVisibleMap, setFormVisibleMap] = useState(false);
  // const { id } = useParams();
  const storage = getStorage();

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

      const res = await axios.delete(`${http}prodTr_delete?id=${id}`, {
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

  // State to keep track of the selected item
  const [selectedItem, setSelectedItem] = useState<MapItem>({
    lat: undefined,
    lng: undefined,
    id: '',
  });

  const handleMapOpen = (item: Item) => {
    if (item.lat !== undefined && item.lng !== undefined) {
      setSelectedItem({
        lat: item.lat,
        lng: item.lng,
        id: item.id,
      });
      setFormVisibleMap(true);
    } else {
      console.log(item.lat);
    }
  };

  if (!dataTr || dataTr.length === 0) {
    return <div />;
  }
  const displayedData = showAll ? dataTr : dataTr.slice(0, 1);

  return (
    <div className={`px-2 sm:px-10 pb-2`}>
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
              className="mb-2 rounded-md text-slate-400 bg-yellow-50"
            >
              <p
                className={`mt-2 mx-2 text-center rounded-sm ${
                  defectPercentForItem(item) > 0
                    ? 'bg-rose-200'
                    : 'bg-yellow-200'
                }`}
              >
                Defect : {defectPercentForItem(item).toFixed(1)}%
              </p>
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
                  onClick={() => handleDeleteClick(item._id, item?.url)}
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
                  item[field as keyof Item] &&
                  item[field as keyof Item] !== 'null' ? (
                    <li key={field} className="text-slate-400 pl-2">
                      {label}{' '}
                      <strong
                        className={`${
                          item[field as keyof Item] === 'Pass'
                            ? 'bg-green-600 text-white rounded-sm px-2'
                            : item[field as keyof Item] === 'NotPass'
                            ? 'bg-rose-600 text-white rounded-sm px-2'
                            : item[field as keyof Item] === 'N/A'
                            ? 'bg-yellow-500 text-white rounded-sm px-2'
                            : 'text-slate-900'
                        }`}
                      >
                        {field === 'url' ? (
                          <figure className="w-full md:w-1/2 md:h-1/2 lg:w-1/4 lg:h-1/4">
                            <img
                              src={item[field as keyof Item] as string}
                              alt="image"
                            />
                          </figure>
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
                        ) : field === 'lat' ? (
                          <button
                            className="bg-grey-light hover:bg-grey text-grey-darkest font-bold p-2 rounded inline-flex items-center"
                            onClick={() => handleMapOpen(item)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-6 h-6"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                              />
                            </svg>
                            <span>Map</span>
                          </button>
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

      {formVisibleMap &&
        selectedItem.lat !== undefined &&
        selectedItem.lng !== undefined && (
          <ModalMap
            lat={selectedItem.lat}
            lng={selectedItem.lng}
            id={selectedItem.id}
            setFormVisibleMap={setFormVisibleMap}
          />
        )}
    </div>
  );
};
export default Detail;
