import React, {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import {
  Divider,
  List,
  ListItem,
} from "@mui/material";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList () {
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({});
    useEffect(() => {
      fetchModel("http://localhost:8081/user/list")
      .then(setUsers)
      .catch(console.error);
    }, []);
    useEffect(() => {
      fetchModel("http://localhost:8081/user/stats")
      .then(setStats)
      .catch(console.error);
    }, []);

    return (
      <div>
        <h1>User List</h1>
        <List component="nav">
          {users.map((item) => (
            <React.Fragment key={item._id}>
              <ListItem>
                  <Link to={`/users/${item._id}`}>{item.first_name} {item.last_name}</Link>
                  <span className="bubble green">{stats[item._id]?.photoCount || 0}</span>
                  <Link to={`/comments/${item._id}`}>
                    <span className="bubble red">{stats[item._id]?.commentCount || 0}</span>
                  </Link>
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </div>
    );
}

export default UserList;
