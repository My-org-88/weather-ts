import {api_key, base_url} from "../../utils/constants.ts";

import {createAsyncThunk} from "@reduxjs/toolkit";
import type {WeatherInfo} from "../../utils/types.ts";


export const fetchWeather = createAsyncThunk<WeatherInfo, string>(
    'weather/fetchWeather',
    async (city) => {
        const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);


        const data = await response.json();

        return {
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: (data.sys.sunset * 1000)
        }
    }
)


// export const fetchWeather = (city: string )=> (dispatch: AppDispatch) => {
//     fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
//         .then(res => res.json())
//         .then(data => {
//             dispatch(putWeather({
//                 country: data.sys.country,
//                 city: data.name,
//                 temp: data.main.temp,
//                 pressure: data.main.pressure,
//                 sunset: (data.sys.sunset * 1000)
//             }));
//             dispatch(putMessage(''));
//         })
//         .catch(e => {
//             console.log(e);
//             dispatch(putMessage('Enter correct city name'));
//         })
// }