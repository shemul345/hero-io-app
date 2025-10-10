import { createBrowserRouter } from "react-router";
import Home from "../Home/Home";
import Apps from "../Apps/Apps";
import Installation from "../Installation/Installation";
import AppDetails from "../AppDetails/AppDetails";
import ErrorPage from "../ErrorPage/ErrorPage";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Home
    },
    {
        path: '/apps',
        Component: Apps
    },
    {
        path: '/app/*',
        Component:Apps
    },
    {
        path: '/installation',
        loader: async () => {

            const res = await fetch('/allApps.json');
            if (!res.ok) {
                throw new Error("OPPS!! APP NOT FOUND");
            }
            const data = await res.json();
            return data;
        },
        Component: Installation
    },
    {
        path: '/appDetails/:id',
        loader: () => fetch('/allApps.json').then(res=>res.json()),
        Component:AppDetails
    },
    {
        path: '/appDetails/:id',
        loader: () => fetch('/trendingApps.json'),
        Component:AppDetails
    },
    {
        path: '*',
        Component:ErrorPage
    }

])








