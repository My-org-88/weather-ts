import {useAppSelector} from "../app/hooks.ts";

const Weather = () => {
    const weatherInfo = useAppSelector(state => state.weather);
    const messageInfo = useAppSelector(state => state.message);
    if (messageInfo) {
        return (
            <div className={'error'}>{messageInfo}</div>
        )
    }
    return (
        <div className={'infoWeath'}>
            <p>Location: {weatherInfo.country}, {weatherInfo.city}</p>
            <p>Temp: {weatherInfo.temp}</p>
            <p>Pressure: {weatherInfo.pressure}</p>
            <p>Sunset: {new Date(weatherInfo.sunset).toLocaleTimeString()}</p>
        </div>
    )
}

export default Weather;