import React from "react";
import logo from '../assets/logo.png'
import coin from '../assets/dollar.png'


const Navbar = ({coins}) => {
  return (
    <nav className="cus-container flex items-center justify-between pt-12 pb-6">
        <img src={logo} alt="Logo" />
        <div className="flex items-center gap-[48px]">
            <ul className="flex items-center gap-12">
                <li>Home</li>
                <li>Fixtures</li>
                <li>Teams</li>
                <li>Schedules</li>
            </ul>
            <button className="btn flex items-center gap-3">${coins} Coins <img className="w-[20px] h-auto" src={coin} alt="Dollar Coin" /></button>
        </div>
    </nav>
  );
};

export default Navbar;
