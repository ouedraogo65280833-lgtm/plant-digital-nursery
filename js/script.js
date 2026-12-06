// Ajouter le mode sombre a ma page quand l'utilisateur clic sur le bouton "mode sombre"
const bouton= document.getElementById("theme");

bouton.addEventListener("click", function(){
document.body.classList.toggle("dark-mode");
});