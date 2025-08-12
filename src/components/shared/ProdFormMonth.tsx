import { useState } from 'react';
import { http } from '@/lib/http';
import { questionsMonth, choices } from '@/lib/dataProd';
import { useForm, type FieldValues } from 'react-hook-form';
import Loader from './Loader';
import axios from 'axios';
import useStorage from '@/hooks/useStorage';
import useGeoLocation from '@/uti/useGeoLocation';
import { db, auth } from '@/firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';

interface FillingProps {
  id?: string;
}

const separationLines: { [key: string]: string } = {
  '1': 'Mixer',
  '6': 'Water Weigher',
  '8': 'Cement Weigher',
  '11': 'Dragline  Scraper',
  '14': 'Skip Hoist & Weigher',
  '15': 'MCC.',
  '17': 'Weigher  Belt  Conveyer & Weigher (WBC)',
  '22': 'Feeding Belt & Incline Belt',
  '25': 'Feeding-Incline Belt',
  '26': 'Distribution Belt & Separator',
  '31': 'Air Compressor',
  '33': 'Silo & Vertical Ladder',
  '38': 'AGG Partition',
  '40': 'Surge & Ground',
  '42': 'Bag filter',
  '43': 'MDB.',
  '46': 'Admix Pump',
  '47': 'S.G',
  '53': 'Admixture การตรวจความถ่วงจำเพาะอยู่ด้านล่าง',
  '55': 'Water Tank',
  '56': 'Waste Concrete Pit (Pond)',
  '58': 'Mobile Office',
  '60': 'PPE',
};

async function addDataToFireStore(object: FieldValues) {
  try {
    // Authenticate anonymously if not already authenticated
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }

    const collectionName = "machinetr";

    const docRef = await addDoc(collection(db, collectionName), object);
    console.log("Document written with ID: ", docRef.id);
    return true;
  } catch (error) {
    console.error("Error adding document ", error);
    return false;
  }
}

