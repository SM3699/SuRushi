import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <div className='footer'>
            <div className='container'>
                <div className='row mt-4'>
                    <div className='col-3'>
                        <Link to="/">
                            <img src='media/images/SuRushiLogo.png' alt='Logo' style={{ width: "50%"}} />
                        </Link>
                        <p className='mt-4 black-60' style={{ fontSize: "13px" }}>© 2021 - 2026, SuRushi Broking Ltd .  <br/>All rights reserved. </p>
                        <div className='row p-2'>
                            <div className='col'><i class="fa fa-twitter" aria-hidden="true"></i></div>
                            <div className='col'><i class="fa fa-facebook-official" aria-hidden="true"></i></div>
                            <div className='col'><i class="fa fa-instagram" aria-hidden="true"></i></div>
                            <div className='col me-5'><i class="fa fa-linkedin" aria-hidden="true"></i></div>
                        </div>
                        <div className='row mt-3 p-2'>
                            <div className='col'><i class="fa fa-youtube-play" aria-hidden="true"></i></div>
                            <div className='col'><i class="fa fa-whatsapp" aria-hidden="true"></i></div>
                            <div className='col'><i class="fa fa-telegram" aria-hidden="true"></i></div>
                            <div className='col me-5'></div>
                        </div>
                        <div className='mt-4 pt-1'>
                            <a href='' className='textDecoration mt-3'> <img src='media/images/googlePlayBadge.svg' style={{ width: '40%' }} /> </a>
                            <a href='' className='textDecoration mt-3'> <img src='media/images/appstoreBadge.svg' style={{ width: '40%' }} /> </a>
                        </div>
                    </div>
                    <div className='col'>
                        <h5 className='headingTitle fs-5'>Account</h5>
                        <Link to="/signup" className='footer-links'>Open demat account</Link>
                        <a href='#' className='footer-links'>Minor demat account</a>
                        <a href='#' className='footer-links'>NRI demat account</a>
                        <a href='#' className='footer-links'>HUF demat account</a>
                        <a href='#' className='footer-links'>Commodity</a>
                        <a href='#' className='footer-links'>Dematerialisation</a>
                        <a href='#' className='footer-links'>Fund transfer</a>
                        <a href='#' className='footer-links'>MTF</a>
                    </div>
                    <div className='col'>
                        <h5 className='headingTitle fs-5'>Support</h5>
                        <a href='#' className='footer-links'>Contact us</a>
                        <Link to="/support" className='footer-links'>Support portal</Link>
                        <a href='#' className='footer-links'>How to file a complaint?</a>
                        <a href='#' className='footer-links'>Status of your complaints</a>
                        <a href='#' className='footer-links'>Bulletin</a>
                        <a href='#' className='footer-links'>Circular</a>
                        <a href='#' className='footer-links'>Z-Connect blog</a>
                        <a href='#' className='footer-links'>Downloads</a>
                    </div>
                    <div className='col'>
                        <h5 className='headingTitle fs-5'>Company</h5>
                         <Link to="/about" className='footer-links'>About</Link>
                        <a href='#' className='footer-links'>Philosophy</a>
                        <a href='#' className='footer-links'>Press & media</a>
                        <a href='#' className='footer-links'>Careers</a>
                        <a href='#' className='footer-links'>SuRushi Cares (CSR)</a>
                        <a href='#' className='footer-links'>SuRushi.tech</a>
                        <a href='#' className='footer-links'>Open source</a>
                        <a href='#' className='footer-links'>Referral program</a>
                    </div>
                    <div className='col'>
                        <h5 className='headingTitle fs-5'>Quick Links</h5>
                        <a href='#' className='footer-links'>Upcoming IPOs</a>
                        <a href='#' className='footer-links'>Brokerage charges</a>
                        <a href='#' className='footer-links'>Market holidays</a>
                        <a href='#' className='footer-links'>Economic calendar</a>
                        <a href='#' className='footer-links'>Calculators</a>
                        <a href='#' className='footer-links'>Markets</a>
                        <a href='#' className='footer-links'>Sectors</a>
                        <a href='#' className='footer-links'>Gift Nifty</a>
                    </div>
                </div>
                <div className='m-5'></div>
                <p className='footer-para'>SuRushi Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through SuRushi Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: SuRushi Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href=''>complaints@SuRushi.com</a>, for DP related to <a href=''>dp@SuRushi.com.</a> Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>
                <p className='footer-para'>Procedure to file a complaint on <a href=''>SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>
                <p className='footer-para'> <a href=''>Smart Online Dispute Resolution | Grievances Redressal Mechanism</a></p>
                <p className='footer-para'>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
                <p className='footer-para'>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>
                <p className='footer-para'>India's largest broker based on networth as per NSE. <a href=''>NSE broker factsheet</a></p>
                <p className='footer-para'>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of SuRushi and offering such services, please <a href=''>create a ticket here.</a></p>
                <p className='footer-para'>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>
                <p className='footer-para'>Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. SuRushi Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).</p>
            </div>
        </div>
    );
}

export default Footer;