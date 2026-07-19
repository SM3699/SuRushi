import React from 'react';

function Award() {
    return (
        <div className='container my-5'>
            <div className='row'>
                <div className='col-6 p-4'>
                    <img src='media/images/largestBroker.svg' alt='large broker' className='img-fluid' />
                </div>
                <div className='col-6 p-5'>
                    <h2 className='headingTitle'>Largest stock broker in India</h2>
                    <p className='mt-3'>2+ million SuRushi clients contribute to over 15% of all retail order volume in india daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6 my-4'>
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Commodity derivatives</p></li>
                                <li><p>Currency derivatives</p></li>
                            </ul>
                        </div>
                        <div className='col-6 my-4'>
                            <ul>
                                <li><p>Stocks & IPOs</p></li>
                                <li><p>Direct utual funds</p></li>
                                <li><p>Bonds and</p></li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' style={{ width: "95%" }} className='img-fluid' />
                </div>
            </div>
        </div>
    );
}

export default Award;