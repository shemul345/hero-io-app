import React from 'react';
import NavBar from '../../Components/NavBar/NavBar';
import Footer from '../../Components/Footer/Footer';
import { useLoaderData, useParams } from 'react-router';
import downloadImg from '../../assets/icon-downloads.png';
import ratingImg from '../../assets/icon-ratings.png';
import reviewImg from '../../assets/icon-review.png';
import {BarChart,Bar,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer} from 'recharts';
import { addToStoredDB, getStoredApp } from '../../Components/adToInstalledApp/adToInstalledApp';
import Swal from 'sweetalert2';

const AppDetails = () => {

    const { id } = useParams();
    const appId = parseInt(id);
    const appData = useLoaderData();
    const singleAppData = appData.find(app => app.id === appId);
    const { work, image, size, title, reviews, ratingAvg, downloads, ratings, description } = singleAppData;


    const handleInstall = (id) => {
        const storedData = getStoredApp();
        if (storedData.includes(id.toString())) {
            Swal.fire({
                icon: "info",
                title: "Already Installed!",
                text: "This app is already in your installed list.",
                confirmButtonColor: "#6366F1"
            });
            return;
        }

        addToStoredDB(id);

        Swal.fire({
            icon: "success",
            title: "App Installed!",
            text: "The app has been added to your installed list successfully.",
            showConfirmButton: false,
            timer: 2500
        });
    };


    return (
        <div>
            <NavBar></NavBar>
            <div className='max-w-8/9 mx-auto my-16'>
                <div className='flex gap-8 items-center mb-10 border-b-1 border-gray-400 pb-5'>
                    <img className='border-1 bg-white shadow-2xl border-gray-400 p-5 rounded-2xl' src={image} alt={title} />
                    <div>
                        <h1 className='text-3xl font-bold'>Activity: {work}</h1>
                        <p className='border-b-1 border-gray-400 w-[600px] pb-8 mt-2'>Developed by <span className='bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>productive.io</span> </p>
                        <div className='flex justify-between items-center mt-5'>
                            <div>
                                <img src={downloadImg} alt="" />
                                <p>Downloads</p>
                                <h1 className='text-3xl font-extrabold'>{downloads}</h1>
                            </div>
                            <div>
                                <img src={ratingImg} alt="" />
                                <p>Average Ratings</p>
                                <h1 className='text-3xl font-extrabold'>{ratingAvg}</h1>
                            </div>
                            <div>
                                <img src={reviewImg} alt="" />
                                <p>Total Reviews</p>
                                <h1 className='text-3xl font-extrabold'>{reviews}K</h1>
                            </div>
                        </div>
                        <button onClick={()=>handleInstall(id)} className='p-3 rounded-xl text-white mt-8 border-1 border-green-400 bg-green-400 font-bold'>Install Now ({size} MB)</button>
                    </div>
                </div>

                <div className='my-12'>
                    <h2 className='text-2xl font-bold mb-4'>Ratings</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={ratings}
                            layout="vertical"
                            margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="name" type="category" />
                            <Tooltip />
                            <Bar dataKey="count" fill="#ff8800" barSize={30} radius={[5, 5, 5, 5]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h1 className='text-2xl font-bold'>Description</h1>
                    <p><i>{description}</i></p>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default AppDetails;

