import React from 'react';

function Pricing() {
    return (
        <div className='container my-4 p-5'>
            <div className='row'>
                <div className='col-5'>
                    <h2 className='headingTitle'>Unbeatable pricing</h2>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='' style={{ textDecoration: "none" }}>See pricing <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className='col-7'>
                    <div className='row'>
                        <div className='col-4'>
                            <img src='media/images/pricing0.svg' alt='zero price' style={{ width: "95%", height: "50%" }} />
                            <p className='text-muted fs-6'> Free account opening</p>
                        </div>
                        <div className='col-4'>
                            <img src='media/images/pricing0.svg' alt='zero price' style={{ width: "95%", height: "50%" }} />
                            <p className='text-muted fs-6'>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className='col-4'>
                            <img src='media/images/pricing-other-trades.svg' alt='other trade price' style={{ width: "95%", height: "50%" }} />
                            <p className='text-muted fs-6'> Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;