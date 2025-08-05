import { useAuth } from '@clerk/clerk-react';
import axios from 'axios';
import React, { createContext, useState } from 'react'
import toast from 'react-hot-toast';

export const AppContext=createContext();
const AppContextProvider = (props) => {

  
    const backendUrl=import.meta.env.VITE_BACKEND_URL;
    const [credit,setCredit]=useState(true);
    const{getToken}=useAuth();

    const loadUserCredits=async()=>{
      try{
        const token=await getToken();
        const response=await axios.get(backendUrl+"/users/credits",{headers:{Authorization:`Bearer ${token}`}});
        if(response.data.success){
          setCredit(response.data.data.credits);
        }else{
           toast.error("Error loading creadits");
        }
      }catch(error){
        toast.error("Error in server communication");
      }
    }


    const contextValue={
        backendUrl,
        credit,setCredit,loadUserCredits
    }

  return (
    <AppContext.Provider value={contextValue}>
        {props.children}
    </AppContext.Provider>
  )
}

export default AppContextProvider;