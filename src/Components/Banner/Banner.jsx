import React from 'react';
import googleImg from '../../assets/playstore.png';
import { Link } from 'react-router';
import appImg from '../../assets/appstore.png';
import bannerImg from '../../assets/hero.png';

const Banner = () => {
    return (
        
        <div>
            <div className='max-w-8/9 mx-auto text-center'>
                <div className='mb-10'>
                    <h1 className='text-5xl font-bold mt-20 mb-10'>We Build
                        <br />  <span className='font-extrabold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>Productive</span> Apps</h1>
                    <p>At HERO.IO, we craft innovative apps designed to make
                        everyday life simpler, smarter, and more exciting.
                        <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                    <div className='flex gap-5 max-w-[400px] mx-auto mt-10'>
                        <Link to='https://play.google.com/store/games?hl=en' target='_'>
                            <button className='flex items-center border-1 border-gray-400 rounded-xl py-2 px-4'>
                                <img src={googleImg} alt="" />
                                <p className='ml-2 text-xl'>Google Play</p>
                            </button>
                        </Link>
                        <Link to='https://www.apple.com/app-store/' target='_'>
                            <button className='flex items-center border-1 border-gray-400 rounded-xl py-2 px-4'>
                                <img src={appImg} alt="" />
                                <p className='ml-2 text-xl'>App Store</p>
                            </button>
                        </Link>
                    </div>
                </div>
                <div className='max-w-2/3 mx-auto'>
                    <img src={bannerImg} alt="" />
                </div>
            </div>
            
            <div className='bg-gradient-to-r from-violet-600 to-purple-600 py-20'>
                <h1 className='text-4xl font-bold text-white text-center'>Trusted by Millions, Built for You</h1>
                <div className='flex flex-col md:flex-row justify-center items-center md:gap-20 lg:gap-32 text-center mt-6'>
                    <div className='text-white'>
                        <small>Total Downloads</small>
                        <h1 className='text-5xl font-extrabold my-3'>29.6M</h1>
                        <small>21% more than last month</small>
                    </div>
                    <div className='text-white'>
                        <small>Total Reviews</small>
                        <h1 className='text-5xl font-extrabold my-3'>906K</h1>
                        <small>46% more than last month</small>
                    </div>
                    <div className='text-white'>
                        <small>Active Apps</small>
                        <h1 className='text-5xl font-extrabold my-3'>132+</h1>
                        <small>31% more will Launch</small>
                    </div>
                </div>
            </div>
        </div>
        
    );
};

export default Banner;