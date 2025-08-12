import { useEffect } from 'react';

const Redirect = () => {
  const getIdFromLocalStorage = () => {
    const storedData = JSON.parse(localStorage.getItem('offlineData') || '[]');
    return storedData.length > 0 ? storedData[0].id : null;
  };

  useEffect(() => {
    const storedId = getIdFromLocalStorage();
    if (storedId) {
      window.location.href = `https://asset-dynmp.mongodbstitch.com/Location/${storedId}`;
    }
  }, []);

  return null;
};

export default Redirect;
