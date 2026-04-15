const params = new URLSearchParams(window.location.search);
const dogId = params.get("dog");

const data = {
  pastor: {
    name: "Pastor Alemão",
    img: "https://www.petz.com.br/blog/wp-content/uploads/2020/09/cachorro-pastoreio-cao-1.jpg",
    vida: "9-13 anos",
    alimentacao: "Ração rica em proteína",
    custo: "R$ 250 - R$ 400",
    curiosidade: "Muito usado pela polícia"
  },
  labrador: {
    name: "Labrador",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Labrador_on_Quantock_%282175262184%29.jpg",
    vida: "10-14 anos",
    alimentacao: "Ração balanceada",
    custo: "R$ 200 - R$ 350",
    curiosidade: "Extremamente amigável"
  },
  husky: {
    name: "Husky Siberiano",
    img: "https://www.racasdecachorro.com.br/wp-content/uploads/2019/04/812-husky-siberiano-165563960.jpg",
    vida: "12-15 anos",
    alimentacao: "Alta energia",
    custo: "R$ 250 - R$ 400",
    curiosidade: "Costuma uivar mais que latir"
  },
  berna: {
    name: "Boiadeiro de Berna",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrvj3fuUngEjRoeuHOZojxq73bCUtaFraRCrb08N3ahVhx4SuZhmHzf2rJOO_ho9l2YnxjOSE820KDG_k2cGnePZE6dcuvMvhpyOTMp8DKzQ&s=10",
    vida: "7-10 anos",
    alimentacao: "Ração premium",
    custo: "R$ 300 - R$ 500",
    curiosidade: "Muito leal e trabalhador"
  },
  dogo: {
    name: "Dogo Argentino",
    img: "https://images.unsplash.com/photo-1569384229236-567b90d915cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    vida: "10-12 anos",
    alimentacao: "Rica em proteína",
    custo: "R$ 250 - R$ 400",
    curiosidade: "Criado para caça"
  },
  australiano: {
    name: "Pastor Australiano",
    img: "https://static.wixstatic.com/media/db516d_8852a9e29f8a4225bbfa9855f1dd0ab2~mv2.jpg/v1/fill/w_640,h_424,al_c,q_80,usm_1.20_1.00_0.01,enc_avif,quality_auto/db516d_8852a9e29f8a4225bbfa9855f1dd0ab2~mv2.jpg",
    vida: "13-15 anos",
    alimentacao: "Ração seca premium rica em proteína",
    custo: "R$ 300 - R$ 600",
    curiosidade: "Ótimo como cão guia e competidor de agility"
  },
}

const dog = data[dogId];
const containerDetail = document.getElementById("detail");

if (dog) {
  containerDetail.innerHTML = `
    <div class="card">
      <img src="${dog.img}">
      <h2>${dog.name}</h2>
      <p><strong>🐾 Vida:</strong> ${dog.vida}</p>
      <p><strong>🍖 Alimentação:</strong> ${dog.alimentacao}</p>
      <p><strong>💰 Custo:</strong> ${dog.custo}</p>
      <p><strong>🧠 Curiosidade:</strong> ${dog.curiosidade}</p>
    </div>
  `;
} else {
  containerDetail.innerHTML = "<p>Raça não encontrada</p>";
}

if (!dogId) {
  containerDetail.innerHTML = "<p>Nenhuma raça selecionada</p>";
}
