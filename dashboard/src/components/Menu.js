import React, { useState } from "react";
import { Link } from "react-router-dom";



function Menu() {

  const [selectedMenu, setSelectedMenu] = useState();
  const [isProfileDropdownOpen, SetIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  }

  const handleProfileClick = () => {
    SetIsProfileDropdownOpen(!isProfileDropdownOpen);
  }

  const menuClass = "menu";
  const activeMenuClass = "menu selected"

  return (
    <div className="menu-container">
      <img src="SuRushiLogo.png" style={{ width: "75px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link className="text-decoration" to='/' onClick={() => handleMenuClick(0)}>
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link className="text-decoration" to='/orders' onClick={() => handleMenuClick(1)}>
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link className="text-decoration" to='/holdings' onClick={() => handleMenuClick(2)}>
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link className="text-decoration" to='/positions' onClick={() => handleMenuClick(3)}>
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link className="text-decoration" to='/funds' onClick={() => handleMenuClick(4)}>
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link className="text-decoration" to='/apps' onClick={() => handleMenuClick(5)}>
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
          {/* <li>
            <div className="profile" onClick={handleProfileClick}>
              <div className="avatar">SM</div>
              <p className="username">USERID</p>
            </div>
          </li> */}
        </ul>
        <hr />
        {isProfileDropdownOpen}
      </div>
    </div>
  );
};


export default Menu;