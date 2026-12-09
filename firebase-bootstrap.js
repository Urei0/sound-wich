import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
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
gate.innerHTML = `
  <div class="soundwich-auth-card">
    <div class="soundwich-auth-logo" aria-hidden="true">◢</div>
    <h1>soundwich</h1>
    <p class="soundwich-auth-copy">Googleアカウントでログインして、トークルームを利用できます。</p>
    <button type="button" class="soundwich-google-button" id="soundwichGoogleSignIn">
      <span class="soundwich-google-mark" aria-hidden="true">G</span>
      Googleでログイン
    </button>
    <p class="soundwich-auth-status" id="soundwichAuthStatus" role="status"></p>
  </div>`;
document.body.appendChild(gate);

const style = document.createElement("style");
style.textContent = `
.soundwich-auth-gate{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:24px;background:rgba(15,23,42,.62);backdrop-filter:blur(12px);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.soundwich-auth-card{width:min(100%,390px);padding:32px 26px;border:1px solid #e2e8f0;border-radius:20px;background:#fff;box-shadow:0 24px 80px rgba(15,23,42,.25);text-align:center;color:#0f172a}
.soundwich-auth-logo{width:48px;height:48px;margin:0 auto 12px;display:grid;place-items:center;border-radius:14px;background:#eff6ff;color:#2563eb;font-size:32px;font-weight:800}
.soundwich-auth-card h1{margin:0;font-size:26px;letter-spacing:.02em}
.soundwich-auth-copy{margin:12px 0 22px;color:#64748b;font-size:14px;line-height:1.7}
.soundwich-google-button{width:100%;display:flex;align-items:center;justify-content:center;gap:12px;padding:13px 16px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#1e293b;font-size:15px;font-weight:700;cursor:pointer}
.soundwich-google-button:hover{background:#f8fafc}.soundwich-google-button:disabled{opacity:.55;cursor:wait}
.soundwich-google-mark{font-size:20px;font-weight:800;color:#4285f4}.soundwich-auth-status{min-height:22px;margin:14px 0 0;color:#b91c1c;font-size:12px;line-height:1.6;overflow-wrap:anywhere}
`;
document.head.appendChild(style);

const statusEl = gate.querySelector("#soundwichAuthStatus");
const loginButton = gate.querySelector("#soundwichGoogleSignIn");
let appScriptLoaded = false;
let currentAuthUser = null;
let backend = null;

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

