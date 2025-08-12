import { useState } from 'react';
import { http } from '@/lib/http';
import {
  questions,
  questionsAlcohol,
  choices,
  choices2,
} from '@/lib/dataVisitor';
import { useForm, type FieldValues } from 'react-hook-form';
import Loader from './Loader';
import axios from 'axios';
import { db, auth } from '@/firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';

interface FillingProps {
  id?: string;
}

async function addDataToFireStore(object: FieldValues) {
  try {
    // Authenticate anonymously if not already authenticated
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }

    const collectionName = "activitytr";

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

  // Initialize data with an empty object
  const [data, setData] = useState<FieldValues>({});

  const onSubmit = async (formData: FieldValues) => {
    // Merge the form data with the existing data
    window.scrollTo(0, 0);
    const updatedData = {
      ...data,
      ...formData,
      id: id,
    };
    setData(updatedData);

    try {
      const res = await axios.post(`${http}inTr_post`, updatedData, {
        headers: {
          'Content-type': 'application/json',
        },
      });

      // Prepare data for Firestore (no lat/lng or file to handle)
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
        ...updatedData,
        bu: "th",
        activity: "VisitorEntry",
        type: "rmxplant",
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
    <section id="questions" className="md:px-4 pb-4">
      <div className="text-center relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-900 transform -translate-y-1/2 z-0"></div>
        <h1 className="text-lg bg-white text-slate-900 relative z-10 py-2 px-4 rounded-lg inline">
          Visitor Entry
        </h1>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-2 md:px-4"
      >
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">
            1. ชื่อ และ นามสกุล Name Surname
          </div>
          <input
            {...register('name', {
              required: 'ชื่อ และ นามสกุล Name Surname',
            })}
            type="text"
            placeholder="ชื่อ และ นามสกุล Name Surname"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.name && (
            <p className="text-red-500">{`${errors.name?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">2. เบอร์โทร Tel</div>
          <input
            {...register('tel', {
              required: 'เบอร์โทร Tel',
            })}
            type="text"
            placeholder="เบอร์โทร Tel"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.tel && (
            <p className="text-red-500">{`${errors.tel?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">3. แผนก Department</div>
          <input
            {...register('department', {
              required: 'แผนก Department',
            })}
            type="text"
            placeholder="แผนก Department"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.department && (
            <p className="text-red-500">{`${errors.department?.message}`}</p>
          )}
        </div>
        <div className="py-0 w-full">
          {questions.map((question, index: number) => (
            <div key={index} className="bg-purple-100 py-2 my-2 rounded-md">
              <div className="p-4">
                <div className="text-2xl text-slate-900">
                  {question.id}. {question.question}
                </div>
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
              </div>
            </div>
          ))}
        </div>
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">
            5. มาติดต่อใคร Contact Person
          </div>
          <input
            {...register('contact', {
              required: 'มาติดต่อใคร Contact Person',
            })}
            type="text"
            placeholder="มาติดต่อใคร Contact Person"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.contact && (
            <p className="text-red-500">{`${errors.contact?.message}`}</p>
          )}
        </div>
        <div className="py-0 w-full">
          {questionsAlcohol.map((question, index: number) => (
            <div key={index} className="bg-purple-100 py-2 my-2 rounded-md">
              <div className="p-4">
                <div className="text-2xl text-slate-900">
                  {question.id}. {question.question}
                </div>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.1 ผู้มาติดต่อที่เดินทางมาโดยรถยนต์ ให้จอดรอในจุดปลอดภัย ณ
                  จุดที่แต่ละหน่วยผลิต กำหนด
                  เพื่อรอเจ้าหน้าที่หน่วยผลิตหรือพนักงานของ บ. นครหลวงคอนกรีต
                  ออกมาต้อนรับและให้คำแนะนา เรื่องเส้นทางจราจรและสถานที่จอดรถ
                  ไม่อนุญาตให้ขับเข้า
                  ไปหรือเดินเข้าไปภายในหน่วยผลิตโดยที่ยังไม่มีเจ้าหน้าที่มารับ
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.2
                  ผู้มาติดต่อที่ไม่ได้นำรถยนต์มาให้ยืนรอบริเวณด้านหน้าหน่วยผลิต
                  ณ จุดที่แต่ละ หน่วยผลิตกำหนด
                  เพื่อรอเจ้าหน้าที่หน่วยผลิตหรือพนักงานของ บ. นครหลวงคอนกรีต
                  ออกมาต้อนรับและให้คำแนะนำ เรื่องเส้นทางเดิน
                  ไม่อนุญาตให้เดินเข้าไปภายใน
                  หน่วยผลิตโดยที่ยังไม่มีเจ้าหน้าที่มารับ
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.3 อุปกรณ์ป้องกันส่วนบุคคล (PPE)
                  ที่ต้องสวมใส่ก่อนการเข้าหน่วยผลิต คอนกรีตที่กำหนด คือ
                  หมวกนิรภัย เสื้อสะท้อนแสง รองเท้านิรภัย
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.4 รับทราบจุดรวมพล, พื้นที่สูบบุหรี่, ห้องน้ำ
                  และพื้นที่ล้างทำความสะอาดของแต่ละหน่วยผลิต
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.5 กรณีเกิดเหตุฉุกเฉิน ให้ไปที่จุดรวมพลโดยเร็วที่สุด ห้ามวิ่ง
                  และให้เจ้าหน้าที่หน่วยผลิต ตรวจเช็คจำนวนคน, การบาดเจ็บ
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.6 รับทราบพื้นที่เสี่ยงห้ามเข้าตามจุดต่างๆ (เช่น
                  จุดทำงานของรถตัก, รถโม่, ใต้สายพาน)
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.7
                  หากจำเป็นต้องเข้าพื้นที่เสี่ยงต้องได้รับอนุญาตจากเจ้าหน้าที่หน่วยผลิตก่อน
                </p>
                <p className="text-sm text-left text-slate-400 dark:text-gray-300">
                  6.8
                  หากมีข้อสงสัยเกี่ยวกับพื้นที่เสี่ยงให้สอบถามเจ้าหน้าที่หน่วยผลิต
                  และ ไปจุดต่างๆใน
                  หน่วยผลิตโดยมีเจ้าหน้าที่หน่วยผลิตเป็นผู้นำพาเท่านั้น
                </p>
                <div className="py-2">
                  {choices2.map((choice, cIdx) => (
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
              </div>
            </div>
          ))}
        </div>
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">7. หมายเหตุ Remark</div>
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
          className="bg-purple-500 text-white shadow-xl hover:shadow-2xl rounded-full py-2 disabled:bg-gray-500 w-auto"
        >
          {isSubmitting && <Loader />}
          กดปุ่ม Submit
        </button>
      </form>
    </section>
  );
}
