import React from 'react';

function CreateTicket() {
    return (
        <div className='container  mt-4 mb-5'>
            <div className='row'>
                <div className='col-9'>
                    <div className='row  mt-5 mb-3'>
                        <div className="col-11">
                            <div className="accordion" id="accountAccordion">
                                <div className="accordion-item custom-accordion">
                                    <h3 className="accordion-header border-bottom">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accountOpening">
                                            <i class="fa fa-plus-circle me-3 fs-4 text-primary" aria-hidden="true"></i>
                                            <span className="fs-5">Account Opening</span>
                                        </button>
                                    </h3>

                                    <div id="accountOpening" className="accordion-collapse collapse " data-bs-parent="#accountAccordion">
                                        <div className="accordion-body">
                                            <ul className="faq-list">
                                                <li><a href="#">Resident individual</a></li>
                                                <li><a href="#">Minor</a></li>
                                                <li><a href="#">Non Resident Indian (NRI)</a></li>
                                                <li><a href="#">Company, Partnership, HUF and LLP</a></li>
                                                <li><a href="#">Glossary</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='row    mt-4 mb-4'>
                        <div className="col-11">
                            <div className="accordion" id="yourAccount">
                                <div className="accordion-item custom-accordion">
                                    <h3 className="accordion-header border-bottom">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#yourAcc">
                                            <i class="fa fa-user-circle-o me-3 fs-4 text-primary" aria-hidden="true"></i>
                                            <span className="fs-5">Your SuRushi Account</span>
                                        </button>
                                    </h3>

                                    <div id="yourAcc" className="accordion-collapse collapse " data-bs-parent="#yourAccount">
                                        <div className="accordion-body">
                                            <ul className="faq-list">
                                                <li><a href="#">Your Profile</a></li>
                                                <li><a href="#">Account modification</a></li>
                                                <li><a href="#">Client Master Report (CMR) and Depository Participant (DP)</a></li>
                                                <li><a href="#">Nomination</a></li>
                                                <li><a href="#">Transfer and conversion of securities</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='row    mt-4 mb-4'>
                        <div className="col-11">
                            <div className="accordion" id="kite">
                                <div className="accordion-item custom-accordion">
                                    <h3 className="accordion-header border-bottom">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#kiteSection">
                                            <i class="fa fa-chevron-left me-3 fs-4 text-primary" aria-hidden="true"></i>
                                            <span className="fs-5">Kite</span>
                                        </button>
                                    </h3>

                                    <div id="kiteSection" className="accordion-collapse collapse " data-bs-parent="#kite">
                                        <div className="accordion-body">
                                            <ul className="faq-list">
                                                <li><a href="#">IPO</a></li>
                                                <li><a href="#">Trading FAQs</a></li>
                                                <li><a href="#">Margin Trading Facility (MTF) and Margins</a></li>
                                                <li><a href="#">Charts and orders</a></li>
                                                <li><a href="#">Alerts and Nudges</a></li>
                                                <li><a href="#">General</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='row    mt-4 mb-4'>
                        <div className="col-11">
                            <div className="accordion" id="funds">
                                <div className="accordion-item custom-accordion">
                                    <h3 className="accordion-header border-bottom">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fundSection">
                                            <i class="fa fa-inr me-3 fs-4 text-primary" aria-hidden="true"></i>
                                            <span className="fs-5">Funds</span>
                                        </button>
                                    </h3>

                                    <div id="fundSection" className="accordion-collapse collapse " data-bs-parent="#funds">
                                        <div className="accordion-body">
                                            <ul className="faq-list">
                                                <li><a href="#">Add money</a></li>
                                                <li><a href="#">Withdraw money</a></li>
                                                <li><a href="#">Add bank accounts</a></li>
                                                <li><a href="#">eMandates</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='row    mt-4 mb-4'>
                        <div className="col-11">
                            <div className="accordion" id="console">
                                <div className="accordion-item custom-accordion">
                                    <h3 className="accordion-header border-bottom">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#consoleSection">
                                            <i class="fa fa-circle-o-notch me-3 fs-4 text-primary" aria-hidden="true"></i>
                                            <span className="fs-5">Console</span>
                                        </button>
                                    </h3>

                                    <div id="consoleSection" className="accordion-collapse collapse " data-bs-parent="#console">
                                        <div className="accordion-body">
                                            <ul className="faq-list">
                                                <li><a href="#">Portfolio</a></li>
                                                <li><a href="#">Corporate actions</a></li>
                                                <li><a href="#">Funds statement</a></li>
                                                <li><a href="#">Reports</a></li>
                                                <li><a href="#">Profile</a></li>
                                                <li><a href="#">Segments</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='row   mt-4 mb-4'>
                        <div className="col-11">
                            <div className="accordion" id="coin">
                                <div className="accordion-item custom-accordion">
                                    <h3 className="accordion-header border-bottom">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#coinSection">
                                            <i class="fa fa-circle-o me-3 fs-4 text-primary" aria-hidden="true"></i>
                                            <span className="fs-5">Coin</span>
                                        </button>
                                    </h3>

                                    <div id="coinSection" className="accordion-collapse collapse " data-bs-parent="#coin">
                                        <div className="accordion-body">
                                            <ul className="faq-list">
                                                <li><a href="#">Mutual funds</a></li>
                                                <li><a href="#">National Pension Scheme (NPS)</a></li>
                                                <li><a href="#">Fixed Deposit (FD)</a></li>
                                                <li><a href="#">Features on Coin</a></li>
                                                <li><a href="#">Payments and Orders</a></li>
                                                <li><a href="#">General</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Left */}
                <div className='col-3 mt-5 mb-5'>
                    <p>
                        <ul className='p-2' style={{ backgroundColor: "#e2c49c", borderLeft: "10px solid #FF9100" }}>
                            <li><a href=''>Surveillance measure on scrips - July 2026</a></li>
                            <li><a href=''>Current Buybacks - July 2026</a></li>
                        </ul>
                    </p>

                    <div className='row mt-4 mb-4'>
                        <div className="col mt-4">
                            <div className="accordion">
                                <div className="accordion-item custom-accordion">
                                    <h4 className="text-muted fs-6 p-2 pb-2" style={{ backgroundColor: "#F6F6F6" }}> Quick Links </h4>
                                    <ol className="faq-list-number ms-1">
                                        <li><a href="#">Track account opening</a></li>
                                        <li><a href="#">Track segment activation</a></li>
                                        <li><a href="#">Intraday margins</a></li>
                                        <li><a href="#">kite user manual</a></li>
                                        <li><a href="#">Learn how to create a ticket</a></li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default CreateTicket;