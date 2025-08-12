import { useState } from 'react';
import { http } from '@/lib/http';
import { useForm, type FieldValues } from 'react-hook-form';
import Loader from './Loader';
import axios from 'axios';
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
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm();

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
      lat: location.coordinates.lat,
      lng: location.coordinates.lng,
    };
    setData(updatedData);

    try {
      const res = await axios.post(`${http}safetyStatTr_post`, updatedData, {
        headers: {
          'Content-type': 'application/json',
        },
      });

      // Remove file field and prepare data for Firestore
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { lat, lng, ...dataWithoutLatLng } = updatedData as any;
      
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
        ...dataWithoutLatLng,
        bu: "th",
        activity: "SafetyStat",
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
          Safety Stat
        </h1>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-2 md:px-4 pt-4"
      >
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
