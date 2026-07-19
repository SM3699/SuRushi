import React from 'react';

function Hero() {
    return (
        <div style={{ height: "190px", backgroundColor: "#F6F6F6" }}>
            <div className='container'>
                <div className="row align-items-center mb-1">
                    <div className="col-8">
                        <h2 className="headingTitle mt-4 mb-4">Support Portal</h2>
                    </div>

                    <div className="col-4 text-end mt-4 mb-4">
                        <button className="btn btn-primary px-4 py-2">My tickets</button>
                    </div>
                </div>

                <div className="row mb-1">
                    <div className="col-12">
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <i class="fa fa-search" aria-hidden="true"></i>
                            </span>
                            <input type="text" className="form-control border-start-0" placeholder="Eg: How do I open my account, How do I activate F&O..." />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Hero;