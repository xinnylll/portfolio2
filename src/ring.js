const CF = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
const R2 = "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/";
const SEA_STILL = `${CF}hf_20261111_224417_17e8d78c-9384-4a50-93b4-92510f1957db.png`;
const SEA_VIDEO = `${CF}hf_20261111_232613_bf108dd9-dc98-4729-9163-748475f20b61.mp4`;

const WORLDS = {
  build: {
    label: "BUILD",
    color: "#3AA8D0",
    on: "#04121A",
    blurb: "Software for startups, from first sketch to a shipped product.",
    preview: 1,
  },
  brand: {
    label: "BRAND",
    color: "#EEF4F6",
    on: "#0A0E11",
    blurb: "Showreels and launch sites for labels that want to move.",
    preview: 0,
  },
  learn: {
    label: "LEARN",
    color: "#9ED8E4",
    on: "#0E2A3B",
    blurb: "Free toolkits and breakdowns for learners, one site at a time.",
    preview: 8,
  },
  ai: {
    label: "NOA'S ASSISTANT",
    color: "#9ED8E4",
    on: "#0A0E11",
    blurb: "Answers about projects, rates and timelines, in Noa's own words.",
    ask: true,
  },
};

const SITES = [
  ["Look Circle", "look-circle", "aaaf/look-circle-hero.mp4", "hf_20261111_034848_928e6733-ce60-48f4-9a65-14dc76a1d74b", 1600, 900, "brand"],
  ["Video Studio", "video-studio", "aaaf/kolibrie-landing.mp4", "hf_20261110_232427_5e9a291a-5c3e-4f0e-9506-06fedc0020f4", 1440, 810, "build"],
  ["Balloon Drop", "balloon-drop", "aaaf/balloon-drop-hero-edge.mp4", "hf_20261109_030427_0961b20a-ba6b-4094-8ea2-de5916dfa0b3", 1600, 900, "brand"],
  ["Fox Couture", "fox-couture", "aaaf/fox-couture-hero.mp4", "hf_20261107_154307_13b28214-7ca8-4b2a-b8aa-a2f84e7cfcec", 1440, 900, "brand"],
  ["Laptop Portfolio", "laptop-portfolio", "aaaf/laptop-portfolio.mp4", "hf_20261111_030305_aa366bc0-85e3-4f61-82c1-cbf8ae8217a3", 1440, 810, "build"],
  ["Ink Portfolio", "ink-portfolio", "aaaf/ink-portfolio.mp4", "hf_20261111_001348_8bc89068-e31a-4ccf-a6cb-893ff11c134f", 1440, 810, "build"],
  ["Clothing Rail", "clothing-rail", "aaaf/clothing-rail-hero.mp4", "hf_20261108_064619_5aab2bf3-3e14-41b3-9421-250f3c9eac47", 1500, 1000, "brand"],
  ["Spin Product", "spin-product", "aaaf/spin-product-hero.mp4", "hf_20261107_113531_66f5b631-47f4-45da-8094-29dc04544d61", 1500, 1000, "brand"],
  ["Sphere Gallery", "sphere-gallery", "aaaf/sphere-gallery.mp4", "hf_20261111_011719_6594eb98-1eff-4903-9888-f4617764070d", 1440, 810, "learn"],
  ["Video Editor", "video-editor", "aaaf/glaze-motion.mp4", "hf_20261110_223913_74dc89fd-5948-4da9-8749-3bcd3f40fd8d", 1440, 810, "build"],
  ["Card Story", "card-story", "aaaf/kinestra-card-story-v2.mp4", "hf_20261108_020030_b8d50a01-c927-44a4-ad51-ab48c283c9d5", 1440, 900, "learn"],
  ["Year Recap", "year-recap", "aaaf/halftone-recap.mp4", "hf_20261107_001441_a517a376-cfaa-415e-95d8-ea8b61c1727c", 1440, 900, "learn"],
  ["Future Fashion", "future-fashion", "aaaf/orbe-future-mode.mp4", "hf_20261106_084953_1d74b316-6fa3-4558-a532-462e7ae8d559", 1440, 900, "brand"],
  ["VHS Archive", "vhs-archive", "aaaf/vhs-arc-hero.mp4", "hf_20261105_045553_51e4ba42-a8a4-4702-ad5f-18c0e2a5ba85", 1600, 900, "learn"],
  ["Moss Island", "moss-island", "aaaf/mossline-hero.mp4", "hf_20261106_032528_99eb9a00-a553-40b6-8b97-017e918971c6", 1600, 900, "build"],
  ["Outfit Carousel", "outfit-carousel", "aaaf/try-the-look-hero.mp4", "hf_20261105_051536_4f458170-47a1-440e-a08c-8ed434394ce8", 1600, 900, "brand"],
].map(([title, slug, video, poster, w, h, world]) => ({
  title,
  slug,
  video: R2 + video,
  poster: `${CF}${poster}.png`,
  w,
  h,
  world,
}));

