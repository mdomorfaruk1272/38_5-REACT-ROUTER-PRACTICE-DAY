import React from 'react';
import { Link } from "react-router";

const Friend = (props) => {
    const {id, name, email} = props.friend;
    const friendStyle = {
        border: '1px solid purple',
        margin: '20px',
        padding: '20px',
        borderRadius: '20px'
    }
    return (
        <div style={friendStyle}>
            <h2>Name: {name}</h2>
            <p>email: {email}</p>
            <p>id: <Link to={`/friend/${id}`}>Show Details Of {id}</Link> </p>
        </div>
    );
};

export default Friend;
