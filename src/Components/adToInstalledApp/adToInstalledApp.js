// const getStoredApp = () => {
//     const storeAppString = localStorage.getItem("installList");
//     if (storeAppString) {
//         return JSON.parse(storeAppString);
//     }
//     return [];
// };

// const addToStoredDB = (id) => {
//     const storedAppData = getStoredApp();
//     if (!storedAppData.includes(id)) {
//         storedAppData.push(id);
//         localStorage.setItem("installList", JSON.stringify(storedAppData));
//     }
// };

// export { addToStoredDB, getStoredApp };






const getStoredApp = () => {
    const storeAppString = localStorage.getItem("installList");
    if (storeAppString) {
        return JSON.parse(storeAppString);
    }
    return [];
};

const addToStoredDB = (id) => {
    const storedAppData = getStoredApp();
    if (!storedAppData.includes(id.toString())) {
        storedAppData.push(id.toString());
        localStorage.setItem("installList", JSON.stringify(storedAppData));
    }
};

export { addToStoredDB, getStoredApp };