const BACK = [
  [4, 14, 9, 29, 0],
  [14, 4, 7, 34, -12],
  [24, 26, 8, 31, -21],
  [36, 10, 6, 37, -5],
  [46, 30, 9, 27, -16],
  [56, 6, 7, 33, -27],
  [66, 20, 8, 30, -9],
  [76, 2, 6, 36, -24],
  [86, 24, 9, 28, -3],
  [94, 12, 7, 35, -18],
  [30, 44, 6, 39, -31],
  [60, 40, 7, 32, -13],
];
const FRONT = [
  [10, 50, 14, 23, -6],
  [40, 62, 12, 26, -19],
  [70, 56, 16, 21, -11],
  [88, 46, 13, 24, -2],
  [52, 70, 11, 28, -23],
];
const FRONT_COLORS = ["#D6EEF3", "#FFFFFF", "#FFFFFF", "#D6EEF3", "#D6EEF3"];
const MOTES = [
  [8, 62, 10, 14, -2],
  [18, 40, 6, 18, -9],
  [27, 70, 14, 16, -5],
  [36, 52, 8, 20, -13],
  [44, 30, 5, 17, -3],
  [53, 66, 12, 15, -11],
  [61, 44, 7, 19, -7],
  [69, 74, 16, 14, -1],
  [77, 36, 6, 21, -15],
  [85, 58, 11, 16, -8],
  [92, 46, 7, 18, -4],
  [13, 82, 9, 22, -17],
  [48, 84, 13, 17, -6],
  [72, 22, 5, 23, -19],
];

const N = SITES.length;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(pointer: fine)");
const easeExpand = cubicBezier(0.5, 0, 0.15, 1);
const easeMain = cubicBezier(0.22, 1, 0.36, 1);

const frame = document.getElementById("frame");
const wall = document.getElementById("wall");
const lens = document.getElementById("lens");
const ring = document.getElementById("ring");
const sea = document.getElementById("sea");
const seaBuild = document.getElementById("sea-b");
const loader = document.getElementById("loader");
const fly = document.getElementById("fly");
const caption = document.getElementById("caption");
const odo = document.getElementById("odo");
const sentence = document.getElementById("sentence");
const viewHome = document.getElementById("view-home");
const viewBuild = document.getElementById("view-build");
const preview = document.getElementById("preview");
const previewIn = preview.querySelector(".preview-in");
const previewMedia = document.getElementById("preview-media");
const previewVideo = document.getElementById("preview-video");
const previewKicker = document.getElementById("preview-kicker");
const previewBlurb = document.getElementById("preview-blurb");
const previewSwatch = document.getElementById("preview-swatch");
const depthLayers = [...document.querySelectorAll("[data-depth]")].map((layer) => ({
  layer,
  depth: Number(layer.dataset.depth),
}));
let frameMid = innerHeight / 2;

const digits = [0, 1, 2].map(() => {
  const dig = document.createElement("span");
  dig.className = "dig";
  const strip = document.createElement("span");
  for (let n = 0; n < 10; n += 1) {
    const item = document.createElement("i");
    item.textContent = String(n);
    strip.appendChild(item);
  }
  dig.appendChild(strip);
  odo.appendChild(dig);
  return dig;
});
const pctMark = document.createElement("span");
pctMark.className = "pct";
pctMark.textContent = "%";
odo.appendChild(pctMark);

loadStill(document.getElementById("sea-still"));
loadStill(document.getElementById("sea-still-b"));
sea.addEventListener("playing", () => sea.classList.add("on"));
seaBuild.addEventListener("playing", () => seaBuild.classList.add("on"));
previewVideo.addEventListener("playing", () => previewVideo.classList.add("on"));

addPetals(document.getElementById("petals-back"), BACK, (index) => (index % 2 ? "#D6EEF3" : "#FFFFFF"));
addPetals(document.getElementById("petals-front"), FRONT, (index) => FRONT_COLORS[index]);
addPetals(document.getElementById("petals-build"), BACK, (index) => (index % 2 ? "#D6EEF3" : "#FFFFFF"));
addPetals(document.getElementById("petals-build"), FRONT, (index) => FRONT_COLORS[index]);
addMotes(document.getElementById("motes"));

