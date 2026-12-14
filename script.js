/* ===== CHANGE THESE ===== */
const SISTER_NAME = "My Dear Sister";   // write her name here
const MESSAGE = [
  "You are my dearest, cutest sister, a sister from another mother. We may not share the same blood, but you hold a place in my heart that no one else can take.",
  "May God fulfil every wish of yours. May your days be full of laughter, your heart full of peace, and your dreams bigger than the sky.",
  "Whatever happens, at any moment of your life, I am right beside you. On your happy days I will celebrate the loudest, and on your hard days I will hold your hand until you smile again.",
  "Thank you for the silly talks, the secrets, the care, and for making ordinary days feel special. Never stop being the sweet, kind and beautiful soul that you are.",
  "HAPPY BIRTHDAY PEULI,My Little Sister.",
  "Always yours ❤"
];
/* ======================== */

const $ = id => document.getElementById(id);
$("name").textContent = SISTER_NAME;

/* Message types itself; tap the text to show it all at once */
let typing;
function typeMessage() {
  clearInterval(typing);
  $("msg").innerHTML = "";
  const ps = MESSAGE.map(() => $("msg").appendChild(document.createElement("p")));
  let i = 0, j = 0;
  typing = setInterval(() => {
    if (i >= MESSAGE.length) return clearInterval(typing);
    const chars = Array.from(MESSAGE[i]);
    ps[i].textContent = chars.slice(0, ++j).join("");
    if (j >= chars.length) { i++; j = 0; }
  }, 28);
  $("msg").onclick = () => { clearInterval(typing); ps.forEach((p, k) => p.textContent = MESSAGE[k]); };
}

/* Open the gift: three taps */
let taps = 0;
$("openBtn").onclick = () => {
  taps++;
  const g = $("openBtn").querySelector(".gift");
  g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
  $("tapText").textContent = ["Tap 2 more times", "One more tap!", "Surprise!"][Math.min(taps, 3) - 1];
  if (taps === 3) { g.classList.add("open"); burst(120); setTimeout(() => { $("intro").classList.add("step2"); }, 900); }
};

/* Playful question: the No button runs away */
let dodges = 0;
const dodge = e => {
  e.preventDefault();
  dodges++;
  const n = $("no");
  n.style.transform = `translate(${Math.random() * 160 - 80}px, ${Math.random() * 120 + 10}px)`;
  n.textContent = ["Really?", "Try again", "Not allowed!", "Just say yes"][dodges % 4];
};
$("no").onpointerenter = dodge;
$("no").onclick = dodge;
$("yes").onclick = () => {
  $("intro").classList.add("gone");
  document.body.classList.remove("locked");
  scrollTo(0, 0);
  burst(250);
};

/* Balloons: black, red, white */
const colours = [["#0d0a0b", "#5a5054"], ["#d3122f", "#ff6b7d"], ["#f6efec", "#ffffff"]];
const count = innerWidth < 600 ? 9 : 18;
for (let i = 0; i < count; i++) {
  const b = document.createElement("span");
  const [c, hi] = colours[i % 3];
  b.className = "balloon";
  b.style.cssText = `left:${(i / count) * 96 + Math.random() * 4}%;--c:${c};--hi:${hi};--s:${32 + Math.random() * 30}px;--t:${11 + Math.random() * 10}s;--d:${-Math.random() * 20}s;--x:${Math.random() * 80 - 40}px`;
  $("balloons").appendChild(b);
}

/* Confetti */
const cv = $("confetti"), ctx = cv.getContext("2d");
let bits = [], running = false;
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", resize); resize();
function burst(n) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < n; i++) bits.push({
    x: Math.random() * cv.width, y: -Math.random() * cv.height * .6,
    w: 6 + Math.random() * 6, vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 3,
    a: Math.random() * 6, c: ["#ffffff", "#ff2e4d", "#0d0a0b", "#e9c27a"][i % 4]
  });
  if (!running) { running = true; draw(); }
}
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  bits = bits.filter(p => p.y < cv.height + 20);
  bits.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.a += .1;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
    ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); ctx.restore();
  });
  if (bits.length) requestAnimationFrame(draw); else running = false;
}

/* Balloon popping */
const WISHES = ["Endless happiness for you", "Good health, always", "May every dream come true", "A heart full of peace", "Success in everything you do", "And me, always by your side"];
let popped = 0;
function makeGame() {
  popped = 0;
  $("count").textContent = "0 / 6";
  $("popArea").innerHTML = "";
  WISHES.forEach((w, i) => {
    const b = document.createElement("button");
    const [c, hi] = colours[i % 3];
    b.className = "pop";
    b.style.cssText = `--c:${c};--hi:${hi};animation-delay:${-i * .4}s`;
    b.setAttribute("aria-label", "Pop balloon " + (i + 1));
    b.onclick = () => {
      b.disabled = true;
      $("wish").textContent = w;
      $("count").textContent = ++popped + " / 6";
      burst(30);
      if (popped === 6) { $("wish").textContent = "You found all the wishes! They are all yours."; burst(200); }
    };
    $("popArea").appendChild(b);
  });
}
makeGame();

/* Flip photos */
document.querySelectorAll("figure").forEach(f => {
  f.onclick = () => f.classList.toggle("flipped");
  f.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.click(); } };
});

/* Cake: blow the candles one by one */
const candles = document.querySelectorAll(".candles button");
const startText = $("wishText").textContent;
candles.forEach(c => c.onclick = () => {
  c.classList.add("out");
  if ([...candles].every(x => x.classList.contains("out"))) {
    $("wishText").textContent = "May your wish come true! Happy Birthday!";
    $("relight").hidden = false;
    burst(200);
  }
});
$("relight").onclick = () => {
  candles.forEach(c => c.classList.remove("out"));
  $("wishText").textContent = startText;
  $("relight").hidden = true;
};

/* Message box */
$("envelope").onclick = () => { $("box").showModal(); $("box").scrollTop = 0; typeMessage(); burst(120); };
$("closeBtn").onclick = () => $("box").close();
$("box").onclick = e => { if (e.target === $("box")) $("box").close(); };

/* Fireworks */
$("finale").onclick = () => {
  $("finalText").hidden = false;
  for (let k = 0; k < 6; k++) setTimeout(() => firework(), k * 350);
};
function firework() {
  const s = document.createElement("div");
  s.className = "firework";
  s.style.left = 15 + Math.random() * 70 + "%";
  s.style.top = 15 + Math.random() * 50 + "%";
  for (let i = 0; i < 24; i++) {
    const d = document.createElement("i"), a = i / 24 * Math.PI * 2;
    d.style.cssText = `--x:${Math.cos(a) * 110}px;--y:${Math.sin(a) * 110}px;background:${["#fff", "#ff2e4d", "#e9c27a"][i % 3]}`;
    s.appendChild(d);
  }
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1300);
}

/* Hearts wherever she taps */
addEventListener("pointerdown", e => {
  if ($("box").open) return;
  const h = document.createElement("span");
  h.className = "heart"; h.textContent = "\u2764";
  h.style.left = e.clientX + "px"; h.style.top = e.clientY + "px";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 900);
});
