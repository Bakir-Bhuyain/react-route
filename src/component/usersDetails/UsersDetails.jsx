import React from 'react';
import { useLoaderData } from 'react-router';

const UsersDetails = () => {
      const user = useLoaderData()
      const {name, website} = user;
      console.log('user details', user);
      return (
            <div>
                  <h3>This is user details</h3>
                  <h4>Name : {name}</h4>
                  <p>Website : {website}</p>

            </div>
      );
};

export default UsersDetails;