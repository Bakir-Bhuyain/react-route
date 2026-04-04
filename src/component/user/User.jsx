import React from 'react';
import { Link } from 'react-router';

const User = ({ user }) => {
      const { id, name, username, email } = user;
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
            </div>
      );
};

export default User;