let loaded = 0;
const cards = Array.from({ length: N }, (_, slot) => makeCard(slot));
let forced = false;
let revealed = false;
let entered = false;
let introDone = false;
let skipped = false;
let formLock = false;
let formation = 0;
let expansion = 0;
let current = "home";
let focusWorld = "";
let videoLead = null;
const started = performance.now();
let revealAt = 0;
let rotTarget = 0;
const rot = { x: 0, v: 0 };
let hoverEase = 1;
let overCard = false;
let pointerX = innerWidth * 0.5;
let pointerY = innerHeight * 0.42;
let pointerNX = 0;
let pointerNY = 0;
let dragging = false;
let dragMoved = false;
let dragX = 0;
let dragY = 0;
let dragRot = 0;
let blockClickUntil = 0;
let shownPct = 0;
let pctFrom = 0;
let pctGoal = 0;
let pctStart = started;
let flipX = false;
let flipY = false;
const parallax = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } };
const previewPos = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } };

document.querySelectorAll(".blank").forEach((input) => {
  input.addEventListener("input", () => {
    input.style.setProperty("--ch", String(Math.max(input.placeholder.length, input.value.length)));
  });
});

document.querySelectorAll(".when button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".when button").forEach((other) => {
      other.setAttribute("aria-checked", other === button ? "true" : "false");
    });
  });
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  const note = document.getElementById("copied");
  try {
    await navigator.clipboard.writeText(briefSentence());
    note.textContent = "Brief copied";
    setTimeout(() => {
      if (note.textContent === "Brief copied") note.textContent = "";
    }, 1600);
  } catch {
    note.textContent = "";
  }
});

document.getElementById("share-btn").addEventListener("click", async () => {
  const text = briefSentence();
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return;
    } catch {
      /* fall through to copy */
    }
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    /* ignore */
  }
});

const send = document.getElementById("send");
send.addEventListener("click", () => {
  const href = `mailto:me@noaellsworth.com?subject=${encodeURIComponent("A new brief")}&body=${encodeURIComponent(mailBody())}`;
  window.location.href = href;
});
send.addEventListener("pointermove", (event) => {
  if (!fine.matches || reduce.matches) return;
  const box = send.getBoundingClientRect();
  const x = event.clientX - (box.left + box.width / 2);
  const y = event.clientY - (box.top + box.height / 2);
  send.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
});
send.addEventListener("pointerleave", () => {
  send.style.transform = "";
});

document.querySelectorAll(".nav a, .wordmark").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    show(link.dataset.go);
  });
});

document.querySelectorAll(".choice").forEach((choice) => {
  choice.addEventListener("click", (event) => {
    event.preventDefault();
    if (choice.dataset.go === "build") show("build");
  });
});

sentence.addEventListener("pointerover", (event) => {
  const choice = event.target.closest(".choice");
  if (!choice || !entered) return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  setHover(choice);
});
sentence.addEventListener("pointerleave", (event) => {
  if (!sentence.contains(event.relatedTarget)) clearHover();
});

document.getElementById("skip").addEventListener("click", () => skip());
window.addEventListener("keydown", (event) => {
  if ((event.key === "Escape" || event.key === "Tab") && !introDone) skip();
});
window.addEventListener("popstate", () => {
  show(location.hash === "#build" ? "build" : "home", { pop: true });
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    sea.pause();
    seaBuild.pause();
    previewVideo.pause();
    return;
  }
  playSea(current);
});

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (!fine.matches || reduce.matches) return;
  pointerNX = (event.clientX / innerWidth) * 2 - 1;
  pointerNY = (event.clientY / innerHeight) * 2 - 1;
});

window.addEventListener(
  "wheel",
  (event) => {
    if (document.body.dataset.view === "build") return;
    if (event.ctrlKey || event.metaKey) return;
    if (event.target.closest("input, textarea, select")) return;
    event.preventDefault();
    if (!introDone) return;
    let delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if (event.deltaMode === 1) delta *= 16;
    else if (event.deltaMode === 2) delta *= innerHeight;
    rotTarget += 0.5 * clamp(delta, -480, 480);
  },
  { passive: false },
);

wall.addEventListener("pointerover", (event) => {
  overCard = !!event.target.closest(".card");
});
wall.addEventListener("pointerout", (event) => {
  const next = event.relatedTarget;
  overCard = !!(next && next.closest && wall.contains(next) && next.closest(".card"));
});
wall.addEventListener("pointerdown", (event) => {
  if (!introDone) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (event.pointerType === "touch" && event.target.closest(".card, input, button")) return;
  dragging = true;
  dragMoved = false;
  dragX = event.clientX;
  dragY = event.clientY;
  dragRot = rotTarget;
  wall.classList.add("grabbing");
  wall.setPointerCapture(event.pointerId);
});
wall.addEventListener("pointermove", (event) => {
  if (!dragging) return;
  const dx = event.clientX - dragX;
  const dy = event.clientY - dragY;
  if (Math.hypot(dx, dy) > 4) dragMoved = true;
  const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
  rotTarget = dragRot + 0.2 * delta;
});
wall.addEventListener("pointerup", endDrag);
wall.addEventListener("pointercancel", endDrag);

