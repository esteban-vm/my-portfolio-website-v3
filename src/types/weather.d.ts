export interface CityLocation {
  country: string
  lat: number
  localtime: string
  localtime_epoch: number
  lon: number
  name: string
  region: string
  tz_id: string
}

export interface CurrentWeather {
  chance_of_rain: number
  chance_of_snow: number
  condition: WeatherCondition
  temp_c: number
  will_it_rain: number
  will_it_snow: number
}

export interface WeatherCondition {
  icon: string
  text: string
}

export interface WeatherError {
  code: string
  message: string
}

export interface WeatherResponse {
  current: CurrentWeather
  location: CityLocation
}
