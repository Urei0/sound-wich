// Firebase Web app configuration (client-side public config).
// Do not put service-account private keys or Cloudinary API Secret here.
window.SOUNDWICH_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAnn6CVDLS-XcDFPdoh3KfB4QVQSvYTCkY",
  authDomain: "soundwich-e87b2.firebaseapp.com",
  projectId: "soundwich-e87b2",
  storageBucket: "soundwich-e87b2.firebasestorage.app",
  messagingSenderId: "511756821276",
  appId: "1:511756821276:web:e9b84afcb0e7fd219c10d9",
  measurementId: "G-4SS5X5MTFH"
};

// Cloudinary unsigned image upload configuration.
window.SOUNDWICH_CLOUDINARY_CONFIG = {
  cloudName: "fdm2demk",
  uploadPreset: "soundwich-upload"
};


// Cloudflare Worker endpoint (after publishing, paste the https://...workers.dev URL here).
// This is a public endpoint URL, NOT an API key. Never put GEMINI_API_KEY in this file.
window.SOUNDWICH_GEMINI_WORKER_URL = "https://soundwich-gemeni.nodaryunosuke0524.workers.dev/";
window.SOUNDWICH_VAPID_PUBLIC_KEY = "BBkiZxcKwdhno8jM3yJt1o6XYX1T5i2evFv6bC9I4pyBikNBGgFLNnwOeBt1B1Pn4SVdprYNzX9ZWak3HPmPD70";
