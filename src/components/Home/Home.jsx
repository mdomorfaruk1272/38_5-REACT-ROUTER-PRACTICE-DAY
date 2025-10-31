import React, { useEffect, useState } from 'react';
import Country from "../Country/Country.jsx";
import Loading from "../Loading/Loading.jsx";

const Home = () => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        const url = 'https://restcountries.com/v3.1/independent?status=true';
        const url2 = 'https://restcountries.com/v3.1/independent?status=false';
        fetch(url)
            .then(res => res.json())
            .then(data => {
                fetch(url2)
                    .then(res => res.json())
                    .then(data2 => {
                        const allCountries = [...data, ...data2];
                        setCountries(allCountries)
                        setLoading(false);
                    });
            });
    }, []);
    return (
        <div>
            <h1>Countries: {countries.length}</h1>
            {
               loading ? <Loading /> :  countries.map(country => <Country key={country.cca2} country={country}></Country>)
            }
        </div>
    );
};

export default Home;