function makeBackend(db, auth, user, profile) {
  const uid = user.uid;
  const publicId = profile.id;
  const userRef = doc(db, "users", uid);
  const publicUserRef = doc(db, "publicUsers", publicId);
  const watchers = new Map();
  let membershipUnsubscribe = null;
  let syncCallback = null;
  const roomCache = new Map();
  const messagesCache = new Map();
  const alarmsCache = new Map();

  const userRoomMemberships = () => collection(db, "users", uid, "roomMemberships");
  const roomRef = (roomId) => doc(db, "rooms", roomId);
  const memberRef = (roomId, memberUid = uid) => doc(db, "rooms", roomId, "members", memberUid);
  const membershipRef = (memberUid, roomId) => doc(db, "users", memberUid, "roomMemberships", roomId);
  const messagesRef = (roomId) => collection(db, "rooms", roomId, "messages");
  const alarmsRef = (roomId) => collection(db, "rooms", roomId, "alarms");

  async function uploadImage(dataUrl, folder) {
    if (!dataUrl || !String(dataUrl).startsWith("data:image/")) return dataUrl || "";
    if (String(dataUrl).startsWith("data:image/svg+xml")) {
      throw new Error("SVG画像はアップロードできません。PNG/JPG/WebPを選択してください。");
    }
    if (!cloudinaryConfig.cloudName || String(cloudinaryConfig.cloudName).startsWith("YOUR_") ||
        !cloudinaryConfig.uploadPreset || String(cloudinaryConfig.uploadPreset).startsWith("YOUR_")) {
      throw new Error("画像保存設定が未完了です。firebase-config.js にCloudinaryのCloud nameとUnsigned presetを設定してください。");
    }
    // base64のデータ量が大きすぎるファイルを弾く（圧縮後の目安約4MB）。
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

  async function maybeUploadImage(value, folder) {
    if (typeof value === "string" && value.startsWith("data:image/")) {
      return uploadImage(value, folder);
    }
    return value || "";
  }

  function publish() {
    if (!syncCallback) return;
    const rooms = Array.from(roomCache.values()).sort((a, b) => (b.joinedAtMs || b.createdAtMs || 0) - (a.joinedAtMs || a.createdAtMs || 0));
    const messagesByRoom = {};
    const alarmsByRoom = {};
    for (const [id, list] of messagesCache.entries()) messagesByRoom[id] = list;
    for (const [id, list] of alarmsCache.entries()) alarmsByRoom[id] = list;
    syncCallback({ rooms, messagesByRoom, alarmsByRoom });
  }

  function stopRoomWatcher(roomId) {
    const stop = watchers.get(roomId);
    if (stop) stop.forEach((fn) => fn());
    watchers.delete(roomId);
    roomCache.delete(roomId);
    messagesCache.delete(roomId);
    alarmsCache.delete(roomId);
  }

  function attachRoomWatcher(roomId, joinedAtMs = 0) {
    if (watchers.has(roomId)) return;
    let roomData = {};
    let membershipData = { pinned: false };
    let members = [];
    const roomDocument = roomRef(roomId);
    const stops = [];

    stops.push(onSnapshot(roomDocument, (snap) => {
      if (!snap.exists()) {
        stopRoomWatcher(roomId);
        publish();
        return;
      }
      roomData = snap.data();
      updateRoomCache();
    }, (error) => console.error("room snapshot:", error)));

    stops.push(onSnapshot(memberRef(roomId), (snap) => {
      membershipData = snap.exists() ? snap.data() : { pinned: false };
      updateRoomCache();
    }, (error) => console.error("membership snapshot:", error)));

    stops.push(onSnapshot(collection(db, "rooms", roomId, "members"), (snap) => {
      members = snap.docs.map((item) => {
        const m = item.data();
        return {
          id: m.publicId || item.id,
          uid: m.uid || item.id,
          name: m.name || "ユーザー",
          color: m.color || "#4285f4",
          image: m.image || ""
        };
      });
      updateRoomCache();
    }, (error) => console.error("members snapshot:", error)));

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
      publish();
    }, (error) => console.error("messages snapshot:", error)));

    const alarmQuery = query(alarmsRef(roomId), orderBy("targetTimeMs", "asc"));
    stops.push(onSnapshot(alarmQuery, (snap) => {
      alarmsCache.set(roomId, snap.docs.map((item) => ({ id: item.id, ...item.data() })));
      publish();
    }, (error) => console.error("alarms snapshot:", error)));

    function updateRoomCache() {
      if (!roomData || !roomData.name) return;
      roomCache.set(roomId, {
        id: roomId,
        talkId: roomData.talkId || "",
        name: roomData.name,
        bgImage: roomData.bgImage || "",
        memberCount: members.length || Number(roomData.memberCount) || 1,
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
    membershipUnsubscribe = onSnapshot(userRoomMemberships(), (snapshot) => {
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
      setStatus(`ルーム一覧を取得できませんでした: ${error.message}`);
    });
    return () => {
      if (membershipUnsubscribe) membershipUnsubscribe();
      membershipUnsubscribe = null;
      for (const roomId of Array.from(watchers.keys())) stopRoomWatcher(roomId);
      syncCallback = null;
    };
  }

  async function createRoom(room) {
    const bgImage = await maybeUploadImage(room.bgImage, "room-backgrounds");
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
        uid,
        publicId,
        name: profile.name,
        color: profile.avatarColor,
        image: profile.avatarImage || "",
        pinned: false,
        joinedAtMs: now
      });
      tx.set(membershipDocument, {
        roomId: id,
        talkId: room.talkId,
        name: room.name,
        bgImage,
        pinned: false,
        joinedAtMs: now
      });
      tx.set(talkDocument, { roomId: id, createdBy: uid, createdAtMs: now });
    });
    return { ...room, id, bgImage, memberCount: 1, commentCount: 0, members: [{ id: publicId, uid, name: profile.name, color: profile.avatarColor, image: profile.avatarImage || "" }], pinned: false, baseCommentOffset: 0 };
  }

  async function updateRoom(roomId, patch) {
    const bgImage = patch.bgImage ? await maybeUploadImage(patch.bgImage, "room-backgrounds") : patch.bgImage;
    await updateDoc(roomRef(roomId), { name: patch.name, bgImage, updatedAtMs: Date.now() });
    return { ...patch, bgImage };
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
        uid,
        publicId,
        name: profile.name,
        color: profile.avatarColor,
        image: profile.avatarImage || "",
        pinned: false,
        joinedAtMs: now
      });
      tx.set(ownMembership, {
        roomId,
        talkId: r.talkId,
        name: r.name,
        bgImage: r.bgImage || "",
        pinned: false,
        joinedAtMs: now
      });
      result = { id: roomId, ...r, memberCount: (Number(r.memberCount) || 0) + 1, alreadyJoined: false };
      return true;
    });
    // メンバー文書の作成後に人数を更新し、Firestoreルールのメンバー判定と競合しないようにする。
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
      uid: data.uid,
      id: data.publicId || targetPublicId,
      name: data.name || "ユーザー",
      color: data.avatarColor || "#4285f4",
      image: data.avatarImage || ""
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
        uid: target.uid,
        publicId: target.id,
        name: target.name,
        color: target.color,
        image: target.image,
        pinned: false,
        joinedAtMs: now
      });
      tx.set(targetMembershipRef, {
        roomId,
        talkId: room.talkId,
        name: room.name,
        bgImage: room.bgImage || "",
        pinned: false,
        joinedAtMs: now
      });
      tx.update(targetRoomRef, { memberCount: increment(1) });
    });
    return target;
  }

  async function saveMessage(roomId, message, alarm = null) {
    const uploadedImages = await Promise.all((message.images || []).slice(0, 5).map((src) => maybeUploadImage(src, "chat-images")));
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
      alarmInfo: message.alarmInfo || null,
      poll: message.poll || null,
      likes: [],
      readBy: [],
      createdAtMs: Number(message.createdAtMs) || Date.now(),
      createdAtLabel: message.createdAt || ""
    };
    const batch = writeBatch(db);
    batch.set(doc(db, "rooms", roomId, "messages", message.id), payload);
    batch.update(roomRef(roomId), { commentCount: increment(1), lastActivityAtMs: payload.createdAtMs });
    if (alarm) {
      batch.set(doc(db, "rooms", roomId, "alarms", alarm.id), {
        targetTimeMs: alarm.targetTimeMs,
        title: alarm.title,
        messageId: message.id,
        createdBy: uid,
        isCompleted: false
      });
    }
    await batch.commit();
    return { ...message, image, images: uploadedImages };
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

  async function addAlarm(roomId, alarm) {
    await setDoc(doc(db, "rooms", roomId, "alarms", alarm.id), {
      targetTimeMs: alarm.targetTimeMs,
      title: alarm.title,
      messageId: alarm.messageId || null,
      createdBy: uid,
      isCompleted: false
    });
  }

  async function completeAlarm(roomId, alarmId) {
    await deleteDoc(doc(db, "rooms", roomId, "alarms", alarmId));
  }

  async function updateProfile(nextProfile) {
    const avatarImage = await maybeUploadImage(nextProfile.avatarImage, "avatars");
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
      uid,
      publicId,
      name: updated.name,
      avatarColor: updated.avatarColor,
      avatarImage: updated.avatarImage,
      updatedAtMs: updated.updatedAtMs
    }, { merge: true });

    const memberships = await getDocs(userRoomMemberships());
    let batch = writeBatch(db);
    let count = 0;
    const commits = [];
    memberships.docs.forEach((membership) => {
      batch.update(memberRef(membership.id), {
        name: updated.name,
        color: updated.avatarColor,
        image: updated.avatarImage
      });
      count += 1;
      if (count >= 450) {
        commits.push(batch.commit());
        batch = writeBatch(db);
        count = 0;
      }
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
    createRoom,
    updateRoom,
    joinRoomByTalkId,
    setRoomPinned,
    findPublicUserById,
    inviteUser,
    saveMessage,
    toggleLike,
    confirmPollVote,
    setPollClosed,
    addAlarm,
    completeAlarm,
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
  script.onerror = () => setStatus("app.jsを読み込めませんでした。GitHubにファイルが配置されているか確認してください。");
  document.body.appendChild(script);
}

loginButton.addEventListener("click", async () => {
  if (!window.__soundwichAuth) return;
  loginButton.disabled = true;
  setStatus("Googleログインを開いています…", false);
  try {
    await signInWithPopup(window.__soundwichAuth, new GoogleAuthProvider());
  } catch (error) {
    console.error(error);
    setStatus(`ログインできませんでした: ${error.message}`);
    loginButton.disabled = false;
  }
});

if (!configIsReady()) {
  loginButton.disabled = true;
  setStatus("firebase-config.js のFirebase設定値を入力してからページを再読み込みしてください。");
} else {
  try {
    const firebaseApp = initializeApp(firebaseConfig);
    const auth = getAuth(firebaseApp);
    const db = getFirestore(firebaseApp);
    window.__soundwichAuth = auth;
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        gate.style.display = "grid";
        loginButton.disabled = false;
        setStatus("ログインしてください。", false);
        currentAuthUser = null;
        return;
      }
      if (currentAuthUser === user.uid && backend) return;
      currentAuthUser = user.uid;
      gate.style.display = "grid";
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
        setStatus(`初期化に失敗しました: ${error.message}`);
        loginButton.disabled = false;
      }
    });
  } catch (error) {
    console.error(error);
    loginButton.disabled = true;
    setStatus(`Firebaseの初期化に失敗しました: ${error.message}`);
  }
}
