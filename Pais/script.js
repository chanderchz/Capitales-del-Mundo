async function buscarPais() {

  const resultado = document.getElementById("resultado");

  let country = document
    .getElementById("countryInput")
    .value
    .trim();

  if (country === "") {

    resultado.innerHTML = `
      <p class="error">Escribe un país</p>
    `;

    return;
  }

  try {

    const response = await fetch(
      `https://restcountries.com/v3.1/translation/${country}`
    );

    if (!response.ok) {
      throw new Error("No encontrado");
    }

    const data = await response.json();

    const pais = data[0];

    resultado.innerHTML = `
      <div class="card">

        <img src="${pais.flags.png}" alt="Bandera">

        <h2>${pais.translations.spa.common}</h2>

        <p>
          Capital: ${pais.capital ? pais.capital[0] : "No disponible"}
        </p>

      </div>
    `;

  } catch (error) {

    resultado.innerHTML = `
      <p class="error">País no encontrado</p>
    `;
  }
}