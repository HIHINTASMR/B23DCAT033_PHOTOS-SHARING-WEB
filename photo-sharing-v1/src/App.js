import './App.css';
import React, {useState, useEffect} from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import UserComments from "./components/UserComments";
import UserPosts from "./components/ViewPost";

const App = (props) => {
  const [user, setUser] = useState(undefined);
  const [advanced, setAdvanced] = useState(false);
  useEffect(() => {
  fetch("http://localhost:8081/admin/check", { credentials: "include" })
    .then((r) => (r.ok ? r.json() : null))
    .then(setUser)
    .catch(() => setUser(null));
  }, []);
  if (user === undefined) return null;
  return (
    <Router>
    <div>
      <Grid container spacing={2}>
        <Grid item xs={12}>
        <TopBar user={user} setUser={setUser} advanced={advanced} setAdvanced={setAdvanced} />
        </Grid>
        <div className="main-topbar-buffer" />
        {!user ? (
        <Grid item xs={12}>
          <Paper className="main-grid-item">
            <LoginRegister setUser={setUser} />
          </Paper>
        </Grid>
        ) : (
        <>
        <Grid item sm={3}>
          <Paper className="main-grid-item">
            <UserList />
          </Paper>
        </Grid>
        <Grid item sm={9}>
          <Paper className="main-grid-item">
            <Routes>
              <Route
                  path="/users/:userId"
                  element = {<UserDetail />}
              />
              <Route
                  path="/photos/:userId"
                  element = {<UserPhotos advanced={advanced} />}
              />
              <Route
                  path="/photos/:userId/photo/:photoId"
                  element = {<UserPhotos advanced={advanced} />}
              />
              <Route
                  path="/posts/:userId/"
                  element = {<UserPosts />}
              />
              <Route path="/comments/:userId" element={<UserComments />} />
              <Route path="/users" element={<UserList />} />
            </Routes>
          </Paper>
        </Grid>
          </>
        )}
      </Grid>
    </div>
    </Router>
  );
}

export default App;
