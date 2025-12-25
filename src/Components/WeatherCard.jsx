import React from 'react'
import clouds from '../assets/clouds.png'
import clear from '../assets/clear-sky.png'
import mist from '../assets/misty.png'
import rainy from '../assets/rainy-day.png'
import err from '../assets/Error.png'

const WeatherCard = ({city}) => {
    if(!(city && city.weather)){
       return <div className="flex justify-center items-center"><img src={err}/> <p className='text-center text-lg text-red-700'>No such city exists</p></div>
    }
    const condition = city.weather[0].main;

    const getIcon = () => {
    if (condition === "Clouds") return clouds;
    if (condition === "Rain") return rainy;
    if (condition === "Clear") return clear;
    if (condition === "Mist" || condition === "Haze") return mist;
    return clouds;
  };
  return (
    <div className='text-3xl font-bold text-center space-y-7'>
      <h2>{city.name}</h2>
      <div className="flex justify-center">
      <img src={getIcon()} alt="weather" />
      </div>

      <h2>{Math.trunc(city.main.temp)}°C</h2>
      <h2>{city.weather[0].description}</h2>
    </div>
  )
}

export default WeatherCard
