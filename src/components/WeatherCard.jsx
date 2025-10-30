import "./WeatherCard.css";

function WeatherCard({ data }) {
  const { name, country, temperature, windspeed, weathercode, time } = data;

  return (
    <div className="weather-card">
      <h2>
        {name}, {country}
      </h2>
      <p className="temp">{temperature}°C</p>
      <p>💨 Wind Speed: {windspeed} km/h</p>
      <p>⏰ Last Updated: {time}</p>
      <p>🌈 Weather Code: {weathercode}</p>
    </div>
  );
}

export default WeatherCard;
