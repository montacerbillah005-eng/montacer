import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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

let isSignupMode = false;
const $ = (id) => document.getElementById(id);

function setAuthStatus(msg, isError = false) {
  const el = $("auth-status");
  if (!el) return;
  el.textContent = msg;
  el.style.color = isError ? "#f87171" : "#34d399";
}

function closeAuthModal() {
  const modal = $("auth-modal") || $("student-account-modal");
  modal?.classList.remove("open", "show", "active");
  if (modal) modal.style.display = "none";
}

$("google-login-btn")?.addEventListener("click", async () => {
  try {
    setAuthStatus("Connexion avec Google...");
    await signInWithPopup(auth, googleProvider);
    setAuthStatus("Connecté avec succès.");
    closeAuthModal();
  } catch (err) {
    setAuthStatus(err.message || "Erreur Google", true);
  }
});

$("email-login-btn")?.addEventListener("click", async () => {
  const email = $("auth-email")?.value?.trim();
  const password = $("auth-password")?.value || "";
  if (!email || !password) {
    setAuthStatus("Veuillez saisir l'email et le mot de passe.", true);
    return;
  }
  try {
    setAuthStatus(isSignupMode ? "Création du compte..." : "Connexion...");
    if (isSignupMode) {
      await createUserWithEmailAndPassword(auth, email, password);
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
    setAuthStatus("Connecté avec succès.");
    closeAuthModal();
  } catch (err) {
    setAuthStatus(err.message || "Erreur de connexion", true);
  }
});

$("reset-password-btn")?.addEventListener("click", async () => {
  const email = $("auth-email")?.value?.trim();
  if (!email) {
    setAuthStatus("Entrez votre email pour réinitialiser le mot de passe.", true);
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
    setAuthStatus("Email de réinitialisation envoyé.");
  } catch (err) {
    setAuthStatus(err.message || "Erreur d'envoi", true);
  }
});

$("toggle-signup-btn")?.addEventListener("click", () => {
  isSignupMode = !isSignupMode;
  if ($("email-login-btn")) {
    $("email-login-btn").textContent = isSignupMode ? "CRÉER UN COMPTE" : "SE CONNECTER";
  }
  if ($("toggle-signup-btn")) {
    $("toggle-signup-btn").textContent = isSignupMode ? "se connecter" : "créez un compte";
  }
  setAuthStatus("");
});

$("logout-btn")?.addEventListener("click", async () => {
  await signOut(auth);
  setAuthStatus("Déconnecté.");
});

onAuthStateChanged(auth, (user) => {
  // the site stays hidden until a student is signed in
  document.body.classList.toggle("auth-locked", !user);
  if (!user) setAuthStatus("Connecte-toi pour accéder à Moon Q.");

  window.MOON_Q_USER = user
    ? { uid: user.uid, email: user.email || "", name: user.displayName || "Étudiant" }
    : null;

  const badge = $("auth-user-badge");
  if (badge) {
    badge.textContent = user ? (user.email || user.displayName || "Connecté") : "Compte étudiant";
  }
});
