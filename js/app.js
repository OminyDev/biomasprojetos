document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  const icon = navToggle.querySelector("i");

  navToggle.addEventListener("click", () => {
    navList.classList.toggle("active");

    if (navList.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });

  document.querySelectorAll(".nav-list a").forEach(link => {
    link.addEventListener("click", () => {
      navList.classList.remove("active");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    });
  });

  const servicosContainer = document.getElementById("servicos-container");
  const projetosContainer = document.getElementById("projetos-container");

  fetch("data/database.json")
    .then(response => response.json())
    .then(data => {
      const icones = [
        "fa-solid fa-leaf",
        "fa-solid fa-map-location-dot",
        "fa-solid fa-tractor",
        "fa-solid fa-seedling",
        "fa-solid fa-earth-americas"
      ];

      data.servicos.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("servico-card", "reveal");

        card.innerHTML = `
          <div class="servico-icon">
            <i class="${icones[index % icones.length]}"></i>
          </div>
          <h3>${item.titulo}</h3>
          <p>${item.descricao}</p>
        `;

        servicosContainer.appendChild(card);
      });

      data.projetos.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("projeto-card", "reveal");

        card.innerHTML = `
          <img src="${item.imagem}" alt="${item.titulo}">
          <h3>${item.titulo}</h3>
          <p>${item.descricao}</p>
        `;

        projetosContainer.appendChild(card);
      });

      iniciarAnimacoes();
    })
    .catch(error => {
      console.error("Erro ao carregar o JSON:", error);
    });

  function iniciarAnimacoes() {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    }, {
      threshold: 0.15
    });

    elements.forEach(el => observer.observe(el));
  }

  iniciarAnimacoes();
});