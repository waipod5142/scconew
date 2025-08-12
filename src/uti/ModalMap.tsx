import Map from '@/uti/Map';

interface ModalMapFormProps {
  id: string; // Update the prop type
  lat: number; // Update the prop type
  lng: number; // Update the prop type
  setFormVisibleMap: (visible: boolean) => void;
}

const Modal: React.FC<ModalMapFormProps> = ({
  id,
  lat,
  lng,
  setFormVisibleMap,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    const modalOverlayClasses =
      'fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-opacity-75 z-50 bg-black';

    const clickedElement = e.target as HTMLElement;

    if (clickedElement.classList) {
      const modalClassesArray = modalOverlayClasses.split(' ');

      const isClickOutsideModal = modalClassesArray.every((className) =>
        clickedElement.classList.contains(className)
      );

      if (isClickOutsideModal) {
        setFormVisibleMap(false);
      }
    }
  };

  return (
    <div
      className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-opacity-75 z-50 bg-black"
      onClick={handleClick}
    >
      <div className="w-4/5 md:w-3/5 lg-w-2/5 h-[80vh] md:h-[80vh] lg:h-[80vh] p-6 bg-white rounded-lg shadow-md transform -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2">
        <Map id={id} lat={lat} lng={lng} />
        <button
          onClick={() => setFormVisibleMap(false)}
          className="absolute top-2 right-2 text-gray-500 hover-text-gray-700 focus-outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Modal;
