import React from "react";
import { useEffect, useState } from "react";
import Selector from "./Selector";
import Card from "./Card";
import CardsShimmer from "./CardsShimmer.jsx";
import "./CardsSimmer.css";
import { useOutletContext } from "react-router-dom";
import useDarktheme from "../hooks/useDarkTheme.jsx";



export default function Home() {
  const [text, setText] = useState("");
  
  const [Countries, setCountries] = useState([]);
  const  [dark, setDark]=useDarktheme();

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,currencies,cca3,flags,region,languages,borders,population",
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
      });
  }, []);
  return (
    <>
      <main className={dark ? "dark" : " "}>
        <Selector text={text} setText={setText} />
        {Countries.length === 0 ? (
          <CardsShimmer />
        ) : (
          <div className="countries-container">
            {Countries.filter((country) =>
              country.name.common.toLowerCase().includes(text.toLowerCase())
              ||
              country.region.toLowerCase().includes(text.toLowerCase())
            )

              .map((country) => (
                <Card
                  key={country.cca3}
                  name={country.name.common}
                  image={country.flags.svg}
                  region={country.region}
                  population={country.population}
                  capital={country.capital}
                  data={country}
                />
              ))}
          </div>
        )}
      </main>
    </>
  );
}
