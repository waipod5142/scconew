import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { links } from './Mylinks';

interface NavLinksProps {
  open?: boolean; // Assuming open is a prop, make it optional or required based on your logic
  setOpen?: ((open: boolean) => void) | undefined;
}

const NavLinks: React.FC<NavLinksProps> = ({ open, setOpen }) => {
  const [heading, setHeading] = useState('');
  // const [subHeading, setSubHeading] = useState('');
  const { id } = useParams();

  return (
    <>
      {links.map((link) => (
        <div key={link.name}>
          <div className="px-3 text-left md:cursor-pointer group">
            <h1
              className="py-3 flex justify-between items-center md:pr-0 pr-5 group"
              onClick={() => {
                heading !== link.name ? setHeading(link.name) : setHeading('');
                localStorage.setItem(
                  'offlineData',
                  JSON.stringify([{ id: id }])
                );

                // setSubHeading('');
              }}
            >
              {link.name}
              {/* <span className="text-xl md:hidden inline">
                <ion-icon
                  name={`${
                    heading === link.name ? 'chevron-up' : 'chevron-down'
                  }`}
                ></ion-icon>
              </span>
              <span className="text-xl md:mt-1 md:ml-2  md:block hidden group-hover:rotate-180 group-hover:-mt-2">
                <ion-icon name="chevron-down"></ion-icon>
              </span> */}
            </h1>
            {link.submenu && (
              <div>
                <div className="absolute top-12 hidden group-hover:md:block hover:md:block">
                  <div className="py-2">
                    <div
                      className="w-4 h-4 left-3 absolute 
                    mt-[-0.5rem] bg-white rotate-45"
                    ></div>
                  </div>
                  <div className="bg-white p-3 grid grid-cols-1 gap-4">
                    {link.sublinks.map((mysublinks) => (
                      <div key={mysublinks.head}>
                        <li
                          className="text-lg text-blue-500 font-semibold my-2.5"
                          onClick={() => {
                            if (setOpen) {
                              setOpen(!open);
                            }
                          }}
                        >
                          <Link
                            to={mysublinks.link}
                            className="hover:text-primary"
                          >
                            {mysublinks.head}
                          </Link>
                        </li>
                        {/* {mysublinks.sublink.map((slink) => (
                          <li className="text-sm text-gray-600 my-2.5">
                            <Link
                              to={slink.link}
                              className="hover:text-primary"
                            >
                              {slink.name}
                            </Link>
                          </li>
                        ))} */}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Mobile menus */}
          <div
            className={`
            ${heading === link.name ? 'md:hidden' : 'hidden'}
          `}
          >
            {/* sublinks */}
            {link.sublinks.map((slinks) => (
              <div key={slinks.head}>
                <div>
                  {/* <h1
                    onClick={() =>
                      subHeading !== slinks.head
                        ? setSubHeading(slinks.head)
                        : setSubHeading('')
                    }
                    className="py-4 pl-7 font-semibold md:pr-0 pr-5 flex justify-between items-center"
                  >
                    {slinks.head}
                  </h1> */}

                  <li
                    className="py-4 pl-7 text-blue-500 font-semibold md:pr-0 pr-5 flex justify-between items-center"
                    onClick={() => {
                      if (setOpen) {
                        setOpen(!open);
                      }
                    }}
                  >
                    <Link to={slinks.link} className="hover:text-primary">
                      {slinks.head}
                    </Link>
                  </li>

                  {/* <div
                    className={`${
                      subHeading === slinks.Head ? 'md:hidden' : 'hidden'
                    }`}
                  >
                    {slinks.sublink.map((slink) => (
                      <li
                        className="py-3 pl-14"
                        onClick={() => {
                          if (setOpen) {
                            setOpen(!open);
                          }
                        }}
                      >
                        <Link to={slink.link}>{slink.name}</Link>
                      </li>
                    ))}
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default NavLinks;
