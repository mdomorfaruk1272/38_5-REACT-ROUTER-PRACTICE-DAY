import React from 'react';
import './Loading.css';

const Loading = () => {
    const loadingStyle = {
        position: 'absolute',
        top: '0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        width: '100vw',
    }
    const backgroundStyle = {
        position: 'absolute',
        top: '0',
        height: '100vh',
        width: '100vw',
        background: 'black',
        opacity: 0.7,
    }
    return (
        <div style={loadingStyle}>
            <div style={backgroundStyle}></div>
            <div className="loader"></div>
        </div>
    );
};

export default Loading;
