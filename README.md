# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.





// import { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import logo from "../../assets/Images/Vector (3).svg";
// import logo2 from "../../assets/Images/Vector (4).svg";
// import { motion } from "framer-motion";
// import MobileNavbar from "./MobileNavbar";
// import { IoLink } from "react-icons/io5";
// import { FaBook, FaCreditCard } from "react-icons/fa";
// import { MdKeyboardArrowDown } from "react-icons/md";

// const menuItems = [
//   {
//     label: "Guestbook",
//     desc: "Let me know you were here",
//     img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80",
//     link: "/guestbook",
//   },
//   {
//     label: "Bucket List",
//     desc: "Things to do at least once in my life",
//     img: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=600&q=80",
//     link: "/bucket-list",
//   },
// ];

// const listItems = [
//   {
//     icon: <IoLink />,
//     label: "Links",
//     desc: "All my links are here",
//     link: "/links",
//   },
//   {
//     icon: <FaBook />,
//     label: "Uses",
//     desc: "A peek into my digital...",
//     link: "/uses",
//   },
//   {
//     icon: <FaCreditCard />,
//     label: "Attribution",
//     desc: "Journey to create this site",
//     link: "/attribution",
//   },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [active, setActive] = useState("Home");
//   const closeTimer = useRef(null);
//   const [isPinned, setIsPinned] = useState(false);
//   const [showGreeting, setShowGreeting] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowGreeting(false);
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);

//   const getGreeting = () => {
//     const hour = new Date().getHours();

//     if (hour < 12) return "Good Morning ☀️";
//     if (hour < 17) return "Good Afternoon 🌤️";
//     if (hour < 21) return "Good Evening 🌇";
//     return "Good Night 🌌";
//   };

//   const handleMouseEnter = () => {
//     if (closeTimer.current) clearTimeout(closeTimer.current);
//     if (!isPinned) setOpen(true);
//   };

//   const handleMouseLeave = () => {
//     if (!isPinned) {
//       closeTimer.current = setTimeout(() => setOpen(false), 150);
//     }
//   };

//   return (
//     <section className="sticky top-0 z-50">
//       <div className="container">
//         <MobileNavbar />

//         <div className="h-18 hidden md:block text-white relative">
//           {/* LEFT LOGO */}
//           <div className="absolute top-5 z-50">
//             <Link to="/">
//               <img src={logo} alt="logo" />
//             </Link>
//           </div>

//           {/* RIGHT LOGO */}
//           <div className="absolute top-5 right-0 z-50">
//             <Link to="/contact">
//               <img src={logo2} alt="icon" />
//             </Link>
//           </div>

//           {/* CENTER NAVBAR */}
//           <motion.div
//             onMouseLeave={handleMouseLeave}
//             initial={{ opacity: 0, y: -40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.4 }}
//             className="fixed top-0 left-1/2 mt-2 -translate-x-1/2 z-[200]"
//           >
//             <motion.div
//               initial={{ width: "150px" }}
//               animate={{
//                 width: showGreeting
//                   ? "300px"
//                   : open
//                   ? "700px"
//                   : "420px",
//               }}
//               transition={{ duration: 0.28 }}
//               className="bg-[rgba(38,38,38,0.92)] backdrop-blur-2xl border border-white/10 rounded-[22px] overflow-hidden"
//             >
//               {/* TOP MENU */}
//               <div className="flex justify-center relative">
//                 <div className="flex items-center gap-1 px-3 py-[3px] min-h-[42px]">
//                   {/* GREETING */}
//                   <motion.span
//                     animate={{
//                       opacity: showGreeting ? 1 : 0,
//                       y: showGreeting ? 0 : -10,
//                     }}
//                     transition={{ duration: 0.2 }}
//                     className="absolute text-white text-[15px]"
//                   >
//                     {getGreeting()}
//                   </motion.span>

//                   {/* NAV LINKS */}
//                   <motion.nav
//                     animate={{
//                       opacity: showGreeting ? 0 : 1,
//                       y: showGreeting ? 10 : 0,
//                     }}
//                     transition={{ duration: 0.2 }}
//                     className="flex items-center gap-1"
//                   >
//                     {[
//                       { name: "Home", path: "/" },
//                       { name: "About", path: "/about" },
//                       { name: "Work", path: "/work" },
//                       { name: "Blog", path: "/blog" },
//                     ].map((item) => (
//                       <Link
//                         key={item.name}
//                         to={item.path}
//                         onClick={() => setActive(item.name)}
//                         onMouseEnter={() => {
//                           if (!isPinned) setOpen(false);
//                         }}
//                         className="relative px-[14px] py-[6px] rounded-full transition-all duration-150 text-white/70 hover:text-white hover:bg-white/10"
//                       >
//                         {active === item.name && (
//                           <motion.div
//                             layoutId="active-pill"
//                             className="absolute inset-0 bg-white/15 rounded-full"
//                             transition={{
//                               type: "tween",
//                               ease: "linear",
//                               duration: 0.14,
//                             }}
//                           />
//                         )}

