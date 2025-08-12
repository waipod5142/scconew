import { useEffect, useState } from 'react';
import Navbar from '@/components/navbar/Navbar';
import { useForm, type FieldValues } from 'react-hook-form';
import Loader from '../components/shared/Loader';
import { QRCodeSVG } from 'qrcode.react';

interface LocalStorageDataItem {
  id: string;
}

const RootLayout = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const [localStorageData, setLocalStorageData] = useState<
    LocalStorageDataItem[]
  >([]);

  // Function to retrieve data from local storage and set it in state
  const getDataFromLocalStorage = () => {
    const storedData = JSON.parse(localStorage.getItem('offlineData') || '[]');
    setLocalStorageData(storedData);
  };

  // Call the function to retrieve data on initial load
  useEffect(() => {
    getDataFromLocalStorage();
  }, []);

  const onSubmit = async (formData: FieldValues) => {
    const updatedData = {
      id: formData.id.replace(/[/\s]/g, '-').toUpperCase(),
      // ...formData,
    };

    try {
      saveToLocalStorage(updatedData);
      getDataFromLocalStorage(); // Retrieve and display updated data after saving to local storage
      window.scrollTo(0, document.body.scrollHeight);
    } catch (error) {
      console.log(error);
    }
    reset();
    window.location.href = `/Talk/${formData.id
      .replace(/[/\s]/g, '-')
      .toUpperCase()}`;
  };

  // Function to save a single object as the value for 'offlineData' in local storage
  const saveToLocalStorage = (data: FieldValues) => {
    // Directly set the new data object as the value for 'offlineData'
    localStorage.setItem('offlineData', JSON.stringify([data]));
  };

  return (
    <section className="flex flex-col justify-center items-center w-full">
      <Navbar />
      <div className="flex justify-center my-4 pt-14">
        <QRCodeSVG
          value={`https://scco-niaeq.mongodbstitch.com/`}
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
      </div>
      <div className="text-center relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-900 transform -translate-y-1/2 z-0"></div>
        <h1 className="text-lg bg-white text-slate-900 relative z-10 py-2 px-4 rounded-lg inline">
          เข้าสู่หน้าหลักของแต่ละ Plant
        </h1>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-2 px-2"
      >
        <div className="flex flex-col justify-center items-center py-4 rounded-md bg-purple-100">
          <div className="text-2xl text-slate-900 px-4">Plant ID</div>
          <input
            {...register('id', {
              required: 'Plant ID',
            })}
            type="text"
            placeholder="Plant ID"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.id && (
            <p className="text-red-500">{`${errors.id?.message}`}</p>
          )}
        </div>
        <button
          disabled={isSubmitting}
          type="submit"
          className="bg-green-500 hover:bg-green-700 text-white shadow-xl hover:shadow-2xl rounded-md py-2 disabled:bg-gray-500"
        >
          {isSubmitting && <Loader />}
          กดปุ่ม Submit
        </button>
      </form>
      <div className="my-4">
        <h2 className="text-lg font-bold mb-2">
          App นี้สำหรับ Plant ID <br />
          คลิกในกรอบสีเขียวเพื่อดูข้อมูล
        </h2>
        {localStorageData.map((data, index) => (
          <div
            key={index}
            className="border mx-2 p-2 mb-2 cursor-pointer rounded-md"
            onClick={() =>
              (window.location.href = `/Talk/${localStorageData.map(
                (data) => data.id
              )}`)
            }
          >
            <pre className="border-green-500 border-2 rounded-md">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        ))}
        {localStorageData.length === 0 && (
          <p>
            ไม่มีข้อมูล Plant ID <br /> กรุณากรอก และกดปุ่ม Submit
          </p>
        )}
      </div>

      <button
        disabled={isSubmitting}
        type="submit"
        className="bg-rose-500 hover:bg-rose-700 text-white shadow-xl hover:shadow-2xl rounded py-2 disabled:bg-gray-500 w-24 h-24 mt-96"
        onClick={() => {
          localStorage.removeItem('offlineData');
          window.location.reload();
        }}
      >
        {isSubmitting && <Loader />}
        Clear Plant ID เพื่อเริ่มต้นใหม่
      </button>
    </section>
  );
};

export default RootLayout;
