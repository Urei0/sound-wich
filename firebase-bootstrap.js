import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limitToLast,
  runTransaction,
  writeBatch,
  increment,
  arrayUnion,
  arrayRemove
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = window.SOUNDWICH_FIREBASE_CONFIG || {};
const cloudinaryConfig = window.SOUNDWICH_CLOUDINARY_CONFIG || {};
const gate = document.createElement("section");
gate.className = "soundwich-auth-gate";
gate.style.display = "none";
gate.innerHTML = `
  <div class="soundwich-auth-card">
    <div class="soundwich-auth-brand" role="img" aria-label="soundwich">
      <div class="soundwich-auth-mark" aria-hidden="true">
        <span class="soundwich-auth-tri soundwich-auth-tri--back"></span>
        <span class="soundwich-auth-tri soundwich-auth-tri--front"></span>
      </div>
      <span class="soundwich-auth-brand-name">soundwich</span>
    </div>
    <p class="soundwich-auth-copy">ログインして、トークルームを利用できます。</p>
    <div class="soundwich-email-fields">
      <input id="soundwichAuthName" type="text" autocomplete="name" placeholder="ユーザー名（新規登録時のみ）" maxlength="20" />
      <input id="soundwichAuthEmail" type="email" autocomplete="email" placeholder="メールアドレス" />
      <input id="soundwichAuthPassword" type="password" autocomplete="current-password" placeholder="パスワード（6文字以上）" />
    </div>
    <div class="soundwich-email-actions">
      <button type="button" class="soundwich-email-primary" id="soundwichEmailSignIn">メールでログイン</button>
      <button type="button" class="soundwich-email-secondary" id="soundwichEmailSignUp">新規登録</button>
    </div>
    <button type="button" class="soundwich-auth-reset" id="soundwichPasswordReset">パスワードを忘れた場合</button>
    <div class="soundwich-auth-divider"><span>または</span></div>
    <button type="button" class="soundwich-google-button" id="soundwichGoogleSignIn">
      <span class="soundwich-google-mark" aria-hidden="true">G</span>
      Googleでログイン
    </button>
    <p class="soundwich-auth-status" id="soundwichAuthStatus" role="status"></p>
  </div>`;
document.body.appendChild(gate);

const style = document.createElement("style");
style.textContent = `
.soundwich-auth-gate{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:24px;background:#f8f7f4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.soundwich-auth-card{width:min(100%,390px);padding:34px 26px;border:1px solid #e8e3da;border-radius:22px;background:#fff;box-shadow:0 18px 54px rgba(28,25,23,.10);text-align:center;color:#1c1917}
.soundwich-auth-brand{display:inline-flex;align-items:center;justify-content:center;gap:14px;margin:0 auto 18px;color:#1c1917;font-family:"Helvetica Neue",Arial,sans-serif}
.soundwich-auth-mark{position:relative;width:56px;height:56px;flex-shrink:0}
.soundwich-auth-tri{position:absolute;width:78%;height:78%;clip-path:polygon(100% 0,100% 100%,0 100%);background:#1c1917}
.soundwich-auth-tri--back{top:4%;left:4%;opacity:.45}
.soundwich-auth-tri--front{top:18%;left:18%;opacity:.92}
.soundwich-auth-brand-name{font-size:30px;font-weight:700;letter-spacing:.04em;line-height:1;color:#1c1917}
.soundwich-auth-copy{margin:12px 0 22px;color:#6b6259;font-size:14px;line-height:1.7}
.soundwich-google-button{width:100%;display:flex;align-items:center;justify-content:center;gap:12px;padding:13px 16px;border:1px solid #d6d0c7;border-radius:10px;background:#fff;color:#29231e;font-size:15px;font-weight:700;cursor:pointer}
.soundwich-google-button:hover{background:#faf8f5}.soundwich-google-button:disabled{opacity:.55;cursor:wait}
.soundwich-google-mark{font-size:20px;font-weight:800;color:#4285f4}
.soundwich-email-fields{display:grid;gap:10px;margin:0 0 12px}
.soundwich-email-fields input{box-sizing:border-box;width:100%;padding:12px 13px;border:1px solid #d6d0c7;border-radius:10px;background:#fff;color:#29231e;font:inherit;font-size:14px;outline:none}
.soundwich-email-fields input:focus{border-color:#8b8175;box-shadow:0 0 0 3px rgba(139,129,117,.12)}
.soundwich-email-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.soundwich-email-primary,.soundwich-email-secondary{padding:12px 8px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer}
.soundwich-email-primary{border:1px solid #29231e;background:#29231e;color:#fff}
.soundwich-email-secondary{border:1px solid #d6d0c7;background:#fff;color:#29231e}
.soundwich-email-primary:disabled,.soundwich-email-secondary:disabled{opacity:.55;cursor:wait}
.soundwich-auth-reset{margin:12px 0 4px;border:0;background:transparent;color:#6b6259;font-size:12px;text-decoration:underline;cursor:pointer}
.soundwich-auth-divider{display:flex;align-items:center;gap:12px;margin:16px 0;color:#9a9188;font-size:12px}
.soundwich-auth-divider:before,.soundwich-auth-divider:after{content:"";height:1px;flex:1;background:#e8e3da}
.soundwich-auth-status{min-height:22px;margin:14px 0 0;color:#b91c1c;font-size:12px;line-height:1.6;overflow-wrap:anywhere}
@media(max-width:480px){.soundwich-auth-card{padding:28px 22px}.soundwich-auth-brand-name{font-size:26px}.soundwich-auth-mark{width:50px;height:50px}}
`;
document.head.appendChild(style);

const statusEl = gate.querySelector("#soundwichAuthStatus");
const loginButton = gate.querySelector("#soundwichGoogleSignIn");
const emailInput = gate.querySelector("#soundwichAuthEmail");
const passwordInput = gate.querySelector("#soundwichAuthPassword");
const nameInput = gate.querySelector("#soundwichAuthName");
const emailSignInButton = gate.querySelector("#soundwichEmailSignIn");
const emailSignUpButton = gate.querySelector("#soundwichEmailSignUp");
const passwordResetButton = gate.querySelector("#soundwichPasswordReset");
const emailActionButtons = [emailSignInButton, emailSignUpButton, passwordResetButton];
const AUTH_REDIRECT_PENDING_KEY = "soundwich_auth_redirect_pending";
let appScriptLoaded = false;
let currentAuthUser = null;
let backend = null;

function isInAppBrowser() {
  const ua = navigator.userAgent || "";
  return /Instagram|FBAN|FBAV|Twitter|X\/|Line\/|TikTok|BytedanceWebview|Musical_ly|Snapchat|MicroMessenger|WeChat|YJApp|;\s*wv\)/i.test(ua);
}

function isPopupUnsupportedError(error) {
  const code = String(error?.code || "");
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return false;
  }
  return (
    code === "auth/popup-blocked" ||
    code === "auth/operation-not-supported-in-this-environment"
  );
}

function formatAuthErrorMessage(error) {
  const code = String(error?.code || "");
  const message = String(error?.message || error || "");
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "ログインがキャンセルされました。もう一度お試しください。";
  }
  if (code === "auth/unauthorized-domain") {
    return "このドメインはFirebase Authenticationの「承認済みドメイン」に登録されていません。";
  }
  if (code === "auth/email-already-in-use") return "このメールアドレスは既に登録されています。ログインをお試しください。";
  if (code === "auth/invalid-email") return "メールアドレスの形式を確認してください。";
  if (code === "auth/weak-password") return "パスワードが弱すぎます。6文字以上で設定してください。";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") return "メールアドレスまたはパスワードが正しくありません。";
  if (code === "auth/too-many-requests") return "試行回数が多すぎます。しばらく待ってから再度お試しください。";
  if (
    isInAppBrowser() ||
    code === "auth/missing-initial-state" ||
    /disallowed_useragent|missing-initial-state/i.test(message)
  ) {
    return `ログインできませんでした（${code || message}）。XやInstagram等のアプリ内ブラウザではGoogle側の制限によりログインできない場合があるため、メニューから「Safari / Chromeで開く」をお試しください。`;
  }
  return `ログインできませんでした: ${message}`;
}

