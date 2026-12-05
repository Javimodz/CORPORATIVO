/**
 * FIREBASE-CONFIG.JS - Configuración Central de Firebase, Catálogo y Utilidades
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBWqWNrlJB68hApmtsB9-1lGgH_s-F9GSQ",
  authDomain: "juegos-raspadas23.firebaseapp.com",
  projectId: "juegos-raspadas23",
  storageBucket: "juegos-raspadas23.firebasestorage.app",
  messagingSenderId: "951987686437",
  appId: "1:951987686437:web:f00a78c02be474831483cc"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const DEFAULT_GAMES_CATALOG = {
  "dragon real": {
    title: "DRAGON REAL",
    shortName: "DRAGON REAL",
    musicUrl: "",
    prizes: []
  },
  "raspa777": {
    title: "RASPA 777",
    shortName: "RASPA 777",
    musicUrl: "",
    prizes: []
  },
  "dragón blue": {
    title: "DRAGÓN BLUE",
    shortName: "DRAGÓN BLUE",
    musicUrl: "",
    prizes: []
  },
  "diamond strike": {
    title: "DIAMOND STRIKE",
    shortName: "DIAMOND STRIKE",
    musicUrl: "",
    prizes: []
  }
};

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isSafeMediaUrl(url) {
  const clean = String(url ?? "").trim();
  if (!clean) return false;
  if (clean.startsWith("./") || clean.startsWith("../") || clean.startsWith("/")) return true;
  try {
    const parsed = new URL(clean, window.location.origin);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (_) {
    return false;
  }
}

export function formatGs(amount) {
  const num = Number(amount) || 0;
  return `${num.toLocaleString("es-PY")} `;
}
