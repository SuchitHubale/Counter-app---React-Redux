import React, { useState } from "react";
import Count from "./components/Count";
import Buttons from "./components/Buttons";
import Header from "./components/Header";
import Privacy from "./components/Privacy";
import { useSelector } from "react-redux";
import "./App.css";



const App = () => {
    const privacyState = useSelector((store) => store.privacy)

    return (
        <div className="app-container">
            <Header />
            {privacyState ? <Privacy /> : <Count />}
            <Buttons />
        </div>
    );
};

export default App;