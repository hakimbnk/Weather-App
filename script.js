const card = document.getElementById('card');

    // Quand la souris bouge DANS la carte
    card.addEventListener('mousemove', (e) => {
      const cardRect = card.getBoundingClientRect(); // taille et position de la carte
      const x = e.clientX - cardRect.left;  // position de la souris dans la carte
      const y = e.clientY - cardRect.top;

      // Calcul du centre
      const centerX = cardRect.width / 2;
      const centerY = cardRect.height / 2;

      // Rotation en fonction du mouvement
      const rotateX = ((y - centerY) / 15) * -1;
      const rotateY = ((x - centerX) / 15);

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
      card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 40px rgba(0,0,0,0.4)`;
    });

    // Quand la souris QUITTE la carte
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
    });
    const searchbtn = document.querySelector('.search button'); 
    const searchbox = document.querySelector('.search input');
    const weathericon = document.querySelector('.weahter-icon');

    const apikey="cb4fc835654cb233b3209f1d55830eee";
    const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

    async function checkweather(city){
      const reponse = await fetch(apiurl + city + `&appid=${apikey}`);
      var data = await reponse.json();
      console.log(data);
      document.querySelector('.city').innerHTML = data.name;
      document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C";
      document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
      document.querySelector('.wind').innerHTML = data.wind.speed + "km/h";

      if(data.weather[0].main == "Clouds"){
        weathericon.src = "image1/images/clouds.png";
      }
      else if(data.weather[0].main == "Clear"){
        weathericon.src = "image1/images/clear.png";
      }
      else if(data.weather[0].main == "Rain"){
        weathericon.src = "image1/images/rain.png";
      }
      else if(data.weather[0].main == "Drizzle"){
        weathericon.src = "image1/images/drizzle.png";
      }
      else if(data.weather[0].main == "Mist"){
        weathericon.src = "image1/images/mist.png";
      }


    }

    searchbtn.addEventListener('click', () => {
      checkweather(searchbox.value);
    });
    searchbox.addEventListener('keypress', (e) => {
      if(e.key === 'Enter')
        checkweather(searchbox.value);
    });

    window.onload = () => {
      searchbox.focus();
      checkweather("New York");
    }