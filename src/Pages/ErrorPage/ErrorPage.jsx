import {  useRouteError } from "react-router";
import { Link } from 'react-router-dom';
import NavBar from "../../Components/NavBar/NavBar";
import Footer from "../../Components/Footer/Footer";
import errorImg from '../../assets/error-404.png'


const ErrorPage = () => {
    const error = useRouteError();

    let statusText = 'An unexpected error has occurred.';
    let errorMessage = 'Sorry, the page you requested could not be found.';

    if (error) {
        statusText = error.statusText || error.message;
        
    }

    return (
        <div>
            <NavBar></NavBar>
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-5">
                <img className="w-xs" src={errorImg} alt="" />
            <p className="text-2xl font-semibold text-gray-800 mb-2">{statusText}</p>
            <p className="text-gray-600 mb-2">{errorMessage}</p>

                <div className="flex gap-5">
                    <Link to="/">
                        <button className='mt-3 text-xl text-white btn bg-gradient-to-r from-blue-500 to-purple-600'>Go to Home</button>
                    </Link>
                    <Link to="/apps">
                        <button className='mt-3 text-xl text-white btn bg-gradient-to-r from-green-500 to-purple-600'>Brows Apps</button>
                    </Link>
            </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;