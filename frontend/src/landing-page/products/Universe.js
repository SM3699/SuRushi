import React from 'react';

function Universe() {
    return (
        <div className='container my-5'>
            <div className='row text-center p-3 mt-5 mb-5'>
                <h3 className='headingTitle mt-3'>The SuRushi Universe</h3>
                <p className='headingTitle mt-1 pt-1 fs-6'>Extend your trading and investment experience even further with our partner platforms</p>
            </div>

            <div className='row text-center mt-5 mb-5'>
                <div className='col'>
                    <img src='media/images/zerodhaFundhouse.png' alt='Zerodha foundhouse' style={{ width: "70%", height: "70%" }} />
                    <p className='headingTitle mt-2' style={{ fontSize: "12px" }}> Our assets management venture <br /> hat is creating simple and transparent index <br /> funds to help you save for your goals </p>
                </div>
                <div className='col'>
                    <img src='media/images/sensibullLogo.svg' alt='Sensibull logo' style={{ width: "70%", height: "70%" }} />
                    <p className='headingTitle mt-2' style={{ fontSize: "12px" }}> Options trading platform that lets you <br />create strategies, analyze positions, and examine<br />data points like open interest, FII/DII, and more. </p>
                </div>
                <div className='col'>
                    <img src='media/images/tijori.svg' alt='Tijori' style={{ width: "70%", height: "70%" }} />
                    <p className='headingTitle mt-2' style={{ fontSize: "12px" }}> Investment research platform <br /> that offers detailed insights on stocks, <br /> sectors, supply chains, and more.</p>
                </div>
            </div>

            <div className='row text-center mt-5 mb-5'>
                <div className='col'>
                    <img src='media/images/streakLogo.png' alt='Streak logo' style={{ width: "70%", height: "70%" }} />
                    <p className='headingTitle mt-2' style={{ fontSize: "12px" }}> Systematic trading platform <br /> that allows you to create and backtest  <br />strategies without coding.</p>
                </div>
                <div className='col'>
                    <img src='media/images/smallcaseLogo.png' alt='Smallcase logo' style={{ width: "70%", height: "70%" }} />
                    <p className='headingTitle mt-2' style={{ fontSize: "12px" }}> Thematic investing platform <br /> that helps you invest in diversified <br />baskets of stocks on ETFs.</p>
                </div>
                <div className='col'>
                    <img src='media/images/dittoLogo.png' alt='Ditto logo' style={{ width: "70%", height: "70%" }} />
                    <p className='headingTitle mt-2' style={{ fontSize: "12px" }}> Personalized advice on life <br /> and health insurance. No spam <br /> and no mis-selling.</p>
                </div>
            </div>
            <button className='signUpbtn d-block mx-auto mb-5 mt-2 p-1'>Sign up for free</button>
        </div>
    );
}

export default Universe;