import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src='media/images/heroHomeLanding.svg' alt='Home Image' className='m-2' style={{ width: "95%" }} />
                <h2 className='mt-5 headingTitle'>Invest in everything</h2>
                <p className='fs-5 headingTitle mt-2'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <Link to="/signup"><button className='signUpbtn mb-5 mt-3'>Sign up for free</button></Link>
            </div>
        </div>
    );
}

export default Hero;