// Bentuk respons JSON dari Open-Meteo
export interface WeatherResponse {
  hourly: {
    time: string[]
    temperature_2m: number[]
  }
  hourly_units: {
    time: string
    temperature_2m: string
  }
}

// Satu baris data yang ditampilkan di list
export interface HourlyItem {
  time: string
  temperature: number
}
