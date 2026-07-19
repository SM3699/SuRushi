import React from 'react';

function KiteConnect() {
    return (
        <div className='container my-4 p-3' style={{backgroundColor: "#F6FBFF"}}>
            <div className='row text-center'>
                <div className='col-2 mt-1'>
                    <img src='media/images/kc-logo-landing.svg' style={{ width: "95%"}} />
                </div>
                <div className='col'>
                    <p className='text-muted' style={{fontSize: "14px"}}>Need more? Build your own trading and investing experience with Kite Connect, simple HTTP APIs to place orders, stream market data, manage your account, and more. <a href='#'style={{textDecoration: "none"}}>Explore <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a> </p>
                </div>
                <div className='col-2 mt-1'>
                    <img src='media/images/kc-banner-image.svg' style={{ width: "95%" }} />
                </div>
            </div>
        </div>
    );
}

export default KiteConnect;