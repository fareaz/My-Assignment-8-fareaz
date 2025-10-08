import { toast } from "react-toastify";

const getStoredApp = () => {
  const storedAppStor = localStorage.getItem("installed");

  if (storedAppStor) {
    try {
      return JSON.parse(storedAppStor);
    } catch (e) {
      console.error("Error parsing stored data:", e);
      return [];
    }
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedAPPData = getStoredApp().map(Number); 
  const numericId = Number(id);

  if (storedAPPData.includes(numericId)) {
    toast.done("Already Installed");
  } else {
    storedAPPData.push(numericId);
    localStorage.setItem("installed", JSON.stringify(storedAPPData));
    toast.success("App Installed Successfully ");
  }
};
const isAppInstalled = (id) => {
  const storedApps = getStoredApp().map(Number);
  return storedApps.includes(Number(id));
};

 const removeFromInstalled = (id) => {
  const storedAPPData = getStoredApp().map(Number);
  const updated = storedAPPData.filter((appId) => appId !== Number(id));
  localStorage.setItem("installed", JSON.stringify(updated));
};

export {getStoredApp, addToStoredDB,isAppInstalled,removeFromInstalled };