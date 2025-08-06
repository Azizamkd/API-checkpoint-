import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserList() {
  // State to store list of users
  const [listOfUsers, setListOfUsers] = useState([]);

  // Fetch users when component mounts
  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        // Save data in state
        setListOfUsers(response.data);
      })
      .catch((error) => {
        console.error('Error fetching users:', error);
      });
  }, []); // Empty dependency means run once on mount

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>User List</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {listOfUsers.map((user) => (
          <li
            key={user.id}
            style={{
              background: '#f4f4f4',
              marginBottom: '10px',
              padding: '15px',
              borderRadius: '5px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}
          >
            <strong>{user.name}</strong> <br />
            <em>{user.email}</em> <br />
            <small>{user.company.name}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
