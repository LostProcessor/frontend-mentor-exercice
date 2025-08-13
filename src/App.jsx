import { useState, useEffect } from 'react';
import './App.css';
import weirdLogo from './assets/images/logo.svg';
import moon from './assets/images/icon-moon.svg';
import sun from './assets/images/icon-sun.svg';

import logoDevlens from './assets/images/logo-devlens.svg';
import logoStyleSpy from './assets/images/logo-style-spy.svg';
import logoSpeedBoost from './assets/images/logo-speed-boost.svg';
import logoJsonWizard from './assets/images/logo-json-wizard.svg';
import logoTabMasterPro from './assets/images/logo-tab-master-pro.svg';
import logoViewportBuddy from './assets/images/logo-viewport-buddy.svg';
import logoMarkupNotes from './assets/images/logo-markup-notes.svg';
import logoGridGuides from './assets/images/logo-grid-guides.svg';
import logoPalettePicker from './assets/images/logo-palette-picker.svg';
import logoLinkChecker from './assets/images/logo-link-checker.svg';
import logoDomSnapshot from './assets/images/logo-dom-snapshot.svg';
import logoConsolePlus from './assets/images/logo-console-plus.svg';

import Switch from "react-switch";
function App() {
    const [darkMode, setDarkMode] = useState(false);
    const [activeButton, setActiveButton] = useState('All')
    const [allExtensions, setAllExtensions] = useState([
    { logo: logoDevlens, name: "DevLens", description: "Quickly inspect page layouts and visualize element boundaries.", isActive: true },
    { logo: logoStyleSpy, name: "StyleSpy", description: "Instantly analyze and copy CSS from any webpage element.", isActive: true },
    { logo: logoSpeedBoost, name: "SpeedBoost", description: "Optimizes browser resource usage to accelerate page loading.", isActive: false },
    { logo: logoJsonWizard, name: "JSONWizard", description: "Formats, validates, and prettifies JSON responses in-browser.", isActive: true },
    { logo: logoTabMasterPro, name: "TabMaster Pro", description: "Organizes browser tabs into groups and sessions.", isActive: true },
    { logo: logoViewportBuddy, name: "ViewportBuddy", description: "Simulates various screen resolutions directly within the browser.", isActive: false },
    { logo: logoMarkupNotes, name: "Markup Notes", description: "Enables annotation and notes directly onto webpages for collaborative debugging.", isActive: true },
    { logo: logoGridGuides, name: "GridGuides", description: "Overlay customizable grids and alignment guides on any webpage.", isActive: false },
    { logo: logoPalettePicker, name: "Palette Picker", description: "Instantly extracts color palettes from any webpage.", isActive: true },
    { logo: logoLinkChecker, name: "LinkChecker", description: "Scans and highlights broken links on any page.", isActive: true },
    { logo: logoDomSnapshot, name: "DOM Snapshot", description: "Capture and export DOM structures quickly.", isActive: false },
    { logo: logoConsolePlus, name: "ConsolePlus", description: "Enhanced developer console with advanced filtering and logging.", isActive: true }
  ]);
    const [checkedExtensions, setCheckedExtensions] = useState([])
    const [unCheckedExtensions, setUnCheckedExtensions] = useState([])

    const removeExtension = (name) => {
       setAllExtensions(prevExtensions => prevExtensions.filter(extension => extension.name !== name));
    }
    useEffect(() => {
      setCheckedExtensions(allExtensions.filter(ext => ext.isActive));
      setUnCheckedExtensions(allExtensions.filter(ext => !ext.isActive));
    }, [allExtensions]);
    const handleClick = (e) => {
        setActiveButton(e.target.name)
    }

    

    return (
        <div className={`min-h-screen w-full flex flex-col ${darkMode ? "bg-slate-900" : "bg-blue-100"}`}>

            <div className="items-center w-full flex">
                <div className={`mt-5 mx-auto w-[90%] flex ${darkMode ? "bg-gray-800" :  "bg-slate-50"}`}>
                    <img src={weirdLogo} alt="Weird Logo" />
                    <img
                        className={`ml-auto mr-10 mt-1 w-8 h-8 object-cover rounded-full ${darkMode ? "bg-neutral-200" : "bg-gray-600"
                            }`}
                        src={darkMode ? moon : sun}
                        alt="Theme icon"
                        onClick={() => setDarkMode(!darkMode)}
                    />
                </div>
            </div>
            <div className='flex'>
                <h1 className={`mt-5 ml-10 text-2xl  ${darkMode ? "text-white" : "text-black"}`}>Extensions List</h1>
                <div className='ml-auto flex '>
                    <button
                        name="All"
                        className={`rounded-full m-5 px-2 py-2 ${activeButton === "All"
                                ? "bg-red-500 text-white"
                                : darkMode
                                    ? "bg-black text-white"
                                    : "bg-white text-black"
                            }`}
                        onClick={(e) => handleClick(e)}
                    >
                        All
                    </button>
                    <button
                        name="Active"
                        className={`rounded-full m-5 px-2 py-2 ${activeButton === "Active"
                                ? "bg-red-500 text-white"
                                : darkMode
                                    ? "bg-black text-white"
                                    : "bg-white text-black"
                            }`}
                        onClick={(e) => handleClick(e)}
                    >
                        Active
                    </button>
                    <button
                        name="Inactive"
                        className={`rounded-full m-5 px-2 py-2 ${activeButton === "Inactive"
                                ? "bg-red-500 text-white"
                                : darkMode
                                    ? "bg-black text-white"
                                    : "bg-white text-black"
                            }`}
                        onClick={(e) => handleClick(e)}
                    >
                        Inactive
                    </button>
 
                </div>
            </div>
            <div className='items-center justify-center'>
                <div  className={`${darkMode ? "text-white" : "text-black" } flex-wrap flex items-center ml-20`}>
                {activeButton == 'All' && allExtensions.map((thing,index)=>(
                    <div key={index} className={` ${darkMode ? "bg-gray-800" :  "bg-slate-50"} w-[320px] h-[170px]   m-2 rounded-2xl  relative`}>
                        <div className='flex'>
                      
                            <img src={thing.logo} className='mt-2 ml-2'/>
                            <div>
                                <h1 className=' mt-4 text-left ml-1 '>{thing.name}</h1>
                                <p className='mt-2 text-left ml-1'>{thing.description}</p>
                            </div>
                        </div>

                        <button className={`p-1 absolute left-3 bottom-3 ml-auto rounded-xl border-1 ${darkMode ? "border-white" : "border-black"} `} onClick={()=>removeExtension(thing.name)}> Remove </button>
                        <div className='absolute bottom-3 right-3 '> 
                                 <Switch
 
                                      checked={thing.isActive}
                                      onChange={() => {
                                        setAllExtensions(prev =>
                                          prev.map(ext =>
                                            ext.name === thing.name
                                              ? { ...ext, isActive: !ext.isActive }
                                              : ext
                                          )
                                        );
                                      }}
                                      onColor="#ef4444"  
                                      offColor="#d1d5db" 
                                  />
                            </div>
                    </div>
                )) }
            </div>
            <div className={`${darkMode ? "text-white" : "text-black" } flex-wrap flex items-center ml-20`}>
            {activeButton == 'Active' && checkedExtensions.map((thing,index)=>(
                    <div key={index} className={` ${darkMode ? "bg-gray-800" :  "bg-slate-50"} w-[320px] h-[170px]   m-2 rounded-2xl  relative`}>
                        <div className='flex'>
                      
                            <img src={thing.logo} className='mt-2 ml-2 '/>
                            <div>
                                <h1 className=' mt-4 text-left ml-1 '>{thing.name}</h1>
                                <p className='mt-2 text-left ml-1'>{thing.description}</p>
                            </div>
                        </div>

                        <button className={`p-1 absolute left-3 bottom-3 ml-auto rounded-xl border-1 ${darkMode ? "border-white" : "border-black"} `} onClick={()=>removeExtension(thing.name)}> Remove </button>
                        <div className='absolute bottom-3 right-3 '> 
                                 <Switch
 
                                      checked={thing.isActive}
                                      onChange={() => {
                                        setAllExtensions(prev =>
                                          prev.map(ext =>
                                            ext.name === thing.name
                                              ? { ...ext, isActive: !ext.isActive }
                                              : ext
                                          )
                                        );
                                      }}
                                      onColor="#ef4444"  
                                      offColor="#d1d5db" 
                                  />
                            </div>
                    </div>
                )) }
                </div>
                <div className={`${darkMode ? "text-white" : "text-black" } flex-wrap flex items-center ml-20`}>
                    {activeButton == 'Inactive' && unCheckedExtensions.map((thing,index)=>(
                        <div key={index} className={` ${darkMode ? "bg-gray-800" :  "bg-slate-50"} w-[320px] h-[170px]   m-2 rounded-2xl  relative`}>
                            <div className='flex'>
                      
                                <img src={thing.logo}  className='mt-2 ml-2 '/>
                                <div>
                                    <h1 className=' mt-4 text-left ml-1 '>{thing.name}</h1>
                                    <p className='mt-2 text-left ml-1'>{thing.description}</p>
                                </div>
                           
                            </div>
                          
                             <button className={`p-1 absolute left-3 bottom-3 ml-auto rounded-xl border-1 ${darkMode ? "border-white" : "border-black"} `} onClick={()=>removeExtension(thing.name)}> Remove </button>
                             <div className='absolute bottom-3 right-3 '> 
                                 <Switch
 
                                      checked={thing.isActive}
                                      onChange={() => {
                                        setAllExtensions(prev =>
                                          prev.map(ext =>
                                            ext.name === thing.name
                                              ? { ...ext, isActive: !ext.isActive }
                                              : ext
                                          )
                                        );
                                      }}
                                      onColor="#ef4444"  
                                      offColor="#d1d5db" 
                                  />
                            </div>
                           
                        </div>
                    )) }
                </div>
            </div>
        </div>
    );
}

export default App;
