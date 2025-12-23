import {createSlice} from "@reduxjs/toolkit";
import type {WeatherInfo} from "../../utils/types.ts";


const weatherSlice=createSlice({
    name: 'weather',
    initialState:{}as WeatherInfo,
    reducers: {
        putWeather: (_state, action) => action.payload,
    }
})

export const {putWeather} = weatherSlice.actions;
export default weatherSlice.reducer;