import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({ post }) => {
      const { title, body, userId, id } = post;

      const navigate = useNavigate();

      const handleNavigate = () => {
            navigate(`/postDetails/${id}`)
      }

      return (
            <div>
                  {/* <h1>this is single post</h1> */}
                  <div style={{ border: '3px solid pink' }}>
                        <h2>{userId}</h2>
                        <h3>{title}</h3>
                        <h4>{body}</h4>
                        <Link to={`/postDetails/${id}`}><button>Post Details</button></Link>
                        <button onClick={handleNavigate}>Details of. {id}</button>
                  </div>

            </div >
      );
};

export default Post;