import React, { useEffect, useState } from 'react';
import { useParams } from "react-router";
import Loading from "../Loading/Loading.jsx";

const CountryDetails = () => {
    const {name} = useParams();
    const [country, setCountry] = useState({});
    const { flags, population, capital, independent, timezones} = country;
    const countryName = country.name;
    const [loading, setLoading] = useState(true);
    useEffect(()=> {
        const url = `https://restcountries.com/v3.1/name/${name}`;
        fetch(url)
            .then(res => res.json())
            .then(data => {
                setCountry(data[0]);
                setLoading(false);
            })
    }, []);
    console.log(country)
    return (
        <div style={{textAlign: 'center'}}>
            {
                loading ? <Loading />: <div>
                    <img src={flags.png} />
                    <h1>{countryName.common}</h1>
                    <h3>Population: {population}</h3>
                    <h3>Capital: {capital}</h3>
                    <h3>Independent: {independent.toString()}</h3>
                    <h3>Timezones: {timezones.toString()}</h3>
                </div>
            }
        </div>
    );
};

export default CountryDetails;
