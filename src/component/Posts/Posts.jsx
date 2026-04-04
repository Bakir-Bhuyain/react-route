import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../Post/Post';

const Posts = () => {
      const postPromise = useLoaderData();
      return (
            <div>
                  <h2>This is Posts page</h2>
                  {
                        postPromise.map(post => <Post key={post.id} post={post}></Post>)
                  }
            </div>
      );
};

export default Posts;