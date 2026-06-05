function Activite(activite) {
    var image = "";
    if (activite == "Hockey") {
        image = "hockey.jpg";
    } else if (activite == "Pompier") {
        image = "pompier.jpg";
    } else if (activite == "Vélo") {
        image = "velo1.jpg";
    } else if (activite == "Randonnée") {
        image = "randonnee.jpg";
    } else if (activite == "Musculation") {
        image = "musculation.jpg";
    }

    var monImage = document.getElementById("monImage");
    monImage.src = image;
    monImage.style.height = 'auto';

    const descriptions = {
        "hockey.jpg": "J'ai pratiqué le hockey pendant 11 ans au sein des clubs de Rennes et de Pluvigner.<br>Durant ces années, j'ai participé aux championnats de France, avec à la clé deux places de demi-finaliste.<br>Cette expérience m'a permis de développer l'esprit d'équipe, la discipline et la persévérance.",
        "pompier.jpg": "Je suis pompier volontaire au sein du SDIS du Morbihan(56).<br>Depuis plus de 3 ans, j'évolue au centre de secours de Lorient où je me forme et prends de l'expérience.<img src='sdis56_logo.jpg' style='width:200px; height:auto; border-radius:8px; margin:0 auto 8px auto; display:block;'>",
        "velo1.jpg": "Je pratique le VTT régulièrement pour me déplacer, me détendre et profiter de la nature.<br>Cette activité me permet de rester en forme, de découvrir de nouveaux endroits et de me ressourcer en plein air.",
        "randonnee.jpg": "Comme le VTT, la randonnée en montagne, à la mer ou en forêt, me permet de me ressourcer en plein air et de découvrir de nouveaux endroits.",
        "musculation.jpg": "Je pratique la musculation régulièrement pour améliorer ma force et mon endurance.<br>Cette activité me permet de rester en forme et de développer une meilleure condition physique.<br> C'est aussi l'occasion de se retrouver entre amis pour passer un bon moment ensemble tout en prenant soin de sa santé."
    };

    document.getElementById("description-text").innerHTML = descriptions[image] || "";
}