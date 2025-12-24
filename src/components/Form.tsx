import {fetchWeather} from "../features/api/getWeatherAction.ts";
import {useAppDispatch} from "../app/hooks.ts";
import {type FormEvent, useState} from "react";


const Form = () => {
    const [city, setCity] = useState('');
    const dispatch = useAppDispatch();

    const handleClickSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();


        dispatch(fetchWeather(city));
        setCity('');
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input
                type={"text"}
                value={city}
                onChange={e => setCity(e.target.value)}
            />
            <button type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;