import { theme } from "../contexts/ThemeContext.jsx";
import React, { useContext } from "react";

export default function useDarktheme(){

    return useContext(theme);
}