//                         <span
//                           className={`relative z-10 ${
//                             active === item.name
//                               ? "text-white"
//                               : "text-gray-400"
//                           }`}
//                         >
//                           {item.name}
//                         </span>
//                       </Link>
//                     ))}

//                     {/* MORE BTN */}
//                     <button
//                       onMouseEnter={handleMouseEnter}
//                       onClick={() => {
//                         setIsPinned((prev) => !prev);
//                         setOpen((prev) => !prev);
//                       }}
//                       className="flex items-center px-[14px] py-[6px] rounded-full text-white/70 hover:text-white transition-all duration-150"
//                     >
//                       More
//                       <MdKeyboardArrowDown
//                         className={`text-xl transition-all duration-150 ${
//                           open ? "rotate-180" : ""
//                         }`}
//                       />
//                     </button>
//                   </motion.nav>
//                 </div>
//               </div>

//               {/* DROPDOWN */}
//               <div
//                 onMouseEnter={() => setOpen(true)}
//                 onMouseLeave={() => !isPinned && setOpen(false)}
//                 className={`transition-all duration-300 overflow-hidden ${
//                   open
//                     ? "max-h-[500px] opacity-100 px-6 py-4"
//                     : "max-h-0 opacity-0 px-6 py-0"
//                 }`}
//               >
//                 <div className="grid grid-cols-3 gap-4">
//                   {/* IMAGE CARDS */}
//                   {menuItems.map((item) => (
//                     <Link
//                       key={item.label}
//                       to={item.link}
//                       className="relative h-[200px] rounded-xl overflow-hidden group"
//                     >
//                       <img
//                         src={item.img}
//                         className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-all duration-300"
//                       />

//                       <div className="absolute bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent w-full">
//                         <h3 className="font-semibold">{item.label}</h3>
//                         <p className="text-xs text-white/70">
//                           {item.desc}
//                         </p>
//                       </div>
//                     </Link>
//                   ))}

//                   {/* RIGHT LINKS */}
//                   <div className="flex flex-col gap-3 justify-center">
//                     {listItems.map((item) => (
//                       <Link
//                         key={item.label}
//                         to={item.link}
//                         className="flex items-center gap-3 p-3 rounded-xl bg-white/7 hover:bg-white/12 transition-all duration-200"
//                       >
//                         <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
//                           {item.icon}
//                         </div>

//                         <div>
//                           <h4 className="text-sm font-semibold">
//                             {item.label}
//                           </h4>
//                           <p className="text-xs text-white/50">
//                             {item.desc}
//                           </p>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }





















import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { IoLink } from "react-icons/io5";
import { FaBook, FaCreditCard } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";

import logo from "../../assets/Images/Vector (3).svg";
import logo2 from "../../assets/Images/Vector (4).svg";
import MobileNavbar from "./MobileNavbar";

const menuItems = [
  {
    label: "Guestbook",
    desc: "Let me know you were here",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80",
    link: "/guestbook",
  },
  {
    label: "Bucket List",
    desc: "Things to do at least once in my life",
    img: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=600&q=80",
    link: "/bucket-list",
  },
];

