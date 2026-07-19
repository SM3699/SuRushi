import React from 'react';
import { Link } from 'react-router-dom';

function OpenAccount() {
    return (
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <h2 className='mt-5 headingTitle fs-3'>Open a SuRushi Trading account</h2>
                <p className='fs-5 headingTitle mt-2'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link to="/signup"><button className='signUpbtn mb-5 mt-3'>Sign up for free</button></Link>
            </div>
        </div>
    );
}

export default OpenAccount;