export default function Filling({ id = '' }: FillingProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const { startUpload, progress, url } = useStorage();

  const location = useGeoLocation();

  // Initialize data with an empty object
  const [data, setData] = useState<FieldValues>({});

  const onSubmit = async (formData: FieldValues) => {
    // Merge the form data with the existing data
    window.scrollTo(0, 0);
    const updatedData = {
      ...data,
      ...formData,
      id: id,
      type: 'Monthly',
      url: url,
      lat: location.coordinates.lat,
      lng: location.coordinates.lng,
    };
    setData(updatedData);

    try {
      const res = await axios.post(`${http}prodTr_post`, updatedData, {
        headers: {
          'Content-type': 'application/json',
        },
      });

      // Remove file field and prepare data for Firestore
      // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
      const { lat, lng, file, ...dataWithoutFileAndLatLng } = updatedData as any;
      
      // Transform values: Pass -> pass, NotPass -> fail, N/A -> na
      // Transform url to images array, P-suffix and F-suffix keys to arrays
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const transformValues = (obj: any): any => {
        const transformed = { ...obj };
        Object.keys(transformed).forEach(key => {
          // Transform Pass/NotPass/N/A values
          if (transformed[key] === "Pass") {
            transformed[key] = "pass";
          } else if (transformed[key] === "NotPass") {
            transformed[key] = "fail";
          } else if (transformed[key] === "N/A") {
            transformed[key] = "na";
          }
          
          // Handle url key transformation (both string and null values)
          if (key === "url") {
            if (transformed[key]) {
              transformed["images"] = [transformed[key]];
            }
            delete transformed["url"];
          }
          // Transform string values to arrays for specific keys
          else if (typeof transformed[key] === "string") {
            // Transform keys ending with P or F to arrays
            if (key.endsWith("P") || key.endsWith("F")) {
              transformed[key] = [transformed[key]];
            }
          }
        });
        return transformed;
      };

      const dataForFirestore = transformValues({
        ...dataWithoutFileAndLatLng,
        bu: "th",
        period: "Monthly",
        type: "rmxplant",
        latitude: lat,
        longitude: lng,
        timestamp: serverTimestamp(),
        createdAt: serverTimestamp()
      });

      const added = await addDataToFireStore(dataForFirestore);
      
      if (res.status === 200) {
        console.log('Firestore added:', added);
        window.location.reload();
      } else {
        throw new Error('Failed to create a topic');
      }
    } catch (error) {
      console.error('Error:', error);
    }

    reset();
  };

  return (
    <section id="questionsMonth" className="md:px-4 pb-4">
      <div className="text-center relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-900 transform -translate-y-1/2 z-0"></div>
        <h1 className="text-lg bg-white text-slate-900 relative z-10 py-2 px-4 rounded-lg inline">
          Monthly (FM-SCCO-PROD-003 Production)
        </h1>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-2 md:px-4"
      >
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">
            ผู้ตรวจสอบ Inspector
          </div>
          <input
            {...register('inspector', {
              required: 'ผู้ตรวจสอบ Inspector',
            })}
            type="text"
            placeholder="ผู้ตรวจสอบ Inspector"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.inspector && (
            <p className="text-red-500">{`${errors.inspector?.message}`}</p>
          )}
        </div>
        <div className="py-0 w-full">
          {questionsMonth.map((question, index: number) => (
            <div key={index} className="bg-blue-100 py-2 my-2 rounded-md">
              {separationLines[question.id] && (
                <div className="text-center relative">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-900 transform -translate-y-1/2 z-0"></div>
                  <h1 className="text-lg bg-white text-slate-900 relative z-10 py-2 px-4 rounded-lg inline">
                    {separationLines[question.id]}
                  </h1>
                </div>
              )}
              <div className="p-4">
                <div className="text-2xl text-slate-900">
                  {question.id}. {question.question}
                </div>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  วิธีการตรวจสอบ : {question.howto}
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  เกณฑ์การยอมรับ : {question.accept}
                </p>
                <div className="py-2">
                  {choices.map((choice, cIdx) => (
                    <label
                      key={cIdx}
                      className="flex items-center text-2xl px-2"
                    >
                      <div
                        className={`px-4 py-2 text-2xl flex flex-auto gap-4 sm:text-4xl dark:text-gray-300`}
                      >
                        <input
                          className={`focus:ring-offset-orange-800 focus:ring-2 focus:h-10 focus:w-10 h-8 w-8 rounded-full shrink-0`}
                          {...register(question.name, {
                            required:
                              'กรุณาตอบคำถาม Please answer this question',
                          })}
                          type="radio"
                          value={choice.value}
                        />
                        <span
                          className={`px-4 gap-4 text-2xl font-semibold sm:text-3xl dark:text-gray-300 rounded-md text-white ${
                            cIdx === 0
                              ? 'bg-green-500'
                              : cIdx === 1
                              ? 'bg-rose-500'
                              : cIdx === 2
                              ? 'bg-yellow-500'
                              : ''
                          }`}
                        >
                          {/* <span
                          className={`px-4 gap-4 text-2xl font-semibold sm:text-3xl dark:text-gray-300 rounded-md bg-${choice.color}-500`}
                        > */}
                          {choice.text}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
                <input
                  {...register(question.name + 'R')}
                  type="text"
                  placeholder="หมายเหตุในข้อนี้"
                  className="p-2 rounded"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="py-2 rounded-md bg-blue-100 ">
          <div className="text-2xl text-slate-900 px-4">
            61. แนบรูปภาพ Attach Image
          </div>
          <input
            {...register('file')}
            type="file"
            placeholder="url of image"
            className="pl-4 py-2 rounded"
            onChange={(e) => {
              const selectedFile = e.target.files?.[0]; // Access files safely using optional chaining

              if (selectedFile) {
                startUpload(selectedFile); // Trigger upload only if a file is selected
              }
            }}
          />

          {Boolean(progress) && !url && <progress value={progress} max="100" />}
          {errors.file && (
            <p className="text-rose-500">{`${errors.file?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block">
          <p className="text-sm text-left text-slate-400 dark:text-gray-300 p-2 ">
            วิธีการตรวจสอบ : เลือกใช้ Hydrometer ตามช่วงการใช้งาน
            โดยดูช่วงความถ่วงจำเพาะได้จากใบรับรองคุณภาพน้ำยา
            และกรอกค่าที่วัดได้ในแต่ละสัปดาห์ลงในตาราง (มีจุดทศนิยม)
            พร้อมระบุชื่อน้ำยาในช่องรายการที่ต้องตรวจสอบ
          </p>
          <p className="text-sm text-left text-slate-400 dark:text-gray-300 p-2 ">
            เกณฑ์การยอมรับ : อยู่ในช่วงการใช้งานตามใบรับรองคุณภาพน้ำยาระบุไว้
          </p>
          <div className="text-2xl text-slate-900 px-4">47 น้ำยา 1...</div>
          <input
            {...register('admix1')}
            type="text"
            placeholder="47 น้ำยา 1..."
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix1 && (
            <p className="text-red-500">{`${errors.admix1?.message}`}</p>
          )}
          <input
            {...register('admix1R')}
            type="text"
            placeholder="ค่าความถ่วงจำเพาะ"
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix1R && (
            <p className="text-red-500">{`${errors.admix1R?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">48 น้ำยา 2...</div>
          <input
            {...register('admix2')}
            type="text"
            placeholder="48 น้ำยา 2..."
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix2 && (
            <p className="text-red-500">{`${errors.admix2?.message}`}</p>
          )}
          <input
            {...register('admix2R')}
            type="text"
            placeholder="ค่าความถ่วงจำเพาะ"
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix2R && (
            <p className="text-red-500">{`${errors.admix2R?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">49 น้ำยา 3...</div>
          <input
            {...register('admix3')}
            type="text"
            placeholder="49 น้ำยา 3..."
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix3 && (
            <p className="text-red-500">{`${errors.admix3?.message}`}</p>
          )}
          <input
            {...register('admix3R')}
            type="text"
            placeholder="ค่าความถ่วงจำเพาะ"
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix3R && (
            <p className="text-red-500">{`${errors.admix3R?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">50 น้ำยา 4...</div>
          <input
            {...register('admix4')}
            type="text"
            placeholder="50 น้ำยา 4..."
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix4 && (
            <p className="text-red-500">{`${errors.admix4?.message}`}</p>
          )}
          <input
            {...register('admix4R')}
            type="text"
            placeholder="ค่าความถ่วงจำเพาะ"
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix4R && (
            <p className="text-red-500">{`${errors.admix4R?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">51 น้ำยา 5...</div>
          <input
            {...register('admix5')}
            type="text"
            placeholder="51 น้ำยา 5..."
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix5 && (
            <p className="text-red-500">{`${errors.admix5?.message}`}</p>
          )}
          <input
            {...register('admix5R')}
            type="text"
            placeholder="ค่าความถ่วงจำเพาะ"
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix5R && (
            <p className="text-red-500">{`${errors.admix5R?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">52 น้ำยา 6...</div>
          <input
            {...register('admix6')}
            type="text"
            placeholder="52 น้ำยา 6..."
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix6 && (
            <p className="text-red-500">{`${errors.admix6?.message}`}</p>
          )}
          <input
            {...register('admix6R')}
            type="text"
            placeholder="ค่าความถ่วงจำเพาะ"
            className="mx-4 px-4 py-2 my-1 rounded"
          />
          {errors.admix6R && (
            <p className="text-red-500">{`${errors.admix6R?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-blue-100 inline-block ">
          <div className="text-2xl text-slate-900 px-4">หมายเหตุ Remark</div>
          <input
            {...register('remark')}
            type="text"
            placeholder="หมายเหตุ Remark"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.remark && (
            <p className="text-red-500">{`${errors.remark?.message}`}</p>
          )}
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="bg-blue-500 text-white shadow-xl hover:shadow-2xl rounded-full py-2 disabled:bg-gray-500 w-auto"
        >
          {isSubmitting && <Loader />}
          กดปุ่ม Submit
        </button>
      </form>
    </section>
  );
}
