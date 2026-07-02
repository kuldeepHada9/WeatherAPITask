//here some instruction how to run my code 
firstly setup guidence
## 1. Clone the Repository

```bash
git clone https://github.com/kuldeepHada9/WeatherAPITask.git
```

## 2. Navigate to the Project Directory

```bash
cd <project-folder>
```

## 3. Install Dependencies

Using npm install

setup postgresql databse (your db set up connection password and all)

DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=weatherdb

weather api key added via the google open source weather third party api after login you will just receive a weather key from there 
# WEATHER_API_KEY=Any // from google
https://openweathermap.org/api fromhere 
PORT = 3000 

weather api  response structure according this response structure i write the code received from google 

{
  "list": [
    {
      "id": 1273294,
      "name": "Kota",
      "coord": {
        "lon": 75.8428,
        "lat": 25.1803
      },
      "weather": [
        {
          "id": 800,
          "main": "Clear",
          "description": "clear sky",
          "icon": "01d"
        }
      ],
      "main": {
        "temp": 35.5,
        "feels_like": 37.2,
        "temp_min": 35.5,
        "temp_max": 35.5,
        "pressure": 1008,
        "humidity": 45
      },
      "visibility": 10000,
      "wind": {
        "speed": 5.1,
        "deg": 270
      },
      "sys": {
        "country": "IN",
        "sunrise": 1716942645,
        "sunset": 1716993189
      }
    }
  ],
  "count": 1
}


last command np run dev you can ahieve it 

if you want to store data into datase unmoonet my query from function available in controller

for postman we will hit the both of apis by 

http://localhost:3000/analytics/city/?name=kota