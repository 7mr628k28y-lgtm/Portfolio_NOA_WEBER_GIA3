document.addEventListener("DOMContentLoaded", () => {

   const descriptions = {
    "P.O.M.jpg": "Châteaubourg (35)<br>2013 / 2018<br><a href='https://college-pomalherbe-chateaubourg.ac-rennes.fr' target='_blank'>Site de l'établissement</a>",
    "Sevigne.avif": "Cesson-Sévigné (35)<br>2018 / 2022<br>Spécialités : SVT - Physique - Maths Complémentaires<br>BAC Mention BIEN<br><a href='https://www.lycee-sevigne-cesson.ac-rennes.fr' target='_blank'>Site de l'établissement</a>",
    "HSE.jpg": "Lorient (56)<br>2022 / 2025<br>Spécialité : BUT HSE - Hygiène Sécurité Environnement<br><a href='https://www-iutlorient.univ-ubs.fr/fr/index.html' target='_blank'>Site de l'établissement</a><br>Alternant <a href='https://www.bridor.com' target='_blank'>BRIDOR</a>",
    "ENSIBS.jpg": "Lorient (56)<br>2025 / 2028<br>Spécialité : Génie industriel<br><a href='https://www-ensibs.univ-ubs.fr/fr/index.html' target='_blank'>Site de l'établissement</a><br> Alternant <a href='https://www.bridor.com' target='_blank'>BRIDOR</a>",   
   };

    const zone = document.getElementById("description-text");

    document.addEventListener("click", (e) => {

        const img = e.target.closest("img");
        if (!img) return;

        const nom = img.getAttribute("src");

        zone.innerHTML = 
            descriptions[nom] || "";
    });

});
