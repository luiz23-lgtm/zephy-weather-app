document.querySelector('#search').addEventListener('submit', async (event) => {
    event.preventDefault();

    const cityName = document.querySelector('#city_name').value.trim();

    if (!cityName) {
        return ShowError('Digite o nome de uma cidade.');
    }

    const apiKey = '684b3462cb8b65b0663152aa4446eef6';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(apiUrl);
        const json = await response.json();

        if (json.cod == 200) {
            ShowInfo({
                city: json.name,
                country: json.sys.country,
                temp: json.main.temp,
                tempMx: json.main.temp_max,
                tempMn: json.main.temp_min,
                description: json.weather[0].description,
                tempIcon: json.weather[0].icon,
                humidity: json.main.humidity,
                windSpeed: json.wind.speed
            });
        } else {
            ShowError('Cidade não encontrada.');
        }

    } catch (error) {
        ShowError('Erro ao conectar com a API.');
    }
});

function ShowInfo(data) {
    HideError();
    document.querySelector('#weather').classList.add('show');

    document.querySelector('#title').innerHTML = `${data.city}, ${data.country}`;
    document.querySelector('#temp-value').innerHTML = `${Math.round(data.temp)} °C`;
    document.querySelector('#temp_description').innerHTML = data.description;
    document.querySelector('#temp_max').innerHTML = `${Math.round(data.tempMx)} °C`;
    document.querySelector('#temp_min').innerHTML = `${Math.round(data.tempMn)} °C`;
    document.querySelector('#humidity').innerHTML = `${data.humidity}%`;
    document.querySelector('#wind').innerHTML = `${Math.round(data.windSpeed)} km/h`;

    document.querySelector('#temp_img').src =
        `https://openweathermap.org/img/wn/${data.tempIcon}@4x.png`;
}

function ShowError(msg) {
    document.querySelector('#weather').classList.remove('show');

    const box = document.querySelector('#error-box');
    box.style.display = 'block';

    document.querySelector('#error-text').innerText = msg;

    // imagem de erro (pode trocar depois)
    document.querySelector('#error-img').src = './src/img/erro.svg';
}

function HideError() {
    document.querySelector('#error-box').style.display = 'none';
}