if (document.documentElement.classList.contains("skip-intro")) skip();
show(location.hash === "#build" ? "build" : "home", { initial: true });
if (!skipped) {
  requestAnimationFrame(() => document.documentElement.classList.add("is-booted"));
  typeCaption();
  setTimeout(() => {
    forced = true;
    formLock = true;
    formation = 1;
  }, 9000);
}
reduce.addEventListener("change", () => {
  if (reduce.matches) skip();
});
measureFrame();
window.addEventListener("resize", measureFrame);
requestAnimationFrame(tick);

function show(view, options = {}) {
  current = view;
  document.body.dataset.view = view;
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.dataset.go === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const hash = view === "build" ? "#build" : "#home";
  if (!options.pop) {
    if (options.initial) history.replaceState({ view }, "", hash);
    else history.pushState({ view }, "", hash);
  }
  if (!options.initial) {
    const pane = view === "build" ? viewBuild : viewHome;
    pane.classList.remove("is-fade");
    void pane.offsetWidth;
    pane.classList.add("is-fade");
    window.scrollTo(0, 0);
  }
  if (view === "build") {
    viewBuild.classList.remove("is-in");
    void viewBuild.offsetWidth;
    viewBuild.classList.add("is-in");
  } else {
    clearHover();
  }
  playSea(view);
}

function setHover(choice) {
  const key = choice.dataset.world;
  const world = WORLDS[key];
  sentence.classList.add("is-hover");
  sentence.querySelectorAll(".choice").forEach((el) => el.classList.toggle("is-active", el === choice));
  focusWorld = world.ask ? "" : key;
  if (focusWorld) viewHome.dataset.focus = focusWorld;
  else delete viewHome.dataset.focus;
  preview.classList.toggle("is-ask", !!world.ask);
  previewKicker.textContent = world.ask ? world.label : `${world.label} · ${SITES[world.preview].title.toUpperCase()}`;
  previewBlurb.textContent = world.blurb;
  previewSwatch.style.background = world.color;
  if (world.ask || reduce.matches) {
    previewVideo.pause();
  } else {
    const site = SITES[world.preview];
    const poster = proxied(site.poster, 720);
    previewMedia.style.backgroundImage = `url("${poster}")`;
    previewVideo.poster = poster;
    if (previewVideo.dataset.key !== key) {
      previewVideo.dataset.key = key;
      previewVideo.classList.remove("on");
      previewVideo.src = site.video;
    }
    previewVideo.play().catch(() => {});
  }
  if (!preview.classList.contains("on")) {
    const spot = previewSpot(pointerX, pointerY);
    previewPos.x.x = spot.x;
    previewPos.y.x = spot.y;
    previewPos.x.v = 0;
    previewPos.y.v = 0;
    preview.style.transform = `translate(${spot.x}px, ${spot.y}px)`;
  }
  preview.classList.add("on");
}

function clearHover() {
  sentence.classList.remove("is-hover");
  sentence.querySelectorAll(".choice").forEach((el) => el.classList.remove("is-active"));
  focusWorld = "";
  delete viewHome.dataset.focus;
  preview.classList.remove("on");
  previewVideo.pause();
}

function previewSpot(px, py) {
  const width = 260;
  const height = previewIn.getBoundingClientRect().height || 240;
  const above = py - 22 - height;
  if (flipY) {
    if (above > 36) flipY = false;
  } else if (above < 12) flipY = true;
  if (flipX) {
    if (px + 18 + width < innerWidth - 36) flipX = false;
  } else if (px + 18 + width > innerWidth - 12) flipX = true;
  let left = flipX ? px - 18 - width : px + 18;
  let top = flipY ? py + 22 : above;
  left = clamp(left, 12, innerWidth - 12 - width);
  top = clamp(top, 12, innerHeight - 12 - height);
  previewIn.style.transformOrigin = `${flipY ? "top" : "bottom"} ${flipX ? "right" : "left"}`;
  return { x: left, y: top };
}

function briefSentence() {
  const what = document.getElementById("what");
  const who = document.getElementById("who");
  const when = document.querySelector('.when button[aria-checked="true"]').dataset.when;
  return `I'm creating ${what.value.trim() || what.placeholder} for ${who.value.trim() || who.placeholder}, and I want it ${when}.`;
}

function mailBody() {
  const what = document.getElementById("what");
  const who = document.getElementById("who");
  const when = document.querySelector('.when button[aria-checked="true"]').dataset.when;
  return `Hi Noa, I'm creating ${what.value.trim() || what.placeholder} for ${who.value.trim() || who.placeholder}, and I want it ${when}. Could we talk?`;
}

