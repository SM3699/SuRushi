import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className='Container my-4'>
            <div className='row text-center'>
                <div className='col'>
                    <h3 className='headingTitle'>404</h3>
                    <h2 className='headingTitle'>Kiaan couldn’t find that page</h2>
                    <h4 className='headingTitle'>We couldn’t find the page you were looking for. Visit <Link to='/'>Zerodha’s home page</Link></h4>
                </div>
            </div>
        </div>
    );
}

export default NotFound;