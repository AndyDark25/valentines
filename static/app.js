// --- No-button mischief (6 dodges) ---
(function () {
  const noBtn = document.getElementById("noBtn");
  const sub = document.getElementById("noSubtext");
  if (!noBtn) return;

  const steps = [
    { text: "No 🙃", sub: "Not so fast.", move: 18, shrink: 0 },
    { text: "Are you sure?", sub: "Like… really sure?", move: 26, shrink: 0 },
    { text: "Hmm… suspicious.", sub: "That doesn’t match my data.", move: 34, shrink: 0 },
    { text: "Try again 😏", sub: "This button is shy.", move: 44, shrink: 0.06 },
    { text: "Nice attempt 😼", sub: "Cats said no.", move: 58, shrink: 0.10 },
    { text: "Okay okay 😅", sub: "It’s Fine… the ‘No’ button has retired for emotional reasons.", move: 0, shrink: 0 }
  ];

  let i = 0;

  function randomWithin(range) {
    return Math.floor((Math.random() * 2 - 1) * range);
  }

  function retireButton(parent) {
    const retired = document.createElement("div");
    retired.className = "tiny navy center";
    retired.style.marginTop = "10px";
    retired.textContent = "It’s Fine… the ‘No’ button has retired for emotional reasons.";

    noBtn.style.display = "none";
    parent.appendChild(retired);
    if (sub) sub.textContent = "";
  }

  function dodge() {
    // If already retired, do nothing
    if (i >= steps.length - 1) return;

    i += 1;
    const s = steps[i];

    noBtn.textContent = s.text;
    if (sub) sub.textContent = s.sub;

    const parent = noBtn.parentElement;
    const rect = parent.getBoundingClientRect();

    const dx = randomWithin(s.move);
    const dy = randomWithin(Math.max(14, Math.floor(s.move * 0.6)));

    const current = noBtn.dataset.t ? JSON.parse(noBtn.dataset.t) : { x: 0, y: 0 };
    let nx = current.x + dx;
    let ny = current.y + dy;

    nx = Math.max(-rect.width * 0.25, Math.min(rect.width * 0.25, nx));
    ny = Math.max(-40, Math.min(40, ny));

    noBtn.dataset.t = JSON.stringify({ x: nx, y: ny });
    noBtn.style.transform = `translate(${nx}px, ${ny}px) scale(${1 - (s.shrink || 0)})`;

    if (i === steps.length - 1) {
      retireButton(parent);
    }
  }

  if (sub) sub.textContent = steps[0].sub;
  noBtn.addEventListener("mouseenter", dodge);
  noBtn.addEventListener("click", dodge);
})();


// --- Gift card selection ---
function selectGift(choice) {
  const input = document.getElementById("gift_choice");
  const confirm = document.getElementById("giftConfirm");
  if (!input || !confirm) return;

  input.value = choice;

  document.querySelectorAll(".gift-card").forEach(card => card.classList.remove("selected"));
  document.querySelectorAll(".gift-card").forEach(card => {
    if ((card.getAttribute("onclick") || "").includes(`'${choice}'`)) {
      card.classList.add("selected");
    }
  });

  confirm.classList.remove("hidden");
}


// --- Success screen "Redeem" ---
function redeem() {
  const line = document.getElementById("redeemLine");
  if (!line) return;

  const options = [
    "Redeem accepted. Please present forehead for kiss stamp 💋",
    "Cuddle voucher approved. Valid immediately. 🐾",
    "Snack protocol engaged. Movie cat is pleased. 🎬",
    "Access granted: unlimited affection (fair use policy does not apply). 💜",
    "If you’re wondering if this is too cute: it’s fine. 😌"
  ];
  line.textContent = options[Math.floor(Math.random() * options.length)];
}