async function startRedirectSignIn(auth, provider) {
  try {
    sessionStorage.setItem(AUTH_REDIRECT_PENDING_KEY, "1");
  } catch {
    // ignore storage errors
  }
  setStatus("ログイン画面へ移動しています…", false);
  await signInWithRedirect(auth, provider);
}

function setStatus(message, isError = true) {
  statusEl.textContent = message || "";
  statusEl.style.color = isError ? "#b91c1c" : "#64748b";
}

function configIsReady() {
  return Boolean(
    firebaseConfig.apiKey && !String(firebaseConfig.apiKey).startsWith("YOUR_") &&
    firebaseConfig.authDomain && !String(firebaseConfig.authDomain).startsWith("YOUR_") &&
    firebaseConfig.projectId && !String(firebaseConfig.projectId).startsWith("YOUR_") &&
    firebaseConfig.appId && !String(firebaseConfig.appId).startsWith("YOUR_")
  );
}

function makePublicId(uid) {
  return `sw-${String(uid).slice(-9).toLowerCase()}`;
}

function safeInitialProfile(user, stored = {}) {
  return {
    id: stored.publicId || makePublicId(user.uid),
    name: stored.name || user.displayName || "新しいユーザー",
    bio: stored.bio || "",
    avatarColor: stored.avatarColor || "#4285f4",
    avatarImage: stored.avatarImage || "",
    email: user.email || ""
  };
}

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i);
  return outputArray;
}

async function makePushSubId(endpoint) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(endpoint)));
  return Array.from(new Uint8Array(buf)).slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function computeNextScheduleMs({ triggerType, dailyTime, intervalHours, onceAtMs }, nowMs = Date.now()) {
  if (triggerType === "daily") {
    const hm = /^\d{2}:\d{2}$/.test(String(dailyTime || "")) ? dailyTime : "03:00";
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date(nowMs));
    const y = parts.find((p) => p.type === "year")?.value || "2026";
    const m = parts.find((p) => p.type === "month")?.value || "01";
    const d = parts.find((p) => p.type === "day")?.value || "01";
    let next = Date.parse(`${y}-${m}-${d}T${hm}:00+09:00`);
    if (!Number.isFinite(next)) next = nowMs + 86_400_000;
    while (next <= nowMs) next += 86_400_000;
    return next;
  }
  if (triggerType === "interval") {
    const hours = Math.max(1, Math.min(24, Number(intervalHours) || 1));
    return nowMs + hours * 3_600_000;
  }
  if (triggerType === "once") {
    const target = Number(onceAtMs);
    if (!Number.isFinite(target)) throw new Error("送信日時を正しく入力してください。");
    if (target <= nowMs - 60_000) throw new Error("現在より後の日時を指定してください。");
    return target;
  }
  throw new Error("トリガーの種類が不正です。");
}

