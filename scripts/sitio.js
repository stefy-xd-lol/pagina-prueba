// Atajo para encontrar un elemento de la página.
const buscar = (selector) => document.querySelector(selector);
const menu = buscar("#menu");
const nav = buscar("nav");
function abrirMenu(abierto) {
  nav.classList.toggle("abierto", abierto);
  menu.setAttribute("aria-expanded", abierto);
}
menu.onclick = () => abrirMenu(!nav.classList.contains("abierto"));
document.addEventListener("click", (evento) => {
  if (evento.target !== menu) abrirMenu(false);
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") abrirMenu(false);
});

// Señalamos la sección que está debajo de la barra fija.
function actualizarMenu() {
  const activa = [...document.querySelectorAll("section")]
    .filter((s) => s.getBoundingClientRect().top <= 100)
    .pop();
  for (const link of nav.children)
    link.classList.toggle("activo", link.hash === "#" + activa?.id);
}
window.addEventListener("scroll", actualizarMenu);
actualizarMenu();

// El carrusel cambia solo cuando lo pide el visitante.
const fotos = [
  [
    "150939",
    "Paneles solares en un campo",
    "Energía solar",
    "para tu hogar.",
    "Soluciones solares para ahorrar en tu factura de luz y cuidar el planeta con energía limpia.",
  ],
  [
    "162439",
    "Instalación de un panel",
    "Tecnología",
    "a tu medida.",
    "Te ayudamos a elegir los equipos que mejor se adaptan a tu techo y a tu consumo.",
  ],
  [
    "150851",
    "Filas de paneles bajo el cielo azul",
    "Energía limpia",
    "para el campo.",
    "Aprovechá las horas de sol para bombear agua y alimentar tu sistema de riego.",
  ],
];
let actual = 0;
const puntos = buscar("#puntos");
function mostrarFoto(indice) {
  actual = (indice + fotos.length) % fotos.length;
  const [imagen, alt, titulo, destacado, descripcion] = fotos[actual];
  buscar("#foto").src = "recursos/" + imagen + ".webp";
  buscar("#foto").alt = alt;
  buscar("h1").innerHTML = titulo + "<br><em>" + destacado + "</em>";
  buscar(".portada p").textContent = descripcion;
  Array.from(puntos.children).forEach((boton, i) =>
    boton.setAttribute("aria-current", i === actual),
  );
}
fotos.forEach((foto, i) => {
  const boton = document.createElement("button");
  boton.setAttribute("aria-label", foto[1]);
  boton.onclick = () => mostrarFoto(i);
  puntos.append(boton);
});
mostrarFoto(0);
buscar('[aria-label="Anterior"]').onclick = () => mostrarFoto(actual - 1);
buscar('[aria-label="Siguiente"]').onclick = () => mostrarFoto(actual + 1);