function typeCaption() {
  const text = "LOADING SITES";
  let index = 0;
  setTimeout(function step() {
    if (skipped) return;
    caption.textContent = text.slice(0, index);
    index += 1;
    if (index <= text.length) setTimeout(step, 45);
  }, 350);
}

function reveal() {
  if (revealed) return;
  revealed = true;
  revealAt = performance.now();
  document.documentElement.classList.add("is-revealed");
  frame.classList.remove("is-open");
  frame.classList.add("is-live");
  const onClip = (event) => {
    if (event.propertyName !== "clip-path") return;
    frame.classList.add("is-clipped");
    frame.removeEventListener("transitionend", onClip);
  };
  frame.addEventListener("transitionend", onClip);
  loader.classList.add("out");
  setTimeout(() => loader.remove(), 1000);
  detachFly();
  if (!reduce.matches && current === "home") playSea("home");
}

function detachFly() {
  if (!fly.isConnected) return;
  const word = document.querySelector(".wm-first");
  const from = fly.getBoundingClientRect();
  const to = word.getBoundingClientRect();
  const scale = parseFloat(getComputedStyle(word).fontSize) / parseFloat(getComputedStyle(fly).fontSize) || 1;
  const dx = to.left - from.left;
  const dy = to.top - from.top;
  fly.style.position = "fixed";
  fly.style.left = `${from.left}px`;
  fly.style.top = `${from.top}px`;
  fly.style.zIndex = "140";
  document.body.appendChild(fly);
  fly.style.transformOrigin = "top left";
  requestAnimationFrame(() => {
    fly.style.transition = "transform 1.3s cubic-bezier(.65,0,.35,1)";
    fly.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
    const dot = fly.querySelector(".dot");
    dot.style.transition = "opacity .5s linear";
    dot.style.opacity = "0";
  });
  fly.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "transform") return;
    document.documentElement.classList.add("is-landed");
    fly.remove();
  });
}

function skip() {
  if (introDone) return;
  skipped = true;
  formLock = true;
  formation = 1;
  expansion = 1;
  introDone = true;
  revealed = true;
  entered = true;
  revealAt = performance.now() - 2000;
  document.documentElement.classList.add("is-revealed", "is-landed", "is-entered", "is-ready");
  frame.classList.remove("is-open");
  frame.classList.add("is-live", "is-clipped");
  loader.remove();
  fly.remove();
  playSea(document.body.dataset.view || "home");
}

function playSea(view) {
  [
    ["home", sea],
    ["build", seaBuild],
  ].forEach(([name, video]) => {
    const active = name === view && !reduce.matches && !document.hidden && (name === "build" || revealed || skipped);
    if (!active) {
      video.pause();
      return;
    }
    if (!video.getAttribute("src")) video.src = SEA_VIDEO;
    video.play().catch(() => {});
  });
}

function endDrag(event) {
  if (!dragging) return;
  dragging = false;
  wall.classList.remove("grabbing");
  if (dragMoved) blockClickUntil = performance.now() + 50;
  if (wall.hasPointerCapture(event.pointerId)) wall.releasePointerCapture(event.pointerId);
}