function makeBackend(db, auth, user, profile) {
  const uid = user.uid;
  const publicId = profile.id;
  const userRef = doc(db, "users", uid);
  const publicUserRef = doc(db, "publicUsers", publicId);
  const watchers = new Map();
  const roomReadiness = new Map();
  let membershipUnsubscribe = null;
  let membershipLoaded = false;
  let syncCallback = null;
  const roomCache = new Map();
  const messagesCache = new Map();
  const announcementsCache = new Map();
  const reactionsCache = new Map();
  const schedulesCache = new Map();

  const userRoomMemberships = () => collection(db, "users", uid, "roomMemberships");
  const roomRef = (roomId) => doc(db, "rooms", roomId);
  const memberRef = (roomId, memberUid = uid) => doc(db, "rooms", roomId, "members", memberUid);
  const membershipRef = (memberUid, roomId) => doc(db, "users", memberUid, "roomMemberships", roomId);
  const messagesRef = (roomId) => collection(db, "rooms", roomId, "messages");
  const schedulesRef = () => collection(db, "scheduledComments");

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((err) => console.warn("SW register:", err));
  }

  async function uploadImage(dataUrl) {
    if (!dataUrl || !String(dataUrl).startsWith("data:image/")) return dataUrl || "";
    if (String(dataUrl).startsWith("data:image/svg+xml")) {
      throw new Error("SVG画像はアップロードできません。PNG/JPG/WebPを選択してください。");
    }
    if (!cloudinaryConfig.cloudName || String(cloudinaryConfig.cloudName).startsWith("YOUR_") ||
      !cloudinaryConfig.uploadPreset || String(cloudinaryConfig.uploadPreset).startsWith("YOUR_")) {
      throw new Error("画像保存設定が未完了です。firebase-config.js にCloudinaryのCloud nameとUnsigned presetを設定してください。");
    }
    if (dataUrl.length > 5_600_000) {
      throw new Error("画像が大きすぎます。4MB以下の画像を選んでください。");
    }
    const form = new FormData();
    form.append("file", dataUrl);
    form.append("upload_preset", cloudinaryConfig.uploadPreset);
    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudinaryConfig.cloudName)}/image/upload`;
    const response = await fetch(endpoint, { method: "POST", body: form });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload.secure_url) {
      const detail = payload?.error?.message || `HTTP ${response.status}`;
      throw new Error(`画像アップロードに失敗しました: ${detail}`);
    }
    return payload.secure_url;
  }

  async function maybeUploadImage(value) {
    if (typeof value === "string" && value.startsWith("data:image/")) {
      return uploadImage(value);
    }
    return value || "";
  }

  function isInitialSyncReady() {
    if (!membershipLoaded) return false;
    for (const flags of roomReadiness.values()) {
      if (!flags.room || !flags.ownMember || !flags.members || !flags.messages || !flags.announcements || !flags.reactions || !flags.schedules) {
        return false;
      }
    }
    return true;
  }

  function markRoomReady(roomId, key) {
    const flags = roomReadiness.get(roomId);
    if (!flags) return;
    flags[key] = true;
    publish();
  }

  function publish() {
    if (!syncCallback) return;
    const rooms = Array.from(roomCache.values()).sort((a, b) => (b.joinedAtMs || b.createdAtMs || 0) - (a.joinedAtMs || a.createdAtMs || 0));
    const messagesByRoom = {};
    const schedulesByRoom = {};
    for (const [id, list] of messagesCache.entries()) {
      const pinned = announcementsCache.get(id) || [];
      const merged = new Map(list.map((message) => [message.id, message]));
      pinned.forEach((message) => merged.set(message.id, message));
      const reactionsByMessage = new Map();
      const detailsByMessage = new Map();
      (reactionsCache.get(id) || [])
        .slice()
        .sort((a, b) => (Number(a.createdAtMs) || 0) - (Number(b.createdAtMs) || 0))
        .forEach((reaction) => {
          if (!reaction.messageId || !reaction.reactionId || !reaction.publicId) return;
          if (!reactionsByMessage.has(reaction.messageId)) reactionsByMessage.set(reaction.messageId, {});
          const group = reactionsByMessage.get(reaction.messageId);
          if (!Array.isArray(group[reaction.reactionId])) group[reaction.reactionId] = [];
          group[reaction.reactionId].push(reaction.publicId);

          if (!detailsByMessage.has(reaction.messageId)) detailsByMessage.set(reaction.messageId, []);
          detailsByMessage.get(reaction.messageId).push({
            reactionId: reaction.reactionId,
            publicId: reaction.publicId,
            uid: reaction.uid || "",
            createdAtMs: Number(reaction.createdAtMs) || 0
          });
        });
      messagesByRoom[id] = Array.from(merged.values()).map((message) => ({
        ...message,
        reactions: reactionsByMessage.get(message.id) || {},
        reactionDetails: detailsByMessage.get(message.id) || []
      })).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
    }
    for (const [id, list] of schedulesCache.entries()) {
      schedulesByRoom[id] = list.slice().sort((a, b) => (Number(a.createdAtMs) || 0) - (Number(b.createdAtMs) || 0));
    }
    syncCallback({ rooms, messagesByRoom, schedulesByRoom, ready: isInitialSyncReady() });
  }

  function stopRoomWatcher(roomId) {
    const stop = watchers.get(roomId);
    if (stop) stop.forEach((fn) => fn());
    watchers.delete(roomId);
    roomReadiness.delete(roomId);
    roomCache.delete(roomId);
    messagesCache.delete(roomId);
    announcementsCache.delete(roomId);
    reactionsCache.delete(roomId);
    schedulesCache.delete(roomId);
  }

  function attachRoomWatcher(roomId, joinedAtMs = 0) {
    if (watchers.has(roomId)) return;
    let roomData = {};
    let membershipData = { pinned: false };
    let members = [];
    const roomDocument = roomRef(roomId);
    const stops = [];
    roomReadiness.set(roomId, {
      room: false, ownMember: false, members: false, messages: false,
      announcements: false, reactions: false, schedules: false
    });

    stops.push(onSnapshot(roomDocument, (snap) => {
      if (!snap.exists()) { stopRoomWatcher(roomId); publish(); return; }
      roomData = snap.data();
      updateRoomCache();
      markRoomReady(roomId, "room");
    }, (error) => { console.error("room snapshot:", error); markRoomReady(roomId, "room"); }));

    stops.push(onSnapshot(memberRef(roomId), (snap) => {
      membershipData = snap.exists() ? snap.data() : { pinned: false };
      updateRoomCache();
      markRoomReady(roomId, "ownMember");
    }, (error) => { console.error("membership snapshot:", error); markRoomReady(roomId, "ownMember"); }));

    stops.push(onSnapshot(collection(db, "rooms", roomId, "members"), (snap) => {
      members = snap.docs.map((item) => {
        const m = item.data();
        return {
          id: m.publicId || item.id,
          uid: m.uid || item.id,
          name: m.name || "ユーザー",
          bio: m.bio || "",
          color: m.color || "#4285f4",
          image: m.image || ""
        };
      });
      updateRoomCache();
      markRoomReady(roomId, "members");
    }, (error) => { console.error("members snapshot:", error); markRoomReady(roomId, "members"); }));

    const messageQuery = query(messagesRef(roomId), orderBy("createdAtMs", "asc"), limitToLast(200));
    stops.push(onSnapshot(messageQuery, (snap) => {
      const list = snap.docs.map((item) => {
        const m = item.data();
        const ms = Number(m.createdAtMs) || Date.now();
        const date = new Date(ms);
        return {
          ...m,
          id: item.id,
          roomId,
          senderId: m.senderId || "",
          senderName: m.senderName || "ユーザー",
          senderColor: m.senderColor || "#4285f4",
          senderAvatar: m.senderAvatar || "",
          image: m.image || (Array.isArray(m.images) ? m.images[0] : "") || undefined,
          images: Array.isArray(m.images) ? m.images : (m.image ? [m.image] : []),
          createdAt: m.createdAtLabel || `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`,
          createdAtMs: ms,
          likes: Array.isArray(m.likes) ? m.likes : [],
          readBy: Array.isArray(m.readBy) ? m.readBy : []
        };
      });
      messagesCache.set(roomId, list);
      markRoomReady(roomId, "messages");
      publish();
    }, (error) => { console.error("messages snapshot:", error); markRoomReady(roomId, "messages"); }));

    const announcementQuery = query(messagesRef(roomId), where("isAnnouncement", "==", true));
    stops.push(onSnapshot(announcementQuery, (snap) => {
      const list = snap.docs.map((item) => {
        const m = item.data();
        const ms = Number(m.createdAtMs) || Date.now();
        const date = new Date(ms);
        return {
          ...m, id: item.id, roomId,
          senderId: m.senderId || "", senderName: m.senderName || "ユーザー",
          senderColor: m.senderColor || "#4285f4", senderAvatar: m.senderAvatar || "",
          image: m.image || (Array.isArray(m.images) ? m.images[0] : "") || undefined,
          images: Array.isArray(m.images) ? m.images : (m.image ? [m.image] : []),
          createdAt: m.createdAtLabel || `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`,
          createdAtMs: ms, likes: Array.isArray(m.likes) ? m.likes : [], readBy: Array.isArray(m.readBy) ? m.readBy : []
        };
      });
      announcementsCache.set(roomId, list);
      markRoomReady(roomId, "announcements");
      publish();
    }, (error) => { console.error("announcements snapshot:", error); markRoomReady(roomId, "announcements"); }));

    stops.push(onSnapshot(collection(db, "rooms", roomId, "reactions"), (snap) => {
      reactionsCache.set(roomId, snap.docs.map((item) => item.data()));
      markRoomReady(roomId, "reactions");
      publish();
    }, (error) => { console.error("reactions snapshot:", error); markRoomReady(roomId, "reactions"); }));

    const scheduleQuery = query(schedulesRef(), where("roomId", "==", roomId));
    stops.push(onSnapshot(scheduleQuery, (snap) => {
      const list = snap.docs.map((item) => ({ id: item.id, ...item.data() }));
      schedulesCache.set(roomId, list);
      markRoomReady(roomId, "schedules");
      publish();
    }, (error) => { console.error("schedules snapshot:", error); markRoomReady(roomId, "schedules"); }));

    function updateRoomCache() {
      if (!roomData || !roomData.name) return;
      roomCache.set(roomId, {
        id: roomId,
        talkId: roomData.talkId || "",
        parentRoomId: roomData.parentRoomId || "",
        isChildRoom: Boolean(roomData.isChildRoom),
        createdBy: roomData.createdBy || "",
        name: roomData.name,
        bgImage: roomData.bgImage || "",
        memberCount: members.length,
        commentCount: Number(roomData.commentCount) || 0,
        members,
        pinned: Boolean(membershipData.pinned),
        baseCommentOffset: 0,
        createdAtMs: Number(roomData.createdAtMs) || 0,
        joinedAtMs: Number(membershipData.joinedAtMs) || joinedAtMs
      });
      publish();
    }

    watchers.set(roomId, stops);
  }

  function startSync(callback) {
    syncCallback = callback;
    if (membershipUnsubscribe) membershipUnsubscribe();
    membershipLoaded = false;
    membershipUnsubscribe = onSnapshot(userRoomMemberships(), (snapshot) => {
      membershipLoaded = true;
      const activeIds = new Set(snapshot.docs.map((item) => item.id));
      for (const roomId of Array.from(watchers.keys())) {
        if (!activeIds.has(roomId)) stopRoomWatcher(roomId);
      }
      snapshot.docs.forEach((item) => {
        const data = item.data();
        if (!watchers.has(item.id)) attachRoomWatcher(item.id, Number(data.joinedAtMs) || 0);
      });
      publish();
    }, (error) => {
      console.error("room memberships snapshot:", error);
      membershipLoaded = true;
      window.SoundwichLoader?.hide();
      setStatus(`ルーム一覧を取得できませんでした: ${error.message}`);
      publish();
    });
    return () => {
      if (membershipUnsubscribe) membershipUnsubscribe();
      membershipUnsubscribe = null;
      for (const roomId of Array.from(watchers.keys())) stopRoomWatcher(roomId);
      syncCallback = null;
    };
  }

  async function getPushStatus() {
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone = window.matchMedia?.("(display-mode: standalone)").matches || Boolean(navigator.standalone);
    const supported = Boolean("serviceWorker" in navigator && "PushManager" in window && "Notification" in window);
    const needsHomeScreenOnIos = isIos && !isStandalone;
    if (!supported) {
      return { supported: false, permission: "denied", subscribed: false, isStandalone, needsHomeScreenOnIos };
    }
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      return {
        supported: true,
        permission: Notification.permission,
        subscribed: Boolean(sub) && Notification.permission === "granted",
        isStandalone,
        needsHomeScreenOnIos
      };
    } catch {
      return { supported: false, permission: Notification.permission, subscribed: false, isStandalone, needsHomeScreenOnIos };
    }
  }

  async function enablePushNotifications() {
    const vapidKey = String(window.SOUNDWICH_VAPID_PUBLIC_KEY || "").trim();
    if (!vapidKey) throw new Error("firebase-config.js に SOUNDWICH_VAPID_PUBLIC_KEY が設定されていません。");
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
      throw new Error("このブラウザはプッシュ通知に対応していません。iPhoneの場合は共有→ホーム画面に追加してから開いてください。");
    }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") {
      throw new Error("通知が許可されませんでした。ブラウザ／端末の設定から通知を許可してください。");
    }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidKey)
      });
    }
    const jsonSub = sub.toJSON();
    if (!jsonSub?.endpoint || !jsonSub?.keys?.p256dh || !jsonSub?.keys?.auth) {
      throw new Error("プッシュ購読情報の取得に失敗しました。");
    }
    const subId = await makePushSubId(jsonSub.endpoint);
    await setDoc(doc(db, "users", uid, "pushSubscriptions", subId), {
      endpoint: jsonSub.endpoint,
      p256dh: jsonSub.keys.p256dh,
      auth: jsonSub.keys.auth,
      userAgent: navigator.userAgent.slice(0, 120),
      updatedAtMs: Date.now()
    });
    return true;
  }

  async function disablePushNotifications() {
    if (!("serviceWorker" in navigator)) return;
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) {
      const subId = await makePushSubId(sub.endpoint);
      await sub.unsubscribe().catch(() => { });
      await deleteDoc(doc(db, "users", uid, "pushSubscriptions", subId)).catch(() => { });
    }
  }

  async function callWorker(payload) {
    const workerUrl = String(window.SOUNDWICH_GEMINI_WORKER_URL || "").trim();
    if (!workerUrl) throw new Error("Worker URLが未設定です。");
    const idToken = await user.getIdToken();
    const res = await fetch(workerUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${idToken}` },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Worker error (${res.status})`);
    return data;
  }

  function notifyRoomNewMessage(roomId, roomName, bodyText) {
    const workerUrl = String(window.SOUNDWICH_GEMINI_WORKER_URL || "").trim();
    if (!workerUrl || !roomId) return;
    callWorker({
      type: "notify",
      roomId,
      roomName: roomName || "",
      senderName: profile.name || "ユーザー",
      body: String(bodyText || "新しいメッセージ").slice(0, 120)
    }).catch((err) => console.warn("push notify:", err));
  }

  async function fetchLinkPreview(url) {
    return callWorker({ type: "linkPreview", url });
  }

  async function createRoom(room) {
    const bgImage = await maybeUploadImage(room.bgImage);
    const id = `room_${uid.slice(0, 8)}_${Date.now().toString(36)}`;
    const roomDocument = roomRef(id);
    const memberDocument = memberRef(id);
    const membershipDocument = membershipRef(uid, id);
    const talkDocument = doc(db, "roomTalkIds", room.talkId);
    const now = Date.now();
    const data = {
      talkId: room.talkId,
      name: room.name,
      bgImage,
      createdBy: uid,
      createdByPublicId: publicId,
      createdAtMs: now,
      memberCount: 1,
      commentCount: 0
    };
    await runTransaction(db, async (tx) => {
      const talkSnap = await tx.get(talkDocument);
      if (talkSnap.exists()) throw new Error("このトークIDは既に使われています。IDを再生成してください。");
      tx.set(roomDocument, data);
      tx.set(memberDocument, {
        uid, publicId, name: profile.name, bio: profile.bio || "",
        color: profile.avatarColor, image: profile.avatarImage || "", pinned: false, joinedAtMs: now
      });
      tx.set(membershipDocument, {
        roomId: id, talkId: room.talkId, name: room.name, bgImage, pinned: false, joinedAtMs: now
      });
      tx.set(talkDocument, { roomId: id, createdBy: uid, createdAtMs: now });
    });
    return { ...room, id, bgImage, createdBy: uid, memberCount: 1, commentCount: 0, members: [{ id: publicId, uid, name: profile.name, color: profile.avatarColor, image: profile.avatarImage || "" }], pinned: false, baseCommentOffset: 0 };
  }

  async function createChildRoom(parentRoomId, name, bgImageOverride = "") {
    const parentSnap = await getDoc(roomRef(parentRoomId));
    if (!parentSnap.exists()) throw new Error("親ルームが見つかりません。");
    const parentData = parentSnap.data();
    const parentMembersSnap = await getDocs(collection(db, "rooms", parentRoomId, "members"));
    if (!parentMembersSnap.docs.some((item) => item.id === uid)) throw new Error("親ルームのメンバーではありません。");
    const childBg = bgImageOverride ? await maybeUploadImage(bgImageOverride) : (parentData.bgImage || "");
    const childId = `child_${uid.slice(0, 7)}_${Date.now().toString(36)}`;
    const now = Date.now();
    const childData = {
      name: String(name || "子チャット").trim().slice(0, 40),
      bgImage: childBg,
      talkId: "",
      parentRoomId,
      isChildRoom: true,
      createdBy: uid,
      createdByPublicId: publicId,
      createdAtMs: now,
      memberCount: parentMembersSnap.size,
      commentCount: 0
    };
    await setDoc(roomRef(childId), childData);
    let batch = writeBatch(db);
    let writes = 0;
    const commits = [];
    parentMembersSnap.docs.forEach((memberDoc) => {
      const member = memberDoc.data();
      const memberUid = member.uid || memberDoc.id;
      batch.set(memberRef(childId, memberUid), {
        uid: memberUid, publicId: member.publicId || "", name: member.name || "ユーザー",
        bio: member.bio || "", color: member.color || "#4285f4", image: member.image || "",
        pinned: false, joinedAtMs: now
      });
      batch.set(membershipRef(memberUid, childId), {
        roomId: childId, talkId: "", name: childData.name, bgImage: childData.bgImage,
        parentRoomId, isChildRoom: true, pinned: false, joinedAtMs: now
      });
      writes += 2;
      if (writes >= 450) { commits.push(batch.commit()); batch = writeBatch(db); writes = 0; }
    });
    if (writes) commits.push(batch.commit());
    await Promise.all(commits);
    return { id: childId, ...childData, members: parentMembersSnap.docs.map((item) => ({ id: item.data().publicId || item.id, uid: item.id, name: item.data().name || "ユーザー", color: item.data().color || "#4285f4", image: item.data().image || "" })) };
  }

  async function updateRoom(roomId, patch) {
    const bgImage = patch.bgImage ? await maybeUploadImage(patch.bgImage) : patch.bgImage;
    await updateDoc(roomRef(roomId), { name: patch.name, bgImage, updatedAtMs: Date.now() });
    return { ...patch, bgImage };
  }

  async function deleteDocsInChunks(docRefs) {
    for (let i = 0; i < docRefs.length; i += 450) {
      const batch = writeBatch(db);
      docRefs.slice(i, i + 450).forEach((ref) => batch.delete(ref));
      await batch.commit();
    }
  }

  async function deleteSingleRoomTreeDoc(targetId) {
    const snap = await getDoc(roomRef(targetId));
    if (!snap.exists()) return;
    const roomData = snap.data();

    const [membersSnap, messagesSnap, reactionsSnap, schedulesSnap] = await Promise.all([
      getDocs(collection(db, "rooms", targetId, "members")),
      getDocs(messagesRef(targetId)),
      getDocs(collection(db, "rooms", targetId, "reactions")),
      getDocs(query(schedulesRef(), where("roomId", "==", targetId))).catch(() => ({ docs: [] }))
    ]);

    await deleteDocsInChunks([
      ...messagesSnap.docs.map((d) => d.ref),
      ...reactionsSnap.docs.map((d) => d.ref),
      ...schedulesSnap.docs.map((d) => d.ref)
    ]);

    const memberRefs = [];
    membersSnap.docs.forEach((mDoc) => {
      const memberUid = mDoc.data().uid || mDoc.id;
      memberRefs.push(membershipRef(memberUid, targetId));
      memberRefs.push(mDoc.ref);
    });
    await deleteDocsInChunks(memberRefs);

    if (roomData.talkId && roomData.createdBy === uid) {
      await deleteDoc(doc(db, "roomTalkIds", roomData.talkId)).catch(() => { });
    }
    await deleteDoc(roomRef(targetId));
  }

  async function deleteRoom(roomId) {
    const targetSnap = await getDoc(roomRef(roomId));
    if (!targetSnap.exists()) return;
    const targetData = targetSnap.data();
    if (targetData.createdBy !== uid) throw new Error("このルームを削除できるのは製作者のみです。");

    const childIds = new Set();
    if (!targetData.isChildRoom) {
      for (const r of roomCache.values()) {
        if (r.parentRoomId === roomId) childIds.add(r.id);
      }
      const parentMessages = await getDocs(messagesRef(roomId));
      parentMessages.docs.forEach((d) => {
        const m = d.data();
        if (m.type === "childChat" && m.childRoomId) childIds.add(m.childRoomId);
      });
    }

    for (const childId of childIds) {
      await deleteSingleRoomTreeDoc(childId);
      stopRoomWatcher(childId);
    }

    await deleteSingleRoomTreeDoc(roomId);
    stopRoomWatcher(roomId);
    publish();
  }

  async function joinRoomByTalkId(talkId) {
    const talkSnapshot = await getDoc(doc(db, "roomTalkIds", talkId));
    if (!talkSnapshot.exists()) throw new Error("このトークIDのルームは見つかりませんでした。");
    const roomId = talkSnapshot.data().roomId;
    const targetRoom = roomRef(roomId);
    const targetMember = memberRef(roomId);
    const ownMembership = membershipRef(uid, roomId);
    const now = Date.now();
    let result = null;
    const wasAdded = await runTransaction(db, async (tx) => {
      const [roomSnap, memberSnap] = await Promise.all([tx.get(targetRoom), tx.get(targetMember)]);
      if (!roomSnap.exists()) throw new Error("ルームが削除されています。");
      const r = roomSnap.data();
      if (memberSnap.exists()) {
        result = { id: roomId, ...r, alreadyJoined: true };
        return false;
      }
      tx.set(targetMember, {
        uid, publicId, name: profile.name, bio: profile.bio || "",
        color: profile.avatarColor, image: profile.avatarImage || "", pinned: false, joinedAtMs: now
      });
      tx.set(ownMembership, {
        roomId, talkId: r.talkId, name: r.name, bgImage: r.bgImage || "", pinned: false, joinedAtMs: now
      });
      result = { id: roomId, ...r, memberCount: (Number(r.memberCount) || 0) + 1, alreadyJoined: false };
      return true;
    });
    if (wasAdded) await updateDoc(targetRoom, { memberCount: increment(1) });
    if (!result) throw new Error("ルームに参加できませんでした。");
    return result;
  }

  async function setRoomPinned(roomId, pinned) {
    const batch = writeBatch(db);
    batch.update(memberRef(roomId), { pinned: Boolean(pinned) });
    batch.update(membershipRef(uid, roomId), { pinned: Boolean(pinned) });
    await batch.commit();
  }

  async function findPublicUserById(targetPublicId) {
    const snap = await getDoc(doc(db, "publicUsers", targetPublicId));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid: data.uid, id: data.publicId || targetPublicId,
      name: data.name || "ユーザー", bio: data.bio || "",
      color: data.avatarColor || "#4285f4", image: data.avatarImage || ""
    };
  }

  async function inviteUser(roomId, targetPublicId) {
    const target = await findPublicUserById(targetPublicId);
    if (!target) throw new Error("そのユーザーIDは見つかりませんでした。");
    const targetMemberRef = memberRef(roomId, target.uid);
    const targetMembershipRef = membershipRef(target.uid, roomId);
    const targetRoomRef = roomRef(roomId);
    const now = Date.now();
    await runTransaction(db, async (tx) => {
      const existing = await tx.get(targetMemberRef);
      if (existing.exists()) throw new Error("このユーザーは既に参加しています。");
      const roomSnap = await tx.get(targetRoomRef);
      if (!roomSnap.exists()) throw new Error("ルームが見つかりません。");
      const room = roomSnap.data();
      tx.set(targetMemberRef, {
        uid: target.uid, publicId: target.id, name: target.name, bio: target.bio || "",
        color: target.color, image: target.image, pinned: false, joinedAtMs: now
      });
      tx.set(targetMembershipRef, {
        roomId, talkId: room.talkId, name: room.name, bgImage: room.bgImage || "", pinned: false, joinedAtMs: now
      });
      tx.update(targetRoomRef, { memberCount: increment(1) });
    });
    return target;
  }

  async function saveMessage(roomId, message) {
    const uploadedImages = await Promise.all((message.images || []).slice(0, 5).map((src) => maybeUploadImage(src)));
    const image = uploadedImages[0] || "";
    const payload = {
      type: message.type || (uploadedImages.length ? "image" : "text"),
      senderUid: uid,
      senderId: publicId,
      senderName: profile.name,
      senderColor: profile.avatarColor,
      senderAvatar: profile.avatarImage || "",
      text: message.text || "",
      image,
      images: uploadedImages,
      replyTo: message.replyTo || null,
      poll: message.poll || null,
      roulette: message.roulette || null,
      linkPreview: message.linkPreview || null,
      childRoomId: message.childRoomId || "",
      childRoomName: message.childRoomName || "",
      likes: [],
      readBy: [],
      createdAtMs: Number(message.createdAtMs) || Date.now(),
      createdAtLabel: message.createdAt || ""
    };
    const batch = writeBatch(db);
    batch.set(doc(db, "rooms", roomId, "messages", message.id), payload);
    batch.update(roomRef(roomId), { commentCount: increment(1), lastActivityAtMs: payload.createdAtMs });
    await batch.commit();

    if (message.type !== "system") {
      const room = roomCache.get(roomId);
      const previewText = message.poll
        ? `投票: ${message.poll.question}`
        : message.roulette
          ? `ルーレット: ${message.roulette.title || "抽選"}`
          : message.childRoomName
            ? `子チャット「${message.childRoomName}」を作成しました`
            : message.text || (uploadedImages.length ? "画像を送信しました" : "新しいメッセージ");
      notifyRoomNewMessage(roomId, room?.name || "", previewText);
    }

    return { ...message, image, images: uploadedImages };
  }

  async function updateMessageText(roomId, messageId, text) {
    const safeText = String(text ?? "").trim();
    if (!safeText) throw new Error("コメント本文を空にすることはできません。");
    if (safeText.length > 4000) throw new Error("コメントは4000文字以内にしてください。");
    const ref = doc(db, "rooms", roomId, "messages", messageId);
    await updateDoc(ref, { text: safeText, edited: true, editedAtMs: Date.now() });
    return { text: safeText, edited: true, editedAtMs: Date.now() };
  }

  async function setMessageAnnouncement(roomId, messageId, enabled) {
    const ref = doc(db, "rooms", roomId, "messages", messageId);
    await updateDoc(ref, { isAnnouncement: Boolean(enabled), announcementAtMs: enabled ? Date.now() : null });
  }

  async function deleteMessage(roomId, messageId) {
    const batch = writeBatch(db);
    batch.delete(doc(db, "rooms", roomId, "messages", messageId));
    batch.update(roomRef(roomId), { commentCount: increment(-1), lastActivityAtMs: Date.now() });
    await batch.commit();
  }

  async function removeRoomMember(roomId, memberUid) {
    if (!memberUid || memberUid === uid) throw new Error("自分自身はこの操作で退出させられません。");
    const roomSnap = await getDoc(roomRef(roomId));
    if (!roomSnap.exists() || roomSnap.data().createdBy !== uid) throw new Error("ルーム作成者のみ実行できます。");
    const batch = writeBatch(db);
    batch.delete(memberRef(roomId, memberUid));
    batch.delete(membershipRef(memberUid, roomId));
    batch.update(roomRef(roomId), { memberCount: increment(-1) });
    await batch.commit();
  }

  async function clearRoomMessages(roomId) {
    const roomSnap = await getDoc(roomRef(roomId));
    if (!roomSnap.exists() || roomSnap.data().createdBy !== uid) throw new Error("ルーム作成者のみ実行できます。");
    const snapshot = await getDocs(messagesRef(roomId));
    await deleteDocsInChunks(snapshot.docs.map((item) => item.ref));
    await updateDoc(roomRef(roomId), { commentCount: 0, lastActivityAtMs: Date.now() });
  }

  async function leaveRoom(roomId) {
    const schedulesSnap = await getDocs(query(schedulesRef(), where("roomId", "==", roomId))).catch(() => ({ docs: [] }));
    const ownSchedules = schedulesSnap.docs.filter((d) => d.data().creatorUid === uid).map((d) => d.ref);
    if (ownSchedules.length) await deleteDocsInChunks(ownSchedules);

    const batch = writeBatch(db);
    batch.delete(memberRef(roomId));
    batch.delete(membershipRef(uid, roomId));
    batch.update(roomRef(roomId), { memberCount: increment(-1) });
    await batch.commit();
    stopRoomWatcher(roomId);
    publish();
  }

  async function createScheduledComment(roomId, { text, triggerType, dailyTime, intervalHours, onceAtMs }) {
    const cleanText = String(text || "").trim().slice(0, 4000);
    if (!cleanText) throw new Error("自動送信するコメントを入力してください。");
    const nowMs = Date.now();
    const nextRunAtMs = computeNextScheduleMs({ triggerType, dailyTime, intervalHours, onceAtMs }, nowMs);
    const ref = doc(schedulesRef());
    const data = {
      roomId,
      text: cleanText,
      triggerType,
      dailyTime: triggerType === "daily" ? String(dailyTime || "03:00") : "",
      intervalHours: triggerType === "interval" ? Math.max(1, Math.min(24, Number(intervalHours) || 1)) : 0,
      onceAtMs: triggerType === "once" ? Number(onceAtMs) : null,
      nextRunAtMs,
      enabled: true,
      creatorUid: uid,
      creatorId: publicId,
      creatorName: profile.name,
      creatorColor: profile.avatarColor,
      creatorAvatar: profile.avatarImage || "",
      createdAtMs: nowMs,
      lastSentAtMs: null
    };
    await setDoc(ref, data);
    return { id: ref.id, ...data };
  }

  async function getMyBot() {
    const snap = await getDoc(doc(db, "bots", uid));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  }

  async function saveMyBot(roomId, { name, persona, triggerType, keywords, dailyTime, intervalHours, enabled }) {
    const cleanName = String(name || "").trim().slice(0, 20);
    if (!cleanName) throw new Error("ボットの名前を入力してください。");
    const cleanPersona = String(persona || "").replace(/\s+/g, " ").trim().slice(0, 200);
    if (!cleanPersona) throw new Error("ボットの性格・役割を入力してください。");
    if (!["keyword", "daily", "interval"].includes(triggerType)) throw new Error("トリガーを選んでください。");
    const kws = (Array.isArray(keywords) ? keywords : []).map((k) => String(k).trim().slice(0, 30)).filter(Boolean).slice(0, 8);
    if (triggerType === "keyword" && !kws.length) throw new Error("キーワードを1つ以上入力してください。");
    const nowMs = Date.now();
    const existing = await getMyBot();
    const hours = Math.max(1, Math.min(24, Number(intervalHours) || 1));
    const nextRunAtMs = enabled && triggerType !== "keyword"
      ? computeNextScheduleMs({ triggerType, dailyTime, intervalHours: hours }, nowMs)
      : null;
    const data = {
      roomId, name: cleanName, persona: cleanPersona, triggerType, keywords: kws,
      dailyTime: String(dailyTime || "09:00"), intervalHours: hours,
      enabled: Boolean(enabled), nextRunAtMs, lastSeenMs: nowMs,
      lastSentAtMs: existing ? (existing.lastSentAtMs ?? null) : null,
      creatorUid: uid, creatorId: publicId, creatorName: profile.name, color: profile.avatarColor,
      createdAtMs: existing?.createdAtMs || nowMs
    };
    await setDoc(doc(db, "bots", uid), data);
    return data;
  }

  async function toggleScheduledComment(scheduleId, enabled, scheduleData) {
    const nextRunAtMs = enabled ? computeNextScheduleMs(scheduleData, Date.now()) : null;
    await updateDoc(doc(db, "scheduledComments", scheduleId), { enabled: Boolean(enabled), nextRunAtMs });
  }

  async function deleteScheduledComment(scheduleId) {
    await deleteDoc(doc(db, "scheduledComments", scheduleId));
  }

  async function askGemini(roomId, prompt, history, onStatus = () => { }) {
    const workerUrl = String(window.SOUNDWICH_GEMINI_WORKER_URL || "").trim();
    if (!workerUrl) {
      throw new Error("Gemini Worker URLが未設定です。firebase-config.jsにCloudflare WorkerのURLを設定してください。");
    }
    const idToken = await user.getIdToken();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000);
    let payload = null;

    try {
      const response = await fetch(workerUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${idToken}`
        },
        body: JSON.stringify({
          stream: true,
          prompt: String(prompt || "このルームの直近の会話を要約してください。").slice(0, 1200),
          history: (Array.isArray(history) ? history : []).slice(-30).map((item) => ({
            name: String(item.name || "ユーザー").slice(0, 40),
            text: String(item.text || "").slice(0, 1200)
          }))
        }),
        signal: controller.signal
      });

      const contentType = String(response.headers.get("content-type") || "");
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Workerがエラーを返しました (HTTP ${response.status})`);
      }

      if (contentType.includes("application/x-ndjson") && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            let evt = null;
            try { evt = JSON.parse(trimmed); } catch { continue; }
            if (evt.type === "status" && evt.text) {
              onStatus(evt.text);
            } else if (evt.type === "error") {
              throw new Error(evt.error || "接続失敗");
            } else if (evt.type === "done" && evt.result) {
              payload = evt.result;
            }
          }
        }
        if (buffer.trim()) {
          let tailEvt = null;
          try { tailEvt = JSON.parse(buffer.trim()); } catch { }
          if (tailEvt?.type === "error") throw new Error(tailEvt.error || "接続失敗");
          if (tailEvt?.type === "done" && tailEvt.result) payload = tailEvt.result;
        }
      } else {
        payload = await response.json().catch(() => ({}));
      }
    } catch (err) {
      if (err?.name === "AbortError") {
        throw new Error("接続失敗: 応答がタイムアウトしました。もう一度お試しください。");
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
    }

    if (!payload || !payload.answer) {
      throw new Error("接続失敗: Geminiから回答を得られませんでした。");
    }

    const now = Date.now();
    const messageId = `gemini_${now}_${Math.random().toString(36).slice(2, 7)}`;
    const savedMessage = {
      type: "assistant",
      senderType: "assistant",
      senderUid: uid,
      senderId: "gemini",
      senderName: "Gemini",
      senderColor: "#625b73",
      senderAvatar: "",
      text: String(payload.answer).slice(0, 8000),
      image: "",
      images: [],
      replyTo: null,
      poll: null,
      likes: [],
      readBy: [],
      createdAtMs: now,
      createdAtLabel: new Date(now).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })
    };
    const batch = writeBatch(db);
    batch.set(doc(db, "rooms", roomId, "messages", messageId), savedMessage);
    batch.update(roomRef(roomId), { commentCount: increment(1), lastActivityAtMs: now });
    await batch.commit();

    const room = roomCache.get(roomId);
    notifyRoomNewMessage(roomId, room?.name || "", `Gemini: ${savedMessage.text}`);

    return { id: messageId, roomId, ...savedMessage, createdAt: savedMessage.createdAtLabel };
  }

  async function generateStructuredContent(roomId, prompt, history, kind) {
    const schemaPrompt = kind === "poll"
      ? `次の依頼からチャット投票を作成してください。回答はJSONのみ。形式: {"question":"質問","options":["選択肢1","選択肢2"]}。選択肢は2〜6個。説明文、Markdown、コードフェンス、JavaScriptは絶対に付けないでください。依頼: ${String(prompt || "").slice(0, 1000)}`
      : `次の依頼からルーレットを作成してください。回答はJSONのみ。形式: {"title":"タイトル","options":["項目1","項目2"]}。項目は2〜8個。説明文、Markdown、コードフェンス、JavaScriptは絶対に付けないでください。依頼: ${String(prompt || "").slice(0, 1000)}`;
    const payload = await callWorker({
      prompt: schemaPrompt,
      history: (Array.isArray(history) ? history : []).slice(-20).map((item) => ({ name: String(item.name || "ユーザー").slice(0, 40), text: String(item.text || "").slice(0, 800) }))
    });
    if (!payload.answer) throw new Error("回答が空でした。");
    const raw = String(payload.answer).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    let parsed;
    try { parsed = JSON.parse(raw); } catch { throw new Error("Geminiの回答をJSONとして読み取れませんでした。依頼を具体的にして再試行してください。"); }
    const limit = kind === "poll" ? 6 : 8;
    const options = Array.isArray(parsed.options) ? parsed.options.map((value) => String(value || "").trim().slice(0, 40)).filter(Boolean).slice(0, limit) : [];
    if (options.length < 2) throw new Error("選択肢を2個以上生成できませんでした。");
    if (kind === "poll") {
      const question = String(parsed.question || "").trim().slice(0, 80);
      if (!question) throw new Error("投票の質問が空でした。");
      return { question, options };
    }
    return { title: String(parsed.title || "ルーレット").trim().slice(0, 30), options };
  }

  async function toggleLike(roomId, messageId) {
    const ref = doc(db, "rooms", roomId, "messages", messageId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) return;
      const likes = Array.isArray(snap.data().likes) ? snap.data().likes : [];
      tx.update(ref, { likes: likes.includes(publicId) ? arrayRemove(publicId) : arrayUnion(publicId) });
    });
  }

  async function toggleReaction(roomId, messageId, reactionId) {
    const targetDocId = `${messageId}_${reactionId}_${uid}`;
    const targetRef = doc(db, "rooms", roomId, "reactions", targetDocId);
    const knownIds = new Set((window.SOUNDWICH_REACTIONS || []).map((item) => item.id));
    (reactionsCache.get(roomId) || []).forEach((item) => {
      if (item && item.messageId === messageId && item.uid === uid && item.reactionId) {
        knownIds.add(item.reactionId);
      }
    });
    knownIds.add(reactionId);
    const otherIds = Array.from(knownIds).filter((id) => id !== reactionId);

    const [targetSnap, ...otherSnaps] = await Promise.all([
      getDoc(targetRef),
      ...otherIds.map((id) => getDoc(doc(db, "rooms", roomId, "reactions", `${messageId}_${id}_${uid}`)))
    ]);

    const batch = writeBatch(db);
    let hasWrite = false;

    otherSnaps.forEach((snap) => {
      if (snap.exists()) { batch.delete(snap.ref); hasWrite = true; }
    });

    if (targetSnap.exists()) {
      batch.delete(targetRef);
      hasWrite = true;
    } else {
      batch.set(targetRef, { messageId, reactionId, uid, publicId, createdAtMs: Date.now() });
      hasWrite = true;
    }

    if (hasWrite) await batch.commit();
  }

  async function confirmPollVote(roomId, messageId, selectedOptionIds) {
    const ref = doc(db, "rooms", roomId, "messages", messageId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new Error("投票が見つかりません。");
      const data = snap.data();
      const poll = data.poll;
      if (!poll || poll.isClosed) throw new Error("この投票は締め切られています。");
      const options = (poll.options || []).map((option) => {
        const voterIds = (option.voterIds || []).filter((id) => id !== publicId);
        if (selectedOptionIds.includes(option.id)) voterIds.push(publicId);
        return { ...option, voterIds };
      });
      const confirmedVoterIds = Array.from(new Set([...(poll.confirmedVoterIds || []), publicId]));
      tx.update(ref, { poll: { ...poll, options, confirmedVoterIds } });
    });
  }

  async function setPollClosed(roomId, messageId, closed) {
    const ref = doc(db, "rooms", roomId, "messages", messageId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) return;
      const poll = snap.data().poll;
      if (!poll) return;
      tx.update(ref, { poll: { ...poll, isClosed: Boolean(closed) } });
    });
  }

  async function updateProfile(nextProfile) {
    const avatarImage = await maybeUploadImage(nextProfile.avatarImage);
    const updated = {
      name: String(nextProfile.name || "").trim().slice(0, 20),
      bio: String(nextProfile.bio || "").trim().slice(0, 160),
      avatarColor: nextProfile.avatarColor || "#4285f4",
      avatarImage,
      publicId,
      updatedAtMs: Date.now()
    };
    if (!updated.name) throw new Error("名前を入力してください。");
    await updateDoc(userRef, updated);
    await setDoc(publicUserRef, {
      uid, publicId, name: updated.name, bio: updated.bio,
      avatarColor: updated.avatarColor, avatarImage: updated.avatarImage, updatedAtMs: updated.updatedAtMs
    }, { merge: true });

    const memberships = await getDocs(userRoomMemberships());
    let batch = writeBatch(db);
    let count = 0;
    const commits = [];
    memberships.docs.forEach((membership) => {
      batch.update(memberRef(membership.id), {
        name: updated.name, bio: updated.bio, color: updated.avatarColor, image: updated.avatarImage
      });
      count += 1;
      if (count >= 450) { commits.push(batch.commit()); batch = writeBatch(db); count = 0; }
    });
    if (count) commits.push(batch.commit());
    await Promise.all(commits);
    profile = { ...profile, ...updated, id: publicId };
    return profile;
  }

  async function updateTheme(themePalette) {
    await updateDoc(userRef, { themePalette });
  }

  async function markMessagesRead(roomId, messages) {
    const unread = (messages || []).filter((message) => message.senderId !== publicId && !(message.readBy || []).includes(publicId));
    if (!unread.length) return;
    const batch = writeBatch(db);
    unread.slice(0, 450).forEach((message) => {
      batch.update(doc(db, "rooms", roomId, "messages", message.id), { readBy: arrayUnion(publicId) });
    });
    await batch.commit();
  }

  return {
    startSync,
    getPushStatus,
    enablePushNotifications,
    disablePushNotifications,
    fetchLinkPreview,
    createRoom,
    createChildRoom,
    updateRoom,
    deleteRoom,
    joinRoomByTalkId,
    setRoomPinned,
    findPublicUserById,
    getPublicProfileById: findPublicUserById,
    inviteUser,
    saveMessage,
    updateMessageText,
    setMessageAnnouncement,
    deleteMessage,
    leaveRoom,
    removeRoomMember,
    clearRoomMessages,
    createScheduledComment,
    getMyBot,
    saveMyBot,
    toggleScheduledComment,
    deleteScheduledComment,
    askGemini,
    generateStructuredContent,
    toggleLike,
    toggleReaction,
    confirmPollVote,
    setPollClosed,
    updateProfile,
    updateTheme,
    markMessagesRead,
    signOut: async () => { await signOut(auth); window.location.reload(); }
  };
}

async function ensureUserProfile(db, user) {
  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);
  const publicId = snapshot.exists() && snapshot.data().publicId ? snapshot.data().publicId : makePublicId(user.uid);
  const profile = safeInitialProfile(user, snapshot.exists() ? snapshot.data() : {});
  profile.id = publicId;
  const userData = {
    publicId,
    name: profile.name,
    bio: profile.bio,
    avatarColor: profile.avatarColor,
    avatarImage: profile.avatarImage,
    themePalette: snapshot.exists() ? (snapshot.data().themePalette || "calm-slate") : "calm-slate",
    createdAtMs: snapshot.exists() ? (snapshot.data().createdAtMs || Date.now()) : Date.now(),
    updatedAtMs: Date.now()
  };
  await setDoc(userRef, userData, { merge: true });
  await setDoc(doc(db, "publicUsers", publicId), {
    uid: user.uid,
    publicId,
    name: profile.name,
    bio: profile.bio,
    avatarColor: profile.avatarColor,
    avatarImage: profile.avatarImage,
    updatedAtMs: Date.now()
  }, { merge: true });
  return { ...profile, themePalette: userData.themePalette };
}

function loadAppScript() {
  if (appScriptLoaded) return;
  appScriptLoaded = true;
  const script = document.createElement("script");
  script.src = "app.js";
  script.async = false;
  script.onerror = () => {
    window.SoundwichLoader?.hide();
    gate.style.display = "grid";
    setStatus("app.jsを読み込めませんでした。GitHubにファイルが配置されているか確認してください。");
    appScriptLoaded = false;
  };
  document.body.appendChild(script);
}

function setEmailActionsDisabled(disabled) {
  emailActionButtons.forEach((button) => { button.disabled = disabled; });
  loginButton.disabled = disabled;
}

function getEmailPassword() {
  const email = String(emailInput.value || "").trim();
  const password = String(passwordInput.value || "");
  if (!email) throw new Error("メールアドレスを入力してください。");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("メールアドレスの形式を確認してください。");
  if (password.length < 6) throw new Error("パスワードは6文字以上で入力してください。");
  return { email, password };
}

emailSignInButton.addEventListener("click", async () => {
  if (!window.__soundwichAuth) return;
  try {
    const { email, password } = getEmailPassword();
    setEmailActionsDisabled(true);
    window.SoundwichLoader?.show();
    setStatus("メールアドレスでログインしています…", false);
    await signInWithEmailAndPassword(window.__soundwichAuth, email, password);
  } catch (error) {
    window.SoundwichLoader?.hide();
    setStatus(formatAuthErrorMessage(error));
    setEmailActionsDisabled(false);
  }
});

emailSignUpButton.addEventListener("click", async () => {
  if (!window.__soundwichAuth) return;
  try {
    const { email, password } = getEmailPassword();
    const displayName = String(nameInput.value || "").trim().slice(0, 20);
    if (!displayName) throw new Error("新規登録ではユーザー名を入力してください。");
    setEmailActionsDisabled(true);
    window.SoundwichLoader?.show();
    setStatus("アカウントを作成しています…", false);
    const credential = await createUserWithEmailAndPassword(window.__soundwichAuth, email, password);
    await updateProfile(credential.user, { displayName });
  } catch (error) {
    window.SoundwichLoader?.hide();
    setStatus(formatAuthErrorMessage(error));
    setEmailActionsDisabled(false);
  }
});

passwordResetButton.addEventListener("click", async () => {
  if (!window.__soundwichAuth) return;
  try {
    const email = String(emailInput.value || "").trim();
    if (!email) throw new Error("再設定メールを送るメールアドレスを入力してください。");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("メールアドレスの形式を確認してください。");
    setEmailActionsDisabled(true);
    setStatus("再設定メールを送信しています…", false);
    await sendPasswordResetEmail(window.__soundwichAuth, email);
    setStatus("パスワード再設定メールを送信しました。受信箱をご確認ください。", false);
  } catch (error) {
    setStatus(formatAuthErrorMessage(error));
  } finally {
    setEmailActionsDisabled(false);
  }
});

loginButton.addEventListener("click", async () => {
  if (!window.__soundwichAuth) return;
  loginButton.disabled = true;
  window.SoundwichLoader?.show();
  const provider = new GoogleAuthProvider();

  if (isInAppBrowser()) {
    try {
      await startRedirectSignIn(window.__soundwichAuth, provider);
    } catch (error) {
      try { sessionStorage.removeItem(AUTH_REDIRECT_PENDING_KEY); } catch {}
      console.error(error);
      window.SoundwichLoader?.hide();
      gate.style.display = "grid";
      setStatus(formatAuthErrorMessage(error));
      loginButton.disabled = false;
    }
    return;
  }

  setStatus("Googleログインを開いています…", false);
  try {
    await signInWithPopup(window.__soundwichAuth, provider);
  } catch (error) {
    if (isPopupUnsupportedError(error)) {
      try {
        await startRedirectSignIn(window.__soundwichAuth, provider);
        return;
      } catch (redirectError) {
        try { sessionStorage.removeItem(AUTH_REDIRECT_PENDING_KEY); } catch {}
        console.error(redirectError);
        window.SoundwichLoader?.hide();
        gate.style.display = "grid";
        setStatus(formatAuthErrorMessage(redirectError));
        loginButton.disabled = false;
        return;
      }
    }
    console.error(error);
    window.SoundwichLoader?.hide();
    gate.style.display = "grid";
    setStatus(formatAuthErrorMessage(error));
    loginButton.disabled = false;
  }
});

if (!configIsReady()) {
  window.SoundwichLoader?.hide();
  gate.style.display = "grid";
  setEmailActionsDisabled(true);
  setStatus("firebase-config.js のFirebase設定値を入力してからページを再読み込みしてください。");
} else {
  try {
    const firebaseApp = initializeApp(firebaseConfig);
    const auth = getAuth(firebaseApp);
    const db = getFirestore(firebaseApp);
    window.__soundwichAuth = auth;

    let checkingRedirect = false;
    try {
      checkingRedirect = sessionStorage.getItem(AUTH_REDIRECT_PENDING_KEY) === "1";
    } catch {
      checkingRedirect = false;
    }
    let redirectErrorMessage = "";

    getRedirectResult(auth)
      .then((result) => {
        checkingRedirect = false;
        try { sessionStorage.removeItem(AUTH_REDIRECT_PENDING_KEY); } catch {}
        if (!auth.currentUser && !result?.user) {
          window.SoundwichLoader?.hide();
          gate.style.display = "grid";
          loginButton.disabled = false;
          setStatus(redirectErrorMessage || "ログインしてください。", Boolean(redirectErrorMessage));
        }
      })
      .catch((error) => {
        checkingRedirect = false;
        try { sessionStorage.removeItem(AUTH_REDIRECT_PENDING_KEY); } catch {}
        console.error("Redirect auth error:", error);
        redirectErrorMessage = formatAuthErrorMessage(error);
        if (!auth.currentUser) {
          window.SoundwichLoader?.hide();
          gate.style.display = "grid";
          loginButton.disabled = false;
          setStatus(redirectErrorMessage);
        }
      });

    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        if (checkingRedirect) {
          setStatus("ログイン状態を確認しています…", false);
          return;
        }
        window.SoundwichLoader?.hide();
        gate.style.display = "grid";
        loginButton.disabled = false;
        setStatus(redirectErrorMessage || "ログインしてください。", Boolean(redirectErrorMessage));
        currentAuthUser = null;
        return;
      }
      checkingRedirect = false;
      redirectErrorMessage = "";
      try { sessionStorage.removeItem(AUTH_REDIRECT_PENDING_KEY); } catch {}
      if (currentAuthUser === user.uid && backend) return;
      currentAuthUser = user.uid;
      window.SoundwichLoader?.show();
      gate.style.display = "none";
      loginButton.disabled = true;
      setStatus("ユーザー情報を読み込んでいます…", false);
      try {
        const profile = await ensureUserProfile(db, user);
        backend = makeBackend(db, auth, user, profile);
        window.SoundwichAuth = { uid: user.uid, publicId: profile.id, profile };
        window.SoundwichBackend = backend;
        gate.style.display = "none";
        loadAppScript();
      } catch (error) {
        console.error(error);
        window.SoundwichLoader?.hide();
        gate.style.display = "grid";
        setStatus(`初期化に失敗しました: ${error.message}`);
        loginButton.disabled = false;
      }
    }, (error) => {
      console.error("Auth state error:", error);
      window.SoundwichLoader?.hide();
      gate.style.display = "grid";
      loginButton.disabled = false;
      setStatus(`認証状態を確認できませんでした: ${error.message}`);
    });
  } catch (error) {
    console.error(error);
    window.SoundwichLoader?.hide();
    gate.style.display = "grid";
    loginButton.disabled = true;
    setStatus(`Firebaseの初期化に失敗しました: ${error.message}`);
  }
}
