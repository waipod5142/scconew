import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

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

  //sccc5143@gmail.com
  //pwd: 5143sccc
  apiKey: 'AIzaSyByR6vpXZs1A01EW2L1y03xJtFtRtCH5mc',
  authDomain: 'scco-4302c.firebaseapp.com',
  projectId: 'scco-4302c',
  storageBucket: 'scco-4302c.appspot.com',
  messagingSenderId: '207080654790',
  appId: '1:207080654790:web:fa49504530cd97f98654c7',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Storage and get a reference to the service
const storage = getStorage(app);

export { storage };
