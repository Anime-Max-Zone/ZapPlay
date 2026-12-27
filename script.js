// 100 games: Water Sort + 4 mini games (in game.html) with different themes and levels
const games = [{ name: "Water Sort", icon: "🧪", type: "Puzzle", color: "#1677d9", url: "water-sort.html" }];
const themes = [["Fruit","🍎"],["Animal","🐶"],["Ocean","🐠"],["Space","🚀"],["Food","🍕"],["Sports","⚽"],["Vehicle","🚗"],["Nature","🌸"],["Music","🎸"],["Bug","🐞"]];
const colors = ["#1f9d57","#d9771a","#d63b4a","#7a4fd6","#0f8f99","#c2438c"];
function add(name, icon, type, query) {
  games.push({ name, icon, type, color: colors[games.length % colors.length], url: "game.html?" + query });
}
themes.forEach(([theme, icon], t) => {
  ["Easy","Medium","Hard"].forEach((level, i) => {
    add(`${theme} Memory ${level}`, icon, "Puzzle", `g=memory&t=${t}&n=${i + 1}`);
    add(`${theme} Catch ${level}`, icon, "Arcade", `g=catch&t=${t}&n=${i + 1}`);
  });
});
[["Plus","➕"],["Minus","➖"],["Times","✖️"],["Divide","➗"]].forEach(([op, icon], o) => {
  for (let n = 1; n <= 5; n++) add(`${op} Quiz ${n}`, icon, "Math", `g=math&t=${o}&n=${n}`);
});
for (let n = 1; n <= 19; n++) add(`Number Hunt ${n}`, "🔢", "Brain", `g=hunt&n=${n}`);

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
