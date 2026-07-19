import React from 'react';

function LeftSection({ imgUrl, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <div className='container mt-5 mb-5 pt-2'>
            <div className='row mt-3 mb-3'>
                <div className='col-6'>
                    <img src={imgUrl} alt='leftImage' style={{ width: "90%", height: "95%" }} />
                </div>
                <div className='col-1'></div>
                <div className='col-5 mt-5'>
                    <h3 className='headingTitle'>{productName}</h3>
                    <p className='headingTitle mt-3' style={{ lineHeight: 1.7 }}>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={tryDemo} className='textDecoration mt-3 me-5'>Try demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                        <a href={learnMore} className='textDecoration mt-3 ms-5'>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className='mt-4 pt-1'>
                        <a href={googlePlay} className='textDecoration mt-3 me-5'> <img src='media/images/googlePlayBadge.svg' /> </a>
                        <a href={appStore} className='textDecoration  mt-3 ms-1'> <img src='media/images/appstoreBadge.svg' /> </a>
                    </div>
                </div>
            </div >
        </div >
    );
}

export default LeftSection;