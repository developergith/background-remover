import { useAuth, useUser } from "@clerk/clerk-react"
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../Context/AppContext";
import axios from 'axios'
import toast from 'react-hot-toast'

const UserSyncHandler=()=>{

    const {isLoaded,isSignedIn,getToken}=useAuth();

    const {user}=useUser();
    const[synced,setSynced]=useState(false);
    const {backendUrl}=useContext(AppContext);


    useEffect(()=>{
        
        const saveUser=async()=>{
            if(!isLoaded || !isSignedIn || synced){
                return ;
            }
            try{
                const token=await getToken();
                
                    const userData={
                        clerkId:user.id,
                        email:user.primaryEmailAddress.emailAddress,
                        firstName:user.firstName,
                        lastName:user.lastName,
                        photoUrl:user.imageUrl
                    };

                    console.log(userData);
                    console.log(token);

                   const response= //await axios.post(backendUrl+"/users",userData, {headers:{"Authorization":`Bearer ${token}`}});

                   console.log(response);
                   if(response.data.success===true)
                    toast.success("Account successfully created!")
                   else
                     toast.error("Unable to create account ");

                setSynced(true);
                     
                
            }catch(error){
                toast.error("some error during backend communication");
            }
        }

        saveUser();

    },[isLoaded,isSignedIn,getToken,user,synced])

}
export default UserSyncHandler