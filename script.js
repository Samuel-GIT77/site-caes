let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

const dogs = [
  { 
    name: "Pastor Alemão", 
    id: "pastor",
    img: "https://www.petz.com.br/blog/wp-content/uploads/2020/09/cachorro-pastoreio-cao-1.jpg"
  },
  { 
    name: "Labrador", 
    id: "labrador",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Labrador_on_Quantock_%282175262184%29.jpg"
  },
  { 
    name: "Husky Siberiano", 
    id: "husky",
    img: "https://www.racasdecachorro.com.br/wp-content/uploads/2019/04/812-husky-siberiano-165563960.jpg"
  },
  { 
    name: "Boiadeiro de Berna", 
    id: "berna",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrvj3fuUngEjRoeuHOZojxq73bCUtaFraRCrb08N3ahVhx4SuZhmHzf2rJOO_ho9l2YnxjOSE820KDG_k2cGnePZE6dcuvMvhpyOTMp8DKzQ&s=10"
  },
  { 
    name: "Dogo Argentino", 
    id: "dogo",
    img: "https://images.unsplash.com/photo-1569384229236-567b90d915cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Pastor Australiano",
    id: "australiano",
    img: "https://static.wixstatic.com/media/db516d_8852a9e29f8a4225bbfa9855f1dd0ab2~mv2.jpg/v1/fill/w_640,h_424,al_c,q_80,usm_1.20_1.00_0.01,enc_avif,quality_auto/db516d_8852a9e29f8a4225bbfa9855f1dd0ab2~mv2.jpg"

  }
];

const container = document.getElementById("dogs");

function render(list) {
  container.innerHTML = "";

  list.forEach(dog => {
    const card = document.createElement("div");
    card.className = "card";

    card.onclick = () => {
      window.location.href = `detalhe.html?dog=${dog.id}`;
    };

    card.innerHTML = `
      <img src="${dog.img}">
      <h2>${dog.name}</h2>
      <span class="fav" onclick="event.stopPropagation(); toggleFav('${dog.id}', this)">
        ${favoritos.includes(dog.id) ? "❤️" : "♡"}
      </span>
    `;

    container.appendChild(card);
  });
}

function toggleFav(id, el) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(f => f !== id);
    el.textContent = "♡";
  } else {
    favoritos.push(id);
    el.textContent = "❤️";
  }

  localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function mostrarFavoritos() {
  const filtrados = dogs.filter(d => favoritos.includes(d.id));
  render(filtrados);
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

const search = document.getElementById("search");
search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
  const filtrados = dogs.filter(d => d.name.toLowerCase().includes(value));
  render(filtrados);
});

render(dogs);
