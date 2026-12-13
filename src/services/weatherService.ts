import type { HourlyItem, WeatherResponse } from '../types/weather'

const API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m'

// Mengambil data dari API lalu menggabungkan array time & temperature_2m
export async function fetchWeather(): Promise<HourlyItem[]> {
  const response = await fetch(API_URL)
  if (!response.ok) {
    throw new Error(`Gagal mengambil data (HTTP ${response.status})`)
  }
  const data: WeatherResponse = await response.json()

  return data.hourly.time.map((t, i) => ({
    time: t,
    temperature: data.hourly.temperature_2m[i],
  }))
}

// "2026-12-13T14:00" -> "13 Des 2026, 14:00"
export function formatTime(iso: string): string {
  const d = new Date(iso)
  const tanggal = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
  const jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false })
  return `${tanggal}, ${jam.replace('.', ':')}`
}
