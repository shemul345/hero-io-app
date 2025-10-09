import { createBrowserRouter } from "react-router";
import Home from "../Home/Home";
import Apps from "../Apps/Apps";
import Installation from "../Installation/Installation";
import AppDetails from "../AppDetails/AppDetails";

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
        path: '/installation',
        loader: () => fetch('./allApps.json'),
        Component: Installation
    },
    {
        path: '/appDetails/:id',
        loader: () => fetch('./allApps.json'),
        Component:AppDetails
    },
    {
        path: '/appDetails/:id',
        loader: () => fetch('./trendingApps.json'),
        Component:AppDetails
    },

])