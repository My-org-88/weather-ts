import {fetchWeather} from "../api/getWeatherAction.ts";
import {useAppDispatch} from "../app/hooks.ts";

const Form = () => {
    const dispatch = useAppDispatch();
    const getWeather = (city: string) => {
        (dispatch(fetchWeather(city)));
    };
    const handleClickSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        getWeather(city);
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input type={"text"} name={'city'}/>
            <button type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;