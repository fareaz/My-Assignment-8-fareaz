import { toast } from "react-toastify";

 const getStoredApp = () => {
  try {
    const storedAppStor = localStorage.getItem("installed");
    return storedAppStor ? JSON.parse(storedAppStor) : []
  } catch (err) {
    console.log(err)
    return []
  }
}

const addToStoredDB = (id) => {
  const storedAPPData = getStoredApp().map(Number);
  const numericId = Number(id);
  storedAPPData.push(numericId);
  const data =JSON.stringify(storedAPPData)
  localStorage.setItem("installed",data);
  toast("App Installed Successfully");
};
const isAppInstalled = (id) => {
  const storedApps = getStoredApp().map(Number);
  return storedApps.includes(Number(id));
};

 const removeFromInstalled = id => {
  const storedAPPData = getStoredApp()
  try {
    const updated = storedAPPData.filter(app => app !== id)
    console.log(updated)
    localStorage.setItem('installed', JSON.stringify(updated))
    toast.success("Uninstall Successfully");
  } catch (err) {
    console.log(err)
  }
}

export { getStoredApp, addToStoredDB, isAppInstalled, removeFromInstalled };
