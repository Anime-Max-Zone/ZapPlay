// Add a new game here. Leave url empty to show "Coming soon".
const games = [
  { name: "Water Sort", icon: "🧪", type: "Puzzle", color: "#1677d9", url: "water-sort.html" },
  { name: "Snake", icon: "🐍", type: "Arcade", color: "#1f9d57", url: "" },
  { name: "2048", icon: "🔢", type: "Puzzle", color: "#d9771a", url: "" },
  { name: "Car Race", icon: "🏎️", type: "Racing", color: "#d63b4a", url: "" }
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const cats = document.getElementById("cats");
let category = "All";

function render() {
  const text = search.value.trim().toLowerCase();
  const list = games.filter(g =>
    (category === "All" || g.type === category) && g.name.toLowerCase().includes(text));

  grid.innerHTML = list.map(g => {
    const tag = g.url ? "a" : "div";
    return `<${tag} class="card ${g.url ? "" : "soon"}" style="background:${g.color}" ${g.url ? `href="${g.url}"` : ""}>
      <b>${g.icon}</b>${g.name}<small>${g.url ? g.type : "Coming soon"}</small></${tag}>`;
  }).join("");

  document.getElementById("empty").hidden = list.length > 0;
}

["All", ...new Set(games.map(g => g.type))].forEach(name => {
  const button = document.createElement("button");
  button.textContent = name;
  if (name === category) button.className = "on";
  button.onclick = () => {
    category = name;
    [...cats.children].forEach(b => b.classList.toggle("on", b === button));
    render();
  };
  cats.appendChild(button);
});

search.oninput = render;
document.getElementById("year").textContent = new Date().getFullYear();
render();
