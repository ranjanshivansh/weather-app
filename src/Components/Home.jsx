import React, { useState } from 'react'
import Header from './Header'
import Input from './Input'
import axios from 'axios'
import WeatherCard from './WeatherCard'
import Error from './Error'
import Loading from './Loading'
import errr from '../assets/Error.png'

const Home = () => {
    const [searchCity,setSearchCity]=useState();
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState("");
    const [citydetails,setCityDetails]=useState();

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const API="https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

    const getWeather=async()=>{
        try{
        setError("");
        setLoading(true);
        const response=await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params:{
                    q:searchCity,
                    appid:API_KEY,
                    units:"metric",
                },
            }
        );
        console.log(response.data);
        setCityDetails(response.data);
    }catch(err){
        if(err.response && err.response.status==="404"){
            setError("City not Found");
            setCityDetails(null);
        }else{
            setError("Unable to fetch weather data");
        }
    }finally{
        setLoading(false);
        
    }
    }
    const getSearchCity=(e)=>{
        const value=e.target.value;
        console.log(value);
        setSearchCity(value);
    }
  return (
    
    <div className='space-y-4 bg-linear-to-b from-blue-200 to-white
 h-full'>
      <Header/>
      <Input changeHandler={getSearchCity} handleChange={getWeather}/>
      {loading && <Loading />}

        {!loading && error && (
        <div className="flex justify-center">
        <p className="text-red-700 text-lg text-center font-semibold">
           {error}
            <img src={errr}/>
            
        </p>
        </div> 
        )}

        {!loading && !error && !searchCity && (
        <p className="text-gray-700 text-lg text-center">
            Find weather of any city 
        </p>
        )}

        {!loading && !error && citydetails && (
        <WeatherCard city={citydetails} />
        )}


    </div>
  )
}

export default Home
