import React from 'react';
import downloadLogo from '../../assets/icon-downloads.png';
import ratingLogo from '../../assets/icon-ratings.png';
import { Link } from 'react-router';

const TrendingApp = ({ app }) => {
    
    const {id,image, title, work, ratingAvg, downloads} = app;

    return (
        <Link to={`/appDetails/${id}`}>
            <div className="bg-base-100 w-full shadow-sm mt-10 p-3">
                <figure className=''>
                    <img
                        src={image}
                        alt={title} />
                </figure>
                <div className="">
                    <h2 className="card-title">{work}</h2>
                    <div className="flex justify-between mt-5">
                        <div className="flex items-center btn bg-green-100 text-green-600">
                            <img className='w-4' src={downloadLogo} alt="" />
                            <p className='ml-1'>{downloads}</p>
                        </div>
                        <div className="flex items-center btn bg-orange-100 text-orange-600">
                            <img className='w-4' src={ratingLogo} alt="" />
                            <p className='ml-1'>{ratingAvg}</p>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default TrendingApp;