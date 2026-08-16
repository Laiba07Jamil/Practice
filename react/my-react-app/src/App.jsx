import { useState } from 'react';
import './App.css';
import Welcome from "./My Components/header.jsx"; 
import { Card } from './My Components/card.jsx';
import { Greet } from './My Components/greet.jsx';
// Removed unused logo imports and component imports to prevent errors
import { Students } from './ifelse.jsx';
import { Filtering } from './filter.jsx';
import { ShoppingList } from './dynamiclist.jsx';
import { Signup } from './signupform.jsx';
import { Home } from './home.jsx';
import { About } from './about.jsx';
import { Contact } from './contact.jsx';
import {BrowserRouter , Routes ,Route} from "react-router-dom";
import { Link } from 'react-router-dom';
import { Component } from './q1.jsx';
import { UseUpdateEffect } from './q2.jsx';
import { PhonenumberInput } from './q3.jsx';
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <PhonenumberInput/>
    {/* <Signup/>
     <ShoppingList/>
      <Filtering/>
      <Students/>
      <Greet loggedIN = 'true'></Greet>
      <Card name = "Laiba">
        <Welcome name="Laiba Jamil" />
        <section>
          <p>Helll NAHHH!!</p>
        </section>
      </Card>
      <Card name = "Hassan">
        <Welcome name="Hassan Bin Jamil"/>
      </Card> */}

      {/* <BrowserRouter>
         <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<About/>}/>
         </Routes>
      </BrowserRouter> */}
    </>

  );
}

// function Navbar(){
//   return(
//     <div>
//       <Link to="/">Home</Link>
//       <Link to="/contact">Contact</Link>
//       <Link to="/about">About</Link>
//     </div>
//   )
// }

export default App;


