import React from 'react';
import { Link } from 'react-router';

const Post = ({ post }) => {
      const { title, body, userId, id } = post;
      return (
            <div>
                  {/* <h1>this is single post</h1> */}
                  <div style={{ border: '3px solid pink' }}>
                        <h2>{userId}</h2>
                        <h3>{title}</h3>
                        <h4>{body}</h4>
                        <Link to={`/postDetails/${id}`}><button>Post Details</button></Link>
                  </div>

            </div >
      );
};

export default Post;