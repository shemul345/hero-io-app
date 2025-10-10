import React, { useEffect, useState } from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import App from '../../App';
import Footer from '../../Components/Footer/Footer';
import erroImg from '../../assets/App-Error.png';
import { Link } from 'react-router-dom'; 

const Apps = () => {
    const [search, setSearch] = useState('');
    const [allAppsData, setAllAppsData] = useState([]);
    const [filteredApps, setFilteredApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);


    
    useEffect(() => {
        const fetchAllApps = async () => {
            setFetchError(null); 
            try {
               
                const res = await fetch('/allApps.json');

                if (!res.ok) {
                    
                    throw new Error(`HTTP Error! Status: ${res.status}`);
                }

                
                const dataText = await res.text();

               
                if (dataText.trim().startsWith('<!doctype')) {
                    throw new Error("");
                }

                
                const data = JSON.parse(dataText);

                setAllAppsData(data);
                setFilteredApps(data);

            } catch (error) {
                console.error("Data loading failed:", error.message);
                setFetchError("Could not load app data. Please check server status or file location.");

            } finally {
                
                setLoading(false);
            }
        };

        fetchAllApps();
    }, []);


    
    useEffect(() => {
        
        if (allAppsData.length > 0) {
            setLoading(true);

            const handler = setTimeout(() => {
                if (search.trim() === '') {
                    setFilteredApps(allAppsData);
                } else {
                    const matched = allAppsData.filter(app =>
                        app.title.toLowerCase().includes(search.toLowerCase())
                    );
                    setFilteredApps(matched);
                }
                setLoading(false); 
            }, 300);

            return () => clearTimeout(handler);
        }
    }, [search, allAppsData]);

   
    let content;

    if (loading) {
        
        content = (
            <div className='flex justify-center items-center h-64'>
                <p className='text-2xl font-bold flex items-center gap-2'>
                    <span className="loading loading-spinner loading-lg"></span>
                    {filteredApps.length === 0 && search.length > 0 ? "Searching..." : "Loading Apps..."}
                </p>
            </div>
        );
    } else if (fetchError) {
        content = (
            <div className='flex flex-col mx-auto justify-center items-center my-10 text-red-600'>
                <h2 className='text-3xl font-bold'>Data Load Error</h2>
                <p className='text-xl mt-2'>{fetchError}</p>
                <p className='text-gray-500'>Please ensure 'allApps.json' is correctly placed in the 'public' folder and your server is running.</p>
            </div>
        );
    }
    else if (filteredApps.length > 0) {
        content = (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {
                    filteredApps.map((allApp) => (
                        <App key={allApp.id} allApp={allApp} />
                    ))
                }
            </div>
        );
    } else {
        content = (
            <div className='flex flex-col mx-auto justify-center items-center my-10'>
                <img className='w-64' src={erroImg} alt="" />
                <p className='text-2xl font-bold mt-3'>OPPS!! APP NOT FOUND</p>
                <p className='text-gray-500'>The App you are requesting is not found on our system. please try another apps</p>
                <Link to='/apps'>
                    <button className='mt-3 text-xl text-white btn bg-gradient-to-r from-blue-500 to-purple-600'>Show All Apps</button>
                </Link>
            </div>
        );
    }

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
                        
                        <input
                            type="search"
                            className="outline-none bg-transparent"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            required placeholder="Search Apps" />
                    </label>
                </div>

                <div>
                    {content}
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Apps;