import React, {useState, useEffect} from "react";
import {Link, useParams} from "react-router-dom";
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserComments: các comment do user viết, kèm thumbnail ảnh.
 */
function UserComments () {
    const {userId} = useParams();
    const [comments, setComments] = useState([]);
    useEffect(() => {
      fetchModel(`http://localhost:8081/commentsOfUser/${userId}`)
        .then(setComments).catch(console.error);
    }, [userId]);

    return (
      <div>
        <h3>Comments</h3>
        {comments.map((c) => (
          <Link
            key={c._id}
            className="comment-row"
            to={`/photos/${c.photo.user_id}/photo/${c.photo._id}`}
          >
            <img className="thumb" src={`http://localhost:8081/images/${c.photo.file_name}`} alt={c.photo.file_name} />
            <div>
              <p>{c.comment}</p>
              <span>{new Date(c.date_time).toLocaleString()}</span>
            </div>
          </Link>
        ))}
      </div>
    );
}

export default UserComments;