function tick(now) {
  const dt = Math.min(50, now - (tick.last || now));
  tick.last = now;
  tick.dt = dt;
  const k = Math.min(dt / 16.67, 3);
  const step = dt / 1000;

  if (!skipped && !reduce.matches) {
    if (!formLock) formation = clamp((now - started) / 2600, 0, 1);
    if (!revealed && (formation >= 1 || forced)) reveal();
    if (revealed) {
      const u = clamp((now - revealAt) / 1900, 0, 1);
      expansion = easeExpand(u);
      if (u >= 1) introDone = true;
    }
  }
  if (revealed && !entered && (skipped || now - revealAt >= 1050)) {
    entered = true;
    document.documentElement.classList.add("is-entered");
  }
  if (introDone) document.documentElement.classList.add("is-ready");

  const goal = forced || loaded >= N ? 100 : (loaded / N) * 100;
  if (goal !== pctGoal) {
    pctFrom = shownPct;
    pctGoal = goal;
    pctStart = now;
  }
  if (odo.isConnected) {
    const tween = easeMain(clamp((now - pctStart) / 650, 0, 1));
    shownPct = pctFrom + (pctGoal - pctFrom) * tween;
    paintOdo(Math.round(shownPct));
  }

  const hoverTarget = overCard ? 0.2 : 1;
  hoverEase += (hoverTarget - hoverEase) * Math.min(1, 0.08 * k);
  const focused = wall.contains(document.activeElement);
  if (!dragging && !focused && !reduce.matches) {
    if (introDone) rotTarget += 0.3 * hoverEase * k;
    else rotTarget += 0.3 * (0.5 + 0.5 * expansion) * clamp((78 - rotTarget) / 20, 0, 1) * hoverEase * k;
  }
  if (reduce.matches) {
    rot.x = rotTarget;
    rot.v = 0;
  } else spring(rot, rotTarget, 150, 27, 1, step);

  if (!fine.matches || reduce.matches) {
    parallax.x.x = 0;
    parallax.y.x = 0;
    parallax.x.v = 0;
    parallax.y.v = 0;
  } else {
    spring(parallax.x, pointerNX, 40, 18, 1, step);
    spring(parallax.y, pointerNY, 40, 18, 1, step);
  }
  const shiftX = -parallax.x.x;
  const shiftY = -parallax.y.x * 0.5;
  for (const { layer, depth } of depthLayers) {
    layer.style.transform = `translate(${shiftX * depth}px, ${shiftY * depth}px)`;
  }

  if (preview.classList.contains("on")) {
    const spot = previewSpot(pointerX, pointerY);
    if (reduce.matches) {
      previewPos.x.x = spot.x;
      previewPos.y.x = spot.y;
    } else {
      spring(previewPos.x, spot.x, 260, 28, 0.6, step);
      spring(previewPos.y, spot.y, 260, 28, 0.6, step);
    }
    preview.style.transform = `translate(${previewPos.x.x}px, ${previewPos.y.x}px)`;
  }

  fitClip();
  layout();
  requestAnimationFrame(tick);
}

function measureFrame() {
  const rect = frame.getBoundingClientRect();
  frameMid = rect.height > 0 ? rect.top + rect.height / 2 : innerHeight / 2;
}

function fitClip() {
  if (!frame.classList.contains("is-open")) return;
  const rect = frame.getBoundingClientRect();
  if (rect.width < 2) return;
  frame.style.setProperty("--ft", `${-rect.top}px`);
  frame.style.setProperty("--fl", `${-rect.left}px`);
  frame.style.setProperty("--fr", `${-(innerWidth - rect.right)}px`);
  frame.style.setProperty("--fb", `${-(innerHeight - rect.bottom)}px`);
}

function layout() {
  const spread = expansion;
  const tilt = -22 * (1 - spread);
  const radius = 460 + 1340 * spread;
  const tiltRad = (tilt * Math.PI) / 180;
  const anchorY = -radius * Math.sin(tiltRad) + 460 * Math.sin((-22 * Math.PI) / 180) * (1 - spread);
  const perspective = 1000 + (760 - 1000) * spread;
  const roll = -20 * (1 - spread);
  const cardScale = 0.52 + 1.78 * spread * spread;
  const phone = innerWidth <= 820;
  const wallScale = phone ? 0.8 : innerHeight <= 760 ? 0.9 : 1.1;
  const fit = Math.min(1.05, (innerWidth - 32) / 1240, (0.66 * innerHeight) / 800) / wallScale;
  const introScale = fit + (1 - fit) * spread;
  const depth = wallScale * introScale;
  const introOff = 0.44 * innerHeight - frameMid;
  const introOffset = introOff * (1 - spread) + anchorY * depth;
  const introX = 160 * Math.sin((roll * Math.PI) / 180) * depth;

  lens.style.perspective = `${perspective * depth}px`;
  lens.style.perspectiveOrigin = `50% calc(50% + ${introOff * (1 - spread)}px)`;
  ring.style.transform = `translate3d(${introX}px, ${introOffset}px, 0) rotateZ(${roll}deg) rotateX(${tilt}deg) scale3d(${depth}, ${depth}, ${depth})`;

  const spin = introDone ? rot.x : 0;
  let lead = null;
  let leadGap = 99;
  for (let slot = 0; slot < N; slot += 1) {
    const card = cards[slot];
    const siteAt = siteIndex(slot, spin);
    if (card.shown !== siteAt) mountSite(card, siteAt);
    const angle = slotAngle(slot, rot.x);
    card.angle = angle;
    const placed = placeCard(angle, formation, radius);
    const hidden = placed.z * Math.cos(tiltRad) >= perspective - 70 || (introDone && Math.abs(angle) > 96);
    card.el.style.opacity = String(placed.appear);
    card.el.style.visibility = hidden ? "hidden" : "visible";
    card.el.style.pointerEvents = hidden ? "none" : "auto";
    card.el.style.transform = `translate3d(${placed.x}px, 0, ${placed.z}px) rotateY(${placed.yaw}deg) scale(${cardScale})`;
    card.face.classList.toggle("flip", placed.z > (radius * radius) / perspective);
    card.el.classList.toggle("is-dim", !!focusWorld && card.site.world !== focusWorld);
    if (hidden) {
      card.targetRx = 0;
      card.targetRy = 0;
      card.targetTz = 0;
    }
    follow(card);
    const gap = Math.abs(angle);
    if (!hidden && gap < leadGap) {
      lead = card;
      leadGap = gap;
    }
  }
  const canPlay = introDone && current === "home" && !reduce.matches && document.visibilityState === "visible";
  if (!canPlay || !lead) videoLead = null;
  else if (videoLead !== lead && (!videoLead || videoLead.el.style.visibility === "hidden" || Math.abs(videoLead.angle) > 50)) {
    videoLead = leadGap <= 36 ? lead : null;
  }
  for (const card of cards) syncVideo(card, card === videoLead);
}

