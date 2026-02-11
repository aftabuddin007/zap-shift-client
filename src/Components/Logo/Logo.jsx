import React from 'react';
import logo from '../../assets/logo.png'
const Logo = () => {
    return (
        <div className='flex items-end'>
            <img src={logo} alt="" />
            <h2 className='font-bold text-4xl'>ZapShift</h2>
        </div>
    );
};

export default Logo;