import './WeatherForecast.css'
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import WeatherData from '../WeatherData/WeatherData';
const WeatherForecast =({forecast})=>{
    const {day, img, imgAlt, conditions, time} = forecast;
    const data = {day, conditions, time};
    console.log(data)
    return (
        <div className="weather">
            <WeatherData data = {data}>
               <WeatherIcon img={img} imgAlt={imgAlt}/> 
            </WeatherData>
            
        </div>

    )
}

export default WeatherForecast