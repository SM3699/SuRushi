import React from 'react';

function RightSection({ imgUrl, productName, productDescription, learnMore }) {
    return (
        <div className='container mt-5 mb-5'>
            <div className='row mt-5'>
                <div className='col-5 mt-5' style={{marginTop: "50px"}}>
                    <h3 className='headingTitle'>{productName}</h3>
                    <p className='headingTitle mt-4' style={{ lineHeight: 1.7 }}>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={learnMore} className='textDecoration mt-4'>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                </div>
                <div className='col-1'></div>
                <div className='col-6 pt-2'>
                    <img src={imgUrl} alt='RightSection Image' style={{ width: "95%", height: "95%" }} />
                </div>
            </div >
        </div >
    );
}

export default RightSection;