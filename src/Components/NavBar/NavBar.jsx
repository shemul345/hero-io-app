import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../assets/logo.png';
import githubImg from '../../assets/github.png';
import './NavBar.css';
import { Download, House, HousePlus, LayoutGrid } from 'lucide-react';

const NavBar = () => {

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-lg transition duration-200 
         ${isActive
            ? 'bg-primary text-primary-content font-semibold shadow-md'
            : 'text-gray-700 hover:bg-gray-100'
        }`;

    const links = <>
        <NavLink
            to='/'
            className={linkStyle}>
            <HousePlus></HousePlus>
            <span>Home</span>
        </NavLink>
        
        <NavLink
            className={linkStyle}
            to='/apps'>
            <LayoutGrid></LayoutGrid>
            <span>Apps</span>
        </NavLink>
        
        <NavLink
            className={linkStyle}
            to='/installation'>
            <Download></Download>
            <span>Installation</span>
        </NavLink>
    </>

    return (
        <div className='bg-base-100 shadow-sm'>
            <div className="navbar max-w-8/9 mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow flex gap-2">
                            {
                                links
                            }
                        </ul>
                    </div>
                    <Link to='/'>
                        <div className='flex items-center'>
                            <img className='w-10' src={logo} alt="" />
                            <p className='bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-bold ml-1'>HERO.IO</p>
                        </div>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 flex gap-5">
                        {
                            links
                        }
                    </ul>
                </div>
                <div className="navbar-end">

                    <a
                        href='https://github.com/shemul345' target='_'
                        className="text-white btn bg-gradient-to-r from-blue-500 to-purple-600">
                        <span><img className='w-4' src={githubImg} alt="" /></span>Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default NavBar;