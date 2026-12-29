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
  },
  {
    "file": "chapitres/induction.html",
    "title": "Chapitre II : Induction électromagnétique",
    "desc": "Le deuxième chapitre du module."
  },
{
  "file": "chapitres/td3.html",
  "title": "TD N°3 : Induction électromagnétique",
  "desc": "Exercices sur l’induction."
},
  {
    "file": "chapitres/chapitre3.html",
    "title": "Chapitre III : Circuits à courant alternatif",
    "desc": "Le cours sur le régime alternatif."
  },
  {
    "file": "chapitres/exercices-chapitre3.html",
    "title": "Exercices d’application : Chapitre III",
    "desc": "Circuits à courant alternatif."
  },
  {
    "file": "chapitres/tp-solenoide.html",
    "title": "TP : champ magnétique dans un solénoïde",
    "desc": "Préparation à la colle de TP."
  }
];
const $ = (id) => document.getElementById(id);
const KEY = "magnetostatique";
let save = { seen: [], last: 0 };
try { save = JSON.parse(localStorage.getItem(KEY)) || save; } catch (e) {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
const current = () => Number(location.hash.slice(1)) - 1;
const go = (i) => { if (CHAPTERS[i]) location.hash = i + 1; };

function render() {
  const i = current(), c = CHAPTERS[i];
  const done = save.seen.length;
  $("list").innerHTML = CHAPTERS.map((x, n) =>
    `<li class="${save.seen.includes(x.file) ? "done" : ""}"><a href="#${n + 1}"><b>${save.seen.includes(x.file) ? "✓" : n + 1}</b><strong>${x.title}</strong><span>${x.desc}</span></a></li>`).join("");
  $("progress").textContent = `${done} sur ${CHAPTERS.length} terminés`;
  $("fill").style.width = `${(done / CHAPTERS.length) * 100}%`;
  $("resume").textContent = save.last ? "Reprendre" : "Commencer";
  $("resume").href = `#${save.last || 1}`;
  $("home").hidden = !!c;
  $("viewer").hidden = !c;
  if (!c) return;
  save.last = i + 1;
  store();
  $("title").textContent = c.title;
  $("seen").checked = save.seen.includes(c.file);
  $("open").href = c.file;
  if ($("frame").getAttribute("src") !== c.file) $("frame").src = c.file;
  $("prev").disabled = i === 0;
  $("next").disabled = i === CHAPTERS.length - 1;
}

const toggleFull = () =>
  document.fullscreenElement ? document.exitFullscreen() : $("viewer").requestFullscreen();

$("seen").onchange = () => {
  const f = CHAPTERS[current()].file;
  save.seen = $("seen").checked ? [...save.seen, f] : save.seen.filter((x) => x !== f);
  store();
  render();
};
$("prev").onclick = () => go(current() - 1);
$("next").onclick = () => go(current() + 1);
$("full").onclick = toggleFull;
document.onfullscreenchange = () =>
  ($("full").textContent = document.fullscreenElement ? "Quitter" : "Plein écran");
document.onkeydown = (e) => {
  if (!CHAPTERS[current()] || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "ArrowLeft") go(current() - 1);
  if (e.key === "ArrowRight") go(current() + 1);
  if (e.key.toLowerCase() === "f") toggleFull();
};
window.onhashchange = render;
render();