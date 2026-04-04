import React from 'react';
import { useLoaderData } from 'react-router';
import User from '../user/User';

const Users = () => {
      const usersPromise = useLoaderData();
      // console.log(usersPromise);
      return (
            <div>
                  <h1>This is users Page</h1>
                  {
                        usersPromise.map(user  => <User key={user.id} user={user}></User>)
                  }
            </div>
      );
};

export default Users;