import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBW2tmYXl-CT6pHML-tieTZxm2LULoxQkU",
  authDomain: "moonq-9a10e.firebaseapp.com",
  projectId: "moonq-9a10e",
  storageBucket: "moonq-9a10e.firebasestorage.app",
  messagingSenderId: "595117258791",
  appId: "1:595117258791:web:d7edceadd5142fc69c3602"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);
const STATE_KEY = "moonq_state_v1";
const SOMMAIRE_KEY = "moonq_sommaire_progress_v1";
let currentUser = null;
let timer = null;
let restoring = false;

function scopedKey(base) {
  let id = "default";
  try { id = localStorage.getItem("moonq_active_profile_v1") || "default"; } catch {}
  return id === "default" ? base : `${base}__${id}`;
}

function readLocal(key) {
  try { return JSON.parse(localStorage.getItem(scopedKey(key)) || "{}"); }
  catch { return {}; }
}

function writeLocal(key, value) {
  try { localStorage.setItem(scopedKey(key), JSON.stringify(value)); } catch {}
}

function userDoc(uid) {
  return doc(db, "users", uid, "moonq", "progress");
}

async function saveCloud() {
  if (!currentUser || restoring) return;
  const payload = {
    state: window.state && typeof window.state === "object" ? window.state : {},
    sommaire: readLocal(SOMMAIRE_KEY),
    updatedAt: serverTimestamp(),
    schemaVersion: 1
  };
  await setDoc(userDoc(currentUser.uid), payload, { merge: true });
}

export async function syncMoonQUser(user) {
  currentUser = user || null;
  if (timer) { clearTimeout(timer); timer = null; }
  if (!user) return;

  restoring = true;
  try {
    const snapshot = await getDoc(userDoc(user.uid));
    if (snapshot.exists()) {
      const cloud = snapshot.data() || {};
      if (cloud.state && typeof cloud.state === "object") {
        writeLocal(STATE_KEY, cloud.state);
        if (window.state && typeof window.state === "object") {
          Object.keys(window.state).forEach((key) => delete window.state[key]);
          Object.assign(window.state, cloud.state);
        }
      }
      if (cloud.sommaire && typeof cloud.sommaire === "object") {
        writeLocal(SOMMAIRE_KEY, cloud.sommaire);
      }
      window.dispatchEvent(new CustomEvent("moonq:cloud-restored"));
    } else {
      await saveCloud();
    }
    console.info("Moon Q cloud sync initialized.");
  } catch (error) {
    console.error("Moon Q cloud sync failed:", error);
    window.dispatchEvent(new CustomEvent("moonq:sync-error", { detail: { message: error.message } }));
  } finally {
    restoring = false;
  }
}

window.addEventListener("moonq:data-changed", () => {
  if (!currentUser || restoring) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    saveCloud().catch((error) => {
      console.error("Moon Q cloud save failed:", error);
      window.dispatchEvent(new CustomEvent("moonq:sync-error", { detail: { message: error.message } }));
    });
  }, 900);
});
