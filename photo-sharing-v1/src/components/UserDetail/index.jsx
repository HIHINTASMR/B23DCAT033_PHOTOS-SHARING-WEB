import React from "react";

import "./styles.css";
import {useParams, useNavigate} from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
    const [user,setUser] = useState([]);
    const navigate = useNavigate();
    const {userId} = useParams();
    useEffect(() => {
        setUser([]);
        fetchModel(`http://localhost:8081/user/${userId}`)
        .then(setUser)
        .catch(console.error);
    }, [userId]);

    return (
        <>
          <p> {user.first_name}</p>
          <p> {user.last_name}</p>
          <p> {user.location}</p>
          <p> {user.description}</p>
          <p> {user.occupation}</p>
          {user._id && (
            <>
              <button onClick={() => navigate(`/photos/${user._id}`)}>Photos</button>
              <button onClick={() => navigate(`/posts/${user._id}`)}>View Post</button>
            </>
          )}
        </>
    );
}

export default UserDetail;
