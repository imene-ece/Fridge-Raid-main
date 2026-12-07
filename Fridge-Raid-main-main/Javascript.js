
// FORMULAIRE DE CONTACT

let formulaire = document.getElementById("formulaire-contact");

if (formulaire) {

    formulaire.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Merci pour ton message ! L'équipe FRIDGE RAID te remercie.");

        formulaire.reset();

    });

}
