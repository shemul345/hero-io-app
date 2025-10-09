import React, { use } from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import App from '../../App';
import Footer from '../../Components/Footer/Footer';


const allAppsPromise = fetch('allApps.json').then(res => res.json());

const Apps = () => {
    const allAppsData = use(allAppsPromise);
    return (
        <div>
            <NavBar></NavBar>
            <div className='max-w-8/9 mx-auto mb-10'>
                <div className='text-center mt-12'>
                    <h1 className='text-3xl font-bold'>Our All Applications</h1>
                    <p className='text-gray-600 mt-2'>Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>
                <div className='mt-8 flex flex-col md:flex-row justify-between items-center'>
                    <h2 className='text-xl font-bold'>({allAppsData.length})Apps Found</h2>
                    <label className="input mt-5 md:mt-0">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" required placeholder="Search Apps" />
                    </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {
                        allAppsData.map(allApp => <App key={allApp.id} allApp={allApp}></App>)
                }
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Apps;