import React from 'react';

function Team() {
    return (
        <div className='container my-5'>
            <div className='row p-3 mt-5 text-center'>
                <h2 className='headingTitle fs-4'>People</h2>
            </div>
            <div className='row my-5 pt-5'>
                <div className='col-1'></div>
                <div className='col-5 text-center'>
                    <img src='media/images/surajMane.svg.jpeg' alt='Suraj Mane' style={{ borderRadius: "100%", width: "70%", height: "70%" }} />
                    <h5 className='text-muted mt-4'>Suraj Mane</h5>
                    <p className='text-muted mt-3'>Founder, CEO</p>
                </div>
                <div className='col-5 mt-2'>
                    <p className='text-muted heroPinfo'>Suraj bootstrapped and founded SuRushi in 2021 to overcome the hurdles he faced during his decade long stint as a trader. Today, SuRushi has changed the landscape of the Indian broking industry.</p>
                    <p className='text-muted heroPinfo'>He is a Founder of SuRushi.</p>
                    <p className='text-muted heroPinfo'>Playing Cricket is his zen.</p>
                    <p className='text-muted heroPinfo'>Connect on <a href='' className='textDecoration'> Homepage</a> / <a href='' className='textDecoration'>TradingQnA</a>  / <a href='' className='textDecoration'>Twitter</a></p>
                </div>
                <div className='col-1'></div>
            </div>

            {/* Team */}
            <div className='row my-5 pt-5'>
                <div className='col-1'></div>
                <div className='col text-center'>
                    <img src='media/images/RP.jpg' alt='Rushi Patil' style={{ borderRadius: "100%", width: "60%", height: "60%" }} />
                    <h5 className='text-muted mt-4'>Rushi Patil</h5>
                    <p className='text-muted'>Co-founder & CFO</p>
                </div>
                <div className='col text-center'>
                    <img src='media/images/SM.jpg' alt='Snehal Mane' style={{ borderRadius: "100%", width: "60%", height: "60%" }} />
                    <h5 className='text-muted mt-4'>Suraj Mane</h5>
                    <p className='text-muted'>CTO</p>
                </div>
                <div className='col text-center'>
                    <img src='media/images/adityaMane.svg.jpeg' alt='Aditya Mane' style={{ borderRadius: "100%", width: "60%", height: "60%" }} />
                    <h5 className='text-muted mt-4'>Aditya Mane</h5>
                    <p className='text-muted'>COO</p>
                </div>
                <div className='col-1'></div>
            </div>

            <div className='row my-5 pt-5'>
                <div className='col-1'></div>
                <div className='col text-center'>
                    <img src='media/images/shivamMane.svg.jpeg' alt='Shivam Mane' style={{ borderRadius: "100%", width: "60%", height: "60%" }} />
                    <h5 className='text-muted mt-4'>Shivam Mane</h5>
                    <p className='text-muted'>Director</p>
                </div>
                <div className='col text-center'>
                    <img src='media/images/SM1.jpg' alt='Snehal Mane' style={{ borderRadius: "100%", width: "60%", height: "60%" }} />
                    <h5 className='text-muted mt-4'>Suraj Mane</h5>
                    <p className='text-muted'>Chief of Education</p>
                </div>
                <div className='col text-center'>
                    <img src='media/images/rushiPatil.svg.jpeg' alt='Aditya Mane' style={{ borderRadius: "100%", width: "65%", height: "60%" }} />
                    <h5 className='text-muted mt-4'>Rushi Patil</h5>
                    <p className='text-muted'>Director Strategy</p>
                </div>
                <div className='col-1'></div>
            </div>

        </div>
    );
}

export default Team;