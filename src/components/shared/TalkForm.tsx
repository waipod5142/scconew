import { useState } from 'react';
import { http } from '@/lib/http';
import { questions, choices } from '@/lib/dataTalk';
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
      url: url,
      lat: location.coordinates.lat,
      lng: location.coordinates.lng,
    };
    setData(updatedData);

    try {
      const res = await axios.post(`${http}talkTr_post`, updatedData, {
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
        activity: "SafetyTalk",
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
    <section id="questions" className="md:px-4 pb-4">
      <div className="text-center relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-900 transform -translate-y-1/2 z-0"></div>
        <h1 className="text-lg bg-white text-slate-900 relative z-10 py-2 px-4 rounded-lg inline">
          Safety Talk
        </h1>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-2 md:px-4"
      >
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">1. ผู้พูด Speaker</div>
          <input
            {...register('inspector', {
              required: 'ผู้พูด Speaker',
            })}
            type="text"
            placeholder="ผู้พูด Speaker"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.inspector && (
            <p className="text-red-500">{`${errors.inspector?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">
            2. เรื่องที่คุยเกี่ยวกับ Subject?
          </div>
          <input
            {...register('subject', {
              required: 'Safety Talk Subject',
            })}
            type="text"
            placeholder="Safety Talk Subject"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.subject && (
            <p className="text-red-500">{`${errors.subject?.message}`}</p>
          )}
        </div>
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
          <div className="text-2xl text-slate-900 px-4">
            3. จำนวนผู้เข้าฟัง Participation
          </div>
          <input
            {...register('participant', {
              required: 'จำนวนผู้เข้าฟัง Participation ?',
            })}
            type="text"
            placeholder="จำนวนผู้เข้าฟัง Participation ?"
            className="mx-4 px-4 py-2 rounded"
          />
          {errors.participant && (
            <p className="text-red-500">{`${errors.participant?.message}`}</p>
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
                              ? 'bg-lime-500'
                              : cIdx === 2
                              ? 'bg-yellow-500'
                              : cIdx === 3
                              ? 'bg-orange-500'
                              : cIdx === 4
                              ? 'bg-rose-500'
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

        <div className="py-2 rounded-md bg-purple-100 w-full">
          <div className="text-2xl text-slate-900 px-4">
            5. แนบรูปภาพ Attach Image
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
        <div className="py-4 rounded-md bg-purple-100 inline-block w-full">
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
          className="bg-purple-500 text-white shadow-xl hover:shadow-2xl rounded-full py-2 disabled:bg-gray-500 w-auto"
        >
          {isSubmitting && <Loader />}
          กดปุ่ม Submit
        </button>
      </form>
    </section>
  );
}
