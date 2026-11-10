
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Delivery from './Delivery';
import JobPortalMainpage from './JobPortal.jsx/JobPortalMainpage';

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/delivery"> Delivery </Link>
                
                <Link to="/jobportal"> jobPortal</Link>
            </nav>

            <Routes>
                <Route path="/delivery" element={<Delivery />} />
                <Route path="/jobportal" element={<JobPortalMainpage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
