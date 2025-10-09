// import React, { useEffect, useState } from 'react';
// import NavBar from '../../Components/NavBar/NavBar';
// import Footer from '../../Components/Footer/Footer';
// import { useLoaderData } from 'react-router';
// import { getStoredApp } from '../../Components/adToInstalledApp/adToInstalledApp';
// import erroApp from '../../assets/App-Error.png';
// import downloadImg from '../../assets/icon-downloads.png';
// import ratingImg from '../../assets/icon-ratings.png';

// const Installation = () => {
//     const [installList, setInstallList] = useState([]);
//     const [sort, setSort] = useState([]);
//     const appData = useLoaderData();

//     useEffect(() => {
//         if (!Array.isArray(appData) || appData.length === 0) {
//             setInstallList([]);
//             return;
//         }

//         const storedInstalledData = getStoredApp() || [];
//         const installedApp = appData.filter(app =>
//             storedInstalledData.includes(app.id.toString())
//         );

//         setInstallList(installedApp);
//     }, [appData]);

//     const handleUninstall = (id) => {
//         const storedData = getStoredApp();
//         const updatedStoredData = storedData.filter(appId => appId !== id.toString());
//         localStorage.setItem("installList", JSON.stringify(updatedStoredData));
//         setInstallList(prev => prev.filter(app => app.id !== id));
//     }

    
//     const handleSort = (type) => {
//         setSort(type);
//         let sortedList = [...installList];

//         if (type === "ratings") {
//             sortedList.sort((a, b) => b.ratingAvg - a.ratingAvg);
//         } else if (type === "size") {
//             sortedList.sort((a, b) => b.size - a.size);
//         } else if (type === "Reviews") {
//             sortedList.sort((a, b) => b.reviews - a.reviews);
//         }

//         setInstallList(sortedList);
//     };
//     }


//     return (
//         <div>
//             <NavBar />
//             <div className='max-w-8/9 mx-auto'>
//                 <div className='text-center mt-10'>
//                     <h1 className='text-3xl font-bold'>Your Installed Apps</h1>
//                     <p className='text-gray-600 mt-3'>Explore All Trending Apps on the Market developed by us</p>
//                     <div className='flex justify-between items-center mb-10'>
//                             <div>
//                                 <h2 className='text-2xl font-bold'>{installList.length} Apps Found</h2>
//                             </div>
//                             <div>
//                             <button className="text-white btn bg-gradient-to-r from-blue-500 to-purple-600" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" } /* as React.CSSProperties */}>
//                                     Sort by: {sort?sort:"Default"}
//                                 </button>

//                                 <ul className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
//                                     popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" } /* as React.CSSProperties */}>
//                                 <li><a onClick={() => handleSort("size")}>Size</a></li>
//                                 <li><a onClick={() => handleSort("ratings")}>Ratings</a></li>
//                                 <li><a onClick={() => handleSort("Reviews")}>Reviews</a></li>
//                                 </ul>
//                             </div>
//                     </div>
//                 </div>

//                 {installList.length === 0 ? (
//                     <div className='flex flex-col justify-center items-center my-10'>
//                         <img className='w-52' src={erroApp} alt="" />
//                         <p className='text-2xl font-bold mt-3'>Ops! You haven't any Apps</p>
//                     </div>
//                 ) : (
//                     <div>
//                         {installList.map(app => (
//                             <div key={app.id}>
//                                 <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all flex gap-5 items-center mb-4">
//                                     <div className='flex-1'>
//                                         <img className='border-1 border-gray-400 p-2 rounded-lg shadow-2xl w-28' src={app.image} alt={app.name} />
//                                     </div>
//                                     <div className='flex-8 flex justify-between items-center '>
//                                         <div>
//                                             <h1 className='text-xl font-bold'>Activity: {app.work}</h1>
//                                             <div className='flex items-center gap-5 mt-3'>
//                                                 <div className='flex items-center gap-2'>
//                                                     <img className='w-5' src={downloadImg} alt="downloads" />
//                                                     <p className='text-lg text-green-600'>{app.downloads}</p>
//                                                 </div>
//                                                 <div className='flex items-center gap-2'>
//                                                     <img className='w-5' src={ratingImg} alt="rating" />
//                                                     <p className='text-lg text-orange-400'>{app.ratingAvg}</p>
//                                                 </div>
//                                                 <p className='text-gray-500'>{app.size} MB</p>
//                                             </div>
//                                         </div>
//                                         <div className='flex flex-col gap-2'>
//                                             <button
//                                                 onClick={() => handleUninstall(app.id)}
//                                                 className='border-1 border-green-500 bg-green-500 text-white py-1 px-4 text-lg font-semibold rounded-lg'
//                                             >
//                                                 Uninstall
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </div>
//             <Footer />
//         </div>
//     );
// };

