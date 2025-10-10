import React, { useState, useEffect } from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import Footer from '../../Components/Footer/Footer';
import { useLoaderData, useParams } from 'react-router';
import downloadImg from '../../assets/icon-downloads.png';
import ratingImg from '../../assets/icon-ratings.png';
import reviewImg from '../../assets/icon-review.png';
import { addToStoredDB, getStoredApp } from '../../Components/adToInstalledApp/adToInstalledApp';
import Swal from 'sweetalert2';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const AppDetails = () => {
    const { id } = useParams();
    const appId = parseInt(id);
    const appData = useLoaderData();
    const singleAppData = appData.find(app => app.id === appId);

    const { work, image, size, title, reviews, ratingAvg, downloads, ratings, description } = singleAppData;

    const [isDisabled, setIsDisabled] = useState(false);

    useEffect(() => {
        const storedData = getStoredApp();
        if (storedData.includes(id.toString())) {
            setIsDisabled(true);
        }
    }, [id]);

    const handleInstall = (id) => {
        const storedData = getStoredApp();
        if (storedData.includes(id.toString())) {
            Swal.fire({
                icon: "info",
                title: "Already Installed!",
                text: "This app is already in your installed list.",
                confirmButtonColor: "#6366F1"
            });
            return false;
        }

        addToStoredDB(id);
        Swal.fire({
            icon: "success",
            title: "App Installed!",
            text: "The app has been added to your installed list successfully.",
            showConfirmButton: false,
            timer: 2500
        });

        window.dispatchEvent(new Event('app-installed'));

        return true;
    };

    const handleClick = () => {
        const installSuccess = handleInstall(id);
        if (installSuccess) setIsDisabled(true);
    };

    return (
        <div>
            <NavBar />
            <div className='container mx-auto my-8 md:my-16 px-4'>

                <div className='flex flex-col lg:flex-row gap-8 items-start mb-8 md:mb-10 border-b pb-8'>
                    <img
                        className='w-28 h-28 md:w-40 md:h-40 border-8 bg-white shadow-xl rounded-2xl flex-shrink-0 object-cover'
                        src={image}
                        alt={title}
                    />

                    <div className='w-full'>
                        <h1 className='text-3xl md:text-4xl font-extrabold mb-2 text-gray-900'>Activity: {work}</h1>

                        <p className='text-lg border-b border-gray-200 pb-5 mb-5 text-gray-500'>
                            Developed by <span className='bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-semibold'>productive.io</span>
                        </p>

                        <div className='grid grid-cols-3 gap-6 md:flex md:justify-start md:gap-16 items-start mt-5'>
                            <div className='flex flex-col items-center md:items-start'>
                                <img className='w-8 h-8 mb-1' src={downloadImg} alt="Downloads" />
                                <p className='text-sm text-gray-500'>Downloads</p>
                                <h1 className='text-xl md:text-3xl font-extrabold text-success'>{downloads}</h1>
                            </div>

                            <div className='flex flex-col items-center md:items-start'>
                                <img className='w-8 h-8 mb-1' src={ratingImg} alt="Average Ratings" />
                                <p className='text-sm text-gray-500'>Average Ratings</p>
                                <h1 className='text-xl md:text-3xl font-extrabold text-warning'>{ratingAvg}</h1>
                            </div>

                            <div className='flex flex-col items-center md:items-start'>
                                <img className='w-8 h-8 mb-1' src={reviewImg} alt="Total Reviews" />
                                <p className='text-sm text-gray-500'>Total Reviews</p>
                                <h1 className='text-xl md:text-3xl font-extrabold text-info'>{reviews}K</h1>
                            </div>
                        </div>

                        <button
                            disabled={isDisabled}
                            onClick={handleClick}
                            className={`p-4 rounded-xl text-lg text-white mt-6 w-full lg:w-96 font-bold transition duration-300 transform active:scale-95 ${isDisabled ? "bg-gray-400 cursor-not-allowed border-gray-400" : "bg-green-500 hover:bg-green-600 border border-green-500"}`}
                        >
                            {isDisabled ? "Installed" : `Install Now (${size} MB)`}
                        </button>
                    </div>
                </div>

                <div className='my-10 md:my-16'>
                    <h2 className='text-2xl md:text-3xl font-bold mb-6 text-gray-800'>Ratings Breakdown</h2>
                    <div className='h-[250px] md:h-[350px] w-full bg-white p-4 md:p-6 rounded-lg shadow-lg'>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ratings} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                                <XAxis type="number" stroke="#6b7280" />
                                <YAxis dataKey="name" type="category" stroke="#6b7280" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        border: '1px solid #ccc',
                                        borderRadius: '8px',
                                        padding: '10px'
                                    }}
                                    formatter={(value) => [`${value} votes`, "Count"]}
                                />
                                <Bar dataKey="count" fill="#ff8800" barSize={25} radius={[10, 10, 10, 10]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className='mt-10 md:mt-16'>
                    <h1 className='text-2xl md:text-3xl font-bold mb-4 text-gray-800'>Description</h1>
                    <p className='text-lg text-gray-700 leading-relaxed bg-white p-6 rounded-lg shadow-sm border border-gray-100'><i>{description}</i></p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AppDetails;