import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config/api";
import { LANDING_URL } from "../config/urls";

function Menu() {
  const navigate = useNavigate();

  const [selectedMenu, setSelectedMenu] = useState(0);
  const [profileOpen, setProfileOpen] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
  });

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {

    try {
      const res = await axios.get(`${API_URL}/api/auth/verify`,{withCredentials: true});

      if (res.data.status) {
        setUser(res.data.user);
      }

    } catch (err) {
      console.log(err);
    }

  };

  const logout = async () => {

    try {
      await axios.post(`${API_URL}/api/auth/logout`,{},{withCredentials: true});
      window.location.href = `${LANDING_URL}/login`;
    } catch (err) {
      console.log(err);
    }

  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (

    <div className="menu-container">

      <img src="SuRushiLogo.png" alt="" style={{ width: "72px" }} />

      <div className="menus">
        <ul>

          <li>
            <Link className="text-decoration" to="/" onClick={() => setSelectedMenu(0)}>
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>

          <li>
            <Link className="text-decoration" to="/orders" onClick={() => setSelectedMenu(1)}>
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>

          <li>
            <Link className="text-decoration" to="/trades" onClick={() => setSelectedMenu(2)}>
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Trade Book
              </p>
            </Link>
          </li>

          <li>
            <Link className="text-decoration" to="/holdings" onClick={() => setSelectedMenu(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>

          <li>
            <Link className="text-decoration" to="/positions" onClick={() => setSelectedMenu(4)}>
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>

          <li>
            <Link className="text-decoration" to="/funds" onClick={() => setSelectedMenu(5)}>
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>

          <li>
            <Link className="text-decoration" to="/apps" onClick={() => setSelectedMenu(6)}>
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>

        </ul>

      </div>

      <div className="profile-area">

        <div className="profile" onClick={() => setProfileOpen(!profileOpen)}>
          <div className="avatar">
            {user.username ? user.username.charAt(0).toUpperCase() : "U"}
          </div>

          <span className="profile-name">{user.username}</span>
          ▼
        </div>

        {profileOpen && (

          <div className="profile-dropdown">
            <h4>{user.username}</h4>
            <p>{user.email}</p>

            <hr />

            <button>My Profile</button>

            <button>Settings</button>

            <button className="logout-btn" onClick={logout}>Logout</button>

          </div>

        )}
      </div>

    </div>

  );

}

export default Menu;