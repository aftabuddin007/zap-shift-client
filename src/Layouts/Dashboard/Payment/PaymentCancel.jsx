import React from 'react';
import { Link } from 'react-router';

const PaymentCancel = () => {
    return (
        <div>
  <h2 className='text-3xl font-semibold'>Payment canceled. Please try again</h2>

 <Link to='/dashboard/my-parcels'> <button className='btn btn-primary'>Try Again</button></Link>
        </div>
    );
};

export default PaymentCancel;