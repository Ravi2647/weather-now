export async function getCoordinates(city) {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${city}&format=json&limit=1`);
    const data = await res.json();
    if (!data.length) throw new Error("City not found");
    return { lat: data[0].lat, lon: data[0].lon };
  }
  
  export async function getWeather(lat, lon) {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await res.json();
    return data.current_weather;
  }