const listItems = [
  {
    icon: <IoLink />,
    label: "Links",
    desc: "All my links are here",
    link: "/links",
  },
  {
    icon: <FaBook />,
    label: "Uses",
    desc: "A peek into my digital...",
    link: "/uses",
  },
  {
    icon: <FaCreditCard />,
    label: "Attribution",
    desc: "Journey to create this site",
    link: "/attribution",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [isPinned, setIsPinned] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);

  const closeTimer = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGreeting(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  /* ACTIVE PAGE AUTO DETECT */
  useEffect(() => {
    const path = location.pathname;

    if (path === "/") setActive("Home");
    else if (path === "/about") setActive("About");
    else if (path === "/work") setActive("Work");
    else if (path === "/blog") setActive("Blog");
  }, [location.pathname]);

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";
    if (hour < 17) return "Good Afternoon 🌤️";
    if (hour < 21) return "Good Evening 🌇";
    return "Good Night 🌌";
  };

  const handleMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!isPinned) setOpen(true);
  };

  const handleMouseLeave = () => {
    if (!isPinned) {
      closeTimer.current = setTimeout(() => {
        setOpen(false);
      }, 150);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Work", path: "/work" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <section className="sticky top-0 z-50">
      <div className="container">
        <MobileNavbar />

        <div className="hidden md:block h-18 text-white relative">
          {/* LEFT LOGO */}
          <div className="absolute top-5 left-0 z-50">
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>

          {/* RIGHT ICON */}
          <div className="absolute top-5 right-0 z-50">
            <Link to="/contact">
              <img src={logo2} alt="icon" />
            </Link>
          </div>

          {/* CENTER NAVBAR */}
          <motion.div
            initial={{ opacity: 0, y: -35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            onMouseLeave={handleMouseLeave}
            className="fixed top-0 left-1/2 -translate-x-1/2 mt-2 z-[200]"
          >
            <motion.div
              initial={{ width: "150px" }}
              animate={{
                width: showGreeting
                  ? "150px"
                  : open
                  ? "700px"
                  : "420px",
              }}
              transition={{ duration: 0.28 }}
              className="bg-[rgba(38,38,38,0.92)] backdrop-blur-2xl border border-white/10 rounded-[22px] overflow-hidden"
            >
              {/* TOP BAR */}
              <div className="flex justify-center relative">
                <div className="flex items-center gap-1 px-3 py-[3px] min-h-[42px]">
                  {/* GREETING */}
                  <motion.span
                    animate={{
                      opacity: showGreeting ? 1 : 0,
                      y: showGreeting ? 0 : -10,
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute text-white text-[15px]"
                  >
                    {getGreeting()}
                  </motion.span>

                  {/* NAV LINKS */}
                  <motion.nav
                    animate={{
                      opacity: showGreeting ? 0 : 1,
                      y: showGreeting ? 10 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1"
                  >
                    {navLinks.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => {
                          setActive(item.name);
                          navigate(item.path);
                        }}
                        onMouseEnter={() => {
                          if (!isPinned) setOpen(false);
                        }}
                        className="relative px-[14px] py-[6px] rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all duration-150"
                      >
                        {active === item.name && (
                          <motion.div
                            layoutId="active-pill"
                            className="absolute inset-0 bg-white/15 rounded-full"
                            transition={{
                              type: "tween",
                              ease: "linear",
                              duration: 0.14,
                            }}
                          />
                        )}

                        <span
                          className={`relative z-10 ${
                            active === item.name
                              ? "text-white"
                              : "text-gray-400"
                          }`}
                        >
                          {item.name}
                        </span>
                      </button>
                    ))}

                    {/* MORE BTN */}
                    <button
                      onMouseEnter={handleMouseEnter}
                      onClick={() => {
                        setIsPinned((prev) => !prev);
                        setOpen((prev) => !prev);
                      }}
                      className="flex items-center px-[14px] py-[6px] rounded-full text-white/70 hover:text-white transition-all duration-150"
                    >
                      More
                      <MdKeyboardArrowDown
                        className={`text-xl transition-all duration-150 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </motion.nav>
                </div>
              </div>

              {/* DROPDOWN */}
              <div
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => !isPinned && setOpen(false)}
                className={`overflow-hidden transition-all duration-300 ${
                  open
                    ? "max-h-[500px] opacity-100 px-6 py-4"
                    : "max-h-0 opacity-0 px-6 py-0"
                }`}
              >
                <div className="grid grid-cols-3 gap-4">
                  {/* IMAGE CARDS */}
                  {menuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.link}
                      className="relative h-[200px] rounded-xl overflow-hidden group"
                    >
                      <img
                        src={item.img}
                        alt={item.label}
                        className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-all duration-300"
                      />

                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                        <h3 className="font-semibold">{item.label}</h3>
                        <p className="text-xs text-white/70">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  ))}

                  {/* RIGHT LIST */}
                  <div className="flex flex-col gap-3 justify-center">
                    {listItems.map((item) => (
                      <Link
                        key={item.label}
                        to={item.link}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/7 hover:bg-white/12 transition-all duration-200"
                      >
                        <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                          {item.icon}
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold">
                            {item.label}
                          </h4>
                          <p className="text-xs text-white/50">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}























 <div className="inline-block  group">
  <div className="relative rounded-[8px] p-[1.5px] overflow-visible">

    {/* FULL BORDER WRAPPER */}
    <div className="absolute inset-0 rounded-[8px] overflow-hidden pointer-events-none">

      {/* BIGGER ROTATING GRADIENT */}
      <span className="absolute -inset-[320%] opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-[spin_7s_linear_infinite] bg-[conic-gradient(#3A1C71,#DF7A78,#DF7A78,#3A1C71)]"></span>

    </div>

    {/* INNER CONTENT */}
    <div
      className={`relative z-10 flex items-center gap-2 px-2 py-1.5 rounded-[7px] bg-[#0b0f19] text-[10.59px] sm:text-[12px] text-white transition-all duration-700 ease-out
      ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
    >
      {/* LEFT TAG */}
      <div className="bg-[#df7a78] rounded-md px-1 py-1 flex items-center gap-1 text-[12px]">
        <img src={emoji} alt="emoji" />
        <span>Upcoming</span>
      </div>

      {/* TEXT */}
      <span className="text-[#c58962] font-bold whitespace-nowrap">
        Nextnode is launching soon!
      </span>
    </div>

  </div>
</div>

