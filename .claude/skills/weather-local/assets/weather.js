#!/usr/bin/env node
// Clima actual vía wttr.in. Sin argumento, la ubicación se detecta por IP pública.
const location = process.argv[2] ?? '';
const url = `https://wttr.in/${encodeURIComponent(location)}?format=j1`;

async function main() {
  const res = await fetch(url, { headers: { 'User-Agent': 'curl' } });
  if (!res.ok) {
    throw new Error(`wttr.in respondió ${res.status}`);
  }

  const data = await res.json();
  const current = data.current_condition[0];
  const area = data.nearest_area[0];
  const place = `${area.areaName[0].value}, ${area.country[0].value}`;

  console.log(place);
  console.log(`${current.weatherDesc[0].value}, ${current.temp_C}°C (sensación ${current.FeelsLikeC}°C)`);
  console.log(`Humedad: ${current.humidity}%  Viento: ${current.windspeedKmph} km/h`);
}

main().catch((err) => {
  console.error(`Error obteniendo el clima: ${err.message}`);
  process.exit(1);
});
