import { useState } from 'react';
import NavLinks from './NavLinks';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="shadow-md w-full fixed top-0 left-0 z-20">
      <div className="md:flex items-center justify-between bg-white py-3 md:py-0 px-3 md:px-8">
        {/* logo section */}
        <div className="font-bold sm:text-3xl flex items-center gap-1 md:h-4">
          <img
            src="/assets/images/logo.svg"
            alt="logo"
            className="pl-2 block h-1/2 md:h-4 w-1/4 md:w-auto object-cover bg-no-repeat cursor-pointer"
            height={30}
            width={30}
            onClick={() => (window.location.href = `/`)}
          />

          <span className="text-md md:text-lg mx-2">Siam City Concrete</span>
        </div>
        {/* Menu icon */}
        <div
          onClick={() => setOpen(!open)}
          className="absolute right-8 top-6 cursor-pointer md:hidden w-2 h-2"
        >
          {open ? (
            <div className="text-2xl text-slate-500 font-bold mt-[-12px] ml-[10px] transition-all duration-500 ease-in-out">
              X
            </div>
          ) : (
            <div className="flex flex-col space-y-1 mt-[-8px] transition-all duration-500 ease-in-out">
              <div className="w-7 h-1 rounded-md bg-slate-500"></div>
              <div className="w-7 h-1 rounded-md bg-slate-500"></div>
              <div className="w-7 h-1 rounded-md bg-slate-500"></div>
            </div>
          )}
        </div>
        {/* linke items */}
        <ul
          className={`md:flex md:items-center md:pb-0 pb-8 absolute md:static bg-slate-50 md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${
            open ? 'top-12' : 'top-[-690px]'
          }`}
        >
          <NavLinks open={open} setOpen={setOpen} />
          {/* {Links.map((link, idx) => (
            <li
              key={idx}
              className="md:ml-8 md:my-0 my-7 font-semibold md:font-bold lg:text-sm"
            >
              <a
                href={link.link}
                className="text-gray-800 hover:text-blue-400 duration-500"
              >
                {link.name}
              </a>
            </li>
          ))} */}
          {/* <button className="btn bg-blue-600 text-white md:ml-8 font-semibold px-3 py-1 rounded duration-500 md:static">
            Get Started
          </button> */}
        </ul>
        {/* button */}
      </div>
    </div>
  );
};

export default Navbar;