// Cada fila contiene nombre, foto, categoría, descripción y dos características.
const productos = [
  [
    "Paneles solares",
    "1002133",
    "Electricidad",
    "Convertí la luz del sol en electricidad para tu casa.",
    "Celdas monocristalinas",
    "Potencia nominal de 600 W",
  ],
  [
    "Termotanques solares",
    "termo",
    "Agua caliente",
    "Almacená agua caliente para el baño y la cocina.",
    "Tanque aislado de 150 litros",
    "Tubos de vacío",
  ],
  [
    "Baterías solares",
    "1708238",
    "Electricidad",
    "Guardá la energía del día para usarla de noche.",
    "Tecnología de gel",
    "Capacidad de 100 Ah a 12 V",
  ],
  [
    "Inversores solares",
    "3003025",
    "Electricidad",
    "Transformá la corriente continua en alterna para tus electrodomésticos.",
    "Cargador integrado",
    "Entrada de batería de 48 V",
  ],
  [
    "Kits de energía solar",
    "4002026",
    "Electricidad",
    "Empezá a generar energía con un conjunto de equipos compatibles.",
    "Paneles e inversor incluidos",
    "Almacenamiento en batería de litio",
  ],
  [
    "Reflectores solares",
    "luz",
    "Iluminación",
    "Iluminá patios y accesos sin extender el cableado eléctrico.",
    "Iluminación LED de exterior",
    "Panel y batería integrados",
  ],
  [
    "Calefones solares",
    "calefon",
    "Agua caliente",
    "Precalentá el agua antes de que entre al calefón convencional.",
    "Colector de tubos",
    "Depósito de 250 litros",
  ],
  [
    "Bombas de agua solares",
    "bomba",
    "Bombeo",
    "Extraé agua de un pozo para riego o llenado de tanques.",
    "Diseño sumergible",
    "Alimentación fotovoltaica",
  ],
];
const catalogo = buscar("#catalogo");
const filtro = buscar("#filtro");
const favoritos = new Set();
function dibujarCatalogo() {
  catalogo.replaceChildren();
  for (const producto of productos) {
    const [nombre, imagen, categoria, descripcion] = producto;
    const guardado = favoritos.has(nombre);
    if (
      filtro.value === "Favoritos"
        ? !guardado
        : filtro.value !== "Todos" && filtro.value !== categoria
    )
      continue;
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `<div class="visual"><img loading="lazy" src="recursos/${imagen}.webp" alt="${nombre}"></div>
 <button class="favorito" aria-label="Favorito: ${nombre}" aria-pressed="${guardado}">${guardado ? "♥" : "♡"}</button>
 <h3>${nombre}</h3><p>${descripcion}</p><button class="info">Más información →</button>`;
    tarjeta.querySelector(".favorito").onclick = () => {
      if (guardado) favoritos.delete(nombre);
      else favoritos.add(nombre);
      dibujarCatalogo();
    };
    tarjeta.querySelector(".info").onclick = () => verFicha(producto);
    catalogo.append(tarjeta);
  }
  if (!catalogo.children.length)
    catalogo.textContent = "Tocá el corazón de un producto para verlo acá.";
}
filtro.onchange = dibujarCatalogo;
dibujarCatalogo();

const ventana = buscar("dialog");
const consulta = buscar("textarea");
buscar("#cerrar").onclick = () => ventana.close();
function verFicha([nombre, imagen, categoria, descripcion, ...detalles]) {
  buscar("#ficha").innerHTML =
    `<img src="recursos/${imagen}.webp" alt="${nombre}"><small>${categoria}</small><h2 id="nombreProducto">${nombre}</h2><p>${descripcion}</p><ul>${detalles.map((d) => "<li>" + d + "</li>").join("")}</ul>`;
  buscar("#consultar").onclick = () => {
    ventana.close();
    consulta.value = "Quiero consultar por " + nombre.toLowerCase() + ".";
    consulta.dispatchEvent(new Event("input", { bubbles: true }));
  };
  ventana.showModal();
}

// Simulación local. Los datos del formulario nunca salen del navegador.
const formulario = buscar("form");
const [nombre, correo, telefono] = formulario.querySelectorAll("input");
const salida = buscar("output");
buscar("#ejemplo").onclick = () => {
  nombre.value = "Stef Demo";
  correo.value = "stef@example.com";
  telefono.value = "0000000000";
  consulta.value ||= "¿Qué kit me recomiendan para mi casa en La Calera?";
  consulta.dispatchEvent(new Event("input", { bubbles: true }));
};
formulario.oninput = () => {
  salida.textContent = "";
  consulta.setCustomValidity(
    consulta.value.trim() ? "" : "Escribí tu consulta.",
  );
};
formulario.onsubmit = (evento) => {
  evento.preventDefault();
  salida.textContent = `Simulación completada. Vista previa de WhatsApp:\nHola, SolarStef. Soy ${nombre.value}. ${consulta.value}\n${correo.value} · ${telefono.value}`;
};
