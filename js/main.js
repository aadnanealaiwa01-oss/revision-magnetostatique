const CHAPTERS = [
  {
    "file": "chapitres/essentiel.html",
    "title": "L’essentiel du Chapitre I",
    "desc": "Les bases pour les TD 1 et 2, avec un QCM express."
  },
  {
    "file": "chapitres/td1.html",
    "title": "Chapitre I et TD N°1",
    "desc": "Comprendre le TD 1 pas à pas avec le cours utile."
  },
  {
    "file": "chapitres/ampere.html",
    "title": "Théorème d’Ampère et équations locales",
    "desc": "Les 4 étapes, les symétries et les exemples du cours."
  },
  {
    "file": "chapitres/td2.html",
    "title": "TD N°2",
    "desc": "Symétries, Ampère et superposition."
  }
];

const $ = (id) => document.getElementById(id);
$("list").innerHTML = CHAPTERS.map((c, i) =>
  `<li><a href="#${i + 1}"><strong>${c.title}</strong><span>${c.desc}</span></a></li>`).join("");

function render() {
  const c = CHAPTERS[Number(location.hash.slice(1)) - 1];
  $("home").hidden = !!c;
  $("viewer").hidden = !c;
  if (!c) return;
  $("title").textContent = c.title;
  $("open").href = c.file;
  if ($("frame").getAttribute("src") !== c.file) $("frame").src = c.file;
}
window.onhashchange = render;
render();
