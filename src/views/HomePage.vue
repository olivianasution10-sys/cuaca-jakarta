<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Cuaca Jakarta</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-refresher slot="fixed" @ionRefresh="onRefresh">
        <ion-refresher-content />
      </ion-refresher>

      <!-- Loading -->
      <div v-if="loading" class="center">
        <ion-spinner name="crescent" />
        <p>Memuat data...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="center">
        <p class="error">{{ error }}</p>
        <ion-button @click="loadData">Coba Lagi</ion-button>
      </div>

      <!-- Data -->
      <template v-else>
        <div class="table-head">
          <span>Waktu</span>
          <span>Suhu (°C)</span>
        </div>
        <ion-list>
          <ion-item v-for="item in items" :key="item.time">
            <ion-label>{{ formatTime(item.time) }}</ion-label>
            <ion-note slot="end" :color="warna(item.temperature)" class="temp">
              {{ item.temperature.toFixed(1) }} °C
            </ion-note>
          </ion-item>
        </ion-list>
      </template>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonLabel, IonNote, IonSpinner, IonButton, IonRefresher, IonRefresherContent,
} from '@ionic/vue'
import { fetchWeather, formatTime } from '../services/weatherService'
import type { HourlyItem } from '../types/weather'

const items = ref<HourlyItem[]>([])
const loading = ref(true)
const error = ref('')

async function loadData() {
  loading.value = true
  error.value = ''
  try {
    items.value = await fetchWeather()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Terjadi kesalahan'
  } finally {
    loading.value = false
  }
}

async function onRefresh(ev: CustomEvent) {
  try {
    items.value = await fetchWeather()
    error.value = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Terjadi kesalahan'
  } finally {
    ;(ev.target as HTMLIonRefresherElement).complete()
  }
}

// Warna sesuai suhu: panas = merah, sedang = kuning, sejuk = hijau
function warna(t: number): string {
  if (t >= 32) return 'danger'
  if (t >= 28) return 'warning'
  return 'success'
}

onMounted(loadData)
</script>

<style scoped>
.center { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 12px; }
.error { color: var(--ion-color-danger); padding: 0 24px; text-align: center; }
.table-head { display: flex; justify-content: space-between; padding: 12px 16px; font-weight: 600; background: var(--ion-color-light); }
.temp { font-weight: 600; font-size: 1rem; }
</style>
