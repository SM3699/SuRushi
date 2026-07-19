import React from 'react';

function Hero() {
    return (
        <div className='container my-5 mb-5'>
            <div className='row text-center p-3 mt-5 mb-5'>
                <h2 className='headingTitle mt-4'>SuRushi Products</h2>
                <p className='headingTitle mt-1 pt-1 fs-5'>Sleek, modern, and intuitive trading platforms</p>
                <p className='headingTitle pt-1'>Check out our <a href='' className='textDecoration'>investment offerings <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></p>
            </div>
            <hr />
        </div>
    );
}

export default Hero;