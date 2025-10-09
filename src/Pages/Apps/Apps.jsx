import React, { use, useEffect, useState } from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import App from '../../App';
import Footer from '../../Components/Footer/Footer';
import erroImg from '../../assets/App-Error.png';
import { Link } from 'react-router';


const allAppsPromise = fetch('allApps.json').then(res => res.json());

const Apps = () => {
    const allAppsData = use(allAppsPromise);
    const [search, setSearch] = useState('');
    const [filteredApps, setFilteredApps] = useState(allAppsData);

    useEffect(() => {
        if (search.trim() === '') {
            setFilteredApps(allAppsData);
        } else {
            const matched = allAppsData.filter(app =>
                app.title.toLowerCase().includes(search.toLowerCase())
            );
            setFilteredApps(matched);
        }
    }, [search, allAppsData]);

    return (
        <div>
            <NavBar></NavBar>
            <div className='max-w-8/9 mx-auto mb-10'>
                <div className='text-center mt-12'>
                    <h1 className='text-3xl font-bold'>Our All Applications</h1>
                    <p className='text-gray-600 mt-2'>Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>
                <div className='mt-8 flex flex-col md:flex-row justify-between items-center'>
                    <h2 className='text-xl font-bold'>({filteredApps.length})Apps Found</h2>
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
                        <input
                            type="search"
                            className="outline-none bg-transparent"
                            value={search}
                            onChange={(e)=>setSearch(e.target.value)}
                            required placeholder="Search Apps" />
                    </label>
                </div>
                <div>
                    
                    {filteredApps.length > 0 ? (
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {
                                filteredApps.map((allApp) => (
                                    <App key={allApp.id} allApp={allApp} />
                                ))
                            }
                        </div>
                        
                    ) : (
                        <div className='flex flex-col mx-auto justify-center items-center my-10'>
                        <img className='w-64' src={erroImg} alt="" />
                        <p className='text-2xl font-bold mt-3'>OPPS!! APP NOT FOUND</p>
                        <p className='text-gray-500'>The App you are requesting is not found on our system.  please try another apps</p>
                        <Link to='/'>
                            <button className='mt-3 text-xl text-white btn bg-gradient-to-r from-blue-500 to-purple-600'>Go Back</button>
                        </Link>
                    </div>
                    )}
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Apps;