
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ResumeApp from './ResumeAnalyserProject.jsx/ResumeJsx';
import Stock from './InventoryManagementProject.jsx/StockJsx';
import LowStock from './InventoryManagementProject.jsx/LowStockJsx';
import FrontendPage from './InventoryManagementProject.jsx/FrontendPageJsx';
import Sales from './InventoryManagementProject.jsx/SalesPageJsx';
import Delivery from './Delivery';
import JobPortalMainpage from './JobPortal.jsx/JobPortalMainpage';

 /* We create link as <Link to="/inventory"> Inventory</Link>. Means when in browser it displays Delivery jobPortal Inventory. ANd these are linked to these link. So when we click on inventory then the url change to "http://localhost:3000/inventory" and displays the content related to this
    And <Routes> and <Route> are provided by "React Router DOM". They are used to navigate between different pages of a React application without reloading the entire website  */
function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/delivery"> Delivery </Link>
                
                <Link to="/jobportal"> jobPortal</Link>

                <Link to="/inventory">Inventory</Link>     
                <Link to="/resume"> Resume analyser </Link>
                
            </nav>

            <Routes>
                <Route path="/delivery" element={<Delivery />} />
                <Route path="/jobportal" element={<JobPortalMainpage />} />
                <Route path="/inventory" element={<FrontendPage />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/resume" element={<ResumeApp />} />
                <Route path="/stock" element={<Stock />} />
                <Route path="/lowStock" element={<LowStock/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
