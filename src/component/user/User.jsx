import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';
import InfoShow from '../InfoShow/InfoShow';

const User = ({ user }) => {
      const { id, name, username, email } = user;
      const [info, setInfo] = useState(false);

      const infoPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

      const userStyle = {
            border: '2px solid pink',
            borderRadius: '20px',
            padding: '15px',
            margin: '10px'
      }
      return (
            <div style={userStyle}>
                  <h2>{name}</h2>
                  <h4>{username}</h4>
                  <small>{email}</small>
                  <Link to={`/user/${id}`}>User Details</Link>
                  <button onClick={() => setInfo(!info)}>{info ? "Hide" : "show"} Info</button>
                  {
                        info && <Suspense fallback={<span>Loading..</span>}>
                              <InfoShow infoPromise={infoPromise}></InfoShow>
                        </Suspense>
                  }
            </div>
      );
};

export default User;