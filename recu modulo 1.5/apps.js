const contenedor = document.getElementById("contenedor");

fetch("https://rickandmortyapi.com/api/character")
.then(r => r.json())
.then(datos => {

  for (let i = 0; i < datos.results.length; i++) {

    let p = datos.results[i];

    contenedor.innerHTML += `
      <div class="tarjeta">
        <img src="${p.image}">
        <div>
          <h2>${p.name}</h2>
          <p>status: ${p.status}</p>
          <p>species: ${p.species}</p>
          <p>Génder: ${p.gender}</p>
          <p>Origin: ${p.origin.name}</p>
        </div>
      </div>
    `;
  }
});