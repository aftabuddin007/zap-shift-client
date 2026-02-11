import React from 'react';
import useAuth from '../../hooks/useAuth';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {

    const {user,loading} =useAuth()
    const location = useLocation()
    
    
    
    
    
    
    if(loading){
        return <p><span className="loading loading-ring loading-xl text-center"></span>
</p>
    }
    if(!user){
        return <Navigate state={location.pathname} to ='/auth/login'></Navigate>
    }
    return children}

export default PrivateRoute;