// export default Installation;













import React, { useEffect, useState } from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import Footer from '../../Components/Footer/Footer';
import { Link, useLoaderData } from 'react-router';
import { getStoredApp } from '../../Components/adToInstalledApp/adToInstalledApp';
import erroApp from '../../assets/App-Error.png';
import downloadImg from '../../assets/icon-downloads.png';
import ratingImg from '../../assets/icon-ratings.png';
import reviewImg from '../../assets/icon-review.png';
import Swal from 'sweetalert2';

const Installation = () => {
    const [installList, setInstallList] = useState([]);
    const [sort, setSort] = useState("Default");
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

        Swal.fire({
            title: "App Uninstalled!",
            text: "The app has been removed from your installed list successfully.",
            icon: "success",
            showConfirmButton: false,
            timer: 2500
        });
    };

    const handleSort = (type) => {
        setSort(type);
        let sortedList = [...installList];

        if (type === "ratings") {
            sortedList.sort((a, b) => b.ratingAvg - a.ratingAvg);
        } else if (type === "size") {
            sortedList.sort((a, b) => b.size - a.size);
        } else if (type === "Reviews") {
            sortedList.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        } else {
            sortedList = [...appData];
        }

        setInstallList(sortedList);
    };

    return (
        <div>
            <NavBar />
            <div className='max-w-8/9 mx-auto'>
                <div className='text-center mt-10'>
                    <h1 className='text-3xl font-bold'>Your Installed Apps</h1>
                    <p className='text-gray-600 mt-3'>Explore All Trending Apps on the Market developed by us</p>
                    <div className='flex justify-between items-center mb-10 mt-5'>
                        <div>
                            <h2 className='text-2xl font-bold'>({installList.length}) Apps Found</h2>
                        </div>
                        <div>
                            <button
                                className="text-white btn bg-gradient-to-r from-blue-500 to-purple-600"
                                popoverTarget="popover-1"
                                style={{ anchorName: "--anchor-1" }}
                            >
                                Sort by: {sort}
                            </button>

                            <ul
                                className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                                popover="auto"
                                id="popover-1"
                                style={{ positionAnchor: "--anchor-1" }}
                            >
                                <li><a onClick={() => handleSort("size")}>Size</a></li>
                                <li><a onClick={() => handleSort("ratings")}>Ratings</a></li>
                                <li><a onClick={() => handleSort("Reviews")}>Reviews</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {installList.length === 0 ? (
                        <div className='flex flex-col items-center my-10'>
                            <img className='w-52' src={erroApp} alt="" />
                            <p className='text-2xl font-bold mt-3'>OPPS!! APP NOT FOUND</p>
                            <p className='text-gray-500'>The App you are requesting is not found on our system.  please try another apps</p>
                            <Link to='/'>
                                <button className='mt-3 text-xl text-white btn bg-gradient-to-r from-blue-500 to-purple-600'>Go Back</button>
                            </Link>
                    </div>
                ) : (
                    <div>
                        {installList.map(app => (
                            <div key={app.id}>
                                <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all flex gap-5 items-center mb-4">
                                    <div className='flex-1'>
                                        <img className='border-1 border-gray-400 p-2 rounded-lg shadow-2xl w-28' src={app.image} alt={app.name} />
                                    </div>
                                    <div className='flex-8 flex justify-between items-center'>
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
                                                <div className='flex items-center gap-2'>
                                                    <img className='w-5' src={reviewImg} alt="rating" />
                                                    <p className='text-lg text-violet-600'>{app.reviews}K</p>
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
