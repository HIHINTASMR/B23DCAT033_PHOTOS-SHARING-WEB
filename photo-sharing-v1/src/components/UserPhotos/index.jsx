import React, {useState, useEffect, useCallback} from "react";
import {Link, useNavigate} from "react-router-dom";
import "./styles.css";
import {useParams} from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos ({advanced}) {
    const user = useParams();
    const navigate = useNavigate();
    const [userPhotos,setUserPhotos] = useState([]);
    const load = useCallback(
      () => fetchModel(`http://localhost:8081/photosOfUser/${user.userId}`)
        .then(setUserPhotos).catch(console.error),
      [user.userId]
    );
    useEffect(() => {
      load();
    }, [load]);
    const index = Math.max(0, userPhotos.findIndex((p) => p._id === user.photoId));
    const list = advanced ? userPhotos.slice(index, index + 1) : userPhotos;
    return (
      <div>
        {advanced && userPhotos.length > 0 && (
          <div>
            <button disabled={index === 0}
              onClick={() => navigate(`/photos/${user.userId}/photo/${userPhotos[index - 1]._id}`)}>Previous</button>
            <button disabled={index === userPhotos.length - 1}
              onClick={() => navigate(`/photos/${user.userId}/photo/${userPhotos[index + 1]._id}`)}>Next</button>
            <span> {index + 1} / {userPhotos.length}</span>
          </div>
        )}
        {list.map((item) => (
          <Photo key={item._id} photo={item} onAdded={load} />
        ))}
      </div>       
    );
}

function Photo({photo, onAdded}) {
  return (
    <div>
      <p>{new Date(photo.date_time).toLocaleString()}</p>
      <img
        className="user-photo"
        src={`http://localhost:8081/images/${photo.file_name}`}
        alt={photo.file_name}
      />
      <h4>Comments</h4>
      {photo.comments.map((c) => (
        <div key={c._id}>
          <Link to={`/users/${c.user?._id}`}>
            {c.user?.first_name} {c.user?.last_name}
          </Link>
          <span> — {new Date(c.date_time).toLocaleString()}</span>
          <p>{c.comment}</p>
        </div>
      ))}
      <AddComment photoId={photo._id} onAdded={onAdded} />
      <hr />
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
