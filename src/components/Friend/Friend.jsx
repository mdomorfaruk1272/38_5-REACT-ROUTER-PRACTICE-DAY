import React from 'react';
import { Link, useNavigate } from "react-router";

const Friend = (props) => {
    const {id, name, email} = props.friend;
    const navigate = useNavigate();

    const friendStyle = {
        border: '1px solid purple',
        margin: '20px',
        padding: '20px',
        borderRadius: '20px'
    }

    const handleClick = (friendId) => {
        const url = `/friend/${friendId}`;
        navigate(url);
    }
    return (
        <div style={friendStyle}>
            <h2>Name: {name}</h2>
            <p>email: {email}</p>

            {/*<p>id: <Link to={`/friend/${id}`}>Show Details Of {id}</Link> </p>*/}

            {/*<Link to={`/friend/${id}`}>*/}
            {/*    <button>Show detail of {id}</button>*/}
            {/*</Link>*/}

            <button onClick={()=>handleClick(id)}>Click me</button>
        </div>
    );
};

export default Friend;
