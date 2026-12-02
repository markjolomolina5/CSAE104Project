// ---------- Saved users (from the slides) ----------
const getUsers = () => {
  const raw = localStorage.getItem("users");
  return JSON.parse(raw) ?? [];
};

// ---------- Elements ----------
const authPage = document.querySelector("#authPage");
const regForm = document.querySelector("#regForm");
const logForm = document.querySelector("#logForm");
const regMsg = document.querySelector("#regMsg");
const logMsg = document.querySelector("#logMsg");
const greeting = document.querySelector("#userGreeting");
const loginItem = document.querySelector("#openLogin");
const logoutItem = document.querySelector("#logout");
const heroTitle = document.querySelector("#heroTitle");
const searchBox = document.querySelector("#search");
const searchInfo = document.querySelector("#searchInfo");
const chips = document.querySelectorAll(".chip");
const items = document.querySelectorAll(".notice, #deadlines tbody tr");

// Show a message (green when ok is true, red otherwise)
const say = (el, text, ok = false) => {
  el.textContent = text;
  el.classList.toggle("ok", ok);
};

// ---------- Welcome plate: today's date ----------
document.querySelector("#heroDate").textContent =
  new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

// ---------- Search: hides notices and deadlines that do not match ----------
const runSearch = () => {
  const text = searchBox.value.trim();
  const q = text.toLowerCase();
  let found = 0;

  items.forEach((item) => {
    const match = item.textContent.toLowerCase().includes(q);
    item.classList.toggle("hidden", !match);
    if (match) found++;
  });

  chips.forEach((c) => c.classList.toggle("active", c.dataset.q.toLowerCase() === q));

  if (!q) say(searchInfo, "");
  else if (found) say(searchInfo, `${found} result${found === 1 ? "" : "s"} for “${text}”`);
  else say(searchInfo, `Nothing matches “${text}”. Try another word or choose All.`);
};

searchBox.addEventListener("input", runSearch);

// Enter jumps to the first result
searchBox.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  document
    .querySelector(".notice:not(.hidden), #deadlines tbody tr:not(.hidden)")
    ?.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ---------- Switch between the login and register forms ----------
const showForm = (name) => {
  logForm.classList.toggle("hidden", name !== "login");
  regForm.classList.toggle("hidden", name !== "register");
  say(logMsg, "");
  say(regMsg, "");
};

// ---------- Login page: it replaces the home page until "Back to home" ----------
const openAuth = (name) => {
  showForm(name);
  document.body.classList.add("auth-open");
  authPage.classList.remove("hidden");
  window.scrollTo(0, 0);
  (name === "login" ? logForm : regForm).elements[0].focus();
};

const closeAuth = () => {
  document.body.classList.remove("auth-open");
  authPage.classList.add("hidden");
  window.scrollTo(0, 0);
};

// ---------- Nav line: Login, or the name and Log out ----------
const updateNav = () => {
  const email = localStorage.getItem("currentUser");
  const user = getUsers().find((u) => u.email === email);

  greeting.textContent = user ? `Welcome, ${user.name}!` : "";
  greeting.classList.toggle("hidden", !user);
  logoutItem.classList.toggle("hidden", !user);
  loginItem.classList.toggle("hidden", !!user);

  if (user) {
    heroTitle.textContent = `Welcome back, ${user.name}`;
  } else {
    // "ka-PNHS!" stays together on one line (nowrap), so it moves down as a whole
    heroTitle.innerHTML = 'Welcome, <span style="white-space: nowrap;">ka-PNHS!</span>';
  }
};

// One click listener handles the buttons and links
document.addEventListener("click", (e) => {
  const on = (id) => e.target.closest("#" + id);
  const chip = e.target.closest(".chip");

  if (chip) {
    searchBox.value = chip.dataset.q;
    runSearch();
  }
  if (on("openLogin")) openAuth("login");
  if (on("toRegister")) {
    e.preventDefault();
    showForm("register");
    regForm.elements[0].focus();
  }
  if (on("toLogin")) {
    e.preventDefault();
    showForm("login");
    logForm.elements[0].focus();
  }
  if (on("logout")) {
    localStorage.removeItem("currentUser");
    updateNav();
  }
  if (on("backHome")) closeAuth();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("auth-open")) closeAuth();
});

// ---------- Check the registration form, then save the user ----------
regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = regForm.elements;
  try {
    if (f.password.value.length < 8)
      throw new Error("Password too short");
    if (f.password.value !== f.confirm.value)
      throw new Error("Passwords do not match");

    const email = f.email.value.trim().toLowerCase();
    if (getUsers().some((u) => u.email === email))
      throw new Error("Email already used");
    const users = [...getUsers(), {
      name: f.name.value.trim(), email,
      password: f.password.value,
    }];
    localStorage.setItem("users", JSON.stringify(users));
    regForm.reset();
    showForm("login");
    say(logMsg, "Account created! Please log in.", true);
    logForm.elements[0].focus();
  } catch (error) {
    say(regMsg, error.message);
  }
});

// ---------- Check the login ----------
logForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = logForm.elements;
  const mail = f.email.value.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === mail);
  if (user?.password === f.password.value) {
    localStorage.setItem("currentUser", user.email);
    logForm.reset();
    closeAuth();
    updateNav();
  } else {
    say(logMsg, "Wrong email or password");
  }
});

updateNav();

// ---------- Theme button: remembers the choice (from the slides) ----------
const root = document.documentElement;
const toggle = document.querySelector("#themeToggle");

const setTheme = (name) => {
  const dark = name === "dark";
  root.dataset.theme = name;
  toggle.textContent = dark ? "Light" : "Dark";
  localStorage.setItem("theme", name);
};
const systemDark = matchMedia(
  "(prefers-color-scheme: dark)"
).matches;
const saved = localStorage.getItem("theme");
setTheme(saved ?? (systemDark ? "dark" : "light"));

toggle.onclick = () => {
  const dark = root.dataset.theme === "dark";
  setTheme(dark ? "light" : "dark");
};