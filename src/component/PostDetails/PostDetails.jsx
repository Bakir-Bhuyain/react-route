import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
      const post = useLoaderData();
      // console.log("these are the posts", post);
      const navigate = useNavigate();
      return (
            <div>
                  <h2>This is post details</h2>
                  <h3>
                        {post.title}
                  </h3>
                  <p>{post.body}</p>
                  <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
      );
};

export default PostDetails;