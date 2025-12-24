import {createSlice} from "@reduxjs/toolkit";
import type {WeatherInfo} from "../../utils/types.ts";
import {fetchWeather} from "../api/getWeatherAction.ts";


const weatherSlice = createSlice({
    name: 'weather',
    initialState: {} as WeatherInfo,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchWeather.fulfilled, (_state, action) => action.payload);

    }
})

export default weatherSlice.reducer;