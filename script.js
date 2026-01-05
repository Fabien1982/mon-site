// Message de bienvenue dans la console
console.log("Bienvenue dans le JavaScript !");
alert("Votre site devient interactif !");

// Test du bouton JS
document.getElementById("btn-test").addEventListener("click", function() {
  alert("Bouton Test cliqué !");
});

// Changer le titre de la section "À propos" au chargement
document.addEventListener("DOMContentLoaded", function() {
  document.querySelector("#apropos h2").textContent = "À propos de moi (mis à jour)";
});

// Survol des articles
document.querySelectorAll("article").forEach(article => {
  article.addEventListener("mouseenter", function() {
    article.style.backgroundColor = "#e0f7fa";
  });
  article.addEventListener("mouseleave", function() {
    article.style.backgroundColor = "white";
  });
});

// Validation simple du formulaire
document.getElementById("form-contact").addEventListener("submit", function(e) {
  e.preventDefault();
  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;

  if (!nom || !email) {
    alert("Veuillez remplir tous les champs !");
    return;
  }

  alert(`Merci, ${nom}, votre message a été reçu !`);
  this.reset(); // Réinitialise le formulaire
});
