import React, { useEffect, useState } from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import Footer from '../../Components/Footer/Footer';
import { useLoaderData } from 'react-router';
import { getStoredApp, addToStoredDB } from '../../Components/adToInstalledApp/adToInstalledApp';
import erroApp from '../../assets/App-Error.png';
import downloadImg from '../../assets/icon-downloads.png';
import ratingImg from '../../assets/icon-ratings.png';

const Installation = () => {
    const [installList, setInstallList] = useState([]);
    const appData = useLoaderData();

    useEffect(() => {
        if (!Array.isArray(appData) || appData.length === 0) {
            setInstallList([]);
            return;
        }

        const storedInstalledData = getStoredApp() || [];
        const installedApp = appData.filter(app =>
            storedInstalledData.includes(app.id.toString())
        );

        setInstallList(installedApp);
    }, [appData]);

    const handleUninstall = (id) => {
        const storedData = getStoredApp();
        const updatedStoredData = storedData.filter(appId => appId !== id.toString());
        localStorage.setItem("installList", JSON.stringify(updatedStoredData));
        setInstallList(prev => prev.filter(app => app.id !== id));
    }

    const handleInstall = (id) => {
        const storedData = getStoredApp();
        if (storedData.includes(id.toString())) {
            alert('Already installed');
            return;
        }

        addToStoredDB(id);
        const installedApp = appData.find(app => app.id === id);
        if (installedApp) {
            setInstallList(prev => [...prev, installedApp]);
        }
    }

    return (
        <div>
            <NavBar />
            <div className='max-w-8/9 mx-auto'>
                <div className='text-center mt-10'>
                    <h1 className='text-3xl font-bold'>Your Installed Apps</h1>
                    <p className='text-gray-600 mt-3'>Explore All Trending Apps on the Market developed by us</p>
                    <div className='flex justify-between items-center mb-10'>
                        <div>
                            <h2 className='text-2xl font-bold'>{installList.length} Apps Found</h2>
                        </div>
                    </div>
                </div>

                {installList.length === 0 ? (
                    <div className='flex flex-col justify-center items-center my-10'>
                        <img className='w-52' src={erroApp} alt="" />
                        <p className='text-2xl font-bold mt-3'>Ops! You haven't any Apps</p>
                    </div>
                ) : (
                    <div>
                        {installList.map(app => (
                            <div key={app.id}>
                                <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all flex gap-5 items-center mb-4">
                                    <div className='flex-1'>
                                        <img className='border-1 border-gray-400 p-2 rounded-lg shadow-2xl w-28' src={app.image} alt={app.name} />
                                    </div>
                                    <div className='flex-8 flex justify-between items-center '>
                                        <div>
                                            <h1 className='text-xl font-bold'>Activity: {app.work}</h1>
                                            <div className='flex items-center gap-5 mt-3'>
                                                <div className='flex items-center gap-2'>
                                                    <img className='w-5' src={downloadImg} alt="downloads" />
                                                    <p className='text-lg text-green-600'>{app.downloads}</p>
                                                </div>
                                                <div className='flex items-center gap-2'>
                                                    <img className='w-5' src={ratingImg} alt="rating" />
                                                    <p className='text-lg text-orange-400'>{app.ratingAvg}</p>
                                                </div>
                                                <p className='text-gray-500'>{app.size} MB</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-2'>
                                            <button
                                                onClick={() => handleUninstall(app.id)}
                                                className='border-1 border-green-500 bg-green-500 text-white py-1 px-4 text-lg font-semibold rounded-lg'
                                            >
                                                Uninstall
                                            </button>
                                            <button
                                                onClick={() => handleInstall(app.id)}
                                                className='border-1 border-blue-500 bg-blue-500 text-white py-1 px-4 text-lg font-semibold rounded-lg'
                                            >
                                                Install Again
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Installation;



