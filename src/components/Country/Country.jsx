import React from 'react';
import { Link, useNavigate } from "react-router";

const Country = (props) => {
    const {name, population, area, flags, independent, timezones} = props.country;
    const navigate = useNavigate();
    const countryStyle = {
        margin: '20px',
        padding: '20px',
        border: '2px solid orange',
        borderRadius: '20px',
        display: 'flex',
        background: '#f4f4f4',
        boxShadow: '5px 5px 10px rgb(200, 200, 200)',
        alignItems: 'center',
        cursor: 'pointer'
    }
    const buttonStyle = {
        padding: '10px',
        border: 'none',
        outline: 'none',
        cursor: 'pointer',
        background: 'lightsalmon',
        borderRadius: '5px',
    }
    const handleClick = () => {
        navigate(`/country/${name.common}`);
    }
    return (
        <div style={countryStyle} onClick={handleClick}>
            <div style={{height:'fit-content', marginRight: '20px'}}>
                <img src={flags.png} alt={name.common} height="215px"/>
            </div>
            <div>
                <h2 style={{marginTop: '0px'}}>Country: {name.common}</h2>
                <p>Population: {population}</p>
                <p>Area: {area}</p>
                <p>Independent: {independent.toString()}</p>
                <p>Timezones: {timezones.toString()}</p>
              <Link to={`/country/${name.common}`}>
                  <button style={buttonStyle}>See Details Of {name.common}</button>
              </Link>
            </div>
        </div>
    );
};

export default Country;
