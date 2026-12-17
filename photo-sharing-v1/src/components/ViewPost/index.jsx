import React, {useState, useEffect, useCallback} from "react";
import {Link, useParams} from "react-router-dom";
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Danh sách post của user (mỗi post = 1 ảnh + comment), sắp xếp theo thời gian.
 * Đầu trang có link Post 1, Post 2... để nhảy tới post tương ứng.
 */
function UserPosts () {
    const {userId} = useParams();
    const [userPosts,setUserPosts] = useState([]);
    const load = useCallback(
      () => fetchModel(`http://localhost:8081/photosOfUser/${userId}`)
        .then(setUserPosts).catch(console.error),
      [userId]
    );
    useEffect(() => {
      load();
    }, [load]);

    const posts = [...userPosts].sort((a, b) => new Date(a.date_time) - new Date(b.date_time));
    return (
      <div>
        <div className="post-nav">
          {posts.map((p, i) => (
            <a key={p._id} href={`#post-${p._id}`}>Post {i + 1}</a>
          ))}
        </div>
        {posts.map((item, i) => (
          <Photo key={item._id} photo={item} number={i + 1} onAdded={load} />
        ))}
      </div>
    );
}

function Photo({photo, number, onAdded}) {
  return (
    <div id={`post-${photo._id}`} className="post">
      <h2>Post {number}</h2>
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

export default UserPosts;