function makeCard(slot) {
  const site = SITES[siteIndex(slot, 0)];
  const world = WORLDS[site.world];
  const width = Math.round(160 * (site.w / site.h));
  const anchor = document.createElement("a");
  anchor.className = "card";
  anchor.href = `https://motionsites.ai/?prompt=${site.slug}`;
  anchor.target = "_blank";
  anchor.rel = "noopener";
  anchor.ariaLabel = site.title;
  anchor.dataset.world = site.world;
  anchor.style.width = `${width}px`;
  anchor.style.left = `${-width / 2}px`;
  anchor.style.setProperty("--world", world.color);
  anchor.style.setProperty("--on", world.on);
  anchor.innerHTML = `
    <div class="tilt">
      <div class="frame-line"></div>
      <div class="face">
        <img alt="" draggable="false" />
        <video muted loop playsinline preload="none"></video>
        <span class="shade"></span>
        <span class="chip"><i></i><span class="num">No. ${String(SITES.indexOf(site) + 1).padStart(2, "0")}</span></span>
        <span class="label">
          <span class="kind">${world.label}</span>
          <span class="title">${site.title}</span>
          <span class="arrow">↗</span>
        </span>
      </div>
    </div>`;
  const image = anchor.querySelector("img");
  const video = anchor.querySelector("video");
  watchPoster(image, site.poster, true);
  anchor.addEventListener("click", (event) => {
    if (performance.now() < blockClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
  const card = {
    el: anchor,
    tilt: anchor.querySelector(".tilt"),
    face: anchor.querySelector(".face"),
    video,
    site,
    shown: SITES.indexOf(site),
    armed: false,
    targetRx: 0,
    targetRy: 0,
    targetTz: 0,
    rx: { x: 0, v: 0 },
    ry: { x: 0, v: 0 },
    tz: { x: 0, v: 0 },
  };
  anchor.addEventListener("pointermove", (event) => {
    if (!fine.matches || reduce.matches) return;
    const box = card.face.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.targetRy = 24 * x;
    card.targetRx = -20 * y;
    card.targetTz = 45;
  });
  anchor.addEventListener("pointerleave", () => {
    card.targetRx = 0;
    card.targetRy = 0;
    card.targetTz = 0;
  });
  video.addEventListener("playing", () => video.classList.add("on"));
  ring.appendChild(anchor);
  return card;
}

function mountSite(card, index) {
  const site = SITES[index];
  const world = WORLDS[site.world];
  card.shown = index;
  card.site = site;
  card.armed = false;
  card.wants = false;
  card.video.pause();
  card.video.classList.remove("on");
  card.video.removeAttribute("src");
  card.video.load();
  const width = Math.round(160 * (site.w / site.h));
  card.el.style.width = `${width}px`;
  card.el.style.left = `${-width / 2}px`;
  card.el.href = `https://motionsites.ai/?prompt=${site.slug}`;
  card.el.ariaLabel = site.title;
  card.el.dataset.world = site.world;
  card.el.style.setProperty("--world", world.color);
  card.el.style.setProperty("--on", world.on);
  card.el.querySelector(".title").textContent = site.title;
  card.el.querySelector(".kind").textContent = world.label;
  card.el.querySelector(".num").textContent = `No. ${String(index + 1).padStart(2, "0")}`;
  const image = card.el.querySelector("img");
  image.removeAttribute("data-fallback");
  watchPoster(image, site.poster, false);
}

function watchPoster(image, source, count) {
  let settled = false;
  const finish = () => {
    if (settled) return;
    settled = true;
    if (count) loaded += 1;
  };
  image.addEventListener("load", finish);
  image.addEventListener("error", () => {
    if (!image.dataset.fallback) {
      image.dataset.fallback = "1";
      image.src = source;
      return;
    }
    finish();
  });
  image.src = proxied(source, 720);
  if (image.complete && image.naturalWidth > 0) finish();
}

function follow(card) {
  if (reduce.matches) {
    card.rx.x = 0;
    card.ry.x = 0;
    card.tz.x = 0;
  } else {
    const step = (tick.dt || 16.67) / 1000;
    spring(card.rx, card.targetRx, 180, 24, 1, step);
    spring(card.ry, card.targetRy, 180, 24, 1, step);
    spring(card.tz, card.targetTz, 180, 24, 1, step);
  }
  const idle =
    Math.abs(card.rx.x) < 0.08 &&
    Math.abs(card.ry.x) < 0.08 &&
    Math.abs(card.tz.x) < 0.08 &&
    card.targetRx === 0 &&
    card.targetRy === 0 &&
    card.targetTz === 0;
  if (idle) {
    if (card.tilted) {
      card.tilt.style.transform = "";
      card.tilted = false;
    }
    return;
  }
  card.tilted = true;
  card.tilt.style.transform = `rotateX(${card.rx.x}deg) rotateY(${card.ry.x}deg) translateZ(${card.tz.x}px)`;
}

function syncVideo(card, play) {
  if (card.wants === play) return;
  card.wants = play;
  if (!play) {
    if (!card.armed) return;
    card.video.pause();
    card.video.removeAttribute("src");
    card.video.load();
    card.video.classList.remove("on");
    card.armed = false;
    return;
  }
  card.armed = true;
  card.video.src = card.site.video;
  card.video.play().catch(() => {});
}

function paintOdo(value) {
  const n = clamp(value, 0, 100);
  if (n === paintOdo.shown) return;
  paintOdo.shown = n;
  const text = String(n).padStart(3, "0");
  digits.forEach((dig, index) => {
    const digit = Number(text[index]);
    dig.firstElementChild.style.transform = `translateY(${-digit}em)`;
    const hide = (index === 0 && n < 100) || (index === 1 && n < 10);
    dig.hidden = hide;
  });
  odo.setAttribute("aria-valuenow", String(n));
}

function addPetals(parent, items, colorAt) {
  items.forEach((item, index) => {
    const [left, top, width, duration, delay] = item;
    const petal = document.createElement("i");
    petal.style.left = `${left}%`;
    petal.style.top = `${top}%`;
    petal.style.width = `${width}px`;
    petal.style.height = `${width * 0.62}px`;
    petal.style.setProperty("--petal", colorAt(index));
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    if (index % 3 === 0) petal.classList.add("flip");
    parent.appendChild(petal);
  });
}

function addMotes(parent) {
  MOTES.forEach(([left, top, size, duration, delay]) => {
    const mote = document.createElement("i");
    mote.style.left = `${left}%`;
    mote.style.top = `${top}%`;
    mote.style.width = `${size}px`;
    mote.style.height = `${size}px`;
    mote.style.animationDuration = `${duration}s`;
    mote.style.animationDelay = `${delay}s`;
    parent.appendChild(mote);
  });
}

function loadStill(image) {
  image.addEventListener("error", () => {
    if (image.dataset.fallback) return;
    image.dataset.fallback = "1";
    image.src = SEA_STILL;
  });
  image.src = proxied(SEA_STILL, 2048);
}

function proxied(url, width) {
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${width}&q=85`;
}

function siteIndex(slot, rotation) {
  const turns = Math.floor(((360 * slot) / N + rotation + 180) / 360);
  return mod(slot - turns * N + Math.min(3, N - 1), N);
}

function slotAngle(slot, rotation) {
  return mod((360 * slot) / N + rotation + 180, 360) - 180;
}

function placeCard(angle, formed, radius) {
  const around = mod(angle + 180, 360);
  const order = around / 360;
  const t = clamp((formed - 0.7 * order) / 0.3, 0, 1);
  const swept = 1 - (1 - t) ** 3;
  const yaw = -180 + around * swept;
  const reach = radius - (1 - swept) * order * 24;
  const yawRad = (yaw * Math.PI) / 180;
  return {
    x: -Math.sin(yawRad) * reach,
    z: -Math.cos(yawRad) * reach,
    yaw,
    appear: Math.min(1, 2.5 * t),
  };
}

function spring(state, target, stiffness, damping, mass, dt) {
  const accel = (-stiffness * (state.x - target) - damping * state.v) / mass;
  state.v += accel * dt;
  state.x += state.v * dt;
}

function mod(value, size) {
  return ((value % size) + size) % size;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i += 1) {
      const delta = sampleX(t) - x;
      const slope = slopeX(t);
      if (Math.abs(delta) < 1e-5 || Math.abs(slope) < 1e-6) break;
      t -= delta / slope;
    }
    return sampleY(Math.min(1, Math.max(0, t)));
  };
}
