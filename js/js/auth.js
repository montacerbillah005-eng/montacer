import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBW2tmYXl-CT6pHML-tieTZxm2LULoxQkU",
  authDomain: "moonq-9a10e.firebaseapp.com",
  projectId: "moonq-9a10e",
  storageBucket: "moonq-9a10e.firebasestorage.app",
  messagingSenderId: "595117258791",
  appId: "1:595117258791:web:d7edceadd5142fc69c3602",
  measurementId: "G-15XT1LZ13Q"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

let mode = "login";

const authGate = document.getElementById("authGate");
const appShell = document.getElementById("appShell");
const authForm = document.getElementById("authForm");
const authError = document.getElementById("authError");
const nameField = document.getElementById("authNameGroup");
const userBadge = document.getElementById("currentUserBadge");

function showError(message = "") {
  if (!authError) return;
  authError.textContent = message;
  authError.style.display = message ? "block" : "none";
}

window.toggleAuthMode = function () {
  mode = mode === "login" ? "register" : "login";
  showError("");
  const title = document.getElementById("authTitle");
  const submit = document.getElementById("authSubmitBtn");
  const switchBtn = document.getElementById("authSwitchBtn");

  if (mode === "register") {
    if (nameField) nameField.style.display = "block";
    if (title) title.textContent = "Créer un compte étudiant";
    if (submit) submit.textContent = "Créer un compte";
    if (switchBtn) switchBtn.textContent = "Se connecter";
  } else {
    if (nameField) nameField.style.display = "none";
    if (title) title.textContent = "Connexion à Moon Q";
    if (submit) submit.textContent = "Se connecter";
    if (switchBtn) switchBtn.textContent = "Créer un compte";
  }
};

authForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  showError("");

  const name = document.getElementById("authName")?.value.trim() || "";
  const email = document.getElementById("authEmail")?.value.trim() || "";
  const password = document.getElementById("authPassword")?.value || "";

  try {
    if (mode === "register") {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) await updateProfile(cred.user, { displayName: name });
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
    authForm.reset();
  } catch (err) {
    showError("تعذر الدخول: تأكد من البريد وكلمة المرور (6 أحرف على الأقل).");
  }
});

window.loginWithGoogle = async function () {
  showError("");
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    showError("تعذر الدخول عبر Google.");
  }
};

window.logoutUser = async function () {
  await signOut(auth);
};

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.CURRENT_USER = {
      uid: user.uid,
      name: user.displayName || user.email.split("@")[0],
      email: user.email
    };
    authGate?.classList.add("hidden");
    if (appShell) appShell.style.display = "block";
    if (userBadge) userBadge.textContent = `👤 ${window.CURRENT_USER.name}`;
    window.onUserAuthenticated?.(window.CURRENT_USER);
  } else {
    window.CURRENT_USER = null;
    if (appShell) appShell.style.display = "none";
    authGate?.classList.remove("hidden");
  }
});
