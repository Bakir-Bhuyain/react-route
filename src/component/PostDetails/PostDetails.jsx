import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetails = () => {
      const post = useLoaderData();
      // console.log("these are the posts", post);
      return (
            <div>
                  <h2>This is post details</h2>
                  <h3>
                        {post.title}
                  </h3>
                  <p>{post.body}</p>
            </div>
      );
};

export default PostDetails;