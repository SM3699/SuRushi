import React from 'react';

function Education() {
    return (
        <div className='container my-3 p-5'>
            <div className='row'>
                <div className='col-5'>
                    <img src='media/images/education.svg' alt='education' style={{ width: "90%" }} />
                </div>
                <div className='col-1'></div>
                <div className='col-6'>
                    <h2 className='headingTitle'>Free and open market education</h2>
                    <p className='text-muted mt-4'> Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href='' style={{ textDecoration: "none" }}>Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>

                    <p className='text-muted mt-5'> TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href='' style={{ textDecoration: "none" }}>TradingQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;