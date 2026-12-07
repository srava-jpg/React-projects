
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Delivery from './Delivery';


 /* We create link as <Link to="/inventory"> Inventory</Link>. Means when in browser it displays Delivery jobPortal Inventory. ANd these are linked to these link. So when we click on inventory then the url change to "http://localhost:3000/inventory" and displays the content related to this
    And <Routes> and <Route> are provided by "React Router DOM". They are used to navigate between different pages of a React application without reloading the entire website  */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Delivery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
