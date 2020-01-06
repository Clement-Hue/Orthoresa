import React, { Component } from 'react';
import Navbar from "./Navbar";
import ReactDOM from "react-dom";



class Header extends Component 
{

  render()
  {
    return (
        <header>
            <Navbar/>
        </header>
    );
  }
}

export default Header;
