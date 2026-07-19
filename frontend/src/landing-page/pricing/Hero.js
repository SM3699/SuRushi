import React from 'react';

function Hero() {
    return (
        <div className='container mt-5 mb-5'>
            <div className='row text-center p-3 mt-5 mb-5'>
                <h2 className='headingTitle mt-4 fs-3'>Charges</h2>
                <p className='mt-1 pt-1 fs-5' style={{ color: "#9B9B9B" }}>List of all charges and taxes</p>
            </div>
            <div className='row text-center mt-5 mb-5'>
                <div className='col'>
                    <img src='media/images/pricing0.svg' alt='Zero price' style={{ width: "90%", height: "95%" }} />
                    <h3 className='headingTitle'>Free equity delivery</h3>
                    <p className='black-60 pt-2'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>

                <div className='col'>
                    <img src='media/images/pricing-other-trades.svg' alt='Zero price' style={{ width: "90%", height: "95%" }} />
                    <h3 className='headingTitle'>Intraday and F&O trades</h3>
                    <p className='black-60  pt-2'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>

                <div className='col'>
                    <img src='media/images/pricing0.svg' alt='Zero price' style={{ width: "90%", height: "95%" }} />
                    <h3 className='headingTitle'>Free direct MF</h3>
                    <p className='black-60  pt-2'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;