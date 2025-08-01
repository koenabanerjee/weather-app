function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  const apiKey = "ac7d5a6b9f584ec28c751937250108";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  const errorEl = document.getElementById("error");
  const resultBox = document.getElementById("weatherResult");
  errorEl.textContent = "";
  resultBox.classList.add("hidden");

  if (!location) {
    errorEl.textContent = "Please enter a city name.";
    return;
  }

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then((data) => {
      const temp = data.current.temp_c;
      const city = data.location.name;
      const country = data.location.country;
      const condition = data.current.condition.text;
      const icon = "https:" + data.current.condition.icon;

      document.getElementById("cityName").innerText = `${city}, ${country}`;
      document.getElementById("temperature").innerText = `🌡️ ${temp} °C`;
      document.getElementById("conditionText").innerText = `🌤️ ${condition}`;
      document.getElementById("conditionIcon").src = icon;

      resultBox.classList.remove("hidden");
    })
    .catch((error) => {
      errorEl.textContent = "❌ " + error.message;
    });
}
