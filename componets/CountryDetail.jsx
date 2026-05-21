import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useOutletContext, useParams } from "react-router-dom";
import CountryDetailShimmer from "./CountryDetailShimmer";
import './CountryDetailShimmer.css'
import useDarktheme from "../hooks/useDarkTheme";
export default function CountryDetail() {
  const { country } = useParams();
  const countryName = country;
  const {state}=useLocation();
  // const theme=useOutletContext();
  const [dark,setDark]=useDarktheme();

  let [countryData, setcountryData] = useState(null);


   async function UpdateCountryData(data){
     const borders = data.borders || [];
      
      const borderPromises = borders.map((border) => {
        return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
          .then((resp) => resp.json());
      });

      const bordersData = await Promise.all(borderPromises);
      
      const borderCountries = bordersData.map(
        ([info]) => info.name.common
      );

        setcountryData({
          name: data.name.common,
          nativeName: Object.values(data.name.nativeName)[0]?.common || 'N/A',
          population: data.population,
          region: data.region,
          flag: data.flags.svg,
          subregion: data?.subregion || 'N/A',
          capitals: data.capital?.join(", ") || 'N/A',
          domains: data.tld?.[0],
          currencies: Object.values(data.currencies)[0]?.name || 'N/A',
            languages: Object.values(data.languages || {}).join(", ") || "N/A",
          borders:  borderCountries,
        });
  }

  useEffect(() => {

    if(state){
      console.log(state.countryData);
   UpdateCountryData(state.countryData);
   return ;
    }
    async function fetchCountry() {
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${countryName}`,
        );
        const [data] = await res.json();

    
         await UpdateCountryData(data);

      } catch (err) {
        console.log(err);
      }
    }
    fetchCountry();
  }, [countryName]);

  return countryData === null ? (
    <CountryDetailShimmer/>
  ) : (
    <main className={dark ? "dark" : " "}>
      <div  className="country-details-container">
        <span className="back-btn" onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left"></i>Back
        </span>
        <div className="country-details">
        
          <img src={countryData?.flag} alt="" />
          <div className="details-text-container">
            <h1>{countryData.name}</h1>
            <div className="details-text">
              <span>
                <b>Native Name: </b>
                <span className="hi">{countryData.nativeName}</span>
              </span>
              <span>
                <b>Population: </b>
                <span className="population">{countryData.population}</span>
              </span>
              <span>
                <b>Region: </b>
                <span className="region">{countryData.region}</span>
              </span>
              <span>
                <b>Sub Region: </b>
                <span className="sub-region">{countryData.subregion}</span>
              </span>
              <span>
                <b>Capital: </b>
                <span className="capital">{countryData.capitals}</span>
              </span>
              <span>
                <b>Top Level Domain: </b>
                <span className="top-level-domain">{countryData.domains}</span>
              </span>
              <span>
                <b>Currencies: </b>
                <span className="currencies">{countryData.currencies}</span>
              </span>
              <span>
                <b>Languages: </b>
                <span className="languages">{countryData.languages}</span>
              </span>
            </div>

            {countryData?.borders?.length > 0 && (
              <div className="border-countries">
                <b>Border: </b>

                {countryData.borders.map((border) => (
                  <Link key={border} to={`/${border}`}>
                    {border}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
