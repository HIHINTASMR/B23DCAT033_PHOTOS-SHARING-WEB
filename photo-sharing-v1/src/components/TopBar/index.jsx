import React, {useState, useEffect, useRef} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography } from "@mui/material";

import "./styles.css";

const matchPath = (pathname) => pathname.match(/^\/(users|photos|posts|comments)\/([^/]+)/);

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar ( {user, setUser, advanced, setAdvanced} ) {
  const location = useLocation();
  const match = matchPath(location.pathname);
  const [name, setName] = useState("");
  const fileRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
      const current = matchPath(location.pathname);
      if (!current) { setName(""); return;}
      fetch(`http://localhost:8081/user/${current[2]}`, { credentials: "include" })
      .then(res => res.json())
      .then((u) => setName(u.first_name ? `${u.first_name} ${u.last_name}` : ""))
      .catch(console.error);
  }, [location.pathname]);
  const logout = () => {
    fetch("http://localhost:8081/admin/logout", { method: "POST", credentials: "include" })
    .then(() => setUser(null));
  };
  const uploadPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("photo", file);
    fetch("http://localhost:8081/photos/new", { method: "POST", credentials: "include", body: fd })
    .then(() => navigate(`/photos/${user._id}`));
  };
    return (
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Typography variant="h5" color="inherit">
            Nguyễn Đình Cương_B23DCAT033
          </Typography>
          <div style={{ flexGrow: 1, textAlign: "center" }}>
          <p>
              {user ? `Hi ${user.first_name}` : "Please Login"}
          </p> 
          {user && (
            <>
              <button onClick={() => fileRef.current.click()}>Add Photo</button>
              <input ref={fileRef} type="file" style={{ display: "none" }} onChange={uploadPhoto} />
              <button onClick={logout}>Logout</button>
              <label>
                <input type="checkbox" checked={advanced} onChange={(e) => setAdvanced(e.target.checked)} />
                Enable Advanced Features
              </label>
            </>
          )}
          </div>
          {user && (
            <h1 sx={{ marginLeft: "auto" }}>
              {match?.[1] === "photos" ? (name ? `Photos of ${name}` : "")
                : match?.[1] === "posts" ? (name ? `Posts of ${name}` : "")
                : match?.[1] === "comments" ? (name ? `Comments of ${name}` : "") : name}
            </h1>
          )}
        </Toolbar>
      </AppBar>
    );
}

export default TopBar;
