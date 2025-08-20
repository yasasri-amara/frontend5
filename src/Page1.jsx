import React, { Component } from 'react'
import'./css/Page1.css'
import axios from 'axios';
export default class Page1 extends Component {
    constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    const apiKey = 'f72fae617d74005eda1282f3516b3027'; // Replace with your OpenWeatherMap API key
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric`)
      .then((res) => {
    this.setState({ weather: res.data });
      });
  };
  render() {
    return (
      <div>
        <h1>Weather </h1>
        <input type="text"placeholder="Enter city" on Change={this.handleChange}/>
        <button onClick={this.getWeather}>Get Weather</button>
        {this.state.weather && (
            <div>
                <h2>{this.state.weather.name}</h2>
                <p>Temparature:{this.state.weather.main.temp}</p>
                <p>{this.state.weather.weather[0].description}</p>
                </div>
        )}
      </div>
    )
  }
}
