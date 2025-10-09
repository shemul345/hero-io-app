import { use } from "react";
import TrendingApp from "../TrendingApp/TrendingApp";


const appsPromise = fetch('trendingApps.json').then(res=>res.json());


const TrendingApps = () => {
    const promiseData = use(appsPromise);
    return (
        <div className='my-10 text-center max-w-8/9 mx-auto'>
            <div>
            <h1 className='text-3xl font-bold mb-3'>Trending Apps</h1>
            <p className='text-gray-600'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {
                    promiseData.map(app =><TrendingApp key={app.id} app={app}></TrendingApp>)
                }
            </div>
        </div>
        
    );
};

export default TrendingApps;