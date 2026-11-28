// Season Guard - Authentication & Session Management

(function () {
  const USERS_KEY = "users";
  const SESSION_KEY = "loggedInUser";

  async function hashPassword(password) {
    if (!window.crypto?.subtle) return password;
    const data = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function seedDefaultUsers() {
    const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (existing.length > 0) return existing;

    try {
      const res = await fetch("users.json");
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem(USERS_KEY, JSON.stringify(data));
        return data;
      }
    } catch { }

    const fallback = [
      { email: "user1@example.com", username: "Demo User", password: "password123" }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(fallback));
    return fallback;
  }

  window.toggleForms = function (formType) {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const loginBtn = document.getElementById("loginBtn");
    const signupBtn = document.getElementById("signupBtn");
    if (!loginForm || !signupForm) return;

    const isLogin = formType === "login";
    loginForm.style.display = isLogin ? "flex" : "none";
    signupForm.style.display = isLogin ? "none" : "flex";
    loginBtn?.classList.toggle("active", isLogin);
    signupBtn?.classList.toggle("active", !isLogin);
  };

  window.demoLogin = async function () {
    const users = await seedDefaultUsers();
    const demo = users[0] || { email: "user1@example.com", username: "Demo User" };
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ email: demo.email, username: demo.username || "Demo User" })
    );
    window.showToast?.("Signed in as Demo User!");
    setTimeout(() => (window.location.href = "index.html"), 450);
  };

  document.addEventListener("DOMContentLoaded", async () => {
    await seedDefaultUsers();

    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");

    signupForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("signupEmail").value.trim().toLowerCase();
      const username = document.getElementById("signupUsername").value.trim();
      const password = document.getElementById("signupPassword").value;

      if (password.length < 6) {
        window.showToast?.("Password must be at least 6 characters.");
        return;
      }

      const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      if (users.some((u) => u.email.toLowerCase() === email)) {
        window.showToast?.("Email already registered. Please log in.");
        return;
      }

      const passwordHash = await hashPassword(password);
      users.push({ email, username, passwordHash });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      window.showToast?.("Account created! Please sign in.");
      window.toggleForms("login");
      document.getElementById("loginEmail").value = email;
    });

    loginForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;

      const users = await seedDefaultUsers();
      const hashed = await hashPassword(password);

      const user = users.find(
        (u) =>
          u.email.toLowerCase() === email &&
          (u.passwordHash === hashed || u.password === password)
      );

      if (user) {
        localStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ email: user.email, username: user.username || email.split("@")[0] })
        );
        window.showToast?.(`Welcome back, ${user.username || "User"}!`);
        setTimeout(() => (window.location.href = "index.html"), 450);
      } else {
        window.showToast?.("Invalid email or password.");
      }
    });
  });
})();
