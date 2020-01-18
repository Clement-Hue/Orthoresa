import React, { Component } from 'react';
import NavigationBar from "./NavigationBar";
import ReactDOM from "react-dom";



class Header extends Component 
{

  render()
  {
    return (
        <header>
            <NavigationBar />
        </header>
    );
  }
}

export default Header;
