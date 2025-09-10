const personajes = {
  Astarion: { raza: "Elfo", subrazas: "Alto Elfo, Elfo de los Bosques", clase: "Pícaro" },
  ShadowHeart: { raza: "Semielfo", subrazas: "Altos, Bosques, Drows", clase: "Clérigo" },
  Laezel: { raza: "Githyanki", subrazas: "Githyanki puro", clase: "Guerrera" },
  Gale: { raza: "Humano", subrazas: "Humano estándar", clase: "Mago" }
};

function mostrarDetalle(personaje) {
  const data = personajes[personaje];
  if (!data) return;
  const detalleDiv = document.getElementById('detalle');
  if (detalleDiv.style.display === 'block' && detalleDiv.dataset.personaje === personaje) {
    detalleDiv.style.display = 'none';
    detalleDiv.innerHTML = '';
    detalleDiv.dataset.personaje = '';
    return;
  }
  detalleDiv.innerHTML = `<h2>${personaje}</h2>
                          <p><strong>Raza:</strong> ${data.raza}</p>
                          <p><strong>Subrazas:</strong> ${data.subrazas}</p>
                          <p><strong>Clase:</strong> ${data.clase}</p>`;
  detalleDiv.style.display = 'block';
  detalleDiv.dataset.personaje = personaje;
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#personajes img').forEach(img => {
    img.addEventListener('click', () => mostrarDetalle(img.id));
  });

  const form = document.getElementById("form-personaje");
  const resultado = document.getElementById("resultado-personaje");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const genero = document.getElementById("genero").value;
    const raza = document.getElementById("raza").value;
    const clase = document.getElementById("clase").value;

    document.getElementById("res-nombre").textContent = "Nombre: " + nombre;
    document.getElementById("res-genero").textContent = "Género: " + genero;
    document.getElementById("res-raza").textContent = "Raza: " + raza;
    document.getElementById("res-clase").textContent = "Clase: " + clase;

    const generoCapitalizado = genero.charAt(0).toUpperCase() + genero.slice(1).toLowerCase();
    const extensiones = ['webp', 'jpeg', 'jpg', 'png'];
    let indiceExt = 0;
    const img = document.getElementById("img-raza");

    function cargarImagen() {
      if (indiceExt >= extensiones.length) {
        img.alt = `Imagen no disponible para ${raza} ${genero}`;
        img.src = '';
        return;
      }
      const ext = extensiones[indiceExt];
      img.src = `/static/polls/Imagenes/Razas/${raza}_${generoCapitalizado}.${ext}`;
      img.alt = `Imagen de ${raza} ${genero}`;
      img.onerror = () => {
        indiceExt++;
        cargarImagen();
      };
      img.onload = () => { img.onerror = null; };
    }

    cargarImagen();
    img.style.display = "block";
    resultado.style.display = "block";
  });
});