import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/getWeatherAction.ts";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchWeather.pending, () => '');
        builder.addCase(fetchWeather.rejected, () => 'Wrong city name');
        builder.addCase(fetchWeather.fulfilled, () => '');

    },
});
export default messageSlice.reducer;
