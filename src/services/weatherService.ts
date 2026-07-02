import axios from "axios";

const API_KEY = process.env.WEATHER_API_KEY;

//get weather by city from third party declare and work as a service
export const getWeatherByCity = async (city: string) => {
    try {
        //base url here 
        //https://api.openweathermap.org/data/2.5/weather pick from google crome
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        throw new Error("Failed to fetch weather data");
    }
};