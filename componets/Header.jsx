import React, { useContext, useState } from "react";
import { theme } from "../contexts/ThemeContext";

export const Header = () => {
  
   const [dark, setDark]=useContext(theme);
    
  function changeTheme() {
    if (!dark) {
      setDark(true)
    } else {
      setDark(false)
    }
      localStorage.setItem("dark", JSON.stringify(!dark));
  }
  return (
    <header className={(dark)? "header-container dark" :"header-container"}>
      <div className="header-content">
        <h2 className="title">Where in the World?</h2>
        <p className="theme-swicher"  onClick={changeTheme}>
          {dark ?  <i className="fa-regular fa-moon"></i> : <i className="fa-regular fa-sun"></i>}
          Dark Mode
        </p>
      </div>
    </header>
  );
};
