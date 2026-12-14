import React, {useState, useEffect, useCallback} from "react";
import {Link} from "react-router-dom";
import "./styles.css";
import {useParams} from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos () {
    const user = useParams();
    const [userPhotos,setUserPhotos] = useState([]);
    const load = useCallback(
      () => fetchModel(`http://localhost:8081/photosOfUser/${user.userId}`)
        .then(setUserPhotos).catch(console.error),
      [user.userId]
    );
    useEffect(() => {
      load();
    }, [load]);
    return (
      <div>
        {userPhotos.map((item) => (
          <div key={item._id}>
            <p>{new Date(item.date_time).toLocaleString()}</p>    
            <img
              className="user-photo"
              src={`http://localhost:8081/images/${item.file_name}`}
              alt={item.file_name}
            />
            <h4>Comments</h4>
            {item.comments.map((c) => (
            <div key={c._id}>
              <Link to={`/users/${c.user?._id}`}>
                {c.user?.first_name} {c.user?.last_name}
              </Link>
            <span> — {new Date(c.date_time).toLocaleString()}</span>
            <p>{c.comment}</p>
            </div>
            ))}
          <AddComment photoId={item._id} onAdded={load} />
          <hr />
        </div>
        ))}
      </div>
    );
}
function AddComment({ photoId, onAdded }) {
  const [text, setText] = useState("");
  const submit = () => {
    if (!text.trim()) return;
    fetch(`http://localhost:8081/commentsOfPhoto/${photoId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ comment: text }),
    }).then((r) => { if (r.ok) { setText(""); onAdded(); } });
  };
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment" />
      <button onClick={submit}>Add Comment</button>
    </div>
  );
}

export default UserPhotos;
