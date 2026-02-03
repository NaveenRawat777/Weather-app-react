import axios from "axios";
import { useRef, useState } from "react";


function WeatherCard() {
  const { data, setData } = useState(null);

  const input = useRef();

  async function weatherCall() {
    const city = input.current.value;
    if(!city) return alert("fields cannot be empty")
    
    let API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0498080e1a5197f270b0caf571365be5&units=metric`;

    const response = await axios.get(API);
    console.log(response.data);
    setData(response.data);

    // useRef hook- without interfering into dom, we can take input of element from it.
  }
  return (
    <div className="bg-blue-900 p-4 rounded">
      <div className="flex gap-2">
        <input
          ref={input}
          type="text"
          className="bg-white p-1 rounded outline-0"
          placeholder="enter city name..."
        />
        <button
          onClick={weatherCall}
          className="bg-amber-600 p-2 rounded text-sm cursor-pointer hover:bg-amber-700 hover:text-white active:scale-90 transition-all duration-150"
        >
          Search
        </button>
      </div>
      {data ? (data.city ? <div className="text-white">
        <h1>City: {data.name},{data.sys?.country}</h1>
        <h2>Temperature: {data.main?.temp} C</h2>
      </div> : <h2>No city found!</h2>) :""}
    </div>
  );
}

export default WeatherCard;
