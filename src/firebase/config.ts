import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  //scco5143@gmail.com
  // apiKey: "AIzaSyDu8ujGTbuQvEgEmPxQMlKNBP9SgGGkzu0",
  // authDomain: "asset-634e8.firebaseapp.com",
  // projectId: "asset-634e8",
  // storageBucket: "asset-634e8.appspot.com",
  // messagingSenderId: "414159575667",
  // appId: "1:414159575667:web:c389fe63eefa5bbfbfa806"

  //scco5144@gmail.com
  // apiKey: "AIzaSyCdZZweEfBFkLU0ICAfHauJynow082SlP0",
  // authDomain: "sccoasset.firebaseapp.com",
  // projectId: "sccoasset",
  // storageBucket: "sccoasset.appspot.com",
  // messagingSenderId: "681667003845",
  // appId: "1:681667003845:web:ab18c89f9f4e0f40ba77ac"

  //cmic5142@gmail.com
  //  apiKey: "AIzaSyAyw4D3gpFweoPQmfvlwxracb3eGPdWQbM",
  //  authDomain: "asset-e12ba.firebaseapp.com",
  //  projectId: "asset-e12ba",
  //  storageBucket: "asset-e12ba.appspot.com",
  //  messagingSenderId: "350106840602",
  //  appId: "1:350106840602:web:8d85a731449170b723eba3"


  apiKey: "AIzaSyDOi9vLxu7CeOtoT1Q-Z5Hq3m4ajmfXYL0",
  authDomain: "sccc-inseesafety-prod.firebaseapp.com",
  projectId: "sccc-inseesafety-prod",
  storageBucket: "sccc-inseesafety-prod.firebasestorage.app",
  messagingSenderId: "874085997493",
  appId: "1:874085997493:web:280caa4e438035005097fc",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Storage and get a reference to the service
const storage = getStorage(app);

// Initialize Firestore and get a reference to the service
const db = getFirestore(app);

// Initialize Auth and get a reference to the service
const auth = getAuth(app);

export { storage, db, auth };
