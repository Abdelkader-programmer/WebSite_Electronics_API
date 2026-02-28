import "./App.css";

// React hook
import { useState } from "react";
import { Routes , Route , Link , useNavigate } from "react-router-dom";

// Animated library
import { motion } from "framer-motion";

// Imgs
import Logo from "./assets/logo.webp";

// Mui Material
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import DehazeIcon from "@mui/icons-material/Dehaze";
import CloseIcon from "@mui/icons-material/Close";
import useMediaQuery from "@mui/material/useMediaQuery";
import GitHubIcon from "@mui/icons-material/GitHub";

// Components
import DateAndTime from './components/DateAndTime';
import MainComponents from './components/MainComponents';
import BasicElectronics from './components/BasicElectronics';
import Peripherals from './components/Peripherals';
import ExampleComponent from './components/ExampleComponent';
import Marquee from './components/Marquee';
import Footer from './components/Footer';


function App() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const isMobile = useMediaQuery("(max-width:767px)");

  const toggleIcon = () => {
    setOpen((prev) => !prev);
  };

  
  return (
    <>
      <nav className="w-full p-2 bg-black/95 fixed top-0 z-20">
        <div className="w-full grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1">
          {/* logo and brand */}
          <div className="w-full grid lg:col-span-1 md:col-span-1">
            <div className="w-full flex justify-between items-center m-auto">
              <div className="flex items-center gap-3 px-2">
                <img src={Logo} alt="webp" className="w-16 h-16" />
                <Typography variant="h5" gutterBottom>
                  <p className="text-white font mt-2">Electronics API</p>
                </Typography>
              </div>
              <div>
                {isMobile && (
                  <IconButton
                    onClick={toggleIcon}
                    aria-label="toggle"
                    size="large"
                    className="hideButton"
                    sx={{ display: isMobile ? "block" : "none" }}
                  >
                    <motion.div
                      key={open}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {open ? (
                        <CloseIcon
                          className="text-white"
                          fontSize="inherit"
                          sx={{ width: "40px", height: "40px" }}
                        />
                      ) : (
                        <DehazeIcon
                          className="text-white"
                          fontSize="inherit"
                          sx={{ width: "40px", height: "40px" }}
                        />
                      )}
                    </motion.div>
                  </IconButton>
                )}
              </div>
            </div>
          </div>
          {/* links */}
          <div className="w-full grid lg:col-span-2 md:col-span-2">
            <div className="w-full px-3">
              <Typography variant="h5" gutterBottom>
                {(isMobile ? open : true) && (
                  <ul
                    style={{ flexDirection: isMobile ? "column" : "row" }}
                    className="w-full text-white font flex justify-between"
                  >
                    <li className=" mt-4">
                      <Link to={'/'}>
                        <button className="cursor-pointer hover:text-gray-200 duration-200">Main</button>
                      </Link>
                    </li>
                    <li className=" mt-4">
                      <select
                        onChange={(e) => e.target.value && navigate(e.target.value)}
                        className="border-2 border-white rounded-lg cursor-pointer hover:text-gray-200 duration-200"
                      >
                        <option className="text-black" value="/">
                          Docs
                        </option>
                        <option className="text-black" value="/peripherals">
                          Peripherals
                        </option>
                        <option
                          className="text-black"
                          value="/electronics"
                        >
                          Basic Electronics
                        </option>
                      </select>
                    </li>
                    <li className=" mt-4">
                      <a
                        href="https://github.com/Abdelkader-programmer/Electronics_Store_API"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-200 duration-200"
                      >
                        GitHub{" "}
                        <GitHubIcon
                          sx={{ width: "40px", height: "40px" }}
                          className=" -mt-2"
                        />
                      </a>
                    </li>
                    <li className=" mt-4">
                      <Link to={'/example'}>
                        <button className="cursor-pointer hover:text-gray-200 duration-200">Example</button>
                      </Link>
                    </li>
                  </ul>
                )}
              </Typography>
            </div>
          </div>
        </div>
      </nav>

      {/* date and time component */}
      <DateAndTime />

      <Routes>
        {/* main components */}
        <Route path="/" element={<MainComponents />} />
        {/* --------------------------------------- */}
        {/* example component */}
        <Route path="/example" element={<ExampleComponent />} />
        {/* --------------------------------------- */}
        {/* basic electronics components */}
        <Route path="/electronics" element={<BasicElectronics />} />
        {/* --------------------------------------- */}
        {/* peripherals components */}
        <Route path="/peripherals" element={<Peripherals />} />
      </Routes>

      {/* marquee component */}
      <Marquee />

      {/* footer component */}
      <Footer />
    </>
  );
};

export default App;
