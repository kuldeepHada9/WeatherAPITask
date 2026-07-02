import { Request, Response } from "express";
import { getWeatherByCity } from "../services/weatherService";
import axios from "axios";

//for add data into db 
import { pool } from "../config/db";

export const getCitiesAnalytics = async (req: Request, res: Response) => {
    try {
        const cities = req.body.cities; // Expecting an array of city names in the request body
        const weatherData: any = [];

        //using loop to fetch the cities weather data
        for (const city of cities) {
            const data = await getWeatherByCity(city);
            weatherData.push({
                city: city,
                temp: data.main.temp,
            });
        }
        //i got a response from api and according to that plan a structure of code 
        //readme file update for that 

        const temps = weatherData.map((item: any) => item.temp);
        const averageTemprature = temps.reduce((acc: number, curr: number) => acc + curr, 0) / temps.length;

        const heighestTemprature = weatherData.reduce((prev: any, current: any) => (prev.temp > current.temp) ? prev : current);
        const lowestTemprature = weatherData.reduce((prev: any, current: any) => (prev.temp < current.temp) ? prev : current);

        const hotCities = weatherData.filter((item: any) => item.temp > 35).map((item: any) => item.city);

        //logs ke liye add kr sakte hai 
        
        // await pool.query(
        //     "INSERT INTO weather_data (city, temperature) VALUES ($1, $2)",
        //     [heighestTemprature.city, heighestTemprature.temp]
        // );

        res.status(200).json({
            status: true,
            data: weatherData,
            averageTemperature: averageTemprature,
            highestTemperature: heighestTemprature,
            lowestTemperature: lowestTemprature,
            hotCities: hotCities
        });

    } catch (error) {
        console.error("Error fetching cities analytics:", error);
        res.status(500).json({
            status: false,
            message: "something went wrong"
        });
    }
}

//get cities analytics by query params
export const getCityAnalytics = async (req: Request, res: Response) => {
    try {
        const city = req.query.name as string; // Expecting a city name in the query parameter

        const currentWeather = await getWeatherByCity(city);
        const responseData: any = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`);
        const forecastData = await responseData.json();

        //give warning message  if 35 > tempreture from 3rd party api
        const warning = currentWeather.main.temp > 35 ? "Warning: High temperature!" : "Normal temperature";

        res.status(200).json({
            status: true,
            city: city,
            currentTemperature: currentWeather.main.temp,
            warning: warning,
            forecast: forecastData.list.slice(0, 5)
        });

    } catch (error) {
        console.error("Error fetching city analytics:", error);
        res.status(500).json({
            status: false,
            message: "something went wrong"
        });
    }

}