import { useEffect, useState } from 'react';
import './Weather.css';

//upload the image in that variable
import searchIcon from '../assets/search.png';
import clearIcon from '../assets/clear-sky.png';
import drizzleIcon from '../assets/drizzle.png';
import humidityIcon from '../assets/humidity.png';
import rainIcon from '../assets/rain.png';
import snowIcon from '../assets/snowy.png';
import windIcon from '../assets/wind.png';
import cloudIcon from '../assets/clouds.png';


//types for props

type weatherIconProps={
    icon:string;
    temp:number;
    city:string;
    country:string;
    lat:number;
    log:number;
    humidity:number;
    wind:number;
  
}

//Its for weather image and details
const WeatherDetails=({icon,temp,city,country,lat,log,humidity,wind}:weatherIconProps)=>{
  return(
    <>
    
      <div className='image'>
        <img src={icon} alt="image"/> 
      </div>
      <div className='temp'>{temp}&deg;C</div>
      <div className='city'>{city}</div>
      <div className='country'>{country}</div>
      <div className='cord'>
        <div>
            <span className='lat'>Latitude</span>
            <span>{lat}</span>
        </div>
         <div>
            <span className='log'>Longitude</span>
            <span>{log}</span>
        </div>
      </div>
      <div className="data-container">
        <div className='element'>
            <img src={humidityIcon} className='icon'/>
        
        <div className="data">
            <div className='percent'>{humidity} %</div>
            <div className='text'>Humidity</div>
        </div>
        </div>
         <div className='element'>
            <img src={windIcon} className='icon'/>
        
        <div className="data">
            <div className='percent'>{wind} km/h</div>
            <div className='text'>Wind speed</div>
        </div>
        </div>
      </div>
    </>
  )
}




export const Weather = () => {
    
    const api_key='25b00a1241b867d01974c772b7ae06d5'
    const[text,setText]=useState("Chennai");
    const[icon,setIcon]=useState(snowIcon);
    const[temp,setTemp]=useState(0);
    const[city,setCity]=useState("");
    const[country,setCountry]=useState("");
    const[lat,setLat]=useState(0);
    const[log,setLog]=useState(0);
    const[humidity,setHumidity]=useState(0);
    const[wind,setWind]=useState(0);
    const[cityNotFound,setCityNotFound]=useState(false);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");

//icon codes

const weatherIconMap={
    "01d":clearIcon,
    "01n":clearIcon,
    "02d":cloudIcon,
    "02n":cloudIcon,
    "03d":drizzleIcon,
    "03n":drizzleIcon,
    "04d":drizzleIcon,
    "04n":drizzleIcon,
    "09d":rainIcon,
    "09n":rainIcon,
    "10d":rainIcon,
    "10n":rainIcon,
    "13d":snowIcon,
    "13n":snowIcon
}

//fetch the api

const Search=async()=>{
    setLoading(true);
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${text},IN
    
    &appid=${api_key}&units=metric`;

    try{
        const res=await fetch(url);
        const data=await res.json();
        console.log(data);

         if (data.cod !== 200) {
            console.log("City not found");
            setCityNotFound(true);
            setLoading(false);
            return;
        }


        setHumidity(data.main.humidity);
        setWind(data.wind.speed);
        setTemp(Math.floor(data.main.temp));
        setCity(data.name);
        setCountry(data.sys.country);
        setLat(data.coord.lat);
        setLog(data.coord.lon)
        const weatherIconCode = data.weather[0].icon as keyof typeof weatherIconMap;
        setIcon(weatherIconMap[weatherIconCode]||clearIcon);
        setCityNotFound(false);

        

    }catch(err:any){
         console.error("An error occured:", err.message);
         setError("An error occured while fetching weather data.")

    }finally{
         setLoading(false);
    }

    } 
   

//what the user can type
const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
    setText(e.target.value);
}

//user  can type and give enter means it will work
const handleKeyDown=(e: React.KeyboardEvent<HTMLInputElement>)=>{
    if(e.key==="Enter"){
        Search();

    }
}

useEffect(function(){
    Search();
},[])
  return (
    <div className='container'>
        <div className='input-container'>



        
            <input type="text" 
                   value={text}
                   className='city-input'
                   placeholder='Search City'
                   onChange={handleChange}
                   onKeyDown={handleKeyDown}/>
                   <div className='search-icon' onClick={()=>Search()}>
                    <img src={searchIcon} alt='search-icon'/>
                   </div>
        </div>
        <div className='err-msg'>
       
        {loading && <div className='loading-msg'>Loading...</div>}
        {error && <div className='error-msg'>{error}</div>}
        {cityNotFound && <div className='city-not-found'>City Not Found</div>}</div>

       {!loading && !cityNotFound && <WeatherDetails icon={icon} temp={temp} city={city} country={country}
                        lat={lat} log={log} humidity={humidity} wind={wind}/>
        }

        
    </div>
  )
}
