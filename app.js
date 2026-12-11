






(function () {
  "use strict";

  const STORAGE_KEY = "soundwich_ui_state_v10";
  const CURRENT_USER_ID = window.SoundwichAuth.publicId;
  const BACKEND = window.SoundwichBackend;

  const THEME_PALETTES = [
    {
      id: "calm-slate",
      label: "カームスレート",
      swatches: ["#f8fafc", "#ffffff", "#dbeafe", "#2563eb"],
      tokens: {
        bgPage: "#f8fafc", bgSurface: "#ffffff", bgSubtle: "#f1f5f9", bgHover: "#e2e8f0",
        border: "#e2e8f0", borderStrong: "#cbd5e1", textMain: "#0f172a", textMuted: "#64748b",
        textSoft: "#94a3b8", accent: "#2563eb", accentHover: "#1d4ed8",
        accentSoft: "rgba(37, 99, 235, 0.08)", accentSoftStrong: "rgba(37, 99, 235, 0.16)",
        bubbleOther: "#ffffff", bubbleMe: "#dbeafe", bubbleMeBorder: "#bfdbfe"
      }
    },
    {
      id: "nordic-moss",
      label: "ノルディックモス",
      swatches: ["#f6f7f5", "#ffffff", "#dcfce7", "#2f6f4e"],
      tokens: {
        bgPage: "#f6f7f5", bgSurface: "#ffffff", bgSubtle: "#eef1ed", bgHover: "#dfe5dd",
        border: "#e2e6e0", borderStrong: "#c7cfc4", textMain: "#18221b", textMuted: "#5e6c62",
        textSoft: "#93a096", accent: "#2f6f4e", accentHover: "#24573d",
        accentSoft: "rgba(47, 111, 78, 0.08)", accentSoftStrong: "rgba(47, 111, 78, 0.16)",
        bubbleOther: "#ffffff", bubbleMe: "#dcfce7", bubbleMeBorder: "#bbf7d0"
      }
    },
    {
      id: "warm-paper",
      label: "ウォームペーパー",
      swatches: ["#faf8f5", "#ffffff", "#ffedd5", "#c2593f"],
      tokens: {
        bgPage: "#faf8f5", bgSurface: "#ffffff", bgSubtle: "#f3efe9", bgHover: "#e6dfd6",
        border: "#e8e2d9", borderStrong: "#d5cbbd", textMain: "#241e19", textMuted: "#6f655c",
        textSoft: "#a3988e", accent: "#c2593f", accentHover: "#a54831",
        accentSoft: "rgba(194, 89, 63, 0.09)", accentSoftStrong: "rgba(194, 89, 63, 0.17)",
        bubbleOther: "#ffffff", bubbleMe: "#ffedd5", bubbleMeBorder: "#fed7aa"
      }
    },
    {
      id: "monochrome-ink",
      label: "モノクローム",
      swatches: ["#f4f4f5", "#ffffff", "#e4e4e7", "#27272a"],
      tokens: {
        bgPage: "#f4f4f5", bgSurface: "#ffffff", bgSubtle: "#ececef", bgHover: "#dedee3",
        border: "#e4e4e7", borderStrong: "#d4d4d8", textMain: "#18181b", textMuted: "#63636e",
        textSoft: "#9b9ba6", accent: "#27272a", accentHover: "#18181b",
        accentSoft: "rgba(39, 39, 42, 0.08)", accentSoftStrong: "rgba(39, 39, 42, 0.15)",
        bubbleOther: "#ffffff", bubbleMe: "#e4e4e7", bubbleMeBorder: "#d4d4d8"
      }
    },
    {
      id: "soft-lavender",
      label: "ソフトラベンダー",
      swatches: ["#f8f7fc", "#ffffff", "#ede9fe", "#6d28d9"],
      tokens: {
        bgPage: "#f8f7fc", bgSurface: "#ffffff", bgSubtle: "#f1eff8", bgHover: "#e3dff2",
        border: "#e6e2f3", borderStrong: "#cfc8e8", textMain: "#1e1b2e", textMuted: "#66607d",
        textSoft: "#9a94b0", accent: "#6d28d9", accentHover: "#5b21b6",
        accentSoft: "rgba(109, 40, 217, 0.08)", accentSoftStrong: "rgba(109, 40, 217, 0.16)",
        bubbleOther: "#ffffff", bubbleMe: "#ede9fe", bubbleMeBorder: "#ddd6fe"
      }
    }
  ];

  const SAMPLE_USERS = {
    user_01: { id: "user_01", name: "あんみつ", color: "#4285f4" },
    user_02: { id: "user_02", name: "佐藤", color: "#34a853" },
    user_03: { id: "user_03", name: "田中", color: "#ea4335" },
    user_04: { id: "user_04", name: "八木", color: "#4f46e5" },
    user_05: { id: "user_05", name: "加藤", color: "#0d9488" }
  };

  const BG_PRESETS = [
    { id: "indigo-grad", label: "ディープブルー", value: "linear-gradient(180deg, hsl(216, 34%, 48%) 0%, hsl(216, 34%, 31%) 100%)" },
    { id: "clay-grad", label: "テラコッタ", value: "linear-gradient(180deg, hsl(14, 38%, 52%) 0%, hsl(14, 38%, 36%) 100%)" },
    { id: "sage-grad", label: "セージ", value: "linear-gradient(180deg, hsl(152, 22%, 45%) 0%, hsl(152, 22%, 29%) 100%)" },
    { id: "plum-grad", label: "ダスティプラム", value: "linear-gradient(180deg, hsl(342, 22%, 44%) 0%, hsl(342, 22%, 29%) 100%)" },
    { id: "charcoal-solid", label: "チャコール", value: "hsl(220, 12%, 24%)" },
    { id: "taupe-solid", label: "トープ", value: "hsl(34, 16%, 40%)" }
  ];

  const AVATAR_COLORS = ["#4285f4", "#34a853", "#ea4335", "#7c3aed", "#0d9488", "#334155"];
  const MAX_VISIBLE_READ_AVATARS = 3;

  // 8×8ドット絵用の固定8色パレット (-1 は透明/消しゴム)
  const PIXEL_ART_PALETTE = [
    "#1e293b", // 0: 黒
    "#ffffff", // 1: 白
    "#ef4444", // 2: 赤
    "#f97316", // 3: オレンジ
    "#eab308", // 4: 黄
    "#22c55e", // 5: 緑
    "#3b82f6", // 6: 青
    "#a855f7"  // 7: 紫
  ];

  const SAMPLE_READERS = {
    yagi: { name: "八木", initial: "八", color: "#4f46e5" },
    sato: { name: "佐藤", initial: "佐", color: "#34a853" },
    tanaka: { name: "田中", initial: "田", color: "#ea4335" },
    kato: { name: "加藤", initial: "加", color: "#0d9488" },
    suzuki: { name: "鈴木", initial: "鈴", color: "#2563eb" },
    takahashi: { name: "高橋", initial: "高", color: "#7c3aed" },
    ito: { name: "伊藤", initial: "伊", color: "#d97706" },
    watanabe: { name: "渡辺", initial: "渡", color: "#0284c7" },
    yamamoto: { name: "山本", initial: "山", color: "#db2777" },
    nakamura: { name: "中村", initial: "中", color: "#475569" },
    kobayashi: { name: "小林", initial: "小", color: "#16a34a" },
    yoshida: { name: "吉田", initial: "吉", color: "#dc2626" }
  };

  function loadState() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch {
      saved = {};
    }
    const profile = window.SoundwichAuth.profile;
    return {
      deviceMode: "auto",
      themePalette: saved.themePalette || profile.themePalette || "calm-slate",
      profile: {
        id: CURRENT_USER_ID,
        name: profile.name || "ユーザー",
        bio: profile.bio || "",
        avatarColor: profile.avatarColor || "#4285f4",
        avatarImage: profile.avatarImage || ""
      },
      selectedRoomId: saved.selectedRoomId || "",
      isMobileChatOpen: false,
      rooms: [],
      directoryRooms: [],
      messagesByRoom: {},
      alarmsByRoom: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        themePalette: state.themePalette,
        selectedRoomId: state.selectedRoomId || ""
      }));
    } catch {
      // ignore
    }
  }

  let state = loadState();
  let replyTarget = null;
  let draftRoomBg = BG_PRESETS[0].value;
  let draftInlineRoomBg = BG_PRESETS[0].value;
  let draftTalkId = "";
  let draftProfileImage = state.profile.avatarImage || "";
  let draftProfileColor = state.profile.avatarColor || AVATAR_COLORS[0];

  let activeTopDrawer = null;
  let activeChatDrawer = null;
  let isAlarmExpanded = false;
  let activeComposerDrawer = null; // "poll" | "alarm" | "roulette" | "pixel" | null
  let isComposerPlusMenuOpen = false;
  let isMobileBarOpen = false;
  let isPcHeaderCollapsed = false;
  let isAddRoomChooserOpen = false;

  const MAX_CHAT_IMAGES = 5;
  const COLLAPSE_TEXT_LIMIT = 140;
  const IMAGE_COMPRESS_MAX_DIM = 1280;
  const IMAGE_COMPRESS_QUALITY = 0.78;
  const GEMINI_HISTORY_LIMIT = 12;

  const pendingPollSelections = new Map();
  const editingPollVotes = new Set();
  const expandedReadReceiptMsgIds = new Set();
  const expandedLongTextMsgIds = new Set();
  const rouletteAnimStartMap = new Map();
  let pendingDraftImages = [];
  let imageViewerState = { images: [], index: 0 };
  let mobileActionState = null;
  const geminiPendingRoomIds = new Set();
  let activeMentionMatch = null;
  let suppressNextBubbleClickUntil = 0;
  let wasMobileKeyboardOpen = false;
  let glassRafId = 0;
  const glassLastSize = { alarm: "", header: "", menu: "", chooser: "" };

  // DOM要素
  const viewportStage = document.querySelector(".viewport-stage");
  const appFrame = document.getElementById("appFrame");
  const appMain = document.getElementById("appMain");
  const roomSidebar = document.getElementById("roomSidebar");
  const roomListEl = document.getElementById("roomList");
  const roomPeekDismiss = document.getElementById("roomPeekDismiss");
  const sidebarRoomPanel = document.getElementById("sidebarRoomPanel");

  const addRoomChooser = document.getElementById("addRoomChooser");
  const chooseCreateRoomBtn = document.getElementById("chooseCreateRoomBtn");
  const chooseJoinRoomBtn = document.getElementById("chooseJoinRoomBtn");
  const openAddRoomBtn = document.getElementById("openAddRoomBtn");
  const closeSidebarRoomPanelBtn = document.getElementById("closeSidebarRoomPanelBtn");
  const closeSidebarRoomPanelXBtn = document.getElementById("closeSidebarRoomPanelXBtn");
  const roomPanelTitle = document.getElementById("roomPanelTitle");
  const roomForm = document.getElementById("roomForm");
  const joinRoomForm = document.getElementById("joinRoomForm");
  const editingRoomIdInput = document.getElementById("editingRoomId");
  const roomCardPreview = document.getElementById("roomCardPreview");
  const previewRoomName = document.getElementById("previewRoomName");
  const previewTalkId = document.getElementById("previewTalkId");
  const roomNameInput = document.getElementById("roomNameInput");
  const roomNameStep = document.getElementById("roomNameStep");
  const roomNameNextBtn = document.getElementById("roomNameNextBtn");
  const roomOptionsStep = document.getElementById("roomOptionsStep");
  const roomStepNameLabel = document.getElementById("roomStepNameLabel");
  const roomStepBackBtn = document.getElementById("roomStepBackBtn");
  const roomBgDetails = document.querySelector(".room-bg-details");
  const roomBgSummary = roomBgDetails ? roomBgDetails.querySelector("summary") : null;
  const roomTalkIdDisplay = document.getElementById("roomTalkIdDisplay");
  const regenRoomIdBtn = document.getElementById("regenRoomIdBtn");
  const copyRoomIdBtn = document.getElementById("copyRoomIdBtn");
  const roomBgFileInput = document.getElementById("roomBgFileInput");
  const bgPresetGrid = document.getElementById("bgPresetGrid");
  const roomSubmitBtn = document.getElementById("roomSubmitBtn");
  const cancelRoomFormBtn = document.getElementById("cancelRoomFormBtn");
  const cancelJoinFormBtn = document.getElementById("cancelJoinFormBtn");
  const joinTalkIdInput = document.getElementById("joinTalkIdInput");
  const joinRoomError = document.getElementById("joinRoomError");

  const topInlineDrawer = document.getElementById("topInlineDrawer");
  const settingsDrawerPanel = document.getElementById("settingsDrawerPanel");
  const profileDrawerPanel = document.getElementById("profileDrawerPanel");
  const themePaletteList = document.getElementById("themePaletteList");
  const settingsUserIdDisplay = document.getElementById("settingsUserIdDisplay");
  const copySettingsUserIdBtn = document.getElementById("copySettingsUserIdBtn");

  const headerAvatarEl = document.getElementById("headerAvatar");
  const headerProfileNameEl = document.getElementById("headerProfileName");
  const openProfileBtn = document.getElementById("openProfileBtn");
  const openSettingsBtn = document.getElementById("openSettingsBtn");
  const closeTopDrawerBtn1 = document.getElementById("closeTopDrawerBtn1");
  const closeTopDrawerBtn2 = document.getElementById("closeTopDrawerBtn2");
  const cancelProfileBtn = document.getElementById("cancelProfileBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  const profilePreviewAvatar = document.getElementById("profilePreviewAvatar");
  const profileImageInput = document.getElementById("profileImageInput");
  const avatarColorPicker = document.getElementById("avatarColorPicker");
  const profileUserIdDisplay = document.getElementById("profileUserIdDisplay");
  const copyProfileUserIdBtn = document.getElementById("copyProfileUserIdBtn");
  const profileNameInput = document.getElementById("profileNameInput");
  const profileBioInput = document.getElementById("profileBioInput");

  const chatPane = document.getElementById("chatPane");
  const mobileFloatBackBtn = document.getElementById("mobileFloatBackBtn");
  const chatDotsBtn = document.getElementById("chatDotsBtn");
  const chatHeader = document.getElementById("chatHeader");
  const mobileHeaderBackBtn = document.getElementById("mobileHeaderBackBtn");
  const chatRoomTrigger = document.getElementById("chatRoomTrigger");
  const chatRoomTitleEl = document.getElementById("chatRoomTitle");
  const chatRoomSubEl = document.getElementById("chatRoomSub");
  const chatRoomIdBtn = document.getElementById("chatRoomIdBtn");
  const openInviteBtn = document.getElementById("openInviteBtn");
  const editCurrentRoomBtn = document.getElementById("editCurrentRoomBtn");
  const mobileOpenSettingsBtn = document.getElementById("mobileOpenSettingsBtn");
  const headerCollapseBtn = document.getElementById("headerCollapseBtn");

  const chatInlineDrawer = document.getElementById("chatInlineDrawer");
  const inviteDrawerPanel = document.getElementById("inviteDrawerPanel");
  const closeChatDrawerBtn1 = document.getElementById("closeChatDrawerBtn1");
  const closeChatDrawerBtn2 = document.getElementById("closeChatDrawerBtn2");
  const inviteForm = document.getElementById("inviteForm");
  const inviteUserIdInput = document.getElementById("inviteUserIdInput");
  const inviteSuggestions = document.getElementById("inviteSuggestions");
  const inviteError = document.getElementById("inviteError");
  const inviteSuccess = document.getElementById("inviteSuccess");
  const inviteMembersLabel = document.getElementById("inviteMembersLabel");
  const inviteMemberList = document.getElementById("inviteMemberList");

  const inlineRoomEditPanel = document.getElementById("inlineRoomEditPanel");
  const inlineRoomNameInput = document.getElementById("inlineRoomNameInput");
  const inlineRoomBgFileInput = document.getElementById("inlineRoomBgFileInput");
  const inlineBgPresetGrid = document.getElementById("inlineBgPresetGrid");

  const chatAlarmSection = document.getElementById("chatAlarmSection");
  const chatAlarmBar = document.getElementById("chatAlarmBar");
  const chatAlarmTimeEl = document.getElementById("chatAlarmTime");
  const chatAlarmTitleEl = document.getElementById("chatAlarmTitle");
  const chatAlarmMoreEl = document.getElementById("chatAlarmMore");
  const chatAlarmExpanded = document.getElementById("chatAlarmExpanded");
  const alarmListEl = document.getElementById("alarmList");

  const chatMessagesEl = document.getElementById("chatMessages");
  const mobileMsgActionMenu = document.getElementById("mobileMsgActionMenu");
  const mobileActionLikeBtn = document.getElementById("mobileActionLikeBtn");
  const mobileActionLikeLabel = document.getElementById("mobileActionLikeLabel");
  const mobileActionReplyBtn = document.getElementById("mobileActionReplyBtn");
  const mobileActionAiReplyBtn = document.getElementById("mobileActionAiReplyBtn");
  const mobileActionCopyBtn = document.getElementById("mobileActionCopyBtn");
  const replyBarEl = document.getElementById("replyBar");
  const replyBarSenderEl = document.getElementById("replyBarSender");
  const replyBarTextEl = document.getElementById("replyBarText");
  const cancelReplyBtn = document.getElementById("cancelReplyBtn");
  const imageDraftBar = document.getElementById("imageDraftBar");
  const imageDraftThumbs = document.getElementById("imageDraftThumbs");
  const imageDraftCount = document.getElementById("imageDraftCount");

  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const mentionSuggestionsEl = document.getElementById("mentionSuggestions");
  const chatImageInput = document.getElementById("chatImageInput");
  const openComposerPlusBtn = document.getElementById("openComposerPlusBtn");
  const composerPlusMenu = document.getElementById("composerPlusMenu");
  const menuImageBtn = document.getElementById("menuImageBtn");
  const openPollModalBtn = document.getElementById("openPollModalBtn");
  const openAlarmDrawerBtn = document.getElementById("openAlarmDrawerBtn");
  const openRouletteDrawerBtn = document.getElementById("openRouletteDrawerBtn");
  const openPixelArtDrawerBtn = document.getElementById("openPixelArtDrawerBtn");

  const pollDrawerWrap = document.getElementById("pollDrawerWrap");
  const pollForm = document.getElementById("pollForm");
  const closePollDrawerBtn = document.getElementById("closePollDrawerBtn");
  const pollQuestionInput = document.getElementById("pollQuestionInput");
  const pollOptionsList = document.getElementById("pollOptionsList");
  const addPollOptionBtn = document.getElementById("addPollOptionBtn");
  const pollAllowMultipleInput = document.getElementById("pollAllowMultipleInput");
  const pollFormError = document.getElementById("pollFormError");

  const alarmDrawerWrap = document.getElementById("alarmDrawerWrap");
  const alarmDrawerForm = document.getElementById("alarmDrawerForm");
  const closeAlarmDrawerBtn = document.getElementById("closeAlarmDrawerBtn");
  const alarmDrawerDateTimeInput = document.getElementById("alarmDrawerDateTimeInput");
  const alarmDrawerTodoInput = document.getElementById("alarmDrawerTodoInput");

  const rouletteDrawerWrap = document.getElementById("rouletteDrawerWrap");
  const rouletteForm = document.getElementById("rouletteForm");
  const closeRouletteDrawerBtn = document.getElementById("closeRouletteDrawerBtn");
  const rouletteTitleInput = document.getElementById("rouletteTitleInput");
  const rouletteOptionsList = document.getElementById("rouletteOptionsList");
  const addRouletteOptionBtn = document.getElementById("addRouletteOptionBtn");
  const rouletteFormError = document.getElementById("rouletteFormError");

  const pixelArtDrawerWrap = document.getElementById("pixelArtDrawerWrap");
  const pixelArtForm = document.getElementById("pixelArtForm");
  const closePixelArtDrawerBtn = document.getElementById("closePixelArtDrawerBtn");
  const pixelEditorGrid = document.getElementById("pixelEditorGrid");
  const pixelPalette = document.getElementById("pixelPalette");
  const pixelPenBtn = document.getElementById("pixelPenBtn");
  const pixelEraserBtn = document.getElementById("pixelEraserBtn");
  const pixelClearBtn = document.getElementById("pixelClearBtn");
  const pixelArtCaptionInput = document.getElementById("pixelArtCaptionInput");
  const pixelArtFormError = document.getElementById("pixelArtFormError");

  const imageViewerModal = document.getElementById("imageViewerModal");
  const imageViewerImg = document.getElementById("imageViewerImg");
  const closeImageViewerBtn = document.getElementById("closeImageViewerBtn");
  const imageViewerPrevBtn = document.getElementById("imageViewerPrevBtn");
  const imageViewerNextBtn = document.getElementById("imageViewerNextBtn");
  const imageViewerCounter = document.getElementById("imageViewerCounter");
  const userProfileModal = document.getElementById("userProfileModal");
  const closeUserProfileModalBtn = document.getElementById("closeUserProfileModal");
  const userProfileAvatar = document.getElementById("userProfileAvatar");
  const userProfileName = document.getElementById("userProfileName");
  const userProfileBio = document.getElementById("userProfileBio");
  const userProfileId = document.getElementById("userProfileId");
  const copyUserProfileIdBtn = document.getElementById("copyUserProfileIdBtn");
  const userProfileStatus = document.getElementById("userProfileStatus");

  function isMobileLayoutActive() {
    const mode = state.deviceMode || "auto";
    if (mode === "mobile") return true;
    if (mode === "pc") return false;
    return window.innerWidth <= 768;
  }

  function normalizeMessageText(str) {
    return (str || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  }

  function getCodePoints(str) {
    return Array.from(String(str || ""));
  }

  function getMessageImages(msg) {
    if (!msg) return [];
    if (Array.isArray(msg.images) && msg.images.length > 0) {
      return msg.images.filter(Boolean).slice(0, MAX_CHAT_IMAGES);
    }
    if (msg.image) return [msg.image];
    return [];
  }

  function hasMessageContent(msg) {
    if (!msg || msg.type === "system") return false;
    return (
      Boolean(msg.poll) ||
      Boolean(msg.roulette) ||
      Boolean(msg.pixelArt) ||
      getMessageImages(msg).length > 0 ||
      normalizeMessageText(msg.text).length > 0
    );
  }

  function getCopyableMessageText(msg) {
    if (!msg) return "";
    if (msg.poll && msg.poll.question) return normalizeMessageText(msg.poll.question);
    if (msg.roulette && msg.roulette.title) return normalizeMessageText(msg.roulette.title);
    return normalizeMessageText(msg.text);
  }

  function copyPlainText(text) {
    const value = String(text || "");
    if (!value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => fallbackCopyText(value));
      return;
    }
    fallbackCopyText(value);
  }

  function fallbackCopyText(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch { /* ignore */ }
    document.body.removeChild(ta);
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("read error"));
      reader.readAsDataURL(file);
    });
  }

  async function compressImageFile(file, maxDim = IMAGE_COMPRESS_MAX_DIM, quality = IMAGE_COMPRESS_QUALITY) {
    if (!file) return "";
    if (file.type === "image/svg+xml" || file.type === "image/gif") {
      return readFileAsDataUrl(file);
    }
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const imageEl = new Image();
        imageEl.onload = () => resolve(imageEl);
        imageEl.onerror = () => reject(new Error("image load error"));
        imageEl.src = objectUrl;
      });
      const naturalW = img.naturalWidth || img.width;
      const naturalH = img.naturalHeight || img.height;
      if (!naturalW || !naturalH) return readFileAsDataUrl(file);

      const scale = Math.min(1, maxDim / Math.max(naturalW, naturalH));
      const targetW = Math.max(1, Math.round(naturalW * scale));
      const targetH = Math.max(1, Math.round(naturalH * scale));
      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return readFileAsDataUrl(file);

      const mayHaveAlpha = file.type === "image/png" || file.type === "image/webp";
      let compressed = "";
      if (mayHaveAlpha) {
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const webpUrl = canvas.toDataURL("image/webp", quality);
        if (webpUrl.startsWith("data:image/webp")) compressed = webpUrl;
      }
      if (!compressed) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);
        compressed = canvas.toDataURL("image/jpeg", quality);
      }
      if (scale === 1 && file.size > 0 && file.size < 45 * 1024) {
        const rawUrl = await readFileAsDataUrl(file);
        return rawUrl.length < compressed.length ? rawUrl : compressed;
      }
      return compressed;
    } catch {
      return readFileAsDataUrl(file);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  function createThumbElement() {
    const thumb = document.createElement("span");
    thumb.className = "thumbs-up";
    thumb.setAttribute("aria-hidden", "true");
    return thumb;
  }

  function resolveReaderInfo(entry, room = null) {
    if (!entry) return null;
    if (typeof entry === "object") {
      const name = String(entry.name || entry.id || "").trim();
      if (!name) return null;
      return {
        id: String(entry.id || "").trim(),
        name,
        initial: String(entry.initial || name.charAt(0)).slice(0, 1),
        color: entry.color || AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length],
        image: entry.image || ""
      };
    }
    const key = String(entry).trim();
    if (!key) return null;
    const roomMember = room && Array.isArray(room.members)
      ? room.members.find((member) => member && member.id === key)
      : null;
    if (roomMember) {
      return {
        id: key,
        name: roomMember.name,
        initial: String(roomMember.name || key).slice(0, 1),
        color: roomMember.color || AVATAR_COLORS[0],
        image: roomMember.image || ""
      };
    }
    if (SAMPLE_READERS[key]) return SAMPLE_READERS[key];
    if (SAMPLE_USERS[key]) {
      const u = SAMPLE_USERS[key];
      return { name: u.name, initial: u.name.charAt(0), color: u.color };
    }
    if (room && Array.isArray(room.members) && room.members.length > 0) {
      return { id: key, name: "退出済みのメンバー", initial: "", color: "#c4c9d1", image: "", left: true };
    }
    return {
      id: key,
      name: key,
      initial: key.charAt(0),
      color: AVATAR_COLORS[key.charCodeAt(0) % AVATAR_COLORS.length]
    };
  }

  function applyReaderAvatar(dot, reader) {
    if (reader.left) {
      dot.classList.add("is-left");
      dot.style.backgroundImage = "none";
      dot.style.backgroundColor = reader.color;
      dot.textContent = "";
      return;
    }
    renderAvatarElement(dot, {
      name: reader.initial || reader.name,
      color: reader.color,
      image: reader.image ? String(reader.image).replace(/["\\\r\n]/g, "") : ""
    });
  }

  const readerProfileData = new WeakMap();
  function makeReaderAvatarClickable(dot, reader) {
    if (!reader || !reader.id) return;
    readerProfileData.set(dot, reader);
    dot.classList.add("is-profile-trigger");
    dot.dataset.publicUserId = reader.id;
    dot.setAttribute("role", "button");
    dot.tabIndex = 0;
    dot.setAttribute("aria-haspopup", "dialog");
    dot.setAttribute("aria-label", reader.left ? "退出したメンバーのプロフィールを表示" : `${reader.name}のプロフィールを表示`);
  }

  function resolveMessageSenderProfile(msg, senderName, room) {
    const fallbackName = String(senderName || msg.senderName || msg.sender || "ユーザー").trim() || "ユーザー";
    if (room && Array.isArray(room.members) && msg && msg.senderId) {
      const member = room.members.find((m) => m && m.id === msg.senderId);
      if (member) {
        return {
          name: member.name || fallbackName,
          bio: member.bio || "",
          id: member.id,
          color: member.color || msg.senderColor || AVATAR_COLORS[0],
          image: member.image || msg.senderAvatar || ""
        };
      }
    }
    if (msg && msg.senderId && SAMPLE_USERS[msg.senderId]) {
      const u = SAMPLE_USERS[msg.senderId];
      return {
        name: fallbackName,
        id: msg.senderId,
        bio: "",
        color: msg.senderColor || u.color,
        image: msg.senderAvatar || u.image || ""
      };
    }
    const sampleByName =
      Object.values(SAMPLE_USERS).find((u) => u.name === fallbackName) ||
      Object.values(SAMPLE_READERS).find((u) => u.name === fallbackName);
    if (sampleByName) {
      return {
        name: fallbackName,
        id: msg?.senderId || "",
        bio: "",
        color: msg.senderColor || sampleByName.color,
        image: msg.senderAvatar || sampleByName.image || ""
      };
    }
    const hash = Array.from(fallbackName).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    return {
      name: fallbackName,
      id: msg?.senderId || "",
      bio: "",
      color: (msg && msg.senderColor) || AVATAR_COLORS[hash % AVATAR_COLORS.length],
      image: (msg && msg.senderAvatar) || ""
    };
  }

  function closeMobileActionMenu() {
    if (mobileActionState && mobileActionState.row) {
      mobileActionState.row.classList.remove("is-longpress-target");
    }
    mobileActionState = null;
    if (mobileMsgActionMenu) {
      mobileMsgActionMenu.classList.remove("is-refracting-menu");
      mobileMsgActionMenu.hidden = true;
    }
  }

  function openMobileActionMenu(roomId, msg, bubble, row) {
    if (!mobileMsgActionMenu || !chatPane) return;
    closeMobileActionMenu();

    const likeStats = getLikeStats(msg);
    const copyText = getCopyableMessageText(msg);
    mobileActionState = { roomId, msg, row };
    row.classList.add("is-longpress-target");
    mobileActionLikeBtn.classList.toggle("is-liked", likeStats.likedByMe);
    mobileActionLikeLabel.textContent = likeStats.likedByMe ? "いいね済み" : "いいね";
    if (mobileActionCopyBtn) mobileActionCopyBtn.hidden = !copyText;
    mobileMsgActionMenu.hidden = false;

    const paneRect = chatPane.getBoundingClientRect();
    const bubbleRect = bubble.getBoundingClientRect();
    const menuWidth = mobileMsgActionMenu.offsetWidth || 260;
    const menuHeight = mobileMsgActionMenu.offsetHeight || 48;

    const rawLeft = bubbleRect.left - paneRect.left + (bubbleRect.width - menuWidth) / 2;
    const clampedLeft = Math.max(10, Math.min(rawLeft, Math.max(10, paneRect.width - menuWidth - 10)));

    let top = bubbleRect.top - paneRect.top - menuHeight - 8;
    if (top < 54) {
      top = Math.min(paneRect.height - menuHeight - 66, bubbleRect.bottom - paneRect.top + 8);
    }

    mobileMsgActionMenu.style.left = `${Math.round(clampedLeft)}px`;
    mobileMsgActionMenu.style.top = `${Math.round(Math.max(10, top))}px`;
    scheduleLiquidGlassUpdate();
  }

  function attachMobileLongPress(bubble, row, roomId, msg) {
    let pressTimer = null;
    let startX = 0;
    let startY = 0;

    const clearTimer = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
    };

    bubble.addEventListener("pointerdown", (e) => {
      if (!isMobileLayoutActive()) return;
      if (e.button && e.button !== 0) return;
      if (e.target.closest("button, input, label, select, textarea")) return;

      clearTimer();
      startX = e.clientX;
      startY = e.clientY;
      pressTimer = setTimeout(() => {
        pressTimer = null;
        suppressNextBubbleClickUntil = Date.now() + 450;
        openMobileActionMenu(roomId, msg, bubble, row);
      }, 420);
    });

    bubble.addEventListener("pointermove", (e) => {
      if (!pressTimer) return;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 8) clearTimer();
    });

    bubble.addEventListener("pointerup", clearTimer);
    bubble.addEventListener("pointercancel", clearTimer);
    bubble.addEventListener("contextmenu", (e) => {
      if (isMobileLayoutActive()) e.preventDefault();
    });
    bubble.addEventListener("click", (e) => {
      if (Date.now() < suppressNextBubbleClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  const roomRingColorCache = new Map();

  function hslToRgb(h, s, l) {
    const sn = s / 100;
    const ln = l / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  }

  function formatDarkenedRingFromRgb(r, g, b) {
    const [h, s, l] = rgbToHsl(r, g, b);
    const darkL = Math.max(12, Math.min(26, l * 0.44));
    const richS = s < 8 ? s : Math.min(90, Math.max(s, 42));
    return `hsl(${Math.round(h)}, ${Math.round(richS)}%, ${Math.round(darkL)}%)`;
  }

  function extractColorStopsFromCss(cssValue) {
    const stops = [];
    let match;
    const hslRegex = /hsla?\(\s*([0-9.]+)\s*,\s*([0-9.]+)%\s*,\s*([0-9.]+)%/gi;
    while ((match = hslRegex.exec(cssValue)) !== null) {
      stops.push(hslToRgb(Number(match[1]) % 360, Number(match[2]), Number(match[3])));
    }
    const rgbRegex = /rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)/gi;
    while ((match = rgbRegex.exec(cssValue)) !== null) {
      stops.push([Number(match[1]), Number(match[2]), Number(match[3])]);
    }
    const hexRegex = /#([0-9a-fA-F]{3,8})\b/g;
    while ((match = hexRegex.exec(cssValue)) !== null) {
      const hex = match[1];
      if (hex.length === 3 || hex.length === 4) {
        stops.push([parseInt(hex[0] + hex[0], 16), parseInt(hex[1] + hex[1], 16), parseInt(hex[2] + hex[2], 16)]);
      } else if (hex.length >= 6) {
        stops.push([parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)]);
      }
    }
    if (stops.length === 0) return null;
    const avg = stops.reduce((acc, rgb) => [acc[0] + rgb[0], acc[1] + rgb[1], acc[2] + rgb[2]], [0, 0, 0]);
    return formatDarkenedRingFromRgb(avg[0] / stops.length, avg[1] / stops.length, avg[2] / stops.length);
  }

  function applySelectedRingColor(el, bgValue) {
    const targetBg = bgValue || BG_PRESETS[0].value;
    if (roomRingColorCache.has(targetBg)) {
      el.style.setProperty("--selected-ring-color", roomRingColorCache.get(targetBg));
      return;
    }
    const isImage = targetBg.startsWith("data:") || targetBg.startsWith("http") || targetBg.startsWith("blob:") || targetBg.startsWith("/");
    if (!isImage) {
      const darkColor = extractColorStopsFromCss(targetBg) || "#1e293b";
      roomRingColorCache.set(targetBg, darkColor);
      el.style.setProperty("--selected-ring-color", darkColor);
      return;
    }
    el.style.setProperty("--selected-ring-color", "#1e293b");
    const img = new Image();
    if (!targetBg.startsWith("data:") && !targetBg.startsWith("blob:")) img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const size = 16;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;
        let rSum = 0, gSum = 0, bSum = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 128) continue;
          rSum += data[i]; gSum += data[i + 1]; bSum += data[i + 2]; count += 1;
        }
        if (count > 0) {
          const darkColor = formatDarkenedRingFromRgb(rSum / count, gSum / count, bSum / count);
          roomRingColorCache.set(targetBg, darkColor);
          el.style.setProperty("--selected-ring-color", darkColor);
        }
      } catch { /* ignore CORS */ }
    };
    img.src = targetBg;
  }

  function applyRoomBackground(el, bgValue) {
    if (!bgValue) {
      el.style.background = BG_PRESETS[0].value;
      el.style.backgroundImage = "";
      applySelectedRingColor(el, BG_PRESETS[0].value);
      return;
    }
    const isImage = bgValue.startsWith("data:") || bgValue.startsWith("http") || bgValue.startsWith("blob:") || bgValue.startsWith("/");
    if (isImage) {
      el.style.background = "";
      el.style.backgroundImage = `url("${bgValue}")`;
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
    } else {
      el.style.backgroundImage = "";
      el.style.background = bgValue;
    }
    applySelectedRingColor(el, bgValue);
  }

  function applyThemePalette(paletteId) {
    const palette = THEME_PALETTES.find((p) => p.id === paletteId) || THEME_PALETTES[0];
    const t = palette.tokens;
    const root = document.documentElement;
    root.style.setProperty("--bg-page", t.bgPage);
    root.style.setProperty("--bg-surface", t.bgSurface);
    root.style.setProperty("--bg-subtle", t.bgSubtle);
    root.style.setProperty("--bg-hover", t.bgHover);
    root.style.setProperty("--border", t.border);
    root.style.setProperty("--border-strong", t.borderStrong);
    root.style.setProperty("--text-main", t.textMain);
    root.style.setProperty("--text-muted", t.textMuted);
    root.style.setProperty("--text-soft", t.textSoft);
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-hover", t.accentHover);
    root.style.setProperty("--accent-soft", t.accentSoft);
    root.style.setProperty("--accent-soft-strong", t.accentSoftStrong);
    root.style.setProperty("--bubble-other", t.bubbleOther);
    root.style.setProperty("--bubble-me", t.bubbleMe);
    root.style.setProperty("--bubble-me-border", t.bubbleMeBorder);
  }

  function renderThemePaletteList() {
    themePaletteList.innerHTML = "";
    THEME_PALETTES.forEach((palette) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-option" + (state.themePalette === palette.id ? " is-active" : "");
      btn.setAttribute("aria-label", palette.label);
      btn.title = palette.label;

      const swatches = document.createElement("div");
      swatches.className = "palette-swatches";
      palette.swatches.forEach((hex) => {
        const sw = document.createElement("span");
        sw.className = "palette-swatch";
        sw.style.backgroundColor = hex;
        swatches.appendChild(sw);
      });

      btn.appendChild(swatches);
      btn.addEventListener("click", () => {
        state.themePalette = palette.id;
        applyThemePalette(palette.id);
        saveState();
        BACKEND.updateTheme(palette.id).catch((error) => alert(`テーマを保存できませんでした: ${error.message}`));
        renderThemePaletteList();
      });
      themePaletteList.appendChild(btn);
    });
  }

  function setTopDrawer(mode) {
    activeTopDrawer = activeTopDrawer === mode ? null : mode;
    if (!activeTopDrawer) {
      topInlineDrawer.classList.remove("is-open");
      topInlineDrawer.setAttribute("aria-hidden", "true");
      return;
    }
    if (activeTopDrawer === "settings") {
      settingsUserIdDisplay.textContent = CURRENT_USER_ID;
      renderThemePaletteList();
      renderDeviceMode();
      settingsDrawerPanel.hidden = false;
      profileDrawerPanel.hidden = true;
    } else if (activeTopDrawer === "profile") {
      draftProfileImage = state.profile.avatarImage || "";
      draftProfileColor = state.profile.avatarColor || AVATAR_COLORS[0];
      profileUserIdDisplay.textContent = CURRENT_USER_ID;
      profileNameInput.value = state.profile.name;
      profileBioInput.value = state.profile.bio || "";
      renderProfilePreview();
      profileDrawerPanel.hidden = false;
      settingsDrawerPanel.hidden = true;
    }
    topInlineDrawer.classList.add("is-open");
    topInlineDrawer.setAttribute("aria-hidden", "false");
  }

  function appendTextWithLinks(container, text) {
    const urlRegex = /(https?:\/\/[^\s<>"'「」『』（）()]+)/g;
    let lastIndex = 0;
    let match;
    while ((match = urlRegex.exec(text)) !== null) {
      if (match.index > lastIndex) container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      let rawUrl = match[0];
      let trailing = "";
      const trailMatch = rawUrl.match(/[。、.,!?！？]+$/);
      if (trailMatch) { trailing = trailMatch[0]; rawUrl = rawUrl.slice(0, rawUrl.length - trailing.length); }
      if (rawUrl) {
        const link = document.createElement("a");
        link.className = "chat-link";
        link.href = rawUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = rawUrl;
        container.appendChild(link);
      }
      if (trailing) container.appendChild(document.createTextNode(trailing));
      lastIndex = urlRegex.lastIndex;
    }
    if (lastIndex < text.length) container.appendChild(document.createTextNode(text.slice(lastIndex)));
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function appendMessageInlineTokens(container, value, room) {
    const text = String(value || "");
    const tokenRegex = /(https?:\/\/[^\s<>"'「」『』（）()]+|@[\p{L}\p{N}_-]+)/gu;
    let lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      const token = match[0];
      if (/^https?:\/\//i.test(token)) {
        let rawUrl = token;
        let trailing = "";
        const trailMatch = rawUrl.match(/[。、.,!?！？]+$/);
        if (trailMatch) { trailing = trailMatch[0]; rawUrl = rawUrl.slice(0, -trailing.length); }
        const link = document.createElement("a");
        link.className = "chat-link";
        link.href = rawUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = rawUrl;
        container.appendChild(link);
        if (trailing) container.appendChild(document.createTextNode(trailing));
      } else {
        const mention = document.createElement("span");
        mention.className = "message-mention";
        mention.textContent = token;
        const member = (room?.members || []).find((m) => m.name === token.slice(1) || m.id === token.slice(1));
        if (member) mention.title = `${member.name} (${member.id})`;
        container.appendChild(mention);
      }
      lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < text.length) container.appendChild(document.createTextNode(text.slice(lastIndex)));
  }

  function appendFormattedMessageText(container, value, room) {
    const text = String(value || "");
    const formatRegex = /<b>([\s\S]*?)<\/b>|\*\*([\s\S]+?)\*\*/gi;
    let lastIndex = 0;
    let match;
    while ((match = formatRegex.exec(text)) !== null) {
      if (match.index > lastIndex) appendMessageInlineTokens(container, text.slice(lastIndex, match.index), room);
      const strong = document.createElement("strong");
      strong.className = "message-bold";
      appendMessageInlineTokens(strong, match[1] ?? match[2] ?? "", room);
      container.appendChild(strong);
      lastIndex = formatRegex.lastIndex;
    }
    if (lastIndex < text.length) appendMessageInlineTokens(container, text.slice(lastIndex), room);
  }

  function resizeChatInput() {
    if (!chatInput) return;
    chatInput.style.height = "auto";
    const maxHeight = 116;
    const nextHeight = Math.min(chatInput.scrollHeight, maxHeight);
    chatInput.style.height = `${Math.max(36, nextHeight)}px`;
    chatInput.style.overflowY = chatInput.scrollHeight > maxHeight ? "auto" : "hidden";
  }

  function setComposerPlusMenu(open) {
    isComposerPlusMenuOpen = Boolean(open);
    if (composerPlusMenu) {
      composerPlusMenu.classList.toggle("is-open", isComposerPlusMenuOpen);
      composerPlusMenu.setAttribute("aria-hidden", String(!isComposerPlusMenuOpen));
    }
    if (openComposerPlusBtn) {
      openComposerPlusBtn.classList.toggle("is-open", isComposerPlusMenuOpen);
      openComposerPlusBtn.setAttribute("aria-expanded", String(isComposerPlusMenuOpen));
    }
  }

  function getMentionCandidate() {
    const caret = chatInput.selectionStart ?? chatInput.value.length;
    const before = chatInput.value.slice(0, caret);
    const match = before.match(/(^|\s)@([^\s@]*)$/u);
    if (!match) return null;
    const atStart = caret - match[0].length + match[1].length;
    return { query: match[2], start: atStart, end: caret };
  }

  function hideMentionSuggestions() {
    if (mentionSuggestionsEl) mentionSuggestionsEl.hidden = true;
    activeMentionMatch = null;
  }

  function updateMentionSuggestions() {
    if (!mentionSuggestionsEl) return;
    const candidate = getMentionCandidate();
    const room = state.rooms.find((item) => item.id === state.selectedRoomId);
    if (!candidate || !room) { hideMentionSuggestions(); return; }
    const queryText = candidate.query.toLocaleLowerCase();
    const members = (room.members || []).filter((member) => member.id !== CURRENT_USER_ID)
      .filter((member) => !queryText || String(member.name || "").toLocaleLowerCase().includes(queryText) || String(member.id || "").toLocaleLowerCase().includes(queryText))
      .slice(0, 8);
    const showGemini = !queryText || "gemini".startsWith(queryText) || "gemeni".startsWith(queryText) || "ジェミニ".startsWith(queryText);
    if (!members.length && !showGemini) { hideMentionSuggestions(); return; }
    activeMentionMatch = candidate;
    mentionSuggestionsEl.innerHTML = "";
    if (showGemini) {
      const geminiButton = document.createElement("button");
      geminiButton.type = "button";
      geminiButton.className = "mention-suggestion-item mention-suggestion-gemini";
      geminiButton.setAttribute("role", "option");
      const geminiAvatar = document.createElement("span");
      geminiAvatar.className = "mention-suggestion-avatar mention-suggestion-avatar-gemini";
      geminiAvatar.appendChild(createGeminiIconElement());
      const geminiLabel = document.createElement("span");
      geminiLabel.className = "mention-suggestion-label";
      geminiLabel.textContent = "Gemini";
      const geminiNote = document.createElement("small");
      geminiNote.textContent = "AIに質問・作成依頼";
      geminiButton.append(geminiAvatar, geminiLabel, geminiNote);
      geminiButton.addEventListener("mousedown", (event) => event.preventDefault());
      geminiButton.addEventListener("click", () => {
        const current = activeMentionMatch;
        if (!current) return;
        const mentionText = "@Gemini ";
        chatInput.value = chatInput.value.slice(0, current.start) + mentionText + chatInput.value.slice(current.end);
        const cursor = current.start + mentionText.length;
        resizeChatInput();
        chatInput.focus();
        chatInput.setSelectionRange(cursor, cursor);
        hideMentionSuggestions();
      });
      mentionSuggestionsEl.appendChild(geminiButton);
    }
    members.forEach((member) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mention-suggestion-item";
      button.setAttribute("role", "option");
      const avatar = document.createElement("span");
      avatar.className = "mention-suggestion-avatar";
      renderAvatarElement(avatar, { name: member.name, color: member.color, image: member.image });
      const label = document.createElement("span");
      label.className = "mention-suggestion-label";
      label.textContent = member.name || member.id;
      const id = document.createElement("small");
      id.textContent = member.id || "";
      button.append(avatar, label, id);
      button.addEventListener("mousedown", (event) => event.preventDefault());
      button.addEventListener("click", () => {
        const current = activeMentionMatch;
        if (!current) return;
        const mentionText = `@${member.name || member.id} `;
        chatInput.value = chatInput.value.slice(0, current.start) + mentionText + chatInput.value.slice(current.end);
        const cursor = current.start + mentionText.length;
        resizeChatInput();
        chatInput.focus();
        chatInput.setSelectionRange(cursor, cursor);
        hideMentionSuggestions();
      });
      mentionSuggestionsEl.appendChild(button);
    });

    if (showGemini) {
      const hintWrap = document.createElement("div");
      hintWrap.className = "mention-gemini-hints";
      const hintTitle = document.createElement("div");
      hintTitle.className = "mention-gemini-hint-title";
      hintTitle.textContent = "Geminiに頼める例（タップで入力）";
      hintWrap.appendChild(hintTitle);

      const chipRow = document.createElement("div");
      chipRow.className = "mention-gemini-hint-chips";
      const templates = [
        { label: "投票を作って", insert: "@Gemini 〇〇の投票を作って" },
        { label: "ルーレットを作って", insert: "@Gemini 〇〇のルーレットを作って" },
        { label: "アラームを作って", insert: "@Gemini 明日10:00に〇〇のアラームを作って" },
        { label: "ドット絵を描いて", insert: "@Gemini 〇〇のドット絵を描いて" }
      ];
      templates.forEach((tpl) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "mention-hint-chip";
        chip.textContent = tpl.label;
        chip.addEventListener("mousedown", (event) => event.preventDefault());
        chip.addEventListener("click", () => {
          const current = activeMentionMatch;
          if (!current) return;
          chatInput.value = chatInput.value.slice(0, current.start) + tpl.insert + chatInput.value.slice(current.end);
          resizeChatInput();
          chatInput.focus();
          hideMentionSuggestions();
        });
        chipRow.appendChild(chip);
      });
      hintWrap.appendChild(chipRow);
      mentionSuggestionsEl.appendChild(hintWrap);
    }

    mentionSuggestionsEl.hidden = false;
  }

  function parseAlarmFromText(text, now = new Date()) {
    const trimmed = normalizeMessageText(text);
    if (!trimmed) return null;
    const matchTarget = trimmed.replace(/https?:\/\/[^\s<>"'「」『』（）()]+/g, " ");
    let year = now.getFullYear(), month = now.getMonth(), day = now.getDate();
    let hasDate = false, dateToken = "";

    const fullDateMatch = matchTarget.match(/(\d{4})[\/\-年](\d{1,2})[\/\-月](\d{1,2})日?/);
    const mdMatch = matchTarget.match(/(\d{1,2})[\/月](\d{1,2})日?/);
    const relMatch = matchTarget.match(/(今日|明日|明後日)/);

    if (fullDateMatch) {
      const y = parseInt(fullDateMatch[1], 10), m = parseInt(fullDateMatch[2], 10) - 1, d = parseInt(fullDateMatch[3], 10);
      if (m >= 0 && m <= 11 && d >= 1 && d <= 31) { year = y; month = m; day = d; hasDate = true; dateToken = fullDateMatch[0]; }
    } else if (mdMatch) {
      const m = parseInt(mdMatch[1], 10) - 1, d = parseInt(mdMatch[2], 10);
      if (m >= 0 && m <= 11 && d >= 1 && d <= 31) {
        month = m; day = d;
        const candidate = new Date(year, month, day, 23, 59, 59);
        if (candidate.getTime() < now.getTime() - 24 * 60 * 60 * 1000) year += 1;
        hasDate = true; dateToken = mdMatch[0];
      }
    } else if (relMatch) {
      const offset = relMatch[1] === "今日" ? 0 : relMatch[1] === "明日" ? 1 : 2;
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      year = d.getFullYear(); month = d.getMonth(); day = d.getDate();
      hasDate = true; dateToken = relMatch[0];
    }

    let hour = null, minute = 0, hasTime = false, timeToken = "";
    const colonTimeMatch = matchTarget.match(/(?:(午前|午後)\s*)?(\d{1,2}):(\d{2})/);
    const jpTimeMatch = matchTarget.match(/(?:(午前|午後)\s*)?(\d{1,2})時(?:\s*(\d{1,2})分|半)?/);

    if (colonTimeMatch) {
      hour = parseInt(colonTimeMatch[2], 10); minute = parseInt(colonTimeMatch[3], 10);
      if (colonTimeMatch[1] === "午後" && hour < 12) hour += 12;
      if (colonTimeMatch[1] === "午前" && hour === 12) hour = 0;
      hasTime = true; timeToken = colonTimeMatch[0];
    } else if (jpTimeMatch) {
      hour = parseInt(jpTimeMatch[2], 10);
      if (jpTimeMatch[3]) minute = parseInt(jpTimeMatch[3], 10);
      else if (jpTimeMatch[0].includes("半")) minute = 30;
      if (jpTimeMatch[1] === "午後" && hour < 12) hour += 12;
      if (jpTimeMatch[1] === "午前" && hour === 12) hour = 0;
      hasTime = true; timeToken = jpTimeMatch[0];
    }

    if (!hasDate && !hasTime) return null;
    if (hasDate && !hasTime) { hour = 9; minute = 0; }
    if (hour === null || hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;

    const targetDate = new Date(year, month, day, hour, minute, 0, 0);
    if (targetDate.getFullYear() !== year || targetDate.getMonth() !== month || targetDate.getDate() !== day) return null;
    if (!hasDate && hasTime && targetDate.getTime() < now.getTime()) targetDate.setDate(targetDate.getDate() + 1);

    let todo = trimmed;
    if (dateToken) todo = todo.replace(new RegExp(escapeRegExp(dateToken) + "(?:の|に|から|までに)?"), " ");
    if (timeToken) todo = todo.replace(new RegExp(escapeRegExp(timeToken) + "(?:ごろ|頃)?(?:に|から|までに|は|を|で)?"), " ");
    todo = todo
      .replace(/^[\s、。,:：\-〜~]*(に|から|までに|の|は|を|で)?[\s、。,:：\-〜~]*/, "")
      .replace(/[\s、。,:：\-〜~]+$/, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!todo) return null;
    return { targetTimeMs: targetDate.getTime(), title: todo };
  }

  function formatAlarmDateTime(ms) {
    const d = new Date(ms);
    return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function getSortedAlarms(roomId) {
    const list = state.alarmsByRoom[roomId] || [];
    const now = Date.now();
    return [...list].sort((a, b) => {
      const aPast = a.targetTimeMs < now - 60000;
      const bPast = b.targetTimeMs < now - 60000;
      if (aPast !== bPast) return aPast ? 1 : -1;
      return a.targetTimeMs - b.targetTimeMs;
    });
  }

  function renderAlarmSection() {
    const roomId = state.selectedRoomId;
    const alarms = getSortedAlarms(roomId);
    if (alarms.length === 0) {
      chatAlarmSection.hidden = true;
      isAlarmExpanded = false;
      chatAlarmExpanded.classList.remove("is-open");
      chatAlarmExpanded.setAttribute("aria-hidden", "true");
      return;
    }
    const nearest = alarms[0];
    chatAlarmTimeEl.textContent = formatAlarmDateTime(nearest.targetTimeMs);
    chatAlarmTitleEl.textContent = nearest.title;
    chatAlarmMoreEl.textContent = isAlarmExpanded
      ? "閉じる ▴"
      : alarms.length > 1
        ? `他 ${alarms.length - 1}件 ▾`
        : "一覧 ▾";
    chatAlarmBar.setAttribute("aria-expanded", String(isAlarmExpanded));
    chatAlarmSection.hidden = false;
    renderExpandedAlarmList(roomId, alarms);
    chatAlarmExpanded.classList.toggle("is-open", isAlarmExpanded);
    chatAlarmExpanded.setAttribute("aria-hidden", String(!isAlarmExpanded));
    scheduleLiquidGlassUpdate();
  }

  function renderExpandedAlarmList(roomId, alarms) {
    const now = Date.now();
    alarmListEl.innerHTML = "";
    alarms.forEach((alarm, idx) => {
      const isPast = alarm.targetTimeMs < now - 60000;
      const item = document.createElement("div");
      item.className = "alarm-item" + (isPast ? " is-past" : "");
      const body = document.createElement("div");
      body.className = "alarm-item-body";
      const timeSpan = document.createElement("span");
      timeSpan.className = "alarm-item-time";
      timeSpan.textContent = formatAlarmDateTime(alarm.targetTimeMs) + (isPast ? " (経過)" : "");
      body.appendChild(timeSpan);
      if (idx === 0 && !isPast) {
        const nearestText = document.createElement("span");
        nearestText.className = "alarm-nearest-text";
        nearestText.textContent = "直近";
        body.appendChild(nearestText);
      }
      const titleDiv = document.createElement("span");
      titleDiv.className = "alarm-item-title";
      appendTextWithLinks(titleDiv, alarm.title);
      body.appendChild(titleDiv);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "alarm-delete-btn";
      delBtn.textContent = "完了";
      delBtn.addEventListener("click", () => {
        state.alarmsByRoom[roomId] = (state.alarmsByRoom[roomId] || []).filter((a) => a.id !== alarm.id);
        BACKEND.completeAlarm(roomId, alarm.id).catch((error) => alert(`アラームを完了できませんでした: ${error.message}`));
        renderAlarmSection();
      });
      item.append(body, delBtn);
      alarmListEl.appendChild(item);
    });
  }

  function renderAvatarElement(el, { name, color, image }) {
    if (image) {
      el.style.backgroundImage = `url("${image}")`;
      el.style.backgroundColor = "transparent";
      el.textContent = "";
    } else {
      el.style.backgroundImage = "none";
      el.style.backgroundColor = color || AVATAR_COLORS[0];
      el.textContent = (name || "名").trim().slice(0, 1);
    }
  }

  let geminiIconSeq = 0;
  function createGeminiIconElement(extraClass = "") {
    const gradId = `geminiGrad${++geminiIconSeq}`;
    const wrapper = document.createElement("span");
    wrapper.className = `gemini-icon ${extraClass}`.trim();
    wrapper.setAttribute("role", "img");
    wrapper.setAttribute("aria-label", "Gemini");
    wrapper.innerHTML =
      `<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">` +
        `<circle cx="16" cy="16" r="16" fill="#ffffff"/>` +
        `<g transform="translate(16 16) scale(0.7733) translate(-12 -12)">` +
          `<defs><linearGradient id="${gradId}" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">` +
            `<stop offset="0%" stop-color="#4285F4"/><stop offset="50%" stop-color="#9B72CB"/><stop offset="100%" stop-color="#D96570"/>` +
          `</linearGradient></defs>` +
          `<g class="gemini-icon__star">` +
            `<path d="M12 1C12 7.07513 16.9249 12 23 12C16.9249 12 12 16.9249 12 23C12 16.9249 7.07513 12 1 12C7.07513 12 12 7.07513 12 1Z" fill="url(#${gradId})"/>` +
          `</g>` +
        `</g>` +
      `</svg>`;
    return wrapper;
  }

  function closeUserProfileDialog() {
    if (userProfileModal) userProfileModal.hidden = true;
  }

  async function openUserProfileDialog(publicId, fallbackProfile = {}) {
    if (!userProfileModal) return;
    const id = String(publicId || fallbackProfile.id || "").trim();
    userProfileName.textContent = fallbackProfile.name || "ユーザー";
    userProfileBio.textContent = fallbackProfile.bio || "自己紹介はまだありません。";
    userProfileId.textContent = id || "取得できません";
    userProfileStatus.textContent = "プロフィールを読み込んでいます…";
    renderAvatarElement(userProfileAvatar, {
      name: fallbackProfile.name || "ユーザー",
      color: fallbackProfile.color || AVATAR_COLORS[0],
      image: fallbackProfile.image || ""
    });
    userProfileModal.hidden = false;

    if (!id) {
      userProfileStatus.textContent = "このユーザーの公開IDを取得できませんでした。";
      return;
    }
    if (id === CURRENT_USER_ID) {
      userProfileStatus.textContent = "あなたのプロフィールです。";
      userProfileName.textContent = state.profile.name || fallbackProfile.name || "ユーザー";
      userProfileBio.textContent = state.profile.bio || "自己紹介はまだありません。";
      renderAvatarElement(userProfileAvatar, {
        name: state.profile.name,
        color: state.profile.avatarColor,
        image: state.profile.avatarImage
      });
      return;
    }
    try {
      const profile = await BACKEND.getPublicProfileById(id);
      if (!profile) { userProfileStatus.textContent = "公開プロフィールが見つかりませんでした。"; return; }
      userProfileName.textContent = profile.name || fallbackProfile.name || "ユーザー";
      userProfileBio.textContent = profile.bio || "自己紹介はまだありません。";
      userProfileId.textContent = profile.id || id;
      renderAvatarElement(userProfileAvatar, { name: profile.name, color: profile.color, image: profile.image });
      userProfileStatus.textContent = "";
    } catch (error) {
      console.error("公開プロフィール取得:", error);
      userProfileStatus.textContent = "プロフィールを取得できませんでした。通信状態を確認してください。";
    }
  }

  function renderDeviceMode() {
    state.deviceMode = "auto";
    viewportStage.setAttribute("data-device", "auto");
  }

  function makeDisplacementMap(w, h, r, bezel) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    const img = ctx.createImageData(w, h);
    const halfW = w / 2;
    const halfH = h / 2;
    const sdf = (x, y) => {
      const qx = Math.abs(x - halfW) - (halfW - r);
      const qy = Math.abs(y - halfH) - (halfH - r);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    };

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const inset = -sdf(x, y);
        let dx = 0;
        let dy = 0;

        if (inset > 0 && inset < bezel) {
          const nx = sdf(x + 1, y) - sdf(x - 1, y);
          const ny = sdf(x, y + 1) - sdf(x, y - 1);
          const len = Math.hypot(nx, ny) || 1;
          const edge = 1 - inset / bezel;
          const bevel = Math.sin(edge * Math.PI * 0.5) * 0.68;
          dx = (-nx / len) * bevel;
          dy = (-ny / len) * bevel;
        }

        // Very light convex-lens magnification through the center of the pane.
        const ux = (x - halfW) / Math.max(halfW, 1);
        const uy = (y - halfH) / Math.max(halfH, 1);
        const radial = Math.max(0, 1 - (ux * ux + uy * uy) * 0.62);
        const lens = 0.095 * radial * Math.min(1, inset / Math.max(bezel * 1.6, 1));
        dx -= ux * lens;
        dy -= uy * lens;

        const i = (y * w + x) * 4;
        img.data[i] = Math.max(0, Math.min(255, 128 + dx * 127));
        img.data[i + 1] = Math.max(0, Math.min(255, 128 + dy * 127));
        img.data[i + 2] = 128;
        img.data[i + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL("image/png");
  }

  function applyGlassRefractMap(el, mapId, key, radius, bezel, refractClass, shouldEnable) {
    if (!el) return;
    const hasChromiumFilter =
      (navigator.userAgentData?.brands?.some((b) => /Chromium|Google Chrome|Microsoft Edge/i.test(b.brand)) ?? false) ||
      /Chrome\//i.test(navigator.userAgent) || /Edg\//i.test(navigator.userAgent);
    if (!hasChromiumFilter || !shouldEnable) { el.classList.remove(refractClass); return; }
    const w = Math.round(el.offsetWidth || el.getBoundingClientRect().width);
    const h = Math.round(el.offsetHeight || el.getBoundingClientRect().height);
    if (w < 12 || h < 12) { el.classList.remove(refractClass); return; }
    const mapEl = document.getElementById(mapId);
    if (!mapEl) return;
    const shortSide = Math.min(w, h);
    const r = Math.min(radius, Math.floor(shortSide / 2));
    const b = Math.min(bezel, Math.max(6, Math.floor(shortSide * 0.28)), Math.floor(shortSide / 2));
    const sizeKey = `${w}x${h}x${r}x${b}`;
    if (glassLastSize[key] !== sizeKey) {
      glassLastSize[key] = sizeKey;
      mapEl.setAttribute("width", String(w));
      mapEl.setAttribute("height", String(h));
      const displacementMap = makeDisplacementMap(w, h, r, b);
      if (displacementMap) mapEl.setAttribute("href", displacementMap);
    }
    el.classList.add(refractClass);
  }

  function scheduleLiquidGlassUpdate() {
    if (glassRafId) cancelAnimationFrame(glassRafId);
    glassRafId = requestAnimationFrame(() => {
      glassRafId = 0;
      const inMobileChat = isMobileLayoutActive() && Boolean(state.isMobileChatOpen);
      applyGlassRefractMap(chatAlarmSection, "lg-map-alarm", "alarm", 22, 18, "is-refracting-alarm", inMobileChat && !chatAlarmSection.hidden);
      applyGlassRefractMap(chatHeader, "lg-map-header", "header", 40, 20, "is-refracting-header", inMobileChat && Boolean(isMobileBarOpen));
      applyGlassRefractMap(mobileMsgActionMenu, "lg-map-menu", "menu", 24, 16, "is-refracting-menu", Boolean(mobileMsgActionMenu && !mobileMsgActionMenu.hidden));
      applyGlassRefractMap(addRoomChooser, "lg-map-chooser", "chooser", 30, 16, "is-refracting-chooser", Boolean(isAddRoomChooserOpen));
    });
  }

  function syncMobileViewportForKeyboard() {
    const mode = state.deviceMode || "auto";
    const isAutoMobile = mode === "auto" && window.innerWidth <= 768;
    const vv = window.visualViewport;
    if (!isAutoMobile || !vv) {
      viewportStage.style.removeProperty("--app-vv-height");
      viewportStage.style.removeProperty("--app-vv-offset-top");
      appFrame.classList.remove("is-keyboard-open");
      wasMobileKeyboardOpen = false;
      return;
    }
    viewportStage.style.setProperty("--app-vv-height", `${Math.round(vv.height)}px`);
    viewportStage.style.setProperty("--app-vv-offset-top", `${Math.round(vv.offsetTop)}px`);
    const isKeyboardOpen = vv.height < window.innerHeight * 0.85;
    appFrame.classList.toggle("is-keyboard-open", isKeyboardOpen);
    if (isKeyboardOpen && !wasMobileKeyboardOpen && document.activeElement === chatInput) {
      requestAnimationFrame(() => scrollChatToBottom());
    }
    wasMobileKeyboardOpen = isKeyboardOpen;
    scheduleLiquidGlassUpdate();
  }

  function renderHeaderStateClasses() {
    const mobile = isMobileLayoutActive();
    appFrame.classList.toggle("is-mobile-chat", Boolean(state.isMobileChatOpen));
    appFrame.classList.toggle("is-mobile-bar-open", Boolean(isMobileBarOpen));
    appFrame.classList.toggle("is-pc-header-collapsed", !mobile && Boolean(isPcHeaderCollapsed));
    chatDotsBtn.setAttribute("aria-expanded", String(mobile ? isMobileBarOpen : !isPcHeaderCollapsed));
    scheduleLiquidGlassUpdate();
  }

  function renderProfile() {
    renderAvatarElement(headerAvatarEl, {
      name: state.profile.name,
      color: state.profile.avatarColor,
      image: state.profile.avatarImage
    });
    headerProfileNameEl.textContent = state.profile.name || "名前なし";
  }

  function getCommentCount(room) {
    if (Number.isFinite(Number(room.commentCount))) return Number(room.commentCount);
    return (state.messagesByRoom[room.id] || []).length;
  }

  function getOrderedRooms() {
    const pinned = state.rooms.filter((r) => Boolean(r.pinned));
    const unpinned = state.rooms.filter((r) => !r.pinned);
    return [...pinned, ...unpinned];
  }

  async function toggleRoomPin(roomId) {
    const room = state.rooms.find((r) => r.id === roomId);
    if (!room) return;
    room.pinned = !room.pinned;
    renderRoomList();
    try {
      await BACKEND.setRoomPinned(roomId, room.pinned);
    } catch (error) {
      room.pinned = !room.pinned;
      renderRoomList();
      alert(`ピン止めを更新できませんでした: ${error.message}`);
    }
  }

  function renderRoomList() {
    roomListEl.innerHTML = "";
    if (state.rooms.length === 0) {
      const empty = document.createElement("div");
      empty.className = "room-list-empty";
      empty.textContent = "＋からルームを作成するか、トークIDで参加してください。";
      roomListEl.appendChild(empty);
      return;
    }
    getOrderedRooms().forEach((room) => {
      const card = document.createElement("div");
      card.className =
        "room-card" +
        (room.id === state.selectedRoomId ? " is-selected" : "") +
        (room.pinned ? " is-pinned" : "");
      applyRoomBackground(card, room.bgImage);
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      const commentCount = getCommentCount(room);
      const showMembers = Number(room.memberCount) > 0;

      card.innerHTML = `
        <div class="room-card-overlay"></div>
        <div class="room-card-content">
          <div class="room-card-top">
            <div class="room-card-name"></div>
            <div class="room-card-actions">
              <button type="button" class="pin-btn ${room.pinned ? "is-pinned" : ""}" title="${room.pinned ? "ピン止め解除" : "上部にピン止め"}" aria-label="${room.pinned ? "ピン止め解除" : "上部にピン止め"}" aria-pressed="${Boolean(room.pinned)}">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 17v5"></path>
                  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path>
                </svg>
              </button>
              <button type="button" class="room-card-edit" title="背景や名前を変更" aria-label="ルームを編集">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="room-card-stats">
            <span class="stat-item" title="コメント数">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <span>${commentCount}</span>
            </span>
            ${showMembers ? `<span class="stat-item" title="入っている人数"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg><span>${room.memberCount}</span></span>` : ""}
          </div>
        </div>
      `;
      card.querySelector(".room-card-name").textContent = room.name;
      card.addEventListener("click", (e) => {
        if (e.target.closest(".room-card-edit") || e.target.closest(".pin-btn")) return;
        selectRoom(room.id);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectRoom(room.id); }
      });
      card.querySelector(".pin-btn").addEventListener("click", (e) => { e.stopPropagation(); toggleRoomPin(room.id); });
      card.querySelector(".room-card-edit").addEventListener("click", (e) => { e.stopPropagation(); openSidebarRoomPanel("edit", room.id); });
      roomListEl.appendChild(card);
    });
  }

  // ==========================================================================
  // ルーレット描画・作成（項目追加で自動配色・1回確定結果のアニメーション再現）
  // ==========================================================================
  function getRouletteColors(count) {
    const baseHue = 212;
    return Array.from({ length: count }, (_, i) => {
      const hue = Math.round((baseHue + (i * 360) / count) % 360);
      const lightness = i % 2 === 0 ? 50 : 44;
      return `hsl(${hue}, 66%, ${lightness}%)`;
    });
  }

  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function describeWheelSlice(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
    return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
  }

  function renderRouletteInsideBubble(bubble, msg) {
    const data = msg.roulette;
    const items = Array.isArray(data?.items) ? data.items : [];
    if (items.length < 2) return;

    const colors = getRouletteColors(items.length);
    const winnerIndex = Math.max(0, Math.min(Number(data.winnerIndex) || 0, items.length - 1));
    const finalAngle = Number(data.finalAngle) || 1800;
    const durationMs = Number(data.durationMs) || 4200;

    if (data.title) {
      const titleEl = document.createElement("div");
      titleEl.className = "roulette-title";
      titleEl.textContent = data.title;
      bubble.appendChild(titleEl);
    }

    const stage = document.createElement("div");
    stage.className = "roulette-stage";
    const pointer = document.createElement("div");
    pointer.className = "roulette-pointer";
    stage.appendChild(pointer);

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 200 200");
    svg.setAttribute("class", "roulette-wheel");

    const sliceAngle = 360 / items.length;
    items.forEach((label, idx) => {
      const startDeg = idx * sliceAngle;
      const endDeg = (idx + 1) * sliceAngle;
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", describeWheelSlice(100, 100, 94, startDeg, endDeg));
      path.setAttribute("fill", colors[idx]);
      path.setAttribute("stroke", "#ffffff");
      path.setAttribute("stroke-width", "1.6");
      svg.appendChild(path);

      const midAngle = startDeg + sliceAngle / 2;
      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", "100");
      text.setAttribute("y", "46");
      text.setAttribute("fill", "#ffffff");
      text.setAttribute("font-size", items.length <= 4 ? "11" : items.length <= 6 ? "9.5" : "8");
      text.setAttribute("font-weight", "700");
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "central");
      text.setAttribute("transform", `rotate(${midAngle} 100 100)`);
      const shortLimit = items.length <= 4 ? 7 : 5;
      const textStr = String(label);
      text.textContent = textStr.length > shortLimit ? `${textStr.slice(0, shortLimit)}…` : textStr;
      svg.appendChild(text);
    });

    const centerCap = document.createElementNS(svgNS, "circle");
    centerCap.setAttribute("cx", "100");
    centerCap.setAttribute("cy", "100");
    centerCap.setAttribute("r", "12");
    centerCap.setAttribute("fill", "#ffffff");
    centerCap.setAttribute("stroke", "#cbd5e1");
    centerCap.setAttribute("stroke-width", "2");
    svg.appendChild(centerCap);

    stage.appendChild(svg);
    bubble.appendChild(stage);

    const resultBox = document.createElement("div");
    resultBox.className = "roulette-result-box";

    const winnerWrap = document.createElement("div");
    winnerWrap.className = "roulette-result-winner";
    const winnerDot = document.createElement("span");
    winnerDot.className = "roulette-opt-dot";
    winnerDot.style.backgroundColor = colors[winnerIndex];
    const winnerText = document.createElement("span");
    winnerText.textContent = `結果: ${items[winnerIndex]}`;
    winnerWrap.append(winnerDot, winnerText);

    const replayBtn = document.createElement("button");
    replayBtn.type = "button";
    replayBtn.className = "roulette-replay-btn";
    replayBtn.textContent = "動きを再生";
    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      rouletteAnimStartMap.set(msg.id, Date.now());
      const prevScrollTop = chatMessagesEl.scrollTop;
      renderChatPane();
      chatMessagesEl.scrollTop = prevScrollTop;
    });

    resultBox.append(winnerWrap, replayBtn);
    bubble.appendChild(resultBox);

    const legend = document.createElement("div");
    legend.className = "roulette-legend";
    items.forEach((label, idx) => {
      const item = document.createElement("span");
      item.className = "roulette-legend-item";
      const dot = document.createElement("span");
      dot.className = "roulette-opt-dot";
      dot.style.backgroundColor = colors[idx];
      const name = document.createElement("span");
      name.textContent = label;
      item.append(dot, name);
      legend.appendChild(item);
    });
    bubble.appendChild(legend);

    if (!rouletteAnimStartMap.has(msg.id)) {
      rouletteAnimStartMap.set(msg.id, Date.now());
    }
    const startedAt = rouletteAnimStartMap.get(msg.id);
    const elapsed = Date.now() - startedAt;

    if (elapsed < durationMs) {
      svg.style.setProperty("--roulette-end", `${finalAngle}deg`);
      svg.style.animation = `soundwich-roulette-spin ${durationMs}ms cubic-bezier(0.12, 0.86, 0.14, 1) -${elapsed}ms forwards`;
      setTimeout(() => { resultBox.classList.add("is-visible"); }, Math.max(0, durationMs - elapsed));
    } else {
      svg.style.transform = `rotate(${finalAngle}deg)`;
      resultBox.classList.add("is-visible");
    }
  }

  let draftRouletteOptions = ["", ""];

  function renderRouletteOptionsEditor() {
    rouletteOptionsList.innerHTML = "";
    const colors = getRouletteColors(draftRouletteOptions.length);
    draftRouletteOptions.forEach((val, idx) => {
      const row = document.createElement("div");
      row.className = "poll-option-edit-row";

      const dot = document.createElement("span");
      dot.className = "roulette-opt-dot";
      dot.style.backgroundColor = colors[idx];
      row.appendChild(dot);

      const input = document.createElement("input");
      input.type = "text";
      input.className = "field-input";
      input.maxLength = 24;
      input.placeholder = `項目 ${idx + 1}`;
      input.value = val;
      input.addEventListener("input", () => { draftRouletteOptions[idx] = input.value; });
      row.appendChild(input);

      if (draftRouletteOptions.length > 2) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "poll-remove-opt-btn";
        removeBtn.setAttribute("aria-label", "項目を削除");
        removeBtn.innerHTML = "&times;";
        removeBtn.addEventListener("click", () => {
          draftRouletteOptions.splice(idx, 1);
          renderRouletteOptionsEditor();
        });
        row.appendChild(removeBtn);
      }
      rouletteOptionsList.appendChild(row);
    });
    addRouletteOptionBtn.hidden = draftRouletteOptions.length >= 10;
  }

  async function sendRouletteMessage({ title, items }) {
    const roomId = state.selectedRoomId;
    if (!roomId) { alert("先にトークルームを作成するか、トークIDで参加してください。"); return; }
    if (!state.messagesByRoom[roomId]) state.messagesByRoom[roomId] = [];

    const winnerIndex = Math.floor(Math.random() * items.length);
    const sliceAngle = 360 / items.length;
    const jitter = (Math.random() - 0.5) * sliceAngle * 0.64;
    const targetCenter = (winnerIndex + 0.5) * sliceAngle + jitter;
    const rMod = (360 - (targetCenter % 360) + 360) % 360;
    const spins = 5 + Math.floor(Math.random() * 3);
    const finalAngle = spins * 360 + rMod;

    const rouletteMsg = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      roomId,
      type: "roulette",
      senderId: CURRENT_USER_ID,
      senderName: state.profile.name,
      isMe: true,
      text: "",
      createdAt: formatNowTime(),
      likes: [],
      replyTo: replyTarget ? { ...replyTarget } : null,
      readBy: [],
      createdAtMs: Date.now(),
      senderColor: state.profile.avatarColor,
      senderAvatar: state.profile.avatarImage || "",
      roulette: { title, items, winnerIndex, finalAngle, durationMs: 4200 }
    };
    state.messagesByRoom[roomId].push(rouletteMsg);
    clearReplyTarget();
    renderChatPane();
    scrollChatToBottom();
    BACKEND.saveMessage(roomId, rouletteMsg).catch((error) => {
      state.messagesByRoom[roomId] = state.messagesByRoom[roomId].filter((m) => m.id !== rouletteMsg.id);
      renderChatPane();
      alert(`ルーレットを送信できませんでした: ${error.message}`);
    });
  }

  // ==========================================================================
  // 8×8・8色ドット絵機能（なぞり描き・全消去・64配列保存・拡大表示）
  // ==========================================================================
  let draftPixels = new Array(64).fill(-1);
  let activePixelColor = 0;
  let lastPixelColor = 0;
  let isPixelPainting = false;

  function createPixelArtDataUrl(pixels, size = 512, fillBackdrop = "") {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    if (fillBackdrop) {
      ctx.fillStyle = fillBackdrop;
      ctx.fillRect(0, 0, size, size);
    }
    const cell = size / 8;
    for (let i = 0; i < 64; i++) {
      const colorIdx = pixels[i];
      if (colorIdx >= 0 && colorIdx < PIXEL_ART_PALETTE.length) {
        ctx.fillStyle = PIXEL_ART_PALETTE[colorIdx];
        ctx.fillRect((i % 8) * cell, Math.floor(i / 8) * cell, cell, cell);
      }
    }
    return canvas.toDataURL("image/png");
  }

  function renderPixelArtInsideBubble(bubble, msg) {
    const art = msg.pixelArt;
    const pixels = Array.isArray(art?.pixels) ? art.pixels : [];
    if (pixels.length !== 64) return;

    if (art.title) {
      const titleEl = document.createElement("div");
      titleEl.className = "pixel-art-title";
      titleEl.textContent = art.title;
      bubble.appendChild(titleEl);
    }

    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    canvas.className = "pixel-art-canvas";
    canvas.title = "タップして拡大";
    const ctx = canvas.getContext("2d");
    if (ctx) {
      for (let i = 0; i < 64; i++) {
        const colorIdx = pixels[i];
        if (colorIdx >= 0 && colorIdx < PIXEL_ART_PALETTE.length) {
          ctx.fillStyle = PIXEL_ART_PALETTE[colorIdx];
          ctx.fillRect((i % 8) * 32, Math.floor(i / 8) * 32, 32, 32);
        }
      }
    }

    canvas.addEventListener("click", () => {
      const enlargedUrl = createPixelArtDataUrl(pixels, 512, "#f8fafc");
      if (enlargedUrl) openImageViewer([enlargedUrl], 0);
    });
    bubble.appendChild(canvas);
  }

  function paintPixelCell(idx) {
    if (idx < 0 || idx >= 64) return;
    draftPixels[idx] = activePixelColor;
    const cell = pixelEditorGrid.querySelector(`[data-pixel-idx="${idx}"]`);
    if (cell) cell.style.backgroundColor = activePixelColor >= 0 ? PIXEL_ART_PALETTE[activePixelColor] : "transparent";
  }

  function updatePixelToolButtons() {
    pixelPalette.querySelectorAll(".pixel-color-btn").forEach((btn, idx) => {
      btn.classList.toggle("is-active", activePixelColor === idx);
    });
    const penActive = activePixelColor >= 0;
    const eraserActive = activePixelColor === -1;
    if (pixelPenBtn) {
      pixelPenBtn.classList.toggle("is-active", penActive);
      pixelPenBtn.setAttribute("aria-pressed", String(penActive));
    }
    if (pixelEraserBtn) {
      pixelEraserBtn.classList.toggle("is-active", eraserActive);
      pixelEraserBtn.setAttribute("aria-pressed", String(eraserActive));
    }
  }

  function resetPixelGridVisuals() {
    draftPixels = new Array(64).fill(-1);
    pixelEditorGrid.querySelectorAll(".pixel-editor-cell").forEach((cell) => {
      cell.style.backgroundColor = "transparent";
    });
  }

  function initPixelArtEditor() {
    if (!pixelEditorGrid || !pixelPalette) return;
    pixelEditorGrid.innerHTML = "";
    for (let i = 0; i < 64; i++) {
      const cell = document.createElement("div");
      cell.className = "pixel-editor-cell";
      cell.dataset.pixelIdx = String(i);
      pixelEditorGrid.appendChild(cell);
    }

    pixelPalette.innerHTML = "";
    PIXEL_ART_PALETTE.forEach((hex, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pixel-color-btn" + (activePixelColor === idx ? " is-active" : "");
      btn.style.backgroundColor = hex;
      btn.setAttribute("aria-label", `色 ${idx + 1}`);
      btn.addEventListener("click", () => {
        lastPixelColor = idx;
        activePixelColor = idx;
        updatePixelToolButtons();
      });
      pixelPalette.appendChild(btn);
    });
    updatePixelToolButtons();

    pixelEditorGrid.addEventListener("pointerdown", (e) => {
      const cell = e.target.closest(".pixel-editor-cell");
      if (!cell) return;
      e.preventDefault();
      isPixelPainting = true;
      paintPixelCell(Number(cell.dataset.pixelIdx));
    });

    pixelEditorGrid.addEventListener("pointermove", (e) => {
      if (!isPixelPainting) return;
      e.preventDefault();
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const cell = target?.closest?.(".pixel-editor-cell");
      if (cell) paintPixelCell(Number(cell.dataset.pixelIdx));
    });

    window.addEventListener("pointerup", () => { isPixelPainting = false; });
    window.addEventListener("pointercancel", () => { isPixelPainting = false; });
  }

  async function sendPixelArtMessage({ caption }) {
    const roomId = state.selectedRoomId;
    if (!roomId) { alert("先にトークルームを作成するか、トークIDで参加してください。"); return; }
    if (!state.messagesByRoom[roomId]) state.messagesByRoom[roomId] = [];

    const trimmed = normalizeMessageText(caption);
    const msg = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      roomId,
      type: "pixelArt",
      senderId: CURRENT_USER_ID,
      senderName: state.profile.name,
      isMe: true,
      text: trimmed,
      createdAt: formatNowTime(),
      likes: [],
      replyTo: replyTarget ? { ...replyTarget } : null,
      readBy: [],
      createdAtMs: Date.now(),
      senderColor: state.profile.avatarColor,
      senderAvatar: state.profile.avatarImage || "",
      pixelArt: { title: "", pixels: [...draftPixels] }
    };
    state.messagesByRoom[roomId].push(msg);
    clearReplyTarget();
    renderChatPane();
    scrollChatToBottom();
    BACKEND.saveMessage(roomId, msg).catch((error) => {
      state.messagesByRoom[roomId] = state.messagesByRoom[roomId].filter((m) => m.id !== msg.id);
      renderChatPane();
      alert(`ドット絵を送信できませんでした: ${error.message}`);
    });
  }

  // ==========================================================================
  // メインチャット描画
  // ==========================================================================
  function renderChatPane() {
    const room = state.rooms.find((r) => r.id === state.selectedRoomId) || state.rooms[0];
    if (!room) {
      state.selectedRoomId = "";
      chatRoomTitleEl.textContent = "ルーム未選択";
      chatRoomSubEl.textContent = "";
      chatRoomIdBtn.hidden = true;
      chatMessagesEl.innerHTML = "";
      const empty = document.createElement("div");
      empty.className = "chat-empty-state";
      empty.textContent = "左下の＋からトークルームを作成するか、招待されたトークIDで参加してください。";
      chatMessagesEl.appendChild(empty);
      chatAlarmSection.hidden = true;
      appMain.classList.remove("is-chat-open");
      renderHeaderStateClasses();
      return;
    }
    chatRoomIdBtn.hidden = false;
    state.selectedRoomId = room.id;
    appMain.classList.toggle("is-chat-open", Boolean(state.isMobileChatOpen));
    renderHeaderStateClasses();

    chatRoomTitleEl.textContent = room.name;
    chatRoomIdBtn.textContent = `ID: ${room.talkId || room.id}`;
    chatRoomSubEl.textContent = Number(room.memberCount) > 0 ? `${room.memberCount}人` : "";

    renderAlarmSection();
    closeMobileActionMenu();

    const messages = state.messagesByRoom[room.id] || [];
    chatMessagesEl.innerHTML = "";

    messages.forEach((msg) => {
      if (msg.type === "system") {
        if (!normalizeMessageText(msg.text)) return;
        const sysRow = document.createElement("div");
        sysRow.className = "message-row is-system";
        sysRow.dataset.msgId = msg.id;
        const badge = document.createElement("div");
        badge.className = "system-message";
        badge.textContent = msg.text;
        sysRow.appendChild(badge);
        chatMessagesEl.appendChild(sysRow);
        return;
      }

      if (!hasMessageContent(msg)) return;

      const isAssistant = msg.senderType === "assistant" || msg.type === "assistant";
      const isMe = !isAssistant && (msg.senderId ? msg.senderId === CURRENT_USER_ID : Boolean(msg.isMe));
      const canManageMessage = !isAssistant && Boolean(msg.senderUid && msg.senderUid === window.SoundwichAuth.uid);
      const originalSenderName = msg.senderName || msg.sender || "ユーザー";
      const senderProfile = resolveMessageSenderProfile(msg, originalSenderName, room);
      const senderName = senderProfile.name || originalSenderName;
      const msgTime = msg.createdAt || msg.time || "";
      const msgImages = getMessageImages(msg);
      const msgType =
        msg.type === "poll" || msg.poll
          ? "poll"
          : msg.type === "roulette" || msg.roulette
            ? "roulette"
            : msg.type === "pixelArt" || msg.pixelArt
              ? "pixelArt"
              : msgImages.length > 0
                ? "image"
                : "text";

      const row = document.createElement("div");
      row.className = "message-row " + (isAssistant ? "is-assistant" : isMe ? "is-me" : "is-other");
      row.dataset.msgId = msg.id;

      let bodyTarget = row;
      if (!isMe) {
        const otherLayout = document.createElement("div");
        otherLayout.className = "message-other-layout";

        const senderAvatar = document.createElement(isAssistant ? "span" : "button");
        if (!isAssistant) {
          senderAvatar.type = "button";
          senderAvatar.className = "avatar message-sender-avatar is-profile-trigger";
          senderAvatar.title = `${senderName}のプロフィールを表示`;
          senderAvatar.setAttribute("aria-label", `${senderName}のプロフィールを表示`);
          senderAvatar.setAttribute("aria-haspopup", "dialog");
          senderAvatar.dataset.publicUserId = msg.senderId || "";
          renderAvatarElement(senderAvatar, senderProfile);
        } else {
          senderAvatar.className = "avatar message-sender-avatar assistant-message-avatar";
          senderAvatar.title = "Gemini";
          senderAvatar.setAttribute("aria-label", "Geminiの回答");
          senderAvatar.appendChild(createGeminiIconElement());
        }

        const bodyCol = document.createElement("div");
        bodyCol.className = "message-body-col";
        otherLayout.append(senderAvatar, bodyCol);
        row.appendChild(otherLayout);
        bodyTarget = bodyCol;
      }

      if (isAssistant || (!isMe && room.memberCount > 2)) {
        const senderEl = document.createElement("div");
        senderEl.className = "message-sender";
        senderEl.textContent = senderName;
        bodyTarget.appendChild(senderEl);
      }

      const wrap = document.createElement("div");
      wrap.className = "bubble-wrap";

      const bubble = document.createElement("div");
      bubble.className =
        "bubble" +
        (msgType === "poll" ? " bubble-poll" : "") +
        (msgType === "roulette" ? " bubble-roulette" : "") +
        (msgImages.length > 0 && !normalizeMessageText(msg.text) && !msg.replyTo && msgType === "image"
          ? " bubble-image-only"
          : "");

      if (msg.replyTo) {
        const quote = document.createElement("button");
        quote.type = "button";
        quote.className = "reply-quote";
        quote.title = "元のメッセージへ移動";
        const qSender = document.createElement("span");
        qSender.className = "reply-quote-sender";
        const replyMember = room.members?.find((member) => member.id === msg.replyTo.senderId);
        qSender.textContent = replyMember?.name || msg.replyTo.sender;
        const qText = document.createElement("span");
        qText.className = "reply-quote-text";
        qText.textContent = msg.replyTo.preview;
        quote.append(qSender, qText);
        quote.addEventListener("click", () => focusMessage(msg.replyTo.id));
        bubble.appendChild(quote);
      }

      if (normalizeMessageText(msg.text)) {
        const codePoints = getCodePoints(msg.text);
        const isLongText = codePoints.length >= COLLAPSE_TEXT_LIMIT;
        const isExpanded = expandedLongTextMsgIds.has(msg.id);
        const displayText =
          isLongText && !isExpanded
            ? `${codePoints.slice(0, COLLAPSE_TEXT_LIMIT).join("")}…`
            : msg.text;

        const textNode = document.createElement("div");
        textNode.className = "msg-text-body";
        appendFormattedMessageText(textNode, displayText, room);
        bubble.appendChild(textNode);

        if (isLongText) {
          const expandBtn = document.createElement("button");
          expandBtn.type = "button";
          expandBtn.className = "msg-expand-btn";
          expandBtn.textContent = isExpanded ? "折りたたむ" : "続きを読む";
          expandBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const prevScrollTop = chatMessagesEl.scrollTop;
            if (expandedLongTextMsgIds.has(msg.id)) expandedLongTextMsgIds.delete(msg.id);
            else expandedLongTextMsgIds.add(msg.id);
            renderChatPane();
            chatMessagesEl.scrollTop = prevScrollTop;
          });
          bubble.appendChild(expandBtn);
        }
      }

      if (msgType === "poll" && msg.poll) {
        renderPollInsideBubble(bubble, room.id, msg, isMe || isAssistant);
      } else if (msgType === "roulette" && msg.roulette) {
        renderRouletteInsideBubble(bubble, msg);
      } else if (msgType === "pixelArt" && msg.pixelArt) {
        renderPixelArtInsideBubble(bubble, msg);
      } else {
        if (msgImages.length === 1) {
          const img = document.createElement("img");
          img.className = "chat-image";
          img.src = msgImages[0];
          img.alt = "送信画像";
          img.addEventListener("click", () => openImageViewer(msgImages, 0));
          bubble.appendChild(img);
        } else if (msgImages.length > 1) {
          const grid = document.createElement("div");
          grid.className = "chat-image-grid";
          grid.dataset.count = String(msgImages.length);
          msgImages.forEach((src, idx) => {
            const img = document.createElement("img");
            img.className = "chat-image";
            img.src = src;
            img.alt = `送信画像 ${idx + 1}`;
            img.addEventListener("click", () => openImageViewer(msgImages, idx));
            grid.appendChild(img);
          });
          bubble.appendChild(grid);
        }
      }

      if (msg.alarmInfo) {
        const alarmNote = document.createElement("button");
        alarmNote.type = "button";
        alarmNote.className = "msg-alarm-note";
        alarmNote.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"></circle><polyline points="12 9 12 13 14.5 14.5"></polyline></svg><span></span>`;
        alarmNote.querySelector("span").textContent = `${formatAlarmDateTime(msg.alarmInfo.targetTimeMs)} ${msg.alarmInfo.title}`;
        alarmNote.addEventListener("click", () => { isAlarmExpanded = true; renderAlarmSection(); });
        bubble.appendChild(alarmNote);
      }

      attachMobileLongPress(bubble, row, room.id, msg);
      wrap.appendChild(bubble);
      bodyTarget.appendChild(wrap);

      const metaRow = document.createElement("div");
      metaRow.className = "comment-meta-row";

      const likeStats = getLikeStats(msg);
      const likeBtn = document.createElement("button");
      likeBtn.type = "button";
      likeBtn.className = "yt-like-btn" + (likeStats.likedByMe ? " is-liked" : "");
      likeBtn.title = "いいね";
      likeBtn.setAttribute("aria-label", "いいね");
      likeBtn.setAttribute("aria-pressed", String(likeStats.likedByMe));
      likeBtn.appendChild(createThumbElement());
      if (likeStats.count > 0) {
        const countEl = document.createElement("span");
        countEl.className = "like-count";
        countEl.textContent = String(likeStats.count);
        likeBtn.appendChild(countEl);
      }
      likeBtn.addEventListener("click", () => toggleLike(room.id, msg.id));
      metaRow.appendChild(likeBtn);

      const replyBtn = document.createElement("button");
      replyBtn.type = "button";
      replyBtn.className = "yt-reply-btn";
      replyBtn.title = "返信";
      replyBtn.setAttribute("aria-label", "返信");
      replyBtn.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>`;
      replyBtn.addEventListener("click", () => setReplyTarget(msg));
      metaRow.appendChild(replyBtn);

      const aiReplyBtn = document.createElement("button");
      aiReplyBtn.type = "button";
      aiReplyBtn.className = "yt-ai-reply-btn";
      aiReplyBtn.title = "Geminiで返信する";
      aiReplyBtn.setAttribute("aria-label", "Geminiで返信する");
      aiReplyBtn.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 1C12 7.075 16.925 12 23 12C16.925 12 12 16.925 12 23C12 16.925 7.075 12 1 12C7.075 12 12 7.075 12 1Z"/></svg><span>AI返信</span>`;
      aiReplyBtn.addEventListener("click", () => requestGeminiReplyToMessage(room.id, msg));
      metaRow.appendChild(aiReplyBtn);

      if (canManageMessage) {
        if (normalizeMessageText(msg.text) && msgType !== "poll") {
          const editBtn = document.createElement("button");
          editBtn.type = "button";
          editBtn.className = "message-owner-action";
          editBtn.textContent = "編集";
          editBtn.setAttribute("aria-label", "自分のコメントを編集");
          editBtn.addEventListener("click", () => editOwnMessage(room.id, msg));
          metaRow.appendChild(editBtn);
        }
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "message-owner-action is-danger";
        deleteBtn.textContent = "削除";
        deleteBtn.setAttribute("aria-label", "自分のコメントを削除");
        deleteBtn.addEventListener("click", () => deleteOwnMessage(room.id, msg));
        metaRow.appendChild(deleteBtn);
      }

      const resolvedReaders = (msg.readBy || []).map((reader) => resolveReaderInfo(reader, room)).filter(Boolean);
      if (resolvedReaders.length > 0 || msgTime) {
        const receiptRow = document.createElement("div");
        receiptRow.className = "read-receipts";

        const hasOverflow = resolvedReaders.length > MAX_VISIBLE_READ_AVATARS;
        const visibleReaders = hasOverflow ? resolvedReaders.slice(0, MAX_VISIBLE_READ_AVATARS) : resolvedReaders;

        visibleReaders.forEach((reader) => {
          const dot = document.createElement("span");
          dot.className = "read-avatar";
          applyReaderAvatar(dot, reader);
          makeReaderAvatarClickable(dot, reader);
          dot.title = reader.left ? "ルームを退出したメンバーが既読（クリックでプロフィール）" : `${reader.name} が既読（クリックでプロフィール）`;
          receiptRow.appendChild(dot);
        });

        if (hasOverflow) {
          const extraCount = resolvedReaders.length - MAX_VISIBLE_READ_AVATARS;
          const isOpen = expandedReadReceiptMsgIds.has(msg.id);
          const moreBtn = document.createElement("button");
          moreBtn.type = "button";
          moreBtn.className = "read-more-chip" + (isOpen ? " is-open" : "");
          moreBtn.textContent = `その他 ${extraCount}人`;
          moreBtn.title = `既読 (${resolvedReaders.length}人): ${resolvedReaders.map((r) => r.name).join("、")}`;
          moreBtn.setAttribute("aria-expanded", String(isOpen));
          moreBtn.addEventListener("click", () => {
            const prevScrollTop = chatMessagesEl.scrollTop;
            if (expandedReadReceiptMsgIds.has(msg.id)) expandedReadReceiptMsgIds.delete(msg.id);
            else expandedReadReceiptMsgIds.add(msg.id);
            renderChatPane();
            chatMessagesEl.scrollTop = prevScrollTop;
          });
          receiptRow.appendChild(moreBtn);
        }

        if (msgTime) {
          const timeEl = document.createElement("span");
          timeEl.className = "message-time";
          timeEl.textContent = msg.edited ? `${msgTime} · 編集済み` : msgTime;
          receiptRow.appendChild(timeEl);
        }
        metaRow.appendChild(receiptRow);
      }

      bodyTarget.appendChild(metaRow);

      if (resolvedReaders.length > MAX_VISIBLE_READ_AVATARS && expandedReadReceiptMsgIds.has(msg.id)) {
        const expandedList = document.createElement("div");
        expandedList.className = "read-expanded-list";
        const summaryLabel = document.createElement("span");
        summaryLabel.textContent = `既読 ${resolvedReaders.length}人:`;
        expandedList.appendChild(summaryLabel);
        resolvedReaders.forEach((reader) => {
          const item = document.createElement("span");
          item.className = "read-expanded-item";
          const dot = document.createElement("span");
          dot.className = "read-avatar";
          applyReaderAvatar(dot, reader);
          makeReaderAvatarClickable(dot, reader);
          dot.title = reader.left ? "退出したメンバーのプロフィールを表示" : `${reader.name}のプロフィールを表示`;
          const nameSpan = document.createElement("span");
          nameSpan.textContent = reader.name;
          item.append(dot, nameSpan);
          expandedList.appendChild(item);
        });
        bodyTarget.appendChild(expandedList);
      }

      chatMessagesEl.appendChild(row);
    });

    if (geminiPendingRoomIds.has(room.id)) {
      const pending = document.createElement("div");
      pending.className = "message-row is-assistant gemini-pending-row";
      const layout = document.createElement("div");
      layout.className = "message-other-layout";
      const avatar = document.createElement("span");
      avatar.className = "avatar message-sender-avatar assistant-message-avatar";
      avatar.appendChild(createGeminiIconElement());
      const bubble = document.createElement("div");
      bubble.className = "bubble gemini-pending-bubble";
      bubble.textContent = "Geminiが考えています…";
      layout.append(avatar, bubble);
      pending.appendChild(layout);
      chatMessagesEl.appendChild(pending);
    }
  }

  function getLikeStats(msg) {
    if (Array.isArray(msg.likes)) {
      return { count: msg.likes.length, likedByMe: msg.likes.includes(CURRENT_USER_ID) };
    }
    return { count: Number(msg.likes) || 0, likedByMe: Boolean(msg.likedByMe) };
  }

  function getConfirmedVoters(poll) {
    if (Array.isArray(poll.confirmedVoterIds)) return poll.confirmedVoterIds;
    const set = new Set();
    poll.options.forEach((opt) => (opt.voterIds || []).forEach((id) => set.add(id)));
    return Array.from(set);
  }

  function renderPollInsideBubble(bubble, roomId, msg, isMe) {
    const poll = msg.poll;
    const confirmedVoters = getConfirmedVoters(poll);
    const hasConfirmed = confirmedVoters.includes(CURRENT_USER_ID);
    const isEditing = editingPollVotes.has(msg.id);
    const showResults = Boolean(poll.isClosed) || (hasConfirmed && !isEditing);
    const totalVotes = poll.options.reduce((sum, opt) => sum + (opt.voterIds ? opt.voterIds.length : 0), 0);
    const pendingIds = pendingPollSelections.get(msg.id) || [];

    const metaRow = document.createElement("div");
    metaRow.className = "poll-meta-row";
    const modeLabel = document.createElement("span");
    modeLabel.textContent = poll.isClosed ? "投票 · 締め切り済み" : poll.allowMultiple ? "投票 · 複数選択可" : "投票 · 1つ選択";
    metaRow.appendChild(modeLabel);
    bubble.appendChild(metaRow);

    const qEl = document.createElement("div");
    qEl.className = "poll-question";
    qEl.textContent = poll.question;
    bubble.appendChild(qEl);

    const optsWrap = document.createElement("div");
    optsWrap.className = "poll-options";

    poll.options.forEach((opt) => {
      const voters = Array.isArray(opt.voterIds) ? opt.voterIds : [];
      const votedByMe = showResults ? voters.includes(CURRENT_USER_ID) : pendingIds.includes(opt.id);
      const pct = showResults && totalVotes > 0 ? Math.round((voters.length / totalVotes) * 100) : 0;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "poll-option" + (showResults && votedByMe ? " is-voted" : "") + (!showResults && votedByMe ? " is-pending" : "");
      btn.disabled = Boolean(poll.isClosed) || showResults;
      btn.style.setProperty("--pct", showResults ? `${pct}%` : "0%");

      const bar = document.createElement("span");
      bar.className = "poll-option-bar";
      btn.appendChild(bar);

      const inner = document.createElement("span");
      inner.className = "poll-option-inner";
      const left = document.createElement("span");
      left.className = "poll-option-left";
      const check = document.createElement("span");
      check.className = "poll-check" + (poll.allowMultiple ? " is-multi" : "");
      check.textContent = votedByMe ? "✓" : "";
      const label = document.createElement("span");
      label.className = "poll-option-label";
      label.textContent = opt.label;
      left.append(check, label);
      inner.appendChild(left);

      if (showResults) {
        const stat = document.createElement("span");
        stat.className = "poll-option-stat";
        stat.textContent = `${voters.length}票 (${pct}%)`;
        inner.appendChild(stat);
      }
      btn.appendChild(inner);
      if (!showResults && !poll.isClosed) {
        btn.addEventListener("click", () => selectPendingPollOption(msg.id, opt.id, poll.allowMultiple));
      }
      optsWrap.appendChild(btn);
    });

    bubble.appendChild(optsWrap);

    if (!showResults && !poll.isClosed) {
      const actionRow = document.createElement("div");
      actionRow.className = "poll-action-row";
      const confirmBtn = document.createElement("button");
      confirmBtn.type = "button";
      confirmBtn.className = "poll-confirm-btn";
      confirmBtn.textContent = "決定";
      confirmBtn.disabled = pendingIds.length === 0;
      confirmBtn.addEventListener("click", () => confirmPollVote(roomId, msg.id));
      actionRow.appendChild(confirmBtn);
      bubble.appendChild(actionRow);
    }

    const footer = document.createElement("div");
    footer.className = "poll-footer";
    const totalEl = document.createElement("span");
    totalEl.textContent = showResults ? `計 ${totalVotes}票` : "決定すると結果が表示されます";
    footer.appendChild(totalEl);

    const footerActions = document.createElement("div");
    footerActions.className = "poll-footer-actions";
    if (showResults && !poll.isClosed) {
      const reVoteBtn = document.createElement("button");
      reVoteBtn.type = "button";
      reVoteBtn.className = "poll-close-btn";
      reVoteBtn.textContent = "選び直す";
      reVoteBtn.addEventListener("click", () => startPollRevote(roomId, msg.id));
      footerActions.appendChild(reVoteBtn);
    }
    if (isMe) {
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "poll-close-btn";
      closeBtn.textContent = poll.isClosed ? "投票を再開" : "投票を締め切る";
      closeBtn.addEventListener("click", () => togglePollClosed(roomId, msg.id));
      footerActions.appendChild(closeBtn);
    }
    if (footerActions.childNodes.length > 0) footer.appendChild(footerActions);
    bubble.appendChild(footer);
  }

  function selectPendingPollOption(msgId, optionId, allowMultiple) {
    const current = pendingPollSelections.get(msgId) || [];
    const next = allowMultiple
      ? (current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId])
      : (current.includes(optionId) ? [] : [optionId]);
    pendingPollSelections.set(msgId, next);
    renderChatPane();
  }

  function confirmPollVote(roomId, msgId) {
    const msgs = state.messagesByRoom[roomId] || [];
    const msg = msgs.find((m) => m.id === msgId);
    if (!msg || !msg.poll || msg.poll.isClosed) return;
    const selected = pendingPollSelections.get(msgId) || [];
    if (selected.length === 0) return;

    msg.poll.options.forEach((opt) => {
      opt.voterIds = (opt.voterIds || []).filter((id) => id !== CURRENT_USER_ID);
      if (selected.includes(opt.id)) opt.voterIds.push(CURRENT_USER_ID);
    });
    if (!Array.isArray(msg.poll.confirmedVoterIds)) msg.poll.confirmedVoterIds = getConfirmedVoters(msg.poll);
    if (!msg.poll.confirmedVoterIds.includes(CURRENT_USER_ID)) msg.poll.confirmedVoterIds.push(CURRENT_USER_ID);

    pendingPollSelections.delete(msgId);
    editingPollVotes.delete(msgId);
    renderChatPane();
    BACKEND.confirmPollVote(roomId, msgId, selected).catch((error) => alert(`投票を保存できませんでした: ${error.message}`));
  }

  function startPollRevote(roomId, msgId) {
    const msgs = state.messagesByRoom[roomId] || [];
    const msg = msgs.find((m) => m.id === msgId);
    if (!msg || !msg.poll || msg.poll.isClosed) return;
    const myVotes = msg.poll.options.filter((opt) => (opt.voterIds || []).includes(CURRENT_USER_ID)).map((opt) => opt.id);
    pendingPollSelections.set(msgId, myVotes);
    editingPollVotes.add(msgId);
    renderChatPane();
  }

  function togglePollClosed(roomId, msgId) {
    const msgs = state.messagesByRoom[roomId] || [];
    const msg = msgs.find((m) => m.id === msgId);
    if (!msg || !msg.poll) return;
    msg.poll.isClosed = !msg.poll.isClosed;
    renderChatPane();
    BACKEND.setPollClosed(roomId, msgId, msg.poll.isClosed).catch((error) => alert(`投票状態を保存できませんでした: ${error.message}`));
  }

  function scrollChatToBottom() {
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function renderReplyBar() {
    if (!replyTarget) { replyBarEl.hidden = true; return; }
    const activeRoom = state.rooms.find((room) => room.id === state.selectedRoomId);
    const currentMember = activeRoom?.members?.find((member) => member.id === replyTarget.senderId);
    replyBarSenderEl.textContent = `${currentMember?.name || replyTarget.sender} への返信`;
    replyBarTextEl.textContent = replyTarget.preview;
    replyBarEl.hidden = false;
  }

  function renderImageDraftBar() {
    if (!imageDraftBar || !imageDraftThumbs || !imageDraftCount) return;
    if (pendingDraftImages.length === 0) {
      imageDraftBar.hidden = true;
      imageDraftThumbs.innerHTML = "";
      imageDraftCount.textContent = "";
      return;
    }
    imageDraftThumbs.innerHTML = "";
    pendingDraftImages.forEach((src, idx) => {
      const item = document.createElement("div");
      item.className = "image-draft-item";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `選択画像 ${idx + 1}`;
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "image-draft-remove";
      removeBtn.setAttribute("aria-label", `画像${idx + 1}を削除`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => { pendingDraftImages.splice(idx, 1); renderImageDraftBar(); });
      item.append(img, removeBtn);
      imageDraftThumbs.appendChild(item);
    });
    imageDraftCount.textContent = `${pendingDraftImages.length} / ${MAX_CHAT_IMAGES}枚`;
    imageDraftBar.hidden = false;
  }

  function clearDraftImages() {
    pendingDraftImages = [];
    renderImageDraftBar();
  }

  function buildMessagePreviewText(msg) {
    const imgCount = getMessageImages(msg).length;
    if (msg.poll) return `投票: ${msg.poll.question}`;
    if (msg.roulette) {
      return msg.roulette.title
        ? `ルーレット: ${msg.roulette.title}`
        : `ルーレット (${(msg.roulette.items || []).join(" / ")})`;
    }
    if (msg.pixelArt) return msg.pixelArt.title ? `ドット絵: ${msg.pixelArt.title}` : "8×8 ドット絵";
    if (normalizeMessageText(msg.text)) return msg.text;
    return imgCount > 1 ? `画像 ${imgCount}枚` : "画像";
  }

  function setReplyTarget(msg) {
    if (!hasMessageContent(msg)) return;
    const activeRoom = state.rooms.find((room) => room.id === state.selectedRoomId);
    const senderProfile = resolveMessageSenderProfile(msg, msg.senderName || msg.sender || "ユーザー", activeRoom);
    replyTarget = {
      id: msg.id,
      sender: senderProfile.name || msg.senderName || msg.sender || "ユーザー",
      senderId: msg.senderId || "",
      preview: buildMessagePreviewText(msg)
    };
    renderReplyBar();
    chatInput.focus();
  }

  function clearReplyTarget() {
    replyTarget = null;
    renderReplyBar();
  }

  function focusMessage(msgId) {
    const target = chatMessagesEl.querySelector(`[data-msg-id="${msgId}"]`);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.add("is-highlight");
    setTimeout(() => target.classList.remove("is-highlight"), 1200);
  }

  function selectRoom(roomId) {
    state.selectedRoomId = roomId;
    state.isMobileChatOpen = true;
    isMobileBarOpen = false;
    isAlarmExpanded = false;
    setAddRoomChooser(false);
    setTopDrawer(null);
    setChatDrawer(null);
    setComposerPlusMenu(false);
    setComposerDrawer(null);
    chatHeader.classList.remove("is-revealed");
    clearReplyTarget();
    clearDraftImages();
    saveState();
    renderRoomList();
    renderChatPane();
    scrollChatToBottom();
    BACKEND.markMessagesRead(roomId, state.messagesByRoom[roomId] || []).catch((error) => console.warn("既読保存:", error));
  }

  function returnToRoomList() {
    state.isMobileChatOpen = false;
    isMobileBarOpen = false;
    setTopDrawer(null);
    setChatDrawer(null);
    setComposerPlusMenu(false);
    setComposerDrawer(null);
    clearReplyTarget();
    clearDraftImages();
    saveState();
    renderChatPane();
  }

  function toggleLike(roomId, msgId) {
    const msgs = state.messagesByRoom[roomId] || [];
    const msg = msgs.find((m) => m.id === msgId);
    if (!hasMessageContent(msg)) return;
    if (Array.isArray(msg.likes)) {
      if (msg.likes.includes(CURRENT_USER_ID)) msg.likes = msg.likes.filter((id) => id !== CURRENT_USER_ID);
      else msg.likes.push(CURRENT_USER_ID);
    } else {
      const currentLikes = Number(msg.likes) || 0;
      if (msg.likedByMe) { msg.likedByMe = false; msg.likes = Math.max(0, currentLikes - 1); }
      else { msg.likedByMe = true; msg.likes = currentLikes + 1; }
    }
    renderChatPane();
    BACKEND.toggleLike(roomId, msgId).catch((error) => alert(`いいねを保存できませんでした: ${error.message}`));
  }

  async function editOwnMessage(roomId, msg) {
    const nextText = prompt("コメントを編集", msg.text || "");
    if (nextText === null) return;
    if (!normalizeMessageText(nextText)) { alert("コメント本文を入力してください。"); return; }
    const previous = { text: msg.text, edited: msg.edited, editedAtMs: msg.editedAtMs };
    msg.text = nextText.trim();
    msg.edited = true;
    msg.editedAtMs = Date.now();
    renderChatPane();
    try {
      await BACKEND.updateMessageText(roomId, msg.id, msg.text);
    } catch (error) {
      Object.assign(msg, previous);
      renderChatPane();
      alert(`コメントを編集できませんでした: ${error.message}`);
    }
  }

  async function deleteOwnMessage(roomId, msg) {
    if (!confirm("このコメントを削除しますか？削除すると元に戻せません。")) return;
    const list = state.messagesByRoom[roomId] || [];
    const previousIndex = list.findIndex((item) => item.id === msg.id);
    if (previousIndex < 0) return;
    list.splice(previousIndex, 1);
    renderChatPane();
    try {
      await BACKEND.deleteMessage(roomId, msg.id);
    } catch (error) {
      list.splice(previousIndex, 0, msg);
      renderChatPane();
      alert(`コメントを削除できませんでした: ${error.message}`);
    }
  }

  async function leaveCurrentRoom() {
    const room = state.rooms.find((item) => item.id === state.selectedRoomId);
    if (!room) return;
    if (!confirm(`「${room.name}」から退出しますか？再参加するにはトークIDが必要です。`)) return;
    try {
      await BACKEND.leaveRoom(room.id);
      state.rooms = state.rooms.filter((item) => item.id !== room.id);
      delete state.messagesByRoom[room.id];
      delete state.alarmsByRoom[room.id];
      state.selectedRoomId = state.rooms[0]?.id || "";
      state.isMobileChatOpen = false;
      saveState();
      setChatDrawer(null);
      renderRoomList();
      renderChatPane();
    } catch (error) {
      alert(`ルームから退出できませんでした: ${error.message}`);
    }
  }

  function getGeminiCommand(text) {
    const match = String(text || "").match(/^\s*@(?:gemeni|gemini)\b(?:[\s:：,、-]+([\s\S]*))?\s*$/i);
    if (!match) return null;
    return (match[1] || "このルームの直近の会話を要約してください。").trim();
  }

  function buildGeminiHistory(roomId) {
    return (state.messagesByRoom[roomId] || [])
      .filter((item) => item.type !== "system" && hasMessageContent(item))
      .slice(-GEMINI_HISTORY_LIMIT)
      .map((item) => {
        const name = item.senderName || (item.senderType === "assistant" ? "Gemini" : "ユーザー");
        const body = normalizeMessageText(item.text);
        let extra = "";
        if (item.poll) {
          extra = `[投票: ${item.poll.question} (${(item.poll.options || []).map((o) => o.label).join("/")})]`;
        } else if (item.roulette) {
          const winner = item.roulette.items?.[item.roulette.winnerIndex] || "";
          extra = `[ルーレット${item.roulette.title ? `: ${item.roulette.title}` : ""} (${(item.roulette.items || []).join("/")} → 結果:${winner})]`;
        } else if (item.pixelArt) {
          extra = `[8x8ドット絵${item.pixelArt.title ? `: ${item.pixelArt.title}` : ""}]`;
        }
        return { name, text: [body, extra].filter(Boolean).join(" ") };
      })
      .filter((item) => item.text);
  }

  async function requestGeminiForCurrentRoom(promptText, questionText) {
    const roomId = state.selectedRoomId;
    const room = state.rooms.find((item) => item.id === roomId);
    if (!room) return false;
    const currentReply = replyTarget ? { ...replyTarget } : null;
    const history = buildGeminiHistory(roomId);
    const accepted = confirm(`Geminiに質問します。

このルームの直近最大${GEMINI_HISTORY_LIMIT}件のテキスト会話と、今回の質問がGoogle Geminiへ送信されます。画像そのものは送信しません。

無料枠では、送信内容がGoogleのサービス改善に利用される場合があります。住所・電話番号・パスワードなどの個人情報や、他の人に送信の同意を得ていない内容は含めないでください。

続行しますか？`);
    if (!accepted) return false;
    const posted = await sendMessage({ text: questionText });
    if (!posted) return false;
    geminiPendingRoomIds.add(roomId);
    renderChatPane();
    scrollChatToBottom();
    try {
      await BACKEND.askGemini(roomId, promptText, history, { replyTo: currentReply });
    } catch (error) {
      alert(`Geminiを利用できませんでした: ${error.message}`);
    } finally {
      geminiPendingRoomIds.delete(roomId);
      renderChatPane();
    }
    return true;
  }

  async function requestGeminiReplyToMessage(roomId, msg) {
    const room = state.rooms.find((item) => item.id === roomId);
    if (!room || !hasMessageContent(msg)) return;
    if (geminiPendingRoomIds.has(roomId)) {
      alert("現在Geminiが応答を生成中です。少しお待ちください。");
      return;
    }
    const senderProfile = resolveMessageSenderProfile(msg, msg.senderName || msg.sender || "ユーザー", room);
    const senderName = senderProfile.name || msg.senderName || msg.sender || "ユーザー";
    const preview = buildMessagePreviewText(msg);
    const targetReply = { id: msg.id, sender: senderName, senderId: msg.senderId || "", preview };

    const accepted = confirm(`${senderName}さんのメッセージにGeminiで返信します。

このルームの直近最大${GEMINI_HISTORY_LIMIT}件のテキスト会話と、返信対象のメッセージ内容がGoogle Geminiへ送信されます。画像そのものは送信しません。

続行しますか？`);
    if (!accepted) return;

    const history = buildGeminiHistory(roomId);
    geminiPendingRoomIds.add(roomId);
    renderChatPane();
    scrollChatToBottom();
    try {
      await BACKEND.askGemini(
        roomId,
        `「${senderName}: ${preview}」というメッセージに対して、会話の流れを踏まえて自然で役に立つ返信をしてください。`,
        history,
        { replyTo: targetReply }
      );
    } catch (error) {
      alert(`Geminiで返信できませんでした: ${error.message}`);
    } finally {
      geminiPendingRoomIds.delete(roomId);
      renderChatPane();
      scrollChatToBottom();
    }
  }

  function formatNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  async function sendMessage({ text = "", image = "", images = [] }) {
    const trimmed = normalizeMessageText(text);
    const imageList = (Array.isArray(images) && images.length > 0 ? images : image ? [image] : [])
      .filter(Boolean)
      .slice(0, MAX_CHAT_IMAGES);
    if (!trimmed && imageList.length === 0) return false;

    const roomId = state.selectedRoomId;
    if (!roomId) { alert("先にトークルームを作成するか、トークIDで参加してください。"); return false; }
    if (!state.messagesByRoom[roomId]) state.messagesByRoom[roomId] = [];

    const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const parsedAlarm = imageList.length === 0 && trimmed ? parseAlarmFromText(trimmed) : null;
    let alarmInfo = null;

    if (parsedAlarm) {
      if (!state.alarmsByRoom[roomId]) state.alarmsByRoom[roomId] = [];
      const newAlarm = { id: "alarm_" + Date.now(), targetTimeMs: parsedAlarm.targetTimeMs, title: parsedAlarm.title, messageId: msgId };
      state.alarmsByRoom[roomId].push(newAlarm);
      alarmInfo = { id: newAlarm.id, targetTimeMs: newAlarm.targetTimeMs, title: newAlarm.title };
    }

    const msgType = imageList.length > 0 ? "image" : "text";
    state.messagesByRoom[roomId].push({
      id: msgId,
      roomId,
      type: msgType,
      senderId: CURRENT_USER_ID,
      senderName: state.profile.name,
      isMe: true,
      text: trimmed,
      image: imageList[0] || undefined,
      images: imageList.length > 0 ? imageList : undefined,
      alarmInfo,
      replyTo: replyTarget ? { ...replyTarget } : null,
      createdAt: formatNowTime(),
      likes: [],
      readBy: [],
      createdAtMs: Date.now(),
      senderColor: state.profile.avatarColor,
      senderAvatar: state.profile.avatarImage || ""
    });
    const created = state.messagesByRoom[roomId][state.messagesByRoom[roomId].length - 1];
    clearReplyTarget();
    renderChatPane();
    scrollChatToBottom();
    try {
      const saved = await BACKEND.saveMessage(roomId, created, alarmInfo ? { ...alarmInfo, messageId: msgId } : null);
      Object.assign(created, saved);
      return true;
    } catch (error) {
      state.messagesByRoom[roomId] = state.messagesByRoom[roomId].filter((m) => m.id !== msgId);
      if (alarmInfo) state.alarmsByRoom[roomId] = (state.alarmsByRoom[roomId] || []).filter((a) => a.id !== alarmInfo.id);
      renderChatPane();
      alert(`送信できませんでした: ${error.message}`);
      return false;
    }
  }

  async function sendPollMessage({ question, options, allowMultiple }) {
    const roomId = state.selectedRoomId;
    if (!roomId) { alert("先にトークルームを作成するか、トークIDで参加してください。"); return; }
    if (!state.messagesByRoom[roomId]) state.messagesByRoom[roomId] = [];
    const pollMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      roomId,
      type: "poll",
      senderId: CURRENT_USER_ID,
      senderName: state.profile.name,
      isMe: true,
      createdAt: formatNowTime(),
      likes: [],
      replyTo: replyTarget ? { ...replyTarget } : null,
      readBy: [],
      createdAtMs: Date.now(),
      senderColor: state.profile.avatarColor,
      senderAvatar: state.profile.avatarImage || "",
      poll: {
        question,
        allowMultiple,
        isClosed: false,
        confirmedVoterIds: [],
        options: options.map((label, idx) => ({ id: `opt_${Date.now()}_${idx + 1}`, label, voterIds: [] }))
      }
    };
    state.messagesByRoom[roomId].push(pollMessage);
    clearReplyTarget();
    renderChatPane();
    scrollChatToBottom();
    BACKEND.saveMessage(roomId, pollMessage).catch((error) => {
      state.messagesByRoom[roomId] = state.messagesByRoom[roomId].filter((m) => m.id !== pollMessage.id);
      renderChatPane();
      alert(`投票を送信できませんでした: ${error.message}`);
    });
  }

  function renderImageViewer() {
    const { images, index } = imageViewerState;
    if (!images.length) return;
    imageViewerImg.src = images[index];
    const hasMulti = images.length > 1;
    if (imageViewerPrevBtn) imageViewerPrevBtn.hidden = !hasMulti;
    if (imageViewerNextBtn) imageViewerNextBtn.hidden = !hasMulti;
    if (imageViewerCounter) {
      imageViewerCounter.hidden = !hasMulti;
      imageViewerCounter.textContent = `${index + 1} / ${images.length}`;
    }
  }

  function openImageViewer(srcOrList, startIndex = 0) {
    const list = Array.isArray(srcOrList) ? srcOrList.filter(Boolean) : srcOrList ? [srcOrList] : [];
    if (list.length === 0) return;
    imageViewerState = { images: list, index: Math.max(0, Math.min(startIndex, list.length - 1)) };
    renderImageViewer();
    imageViewerModal.hidden = false;
  }

  if (imageViewerPrevBtn) {
    imageViewerPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const len = imageViewerState.images.length;
      if (len <= 1) return;
      imageViewerState.index = (imageViewerState.index - 1 + len) % len;
      renderImageViewer();
    });
  }
  if (imageViewerNextBtn) {
    imageViewerNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const len = imageViewerState.images.length;
      if (len <= 1) return;
      imageViewerState.index = (imageViewerState.index + 1) % len;
      renderImageViewer();
    });
  }
  closeImageViewerBtn.addEventListener("click", () => { imageViewerModal.hidden = true; });
  imageViewerModal.addEventListener("click", (e) => { if (e.target === imageViewerModal) imageViewerModal.hidden = true; });

  function setChatDrawer(mode) {
    activeChatDrawer = activeChatDrawer === mode ? null : mode;
    if (!activeChatDrawer) {
      chatInlineDrawer.classList.remove("is-open");
      chatInlineDrawer.setAttribute("aria-hidden", "true");
      return;
    }
    if (activeChatDrawer === "invite") {
      inviteUserIdInput.value = "";
      inviteError.hidden = true;
      inviteSuccess.hidden = true;
      renderInviteDrawer();
      inviteDrawerPanel.hidden = false;
      inlineRoomEditPanel.hidden = true;
      chatInlineDrawer.classList.add("is-open");
      chatInlineDrawer.setAttribute("aria-hidden", "false");
      inviteUserIdInput.focus();
    } else if (activeChatDrawer === "room-edit") {
      const room = state.rooms.find((r) => r.id === state.selectedRoomId);
      if (!room) return;
      inlineRoomNameInput.value = room.name;
      draftInlineRoomBg = room.bgImage;
      renderInlineRoomBgPresets();
      inlineRoomEditPanel.hidden = false;
      inviteDrawerPanel.hidden = true;
      chatInlineDrawer.classList.add("is-open");
      chatInlineDrawer.setAttribute("aria-hidden", "false");
      inlineRoomNameInput.focus();
    }
  }

  function getRoomMembers(room) {
    if (Array.isArray(room.members) && room.members.length > 0) return room.members;
    return [{ id: CURRENT_USER_ID, name: state.profile.name, color: state.profile.avatarColor, image: state.profile.avatarImage }];
  }

  function renderInviteDrawer() {
    const room = state.rooms.find((r) => r.id === state.selectedRoomId);
    if (!room) return;
    const members = getRoomMembers(room);
    room.members = members;
    inviteMembersLabel.textContent = `ユーザーIDで招待 · 参加中 (${room.memberCount}人)`;
    inviteMemberList.innerHTML = "";
    members.forEach((m) => {
      const item = document.createElement("div");
      item.className = "member-inline-item";
      const av = document.createElement("span");
      av.className = "avatar avatar-md";
      renderAvatarElement(av, {
        name: m.id === CURRENT_USER_ID ? state.profile.name : m.name,
        color: m.id === CURRENT_USER_ID ? state.profile.avatarColor : m.color,
        image: m.id === CURRENT_USER_ID ? state.profile.avatarImage : m.image || ""
      });
      const nameEl = document.createElement("span");
      nameEl.textContent = m.id === CURRENT_USER_ID ? state.profile.name : m.name;
      const idEl = document.createElement("span");
      idEl.className = "member-inline-id";
      idEl.textContent = m.id;
      item.append(av, nameEl, idEl);
      inviteMemberList.appendChild(item);
    });
    inviteSuggestions.innerHTML = "";
    const hint = document.createElement("p");
    hint.className = "field-hint";
    hint.textContent = "相手のプロフィールに表示されているユーザーIDを入力してください。";
    inviteSuggestions.appendChild(hint);
  }

  inviteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    inviteError.hidden = true;
    inviteSuccess.hidden = true;
    const targetId = inviteUserIdInput.value.trim();
    if (!targetId) return;
    const room = state.rooms.find((r) => r.id === state.selectedRoomId);
    if (!room) return;
    try {
      const target = await BACKEND.inviteUser(room.id, targetId.toLowerCase());
      await BACKEND.saveMessage(room.id, {
        id: `sys_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        type: "system",
        text: `${target.name} (${target.id}) をトークルームに招待しました`,
        createdAt: formatNowTime(),
        createdAtMs: Date.now()
      });
      inviteUserIdInput.value = "";
      inviteSuccess.textContent = `${target.name} を招待しました`;
      inviteSuccess.hidden = false;
    } catch (error) {
      inviteError.textContent = error.message || "招待に失敗しました。";
      inviteError.hidden = false;
    }
  });

  inlineRoomBgFileInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    inlineRoomBgFileInput.value = "";
    if (!file) return;
    draftInlineRoomBg = await compressImageFile(file, 960, 0.78);
    renderInlineRoomBgPresets();
  });

  function renderInlineRoomBgPresets() {
    renderBgPresetsInto(inlineBgPresetGrid, draftInlineRoomBg, (val) => {
      draftInlineRoomBg = val;
      renderInlineRoomBgPresets();
    });
  }

  inlineRoomEditPanel.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = inlineRoomNameInput.value.trim();
    if (!name) return;
    const room = state.rooms.find((r) => r.id === state.selectedRoomId);
    if (!room) return;
    try {
      const updated = await BACKEND.updateRoom(room.id, { name, bgImage: draftInlineRoomBg });
      room.name = name;
      room.bgImage = updated.bgImage || draftInlineRoomBg;
      renderRoomList();
      renderChatPane();
      setChatDrawer(null);
    } catch (error) {
      alert(`ルームを保存できませんでした: ${error.message}`);
    }
  });

  function renderProfilePreview() {
    renderAvatarElement(profilePreviewAvatar, {
      name: profileNameInput.value || state.profile.name,
      color: draftProfileColor,
      image: draftProfileImage
    });
    avatarColorPicker.querySelectorAll(".color-dot").forEach((dot) => {
      dot.classList.toggle("is-active", !draftProfileImage && dot.dataset.color === draftProfileColor);
    });
  }

  function initColorDots() {
    avatarColorPicker.innerHTML = "";
    AVATAR_COLORS.forEach((color) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "color-dot";
      dot.dataset.color = color;
      dot.style.backgroundColor = color;
      dot.addEventListener("click", () => { draftProfileImage = ""; draftProfileColor = color; renderProfilePreview(); });
      avatarColorPicker.appendChild(dot);
    });
  }

  profileNameInput.addEventListener("input", renderProfilePreview);
  profileImageInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    profileImageInput.value = "";
    if (!file) return;
    draftProfileImage = await compressImageFile(file, 512, 0.8);
    renderProfilePreview();
  });

  profileDrawerPanel.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = profileNameInput.value.trim();
    if (!name) return;
    try {
      const updated = await BACKEND.updateProfile({
        name,
        bio: profileBioInput.value.trim(),
        avatarImage: draftProfileImage,
        avatarColor: draftProfileColor
      });
      state.profile.name = updated.name;
      state.profile.bio = updated.bio;
      state.profile.avatarImage = updated.avatarImage;
      state.profile.avatarColor = updated.avatarColor;
      window.SoundwichAuth.profile = updated;
      renderProfile();
      renderRoomList();
      renderChatPane();
      setTopDrawer(null);
    } catch (error) {
      alert(`プロフィールを保存できませんでした: ${error.message}`);
    }
  });

  function setAddRoomChooser(open) {
    isAddRoomChooserOpen = Boolean(open);
    addRoomChooser.classList.toggle("is-open", isAddRoomChooserOpen);
    addRoomChooser.setAttribute("aria-hidden", String(!isAddRoomChooserOpen));
    openAddRoomBtn.classList.toggle("is-open", isAddRoomChooserOpen);
    openAddRoomBtn.setAttribute("aria-expanded", String(isAddRoomChooserOpen));
    scheduleLiquidGlassUpdate();
  }

  function generateTalkId() {
    const chars = "abcdefghjkmnpqrstuvwxyz23456789";
    let code = "";
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    const candidate = `sw-${code}`;
    const exists = state.rooms.some((r) => r.talkId === candidate) || (state.directoryRooms || []).some((r) => r.talkId === candidate);
    return exists ? generateTalkId() : candidate;
  }

  function copyTextWithFeedback(text, buttonEl, defaultLabel) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(() => {});
    if (buttonEl._copyTimer) clearTimeout(buttonEl._copyTimer);
    if (buttonEl.dataset && buttonEl.dataset.iconBtn === "true") {
      if (!buttonEl._origHtml) buttonEl._origHtml = buttonEl.innerHTML;
      buttonEl.classList.add("is-copied");
      buttonEl.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      buttonEl._copyTimer = setTimeout(() => {
        buttonEl.classList.remove("is-copied");
        if (buttonEl._origHtml) buttonEl.innerHTML = buttonEl._origHtml;
      }, 1200);
      return;
    }
    buttonEl.textContent = "コピー済み";
    buttonEl._copyTimer = setTimeout(() => { buttonEl.textContent = defaultLabel; }, 1200);
  }

  function renderBgPresetsInto(container, activeVal, onSelect) {
    container.innerHTML = "";
    BG_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bg-preset-item" + (activeVal === preset.value ? " is-active" : "");
      btn.style.background = preset.value;
      btn.setAttribute("aria-label", preset.label);
      btn.title = preset.label;
      btn.addEventListener("click", () => onSelect(preset.value));
      container.appendChild(btn);
    });
  }

  function renderSidebarBgPresets() {
    renderBgPresetsInto(bgPresetGrid, draftRoomBg, (val) => {
      draftRoomBg = val;
      updateRoomPreview();
      renderSidebarBgPresets();
    });
  }

  function updateRoomPreview() {
    applyRoomBackground(roomCardPreview, draftRoomBg);
    previewRoomName.textContent = roomNameInput.value.trim() || "新しいルーム";
    previewTalkId.textContent = `ID: ${draftTalkId}`;
    roomTalkIdDisplay.textContent = draftTalkId;
  }

  function setRoomWizardStep(step) {
    const useWizard = roomForm.classList.contains("is-room-wizard");
    if (!useWizard) { roomOptionsStep.hidden = false; roomNameNextBtn.hidden = true; return; }
    const showOptions = step === "options";
    roomForm.classList.toggle("is-room-wizard-name", !showOptions);
    roomForm.classList.toggle("is-room-wizard-options", showOptions);
    roomNameStep.hidden = showOptions;
    roomOptionsStep.hidden = !showOptions;
    if (showOptions) {
      roomStepNameLabel.textContent = roomNameInput.value.trim() || "新しいルーム";
      if (roomBgDetails) roomBgDetails.open = true;
      if (roomBgSummary) roomBgSummary.textContent = "背景色・画像を選ぶ";
      requestAnimationFrame(() => sidebarRoomPanel.scrollTo({ top: 0, behavior: "smooth" }));
    } else {
      if (roomBgDetails) roomBgDetails.open = false;
      if (roomBgSummary) roomBgSummary.textContent = "背景色・画像を選ぶ";
      roomNameNextBtn.hidden = !roomNameInput.value.trim();
      roomNameNextBtn.disabled = !roomNameInput.value.trim();
    }
  }

  function updateRoomNameStep() {
    updateRoomPreview();
    const name = roomNameInput.value.trim();
    roomStepNameLabel.textContent = name || "新しいルーム";
    const wizardEnabled = roomForm.classList.contains("is-room-wizard");
    const optionsVisible = !roomOptionsStep.hidden;
    roomNameNextBtn.hidden = !wizardEnabled || !name || optionsVisible;
    roomNameNextBtn.disabled = !name;
  }

  function openSidebarRoomPanel(mode, roomId = null) {
    setAddRoomChooser(false);
    joinRoomError.hidden = true;
    roomForm.classList.remove("is-room-wizard", "is-room-wizard-name", "is-room-wizard-options");
    sidebarRoomPanel.classList.remove("is-room-panel-compact");
    if (roomBgDetails) roomBgDetails.open = false;
    roomNameStep.hidden = false;
    roomOptionsStep.hidden = false;
    roomNameNextBtn.hidden = true;

    if (mode === "edit" && roomId) {
      const room = state.rooms.find((r) => r.id === roomId);
      if (!room) return;
      editingRoomIdInput.value = room.id;
      roomPanelTitle.textContent = "ルームを編集";
      regenRoomIdBtn.hidden = true;
      roomSubmitBtn.textContent = "保存";
      roomNameInput.value = room.name;
      draftTalkId = room.talkId || room.id;
      draftRoomBg = room.bgImage;
      roomForm.hidden = false;
      joinRoomForm.hidden = true;
      updateRoomPreview();
      renderSidebarBgPresets();
    } else if (mode === "join") {
      editingRoomIdInput.value = "";
      roomPanelTitle.textContent = "トークIDで入る";
      joinTalkIdInput.value = "";
      roomForm.hidden = true;
      joinRoomForm.hidden = false;
    } else {
      editingRoomIdInput.value = "";
      roomPanelTitle.textContent = "新しく作る";
      regenRoomIdBtn.hidden = false;
      roomSubmitBtn.textContent = "作成";
      roomNameInput.value = "";
      draftTalkId = generateTalkId();
      draftRoomBg = BG_PRESETS[state.rooms.length % BG_PRESETS.length].value;
      roomForm.hidden = false;
      joinRoomForm.hidden = true;
      updateRoomPreview();
      renderSidebarBgPresets();
    }

    roomSidebar.classList.add("is-panel-open");
    roomPeekDismiss.hidden = false;
    sidebarRoomPanel.hidden = false;

    if ((mode === "create" || mode === "edit") && isMobileLayoutActive()) {
      sidebarRoomPanel.classList.add("is-room-panel-compact");
      roomForm.classList.add("is-room-wizard");
      setRoomWizardStep("name");
      updateRoomNameStep();
    }

    if (mode === "join") joinTalkIdInput.focus();
    else {
      requestAnimationFrame(() => {
        roomNameInput.focus({ preventScroll: true });
        roomNameInput.scrollIntoView({ block: "center", behavior: "smooth" });
        syncMobileViewportForKeyboard();
      });
    }
  }

  function closeSidebarRoomPanel() {
    roomSidebar.classList.remove("is-panel-open");
    roomPeekDismiss.hidden = true;
    sidebarRoomPanel.hidden = true;
    sidebarRoomPanel.classList.remove("is-room-panel-compact");
  }

  openAddRoomBtn.addEventListener("click", (e) => { e.stopPropagation(); setAddRoomChooser(!isAddRoomChooserOpen); });
  chooseCreateRoomBtn.addEventListener("click", () => openSidebarRoomPanel("create"));
  chooseJoinRoomBtn.addEventListener("click", () => openSidebarRoomPanel("join"));
  roomNameInput.addEventListener("input", updateRoomNameStep);
  roomNameNextBtn.addEventListener("click", () => {
    if (!roomNameInput.value.trim()) return;
    roomNameInput.blur();
    setRoomWizardStep("options");
    syncMobileViewportForKeyboard();
  });
  roomStepBackBtn.addEventListener("click", () => {
    setRoomWizardStep("name");
    requestAnimationFrame(() => roomNameInput.focus({ preventScroll: true }));
  });
  roomNameInput.addEventListener("focus", () => {
    if (!isMobileLayoutActive()) return;
    setTimeout(() => { syncMobileViewportForKeyboard(); sidebarRoomPanel.scrollTo({ top: 0, behavior: "smooth" }); }, 80);
  });
  regenRoomIdBtn.addEventListener("click", () => { draftTalkId = generateTalkId(); updateRoomPreview(); });
  copyRoomIdBtn.addEventListener("click", () => copyTextWithFeedback(draftTalkId, copyRoomIdBtn, "コピー"));
  roomBgFileInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    roomBgFileInput.value = "";
    if (!file) return;
    draftRoomBg = await compressImageFile(file, 960, 0.78);
    updateRoomPreview();
    renderSidebarBgPresets();
  });

  roomForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = roomNameInput.value.trim();
    if (!name) return;
    const editId = editingRoomIdInput.value;
    try {
      if (editId) {
        const room = state.rooms.find((r) => r.id === editId);
        if (!room) return;
        const updated = await BACKEND.updateRoom(editId, { name, bgImage: draftRoomBg });
        room.name = name;
        room.bgImage = updated.bgImage || draftRoomBg;
      } else {
        const created = await BACKEND.createRoom({ talkId: draftTalkId, name, bgImage: draftRoomBg });
        state.rooms.unshift(created);
        state.messagesByRoom[created.id] = [];
        state.alarmsByRoom[created.id] = [];
        state.selectedRoomId = created.id;
        state.isMobileChatOpen = true;
      }
      saveState();
      renderRoomList();
      renderChatPane();
      closeSidebarRoomPanel();
    } catch (error) {
      alert(`ルームを保存できませんでした: ${error.message}`);
    }
  });

  joinRoomForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const inputId = joinTalkIdInput.value.trim().toLowerCase();
    if (!inputId) return;
    const alreadyJoined = state.rooms.find((r) => (r.talkId || "").toLowerCase() === inputId);
    if (alreadyJoined) { selectRoom(alreadyJoined.id); closeSidebarRoomPanel(); return; }
    try {
      const joinedRoom = await BACKEND.joinRoomByTalkId(inputId);
      if (!state.rooms.some((r) => r.id === joinedRoom.id)) {
        state.rooms.unshift({
          id: joinedRoom.id, talkId: joinedRoom.talkId, name: joinedRoom.name, bgImage: joinedRoom.bgImage || "",
          memberCount: joinedRoom.memberCount || 1, commentCount: joinedRoom.commentCount || 0,
          members: [], pinned: false, baseCommentOffset: 0
        });
      }
      state.selectedRoomId = joinedRoom.id;
      state.isMobileChatOpen = true;
      state.messagesByRoom[joinedRoom.id] = state.messagesByRoom[joinedRoom.id] || [];
      state.alarmsByRoom[joinedRoom.id] = state.alarmsByRoom[joinedRoom.id] || [];
      saveState();
      renderRoomList();
      renderChatPane();
      scrollChatToBottom();
      closeSidebarRoomPanel();
    } catch (error) {
      joinRoomError.textContent = error.message || `「${joinTalkIdInput.value.trim()}」に一致するルームが見つかりません。`;
      joinRoomError.hidden = false;
    }
  });

  // 投票・アラーム・ルーレット・ドット絵 インラインドロワー制御
  let draftPollOptions = ["", ""];

  function renderPollOptionsEditor() {
    pollOptionsList.innerHTML = "";
    draftPollOptions.forEach((val, idx) => {
      const row = document.createElement("div");
      row.className = "poll-option-edit-row";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "field-input";
      input.maxLength = 40;
      input.placeholder = `選択肢 ${idx + 1}`;
      input.value = val;
      input.addEventListener("input", () => { draftPollOptions[idx] = input.value; });
      row.appendChild(input);
      if (draftPollOptions.length > 2) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "poll-remove-opt-btn";
        removeBtn.setAttribute("aria-label", "選択肢を削除");
        removeBtn.innerHTML = "&times;";
        removeBtn.addEventListener("click", () => { draftPollOptions.splice(idx, 1); renderPollOptionsEditor(); });
        row.appendChild(removeBtn);
      }
      pollOptionsList.appendChild(row);
    });
    addPollOptionBtn.hidden = draftPollOptions.length >= 6;
  }

  function setComposerDrawer(mode) {
    activeComposerDrawer = activeComposerDrawer === mode ? null : mode;
    const isPoll = activeComposerDrawer === "poll";
    const isAlarm = activeComposerDrawer === "alarm";
    const isRoulette = activeComposerDrawer === "roulette";
    const isPixel = activeComposerDrawer === "pixel";

    pollDrawerWrap.classList.toggle("is-open", isPoll);
    pollDrawerWrap.setAttribute("aria-hidden", String(!isPoll));
    alarmDrawerWrap.classList.toggle("is-open", isAlarm);
    alarmDrawerWrap.setAttribute("aria-hidden", String(!isAlarm));
    rouletteDrawerWrap.classList.toggle("is-open", isRoulette);
    rouletteDrawerWrap.setAttribute("aria-hidden", String(!isRoulette));
    pixelArtDrawerWrap.classList.toggle("is-open", isPixel);
    pixelArtDrawerWrap.setAttribute("aria-hidden", String(!isPixel));

    if (isPoll) {
      pollQuestionInput.value = "";
      draftPollOptions = ["", ""];
      pollAllowMultipleInput.checked = false;
      pollFormError.hidden = true;
      renderPollOptionsEditor();
      setTimeout(() => pollQuestionInput.focus(), 100);
    } else if (isAlarm) {
      const d = new Date(Date.now() + 60 * 60 * 1000);
      const localIso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      alarmDrawerDateTimeInput.value = localIso;
      alarmDrawerTodoInput.value = "";
      setTimeout(() => alarmDrawerTodoInput.focus(), 100);
    } else if (isRoulette) {
      rouletteTitleInput.value = "";
      draftRouletteOptions = ["", ""];
      rouletteFormError.hidden = true;
      renderRouletteOptionsEditor();
      setTimeout(() => rouletteTitleInput.focus(), 100);
    } else if (isPixel) {
      pixelArtCaptionInput.value = "";
      pixelArtFormError.hidden = true;
      activePixelColor = 0;
      lastPixelColor = 0;
      resetPixelGridVisuals();
      updatePixelToolButtons();
    }
  }

  openComposerPlusBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setComposerPlusMenu(!isComposerPlusMenuOpen);
  });

  menuImageBtn.addEventListener("click", () => {
    setComposerPlusMenu(false);
    chatImageInput.click();
  });

  openPollModalBtn.addEventListener("click", () => { setComposerPlusMenu(false); setComposerDrawer("poll"); });
  closePollDrawerBtn.addEventListener("click", () => setComposerDrawer(null));

  openAlarmDrawerBtn.addEventListener("click", () => { setComposerPlusMenu(false); setComposerDrawer("alarm"); });
  closeAlarmDrawerBtn.addEventListener("click", () => setComposerDrawer(null));

  openRouletteDrawerBtn.addEventListener("click", () => { setComposerPlusMenu(false); setComposerDrawer("roulette"); });
  closeRouletteDrawerBtn.addEventListener("click", () => setComposerDrawer(null));

  openPixelArtDrawerBtn.addEventListener("click", () => { setComposerPlusMenu(false); setComposerDrawer("pixel"); });
  closePixelArtDrawerBtn.addEventListener("click", () => setComposerDrawer(null));

  addPollOptionBtn.addEventListener("click", () => {
    if (draftPollOptions.length >= 6) return;
    draftPollOptions.push("");
    renderPollOptionsEditor();
    const inputs = pollOptionsList.querySelectorAll("input");
    if (inputs.length > 0) inputs[inputs.length - 1].focus();
  });

  pollForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const question = pollQuestionInput.value.trim();
    const options = draftPollOptions.map((o) => o.trim()).filter(Boolean);
    if (!question) { pollFormError.textContent = "質問を入力してください。"; pollFormError.hidden = false; return; }
    if (options.length < 2) { pollFormError.textContent = "選択肢を2つ以上入力してください。"; pollFormError.hidden = false; return; }
    sendPollMessage({ question, options, allowMultiple: pollAllowMultipleInput.checked });
    setComposerDrawer(null);
  });

  alarmDrawerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dtVal = alarmDrawerDateTimeInput.value;
    const todo = alarmDrawerTodoInput.value.trim();
    if (!dtVal || !todo) return;
    const targetMs = new Date(dtVal).getTime();
    if (Number.isNaN(targetMs)) return;

    const roomId = state.selectedRoomId;
    if (!roomId) { alert("先にトークルームを作成するか、トークIDで参加してください。"); return; }
    if (!state.alarmsByRoom[roomId]) state.alarmsByRoom[roomId] = [];
    const alarm = { id: `alarm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, targetTimeMs: targetMs, title: todo, messageId: null };
    state.alarmsByRoom[roomId].push(alarm);
    BACKEND.addAlarm(roomId, alarm).catch((error) => {
      state.alarmsByRoom[roomId] = state.alarmsByRoom[roomId].filter((a) => a.id !== alarm.id);
      alert(`アラームを保存できませんでした: ${error.message}`);
      renderAlarmSection();
    });
    renderAlarmSection();
    setComposerDrawer(null);
  });

  addRouletteOptionBtn.addEventListener("click", () => {
    if (draftRouletteOptions.length >= 10) return;
    draftRouletteOptions.push("");
    renderRouletteOptionsEditor();
    const inputs = rouletteOptionsList.querySelectorAll("input");
    if (inputs.length > 0) inputs[inputs.length - 1].focus();
  });

  rouletteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = rouletteTitleInput.value.trim();
    const items = draftRouletteOptions.map((o) => o.trim()).filter(Boolean);
    if (items.length < 2) {
      rouletteFormError.textContent = "項目を2つ以上入力してください。";
      rouletteFormError.hidden = false;
      return;
    }
    sendRouletteMessage({ title, items });
    setComposerDrawer(null);
  });

  pixelPenBtn.addEventListener("click", () => {
    activePixelColor = lastPixelColor;
    updatePixelToolButtons();
  });

  pixelEraserBtn.addEventListener("click", () => {
    activePixelColor = -1;
    updatePixelToolButtons();
  });

  pixelClearBtn.addEventListener("click", () => {
    resetPixelGridVisuals();
  });

  pixelArtForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!draftPixels.some((v) => v >= 0)) {
      pixelArtFormError.textContent = "1マス以上塗ってから送信してください。";
      pixelArtFormError.hidden = false;
      return;
    }
    sendPixelArtMessage({ caption: pixelArtCaptionInput.value });
    setComposerDrawer(null);
  });

  // プロフィールモーダル
  chatMessagesEl.addEventListener("click", (event) => {
    const avatar = event.target.closest(".message-sender-avatar.is-profile-trigger");
    if (!avatar) return;
    const row = avatar.closest(".message-row");
    const roomId = state.selectedRoomId;
    const message = (state.messagesByRoom[roomId] || []).find((item) => item.id === row?.dataset.msgId);
    if (!message) return;
    const room = state.rooms.find((item) => item.id === roomId);
    const fallback = resolveMessageSenderProfile(message, message.senderName || message.sender || "ユーザー", room);
    openUserProfileDialog(message.senderId || avatar.dataset.publicUserId, fallback);
  });

  chatMessagesEl.addEventListener("click", (event) => {
    const dot = event.target.closest(".read-avatar.is-profile-trigger");
    if (!dot) return;
    const reader = readerProfileData.get(dot) || {};
    const id = dot.dataset.publicUserId || reader.id;
    openUserProfileDialog(id, { id, name: reader.left ? "ユーザー" : reader.name, color: reader.color, image: reader.image });
  });

  chatMessagesEl.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const avatar = event.target.closest(".message-sender-avatar.is-profile-trigger, .read-avatar.is-profile-trigger");
    if (!avatar) return;
    event.preventDefault();
    avatar.click();
  });

  closeUserProfileModalBtn.addEventListener("click", closeUserProfileDialog);
  userProfileModal.addEventListener("click", (event) => { if (event.target === userProfileModal) closeUserProfileDialog(); });
  copyUserProfileIdBtn.addEventListener("click", () => {
    const id = userProfileId.textContent.trim();
    if (id && id !== "---" && id !== "取得できません") copyTextWithFeedback(id, copyUserProfileIdBtn, "コピー");
  });

  openSettingsBtn.addEventListener("click", () => setTopDrawer("settings"));
  openProfileBtn.addEventListener("click", () => setTopDrawer("profile"));
  closeTopDrawerBtn1.addEventListener("click", () => setTopDrawer(null));
  closeTopDrawerBtn2.addEventListener("click", () => setTopDrawer(null));
  cancelProfileBtn.addEventListener("click", () => setTopDrawer(null));
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      if (confirm("ログアウトしますか？")) await BACKEND.signOut();
    });
  }

  copySettingsUserIdBtn.addEventListener("click", () => copyTextWithFeedback(CURRENT_USER_ID, copySettingsUserIdBtn, "コピー"));
  copyProfileUserIdBtn.addEventListener("click", () => copyTextWithFeedback(CURRENT_USER_ID, copyProfileUserIdBtn, "コピー"));

  closeSidebarRoomPanelBtn.addEventListener("click", closeSidebarRoomPanel);
  closeSidebarRoomPanelXBtn.addEventListener("click", closeSidebarRoomPanel);
  roomPeekDismiss.addEventListener("click", closeSidebarRoomPanel);
  cancelRoomFormBtn.addEventListener("click", closeSidebarRoomPanel);
  cancelJoinFormBtn.addEventListener("click", closeSidebarRoomPanel);

  mobileFloatBackBtn.addEventListener("click", returnToRoomList);
  mobileHeaderBackBtn.addEventListener("click", returnToRoomList);

  chatDotsBtn.addEventListener("click", () => {
    if (isMobileLayoutActive()) isMobileBarOpen = true;
    else isPcHeaderCollapsed = false;
    renderHeaderStateClasses();
  });

  headerCollapseBtn.addEventListener("click", () => {
    if (isMobileLayoutActive()) {
      isMobileBarOpen = false;
      setTopDrawer(null);
      setChatDrawer(null);
    } else {
      isPcHeaderCollapsed = true;
      setChatDrawer(null);
    }
    renderHeaderStateClasses();
  });

  mobileOpenSettingsBtn.addEventListener("click", () => setTopDrawer("settings"));

  document.addEventListener("pointerdown", (e) => {
    const target = e.target;
    if (isAddRoomChooserOpen && !addRoomChooser.contains(target) && !openAddRoomBtn.contains(target)) {
      setAddRoomChooser(false);
    }
    if (!sidebarRoomPanel.hidden && !sidebarRoomPanel.contains(target) && !roomPeekDismiss.contains(target) &&
        !chooseCreateRoomBtn.contains(target) && !chooseJoinRoomBtn.contains(target) && !target.closest(".room-card-edit")) {
      closeSidebarRoomPanel();
    }
    if (activeTopDrawer && !topInlineDrawer.contains(target) && !openSettingsBtn.contains(target) &&
        !openProfileBtn.contains(target) && !mobileOpenSettingsBtn.contains(target)) {
      setTopDrawer(null);
    }
    if (activeChatDrawer && !chatInlineDrawer.contains(target) && !openInviteBtn.contains(target) && !editCurrentRoomBtn.contains(target)) {
      setChatDrawer(null);
    }
    if (isAlarmExpanded && !chatAlarmSection.contains(target) && !target.closest(".msg-alarm-note")) {
      isAlarmExpanded = false;
      renderAlarmSection();
    }
    if (isComposerPlusMenuOpen && composerPlusMenu && !composerPlusMenu.contains(target) && !openComposerPlusBtn.contains(target)) {
      setComposerPlusMenu(false);
    }
    if (activeComposerDrawer && !pollDrawerWrap.contains(target) && !alarmDrawerWrap.contains(target) &&
        !rouletteDrawerWrap.contains(target) && !pixelArtDrawerWrap.contains(target) &&
        (!composerPlusMenu || !composerPlusMenu.contains(target)) && !openComposerPlusBtn.contains(target)) {
      setComposerDrawer(null);
    }
    if (mobileActionState && mobileMsgActionMenu && !mobileMsgActionMenu.contains(target)) {
      closeMobileActionMenu();
    }
    if (isMobileLayoutActive() && isMobileBarOpen && !chatHeader.contains(target) &&
        !chatInlineDrawer.contains(target) && !topInlineDrawer.contains(target) && !chatDotsBtn.contains(target)) {
      isMobileBarOpen = false;
      renderHeaderStateClasses();
    }
  });

  mobileActionLikeBtn.addEventListener("click", () => {
    if (!mobileActionState) return;
    const { roomId, msg } = mobileActionState;
    closeMobileActionMenu();
    toggleLike(roomId, msg.id);
  });

  mobileActionReplyBtn.addEventListener("click", () => {
    if (!mobileActionState) return;
    const { msg } = mobileActionState;
    closeMobileActionMenu();
    setReplyTarget(msg);
  });

  if (mobileActionAiReplyBtn) {
    mobileActionAiReplyBtn.addEventListener("click", () => {
      if (!mobileActionState) return;
      const { roomId, msg } = mobileActionState;
      closeMobileActionMenu();
      requestGeminiReplyToMessage(roomId, msg);
    });
  }

  if (mobileActionCopyBtn) {
    mobileActionCopyBtn.addEventListener("click", () => {
      if (!mobileActionState) return;
      const copyText = getCopyableMessageText(mobileActionState.msg);
      closeMobileActionMenu();
      if (!copyText) return;
      copyPlainText(copyText);
    });
  }

  chatMessagesEl.addEventListener("scroll", closeMobileActionMenu, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileActionMenu();
      setComposerPlusMenu(false);
      if (userProfileModal && !userProfileModal.hidden) { closeUserProfileDialog(); return; }
      if (!imageViewerModal.hidden) imageViewerModal.hidden = true;
      return;
    }
    if (!imageViewerModal.hidden && imageViewerState.images.length > 1) {
      const len = imageViewerState.images.length;
      if (e.key === "ArrowLeft") { imageViewerState.index = (imageViewerState.index - 1 + len) % len; renderImageViewer(); }
      else if (e.key === "ArrowRight") { imageViewerState.index = (imageViewerState.index + 1) % len; renderImageViewer(); }
    }
  });

  let touchStartX = 0;
  chatPane.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
  }, { passive: true });

  chatPane.addEventListener("touchend", (e) => {
    if (!state.isMobileChatOpen) return;
    if (e.changedTouches && e.changedTouches[0]) {
      if (e.changedTouches[0].clientX - touchStartX > 80) returnToRoomList();
    }
  }, { passive: true });

  chatRoomTrigger.addEventListener("click", () => chatHeader.classList.toggle("is-revealed"));
  chatRoomIdBtn.addEventListener("click", () => {
    const room = state.rooms.find((r) => r.id === state.selectedRoomId);
    if (!room) return;
    copyTextWithFeedback(room.talkId || room.id, chatRoomIdBtn, `ID: ${room.talkId || room.id}`);
  });

  openInviteBtn.addEventListener("click", () => setChatDrawer("invite"));
  editCurrentRoomBtn.addEventListener("click", () => setChatDrawer("room-edit"));
  const leaveRoomBtn = document.getElementById("leaveRoomBtn");
  if (leaveRoomBtn) leaveRoomBtn.addEventListener("click", leaveCurrentRoom);
  closeChatDrawerBtn1.addEventListener("click", () => setChatDrawer(null));
  closeChatDrawerBtn2.addEventListener("click", () => setChatDrawer(null));

  chatAlarmBar.addEventListener("click", () => { isAlarmExpanded = !isAlarmExpanded; renderAlarmSection(); });
  cancelReplyBtn.addEventListener("click", clearReplyTarget);

  window.addEventListener("resize", () => {
    renderDeviceMode();
    renderHeaderStateClasses();
    syncMobileViewportForKeyboard();
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncMobileViewportForKeyboard);
    window.visualViewport.addEventListener("scroll", syncMobileViewportForKeyboard);
  }

  chatInput.addEventListener("focus", () => {
    if (!isMobileLayoutActive()) return;
    syncMobileViewportForKeyboard();
    setTimeout(() => scrollChatToBottom(), 180);
  });

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const textVal = chatInput.value;
    const imagesToSend = pendingDraftImages.slice(0, MAX_CHAT_IMAGES);
    if (!normalizeMessageText(textVal) && imagesToSend.length === 0) return;
    const geminiPrompt = getGeminiCommand(textVal);
    if (geminiPrompt && imagesToSend.length === 0) {
      hideMentionSuggestions();
      const sendButton = chatForm.querySelector('button[type="submit"]');
      if (sendButton) sendButton.disabled = true;
      chatInput.disabled = true;
      try {
        const accepted = await requestGeminiForCurrentRoom(geminiPrompt, textVal);
        if (accepted) { chatInput.value = ""; resizeChatInput(); }
      } finally {
        chatInput.disabled = false;
        if (sendButton) sendButton.disabled = false;
        chatInput.focus();
      }
      return;
    }
    sendMessage({ text: textVal, images: imagesToSend });
    chatInput.value = "";
    resizeChatInput();
    hideMentionSuggestions();
    clearDraftImages();
  });

  chatInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    if (event.isComposing || event.keyCode === 229) return;
    if (!isMobileLayoutActive() && !event.shiftKey) {
      event.preventDefault();
      chatForm.requestSubmit();
    }
  });

  chatInput.addEventListener("input", () => {
    resizeChatInput();
    updateMentionSuggestions();
  });

  chatInput.addEventListener("keyup", (event) => {
    if (["ArrowUp", "ArrowDown", "Escape"].includes(event.key)) {
      if (event.key === "Escape") hideMentionSuggestions();
      else updateMentionSuggestions();
    }
  });

  chatInput.addEventListener("blur", () => { setTimeout(hideMentionSuggestions, 120); });

  chatImageInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f && f.type.startsWith("image/"));
    chatImageInput.value = "";
    if (files.length === 0) return;
    const remaining = Math.max(0, MAX_CHAT_IMAGES - pendingDraftImages.length);
    if (remaining === 0) return;
    const selected = files.slice(0, remaining);
    const compressed = await Promise.all(selected.map((file) => compressImageFile(file)));
    compressed.forEach((dataUrl) => {
      if (dataUrl && pendingDraftImages.length < MAX_CHAT_IMAGES) pendingDraftImages.push(dataUrl);
    });
    renderImageDraftBar();
    if (!isMobileLayoutActive()) chatInput.focus();
  });

  setInterval(renderAlarmSection, 30000);

  // 初期描画
  applyThemePalette(state.themePalette);
  initColorDots();
  initPixelArtEditor();
  resizeChatInput();
  renderDeviceMode();
  renderProfile();
  renderRoomList();
  renderChatPane();
  renderReplyBar();
  renderImageDraftBar();
  syncMobileViewportForKeyboard();
  scrollChatToBottom();

  BACKEND.startSync(({ rooms, messagesByRoom, alarmsByRoom, ready }) => {
    const previousRoomId = state.selectedRoomId;
    state.rooms = rooms;
    state.messagesByRoom = messagesByRoom;
    state.alarmsByRoom = alarmsByRoom;
    if (!state.rooms.some((room) => room.id === previousRoomId)) {
      state.selectedRoomId = state.rooms[0]?.id || "";
      if (!state.selectedRoomId) state.isMobileChatOpen = false;
    }
    renderRoomList();
    renderChatPane();
    if (state.selectedRoomId && state.messagesByRoom[state.selectedRoomId]) {
      BACKEND.markMessagesRead(state.selectedRoomId, state.messagesByRoom[state.selectedRoomId])
        .catch((error) => console.warn("既読保存:", error));
    }
    if (activeChatDrawer === "invite") renderInviteDrawer();
    if (ready) window.SoundwichLoader?.hide();
  });
})();



