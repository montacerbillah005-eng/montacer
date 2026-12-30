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

function setAuthStatus(msg, tone = "neutral") {
  const el = $("auth-status");
  if (!el) return;
  el.textContent = msg;
  if (tone === true || tone === "error") {
    el.dataset.tone = "error";
  } else if (tone === "success") {
    el.dataset.tone = "success";
  } else {
    el.dataset.tone = "neutral";
  }
}

function formatAuthError(err) {
  const code = err?.code || "";
  const map = {
    "auth/invalid-email": "Adresse email invalide.",
    "auth/missing-password": "Veuillez saisir votre mot de passe.",
    "auth/invalid-credential": "Email ou mot de passe incorrect.",
    "auth/user-not-found": "Aucun compte trouvé avec cet email.",
    "auth/wrong-password": "Mot de passe incorrect.",
    "auth/email-already-in-use": "Un compte existe déjà avec cet email.",
    "auth/weak-password": "Mot de passe trop faible (minimum 6 caractères).",
    "auth/too-many-requests": "Trop de tentatives. Réessaie dans quelques minutes.",
    "auth/network-request-failed": "Erreur réseau. Vérifie ta connexion internet.",
    "auth/popup-closed-by-user": "Fenêtre Google fermée avant la fin de la connexion.",
    "auth/popup-blocked": "La fenêtre pop-up a été bloquée par le navigateur."
  };
  return map[code] || err?.message || "Erreur d'authentification.";
}

function closeAuthModal() {
  $("profileModal")?.classList.remove("open");
}

function submitEmailAuth() {
  $("email-login-btn")?.click();
}

$("toggle-password-btn")?.addEventListener("click", () => {
  const input = $("auth-password");
  const btn = $("toggle-password-btn");
  if (!input || !btn) return;
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? "Masquer" : "Afficher";
  btn.setAttribute("aria-pressed", String(show));
  btn.setAttribute("aria-label", show ? "Masquer le mot de passe" : "Afficher le mot de passe");
});

[$("auth-email"), $("auth-password")].forEach((input) => {
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitEmailAuth();
    }
  });
});

$("google-login-btn")?.addEventListener("click", async () => {
  try {
    setAuthStatus("Connexion avec Google...", "neutral");
    await signInWithPopup(auth, googleProvider);
    setAuthStatus("Connecté avec succès.", "success");
    closeAuthModal();
  } catch (err) {
    setAuthStatus(formatAuthError(err), "error");
  }
});

$("email-login-btn")?.addEventListener("click", async () => {
  const email = $("auth-email")?.value?.trim();
  const password = $("auth-password")?.value || "";
  if (!email || !password) {
    setAuthStatus("Veuillez saisir l'email et le mot de passe.", "error");
    return;
  }
  try {
    setAuthStatus(isSignupMode ? "Création du compte..." : "Connexion...", "neutral");
    if (isSignupMode) {
      await createUserWithEmailAndPassword(auth, email, password);
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
    setAuthStatus("Connecté avec succès.", "success");
    closeAuthModal();
  } catch (err) {
    setAuthStatus(formatAuthError(err), "error");
  }
});

$("reset-password-btn")?.addEventListener("click", async () => {
  const email = $("auth-email")?.value?.trim();
  if (!email) {
    setAuthStatus("Entrez votre email pour réinitialiser le mot de passe.", "error");
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
    setAuthStatus("Email de réinitialisation envoyé.", "success");
  } catch (err) {
    setAuthStatus(formatAuthError(err), "error");
  }
});

$("toggle-signup-btn")?.addEventListener("click", () => {
  isSignupMode = !isSignupMode;
  const submitBtn = $("email-login-btn");
  const toggleBtn = $("toggle-signup-btn");
  const titleEl = $("profileModalTitle");
  const pwInput = $("auth-password");
  if (submitBtn) {
    submitBtn.textContent = isSignupMode ? "Créer mon compte" : "Se connecter";
  }
  if (toggleBtn) {
    toggleBtn.textContent = isSignupMode ? "J'ai déjà un compte" : "Créer un compte";
  }
  if (titleEl && document.body.classList.contains("auth-locked")) {
    titleEl.textContent = isSignupMode ? "Inscription — Moon Q" : "Connexion — Moon Q";
  }
  if (pwInput) {
    pwInput.setAttribute("autocomplete", isSignupMode ? "new-password" : "current-password");
  }
  setAuthStatus("", "neutral");
});

$("logout-btn")?.addEventListener("click", async () => {
  await signOut(auth);
  setAuthStatus("Déconnecté.", "neutral");
});

let moonQCloudSync = null;

onAuthStateChanged(auth, async (user) => {
  // Keep authentication and the core app independent from cloud sync.
  if (user && document.body.classList.contains("auth-locked")) closeAuthModal();
  document.body.classList.toggle("auth-locked", !user);
  if (!user) setAuthStatus("Connecte-toi pour accéder à Moon Q.", "neutral");

  window.MOON_Q_USER = user
    ? { uid: user.uid, email: user.email || "", name: user.displayName || "Étudiant" }
    : null;

  if (typeof window.renderProfileBadge === "function") {
    window.renderProfileBadge();
  } else {
    const badge = $("auth-user-badge");
    if (badge) {
      badge.textContent = user ? (user.email || user.displayName || "Connecté") : "Compte étudiant";
    }
  }

  // Load cloud sync only after auth has completed; failures must never block sign-in.
  try {
    if (user) {
      if (!moonQCloudSync) {
        moonQCloudSync = await import("./firestore-sync.js");
      }
      await moonQCloudSync.syncMoonQUser(user);
    } else if (moonQCloudSync) {
      await moonQCloudSync.syncMoonQUser(null);
    }
  } catch (error) {
    console.error("Moon Q cloud sync unavailable:", error);
    window.dispatchEvent(new CustomEvent("moonq:sync-error", {
      detail: { message: error?.message || "Cloud sync unavailable" }
    }));
  }
});
