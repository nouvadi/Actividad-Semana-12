let peliculas = [];

window.addEventListener('DOMContentLoaded', () => {
  fetch('https://japceibal.github.io/japflix_api/movies-data.json')
    .then(response => response.json())
    .then(data => {
      peliculas = data;
      console.log('Películas cargadas:', peliculas) //console.log para ver si las carga correctamente, no afecta el codigo
    })
    .catch(error => {
      console.error('Error al cargar las películas:', error);
    });


  //Boton buscar
  document.getElementById('btnBuscar').addEventListener('click', () => {
    const input = document.getElementById('inputBuscar').value.trim().toLowerCase();
    const lista = document.getElementById('lista');
    lista.innerHTML = "";
    if (input.length === 0) return; //no buscar si la barra ta vacia

    // Filtrar películas
    const resultados = peliculas.filter(peli => {
      return (
        (peli.title && peli.title.toLowerCase().includes(input)) ||
        (peli.genres && peli.genres.join(' ').toLowerCase().includes(input)) ||
        (peli.tagline && peli.tagline.toLowerCase().includes(input)) ||
        (peli.overview && peli.overview.toLowerCase().includes(input))
      );
    });
    //mostrar pelis
    resultados.forEach(peli => {
      const li = document.createElement('li');
      li.className = "list-group-item bg-dark text-white";
      // Mostrar estrellas según vote_average
      const estrellas = Math.round(peli.vote_average / 2);
      let estrellasHtml = '';
      for (let i = 1; i <= 5; i++) {
        estrellasHtml += `<span class="fa fa-star${i <= estrellas ? ' checked' : ''}"></span>`;
      }

      li.innerHTML = `
        <h5>${peli.title}</h5>
        <p class="mb-1">${peli.tagline || ''}</p>
        <div>${estrellasHtml}</div>
      `;

      //offcanvas
      li.addEventListener('click', () => {
        document.getElementById('offcanvasTopLabel').textContent = peli.title;
        document.getElementById('offcanvasBody').innerHTML = `
      <div class="offcanvas-body">
                        <p>${peli.overview}</p>
                        <hr>
                        <span class="text-muted">
                            <ul id="generos">
        ${peli.genres.map(g => `<li>${g.name}</li>`).join('')}
      </ul>
                            <button class="float-end btn btn-secondary dropdown-toggle" type="button" id="dd${peli.id}" data-bs-toggle="dropdown" aria-expanded="false">More</button>
                            <ul class="dropdown-menu" aria-labelledby="dd${peli.id}">
                                <li><span class="dropdown-item">Year: <span class="float-end ps-1"> ${peli.release_date.slice(0, 4)}</span></span></li>
                                <li><span class="dropdown-item">Runtime: <span class="float-end ps-1"> ${peli.runtime} mins</span></span></li>
                                <li><span class="dropdown-item">Budget: <span class="float-end ps-1"> $${peli.budget}</span></span></li>
                                <li><span class="dropdown-item">Revenue: <span class="float-end ps-1"> $${peli.revenue}</span></span></li>
                            </ul>
                      </span> 
                    </div>
    `;
        const offcanvas = new bootstrap.Offcanvas(document.getElementById('offcanvasTop'));
        offcanvas.show();
      });
      lista.appendChild(li);
    });
  });
});