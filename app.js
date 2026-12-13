(function () {
  "use strict";

  const STORAGE_KEY = "soundwich_ui_state_v10";
  const PUSH_OPT_OUT_KEY = "soundwich_push_opt_out_v1";
  const CURRENT_USER_ID = window.SoundwichAuth.publicId;
  const BACKEND = window.SoundwichBackend;

  function isPushOptedOut() {
    try {
      return localStorage.getItem(PUSH_OPT_OUT_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setPushOptedOut(optedOut) {
    try {
      if (optedOut) {
        localStorage.setItem(PUSH_OPT_OUT_KEY, "1");
      } else {
        localStorage.removeItem(PUSH_OPT_OUT_KEY);
      }
    } catch {
      // ignore storage limits
    }
  }

  const THEME_PALETTES = [
    {
      id: "calm-slate",
      label: "カームスレート",
      swatches: ["#f8fafc", "#ffffff", "#dbeafe", "#2563eb"],
      tokens: {
        bgPage: "#f8fafc",
        bgSurface: "#ffffff",
        bgSubtle: "#f1f5f9",
        bgHover: "#e2e8f0",
        border: "#e2e8f0",
        borderStrong: "#cbd5e1",
        textMain: "#0f172a",
        textMuted: "#64748b",
        textSoft: "#94a3b8",
        accent: "#2563eb",
        accentHover: "#1d4ed8",
        accentSoft: "rgba(37, 99, 235, 0.08)",
        accentSoftStrong: "rgba(37, 99, 235, 0.16)",
        bubbleOther: "#ffffff",
        bubbleMe: "#dbeafe",
        bubbleMeBorder: "#bfdbfe"
      }
    },
    {
      id: "nordic-moss",
      label: "ノルディックモス",
      swatches: ["#f6f7f5", "#ffffff", "#dcfce7", "#2f6f4e"],
      tokens: {
        bgPage: "#f6f7f5",
        bgSurface: "#ffffff",
        bgSubtle: "#eef1ed",
        bgHover: "#dfe5dd",
        border: "#e2e6e0",
        borderStrong: "#c7cfc4",
        textMain: "#18221b",
        textMuted: "#5e6c62",
        textSoft: "#93a096",
        accent: "#2f6f4e",
        accentHover: "#24573d",
        accentSoft: "rgba(47, 111, 78, 0.08)",
        accentSoftStrong: "rgba(47, 111, 78, 0.16)",
        bubbleOther: "#ffffff",
        bubbleMe: "#dcfce7",
        bubbleMeBorder: "#bbf7d0"
      }
    },
    {
      id: "warm-paper",
      label: "ウォームペーパー",
      swatches: ["#faf8f5", "#ffffff", "#ffedd5", "#c2593f"],
      tokens: {
        bgPage: "#faf8f5",
        bgSurface: "#ffffff",
        bgSubtle: "#f3efe9",
        bgHover: "#e6dfd6",
        border: "#e8e2d9",
        borderStrong: "#d5cbbd",
        textMain: "#241e19",
        textMuted: "#6f655c",
        textSoft: "#a3988e",
        accent: "#c2593f",
        accentHover: "#a54831",
        accentSoft: "rgba(194, 89, 63, 0.09)",
        accentSoftStrong: "rgba(194, 89, 63, 0.17)",
        bubbleOther: "#ffffff",
        bubbleMe: "#ffedd5",
        bubbleMeBorder: "#fed7aa"
      }
    },
    {
      id: "monochrome-ink",
      label: "モノクローム",
      swatches: ["#f4f4f5", "#ffffff", "#e4e4e7", "#27272a"],
      tokens: {
        bgPage: "#f4f4f5",
        bgSurface: "#ffffff",
        bgSubtle: "#ececef",
        bgHover: "#dedee3",
        border: "#e4e4e7",
        borderStrong: "#d4d4d8",
        textMain: "#18181b",
        textMuted: "#63636e",
        textSoft: "#9b9ba6",
        accent: "#27272a",
        accentHover: "#18181b",
        accentSoft: "rgba(39, 39, 42, 0.08)",
        accentSoftStrong: "rgba(39, 39, 42, 0.15)",
        bubbleOther: "#ffffff",
        bubbleMe: "#e4e4e7",
        bubbleMeBorder: "#d4d4d8"
      }
    },
    {
      id: "soft-lavender",
      label: "ソフトラベンダー",
      swatches: ["#f8f7fc", "#ffffff", "#ede9fe", "#6d28d9"],
      tokens: {
        bgPage: "#f8f7fc",
        bgSurface: "#ffffff",
        bgSubtle: "#f1eff8",
        bgHover: "#e3dff2",
        border: "#e6e2f3",
        borderStrong: "#cfc8e8",
        textMain: "#1e1b2e",
        textMuted: "#66607d",
        textSoft: "#9a94b0",
        accent: "#6d28d9",
        accentHover: "#5b21b6",
        accentSoft: "rgba(109, 40, 217, 0.08)",
        accentSoftStrong: "rgba(109, 40, 217, 0.16)",
        bubbleOther: "#ffffff",
        bubbleMe: "#ede9fe",
        bubbleMeBorder: "#ddd6fe"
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
    {
      id: "indigo-grad",
      label: "ディープブルー",
      value: "linear-gradient(180deg, hsl(216, 34%, 48%) 0%, hsl(216, 34%, 31%) 100%)"
    },
    {
      id: "clay-grad",
      label: "テラコッタ",
      value: "linear-gradient(180deg, hsl(14, 38%, 52%) 0%, hsl(14, 38%, 36%) 100%)"
    },
    {
      id: "sage-grad",
      label: "セージ",
      value: "linear-gradient(180deg, hsl(152, 22%, 45%) 0%, hsl(152, 22%, 29%) 100%)"
    },
    {
      id: "plum-grad",
      label: "ダスティプラム",
      value: "linear-gradient(180deg, hsl(342, 22%, 44%) 0%, hsl(342, 22%, 29%) 100%)"
    },
    {
      id: "charcoal-solid",
      label: "チャコール",
      value: "hsl(220, 12%, 24%)"
    },
    {
      id: "taupe-solid",
      label: "トープ",
      value: "hsl(34, 16%, 40%)"
    }
  ];

  const AVATAR_COLORS = ["#4285f4", "#34a853", "#ea4335", "#7c3aed", "#0d9488", "#334155"];
  const MAX_VISIBLE_READ_AVATARS = 3;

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
    const urlRoom = new URLSearchParams(window.location.search).get("room") || "";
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
      selectedRoomId: urlRoom || saved.selectedRoomId || "",
      isMobileChatOpen: Boolean(urlRoom),
      rooms: [],
      directoryRooms: [],
      messagesByRoom: {},
      schedulesByRoom: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        themePalette: state.themePalette,
        selectedRoomId: state.selectedRoomId || ""
      }));
    } catch {
      // ignore storage limits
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
  let isAnnouncementExpanded = false;
  let activeComposerDrawer = null;
  let isMobileBarOpen = false;
  let isPcHeaderCollapsed = false;
  let isAddRoomChooserOpen = false;

  const MAX_CHAT_IMAGES = 5;
  const COLLAPSE_TEXT_LIMIT = 140;
  const IMAGE_COMPRESS_MAX_DIM = 1280;
  const IMAGE_COMPRESS_QUALITY = 0.78;

  const pendingPollSelections = new Map();
  const editingPollVotes = new Set();
  const expandedReadReceiptMsgIds = new Set();
  const expandedLongTextMsgIds = new Set();
  let pendingDraftImages = [];
  let imageViewerState = { images: [], index: 0 };
  let mobileActionState = null;
  const geminiPendingRoomIds = new Set();
  const geminiStatusByRoom = new Map();
  function setGeminiStatus(roomId, text) {
    const lines = (geminiStatusByRoom.get(roomId) || []).concat(String(text || "")).slice(-4);
    geminiStatusByRoom.set(roomId, lines);
    if (state.selectedRoomId !== roomId) return;
    const el = chatMessagesEl.querySelector(".gemini-pending-bubble");
    if (el) { el.textContent = lines.join("\n"); el.style.whiteSpace = "pre-line"; }
  }
  const ROULETTE_COLORS = [
    "#bfdbfe", "#bbf7d0", "#fed7aa", "#fbcfe8",
    "#ddd6fe", "#fde68a", "#a5f3fc", "#e2e8f0"
  ];
  const ROULETTE_DURATION_MS = 3200;
  const rouletteSpinStartTimes = new Map();
  const rouletteRevealedMsgIds = new Set();
  const expandedParentRoomIds = new Set();
  const linkPreviewCache = new Map();
  const linkPreviewInFlight = new Set();
  let openReactionPickerMsgId = null;
  let openReactionDetailMsgId = null;
  let draftChildParentId = "";
  let draftChildBg = BG_PRESETS[0].value;
  let scheduleTriggerMode = "daily";
  let isScheduleListOpen = false;

  function closeAllReactionPopups() {
    openReactionPickerMsgId = null;
    openReactionDetailMsgId = null;
    document.querySelectorAll(".reaction-picker").forEach((picker) => {
      picker.hidden = true;
      picker.classList.remove("is-below");
    });
    document.querySelectorAll(".reaction-detail-popover").forEach((pop) => {
      pop.hidden = true;
      pop.classList.remove("is-below");
    });
  }

  let didInitialAutoScroll = false;
  let activeMentionMatch = null;
  let suppressNextBubbleClickUntil = 0;
  let wasMobileKeyboardOpen = false;
  let lastKeyboardHeight = 0;
  let glassRafId = 0;
  const glassLastSize = { announcement: "", header: "", menu: "", chooser: "" };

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
  const settingsDrawerTitle = document.getElementById("settingsDrawerTitle");
  const profileDrawerPanel = document.getElementById("profileDrawerPanel");
  const themePaletteList = document.getElementById("themePaletteList");
  const settingsUserIdDisplay = document.getElementById("settingsUserIdDisplay");
  const copySettingsUserIdBtn = document.getElementById("copySettingsUserIdBtn");
  const enablePushBtn = document.getElementById("enablePushBtn");
  const pushStatusText = document.getElementById("pushStatusText");
  const pushIosHint = document.getElementById("pushIosHint");
  const developerModePanel = document.getElementById("developerModePanel");
  const developerMemberList = document.getElementById("developerMemberList");
  const clearRoomDataBtn = document.getElementById("clearRoomDataBtn");
  const devDeleteRoomBtn = document.getElementById("devDeleteRoomBtn");
  let settingsTapCount = 0;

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
  const headerRoomActionBtn = document.getElementById("headerRoomActionBtn");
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
  const leaveRoomBtn = document.getElementById("leaveRoomBtn");

  const chatAlarmSection = document.getElementById("chatAlarmSection");
  const chatAlarmBar = document.getElementById("chatAlarmBar");
  const chatAlarmTimeEl = document.getElementById("chatAlarmTime");
  const chatAlarmTitleEl = document.getElementById("chatAlarmTitle");
  const chatAlarmMoreEl = document.getElementById("chatAlarmMore");
  const chatAlarmExpanded = document.getElementById("chatAlarmExpanded");
  const alarmListEl = document.getElementById("alarmList");

  const chatMessagesEl = document.getElementById("chatMessages");
  const mobileMsgActionMenu = document.getElementById("mobileMsgActionMenu");
  const mobileActionAnnounceBtn = document.getElementById("mobileActionAnnounceBtn");
  const mobileActionAnnounceLabel = document.getElementById("mobileActionAnnounceLabel");
  const mobileActionReplyBtn = document.getElementById("mobileActionReplyBtn");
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
  const chatScrollBottomBtn = document.getElementById("chatScrollBottomBtn");
  const mentionSuggestionsEl = document.getElementById("mentionSuggestions");
  const chatImageInput = document.getElementById("chatImageInput");
  const openPollModalBtn = document.getElementById("openPollModalBtn");
  const composerPlusMenu = document.getElementById("composerPlusMenu");
  const openComposerPlusBtn = document.getElementById("openComposerPlusBtn");
  const menuImageBtn = document.getElementById("menuImageBtn");
  const openRouletteDrawerBtn = document.getElementById("openRouletteDrawerBtn");
  const openScheduleDrawerBtn = document.getElementById("openScheduleDrawerBtn");
  const openChildChatBtn = document.getElementById("openChildChatBtn");

  const pollDrawerWrap = document.getElementById("pollDrawerWrap");
  const pollForm = document.getElementById("pollForm");
  const closePollDrawerBtn = document.getElementById("closePollDrawerBtn");
  const pollQuestionInput = document.getElementById("pollQuestionInput");
  const pollOptionsList = document.getElementById("pollOptionsList");
  const addPollOptionBtn = document.getElementById("addPollOptionBtn");
  const pollAllowMultipleInput = document.getElementById("pollAllowMultipleInput");
  const pollFormError = document.getElementById("pollFormError");

  const rouletteDrawerWrap = document.getElementById("rouletteDrawerWrap");
  const rouletteForm = document.getElementById("rouletteForm");
  const closeRouletteDrawerBtn = document.getElementById("closeRouletteDrawerBtn");
  const rouletteTitleInput = document.getElementById("rouletteTitleInput");
  const rouletteOptionsList = document.getElementById("rouletteOptionsList");
  const addRouletteOptionBtn = document.getElementById("addRouletteOptionBtn");
  const rouletteFormError = document.getElementById("rouletteFormError");

  const childChatDrawerWrap = document.getElementById("childChatDrawerWrap");
  const childChatForm = document.getElementById("childChatForm");
  const childChatParentLabel = document.getElementById("childChatParentLabel");
  const closeChildChatDrawerBtn = document.getElementById("closeChildChatDrawerBtn");
  const childChatNameInput = document.getElementById("childChatNameInput");
  const childBgPresetGrid = document.getElementById("childBgPresetGrid");
  const childChatSubmitBtn = document.getElementById("childChatSubmitBtn");
  const childChatFormError = document.getElementById("childChatFormError");

  const scheduleDrawerWrap = document.getElementById("scheduleDrawerWrap");
  const botDrawerWrap = document.getElementById("botDrawerWrap");
  const botForm = document.getElementById("botForm");
  const openBotDrawerBtn = document.getElementById("openBotDrawerBtn");
  const closeBotDrawerBtn = document.getElementById("closeBotDrawerBtn");
  const botNameInput = document.getElementById("botNameInput");
  const botPersonaInput = document.getElementById("botPersonaInput");
  const botTriggerSelect = document.getElementById("botTriggerSelect");
  const botKeywordPanel = document.getElementById("botKeywordPanel");
  const botKeywordsInput = document.getElementById("botKeywordsInput");
  const botDailyPanel = document.getElementById("botDailyPanel");
  const botDailyTimeInput = document.getElementById("botDailyTimeInput");
  const botIntervalPanel = document.getElementById("botIntervalPanel");
  const botIntervalHoursInput = document.getElementById("botIntervalHoursInput");
  const botEnabledInput = document.getElementById("botEnabledInput");
  const botStatusText = document.getElementById("botStatusText");
  const botSubmitBtn = document.getElementById("botSubmitBtn");
  const botFormError = document.getElementById("botFormError");
  const scheduleForm = document.getElementById("scheduleForm");
  const closeScheduleDrawerBtn = document.getElementById("closeScheduleDrawerBtn");
  const scheduleTextInput = document.getElementById("scheduleTextInput");
  const scheduleTriggerTabs = document.getElementById("scheduleTriggerTabs");
  const scheduleDailyPanel = document.getElementById("scheduleDailyPanel");
  const scheduleDailyTimeInput = document.getElementById("scheduleDailyTimeInput");
  const scheduleIntervalPanel = document.getElementById("scheduleIntervalPanel");
  const scheduleIntervalHoursInput = document.getElementById("scheduleIntervalHoursInput");
  const scheduleOncePanel = document.getElementById("scheduleOncePanel");
  const scheduleOnceDatetimeInput = document.getElementById("scheduleOnceDatetimeInput");
  const toggleScheduleListBtn = document.getElementById("toggleScheduleListBtn");
  const scheduleSubmitBtn = document.getElementById("scheduleSubmitBtn");
  const scheduleFormError = document.getElementById("scheduleFormError");
  const scheduleListWrap = document.getElementById("scheduleListWrap");
  const scheduleListEl = document.getElementById("scheduleList");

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

  function isRoomOwnerUser(room) {
    return Boolean(room && room.createdBy && room.createdBy === window.SoundwichAuth.uid);
  }

  function normalizeMessageText(str) {
    return (str || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  }

  function getCodePoints(str) {
    return Array.from(String(str || ""));
  }

  function getYouTubeId(url) {
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^www\.|^m\./, "");
      let id = "";
      if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
      else if (host === "youtube.com" || host === "music.youtube.com") {
        if (u.pathname === "/watch") id = u.searchParams.get("v") || "";
        else { const m = u.pathname.match(/^\/(?:shorts|embed|live)\/([^/?#]+)/); if (m) id = m[1]; }
      }
      return /^[\w-]{11}$/.test(id) ? id : "";
    } catch { return ""; }
  }

  function renderYouTubeEmbed(bubble, videoId) {
    const box = document.createElement("div");
    box.className = "yt-embed";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt-embed-thumb";
    btn.setAttribute("aria-label", "YouTube動画を再生");
    btn.style.backgroundImage = `url("https://i.ytimg.com/vi/${videoId}/hqdefault.jpg")`;
    btn.innerHTML = '<span class="yt-embed-play"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span>';
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const frame = document.createElement("iframe");
      frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.loading = "lazy";
      frame.title = "YouTube動画";
      box.replaceChildren(frame);
    });
    box.appendChild(btn);
    bubble.appendChild(box);
  }

  function extractFirstUrl(text) {
    const match = String(text || "").match(/https?:\/\/[^\s<>"'「」『』（）()]+/i);
    if (!match) return "";
    return match[0].replace(/[。、.,!?！？]+$/, "");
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
      Boolean(msg.childRoomId) ||
      getMessageImages(msg).length > 0 ||
      normalizeMessageText(msg.text).length > 0
    );
  }

  function getCopyableMessageText(msg) {
    if (!msg) return "";
    if (msg.poll && msg.poll.question) {
      return normalizeMessageText(msg.poll.question);
    }
    return normalizeMessageText(msg.text);
  }

  function copyPlainText(text) {
    const value = String(text || "");
    if (!value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {
        fallbackCopyText(value);
      });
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
    try {
      document.execCommand("copy");
    } catch {
      // ignore fallback errors
    }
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

  async function compressImageFile(
    file,
    maxDim = IMAGE_COMPRESS_MAX_DIM,
    quality = IMAGE_COMPRESS_QUALITY
  ) {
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
      if (!naturalW || !naturalH) {
        return readFileAsDataUrl(file);
      }

      const scale = Math.min(1, maxDim / Math.max(naturalW, naturalH));
      const targetW = Math.max(1, Math.round(naturalW * scale));
      const targetH = Math.max(1, Math.round(naturalH * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        return readFileAsDataUrl(file);
      }

      const mayHaveAlpha = file.type === "image/png" || file.type === "image/webp";
      let compressed = "";
      if (mayHaveAlpha) {
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const webpUrl = canvas.toDataURL("image/webp", quality);
        if (webpUrl.startsWith("data:image/webp")) {
          compressed = webpUrl;
        }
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
    if (key === CURRENT_USER_ID) {
      return {
        id: CURRENT_USER_ID,
        name: state.profile.name || "あなた",
        initial: String(state.profile.name || "あ").slice(0, 1),
        color: state.profile.avatarColor || AVATAR_COLORS[0],
        image: state.profile.avatarImage || ""
      };
    }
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

    const copyText = getCopyableMessageText(msg);
    mobileActionState = { roomId, msg, row };
    row.classList.add("is-longpress-target");
    if (mobileActionAnnounceBtn) {
      const room = state.rooms.find((item) => item.id === roomId);
      const isAssistant = msg.senderType === "assistant" || msg.type === "assistant";
      const isOwnMsg = Boolean(msg.senderUid && msg.senderUid === window.SoundwichAuth.uid);
      const canAnnounce = !isAssistant && (isOwnMsg || (room && room.createdBy === window.SoundwichAuth.uid));
      const announceable = canAnnounce && (msg.type !== "poll" || msg.isAnnouncement);
      mobileActionAnnounceBtn.hidden = !announceable;
      mobileActionAnnounceBtn.classList.toggle("is-liked", Boolean(msg.isAnnouncement));
      if (mobileActionAnnounceLabel) mobileActionAnnounceLabel.textContent = msg.isAnnouncement ? "アナウンス解除" : "アナウンス";
    }
    if (mobileActionCopyBtn) {
      mobileActionCopyBtn.hidden = !copyText;
    }
    mobileMsgActionMenu.hidden = false;

    const paneRect = chatPane.getBoundingClientRect();
    const bubbleRect = bubble.getBoundingClientRect();
    const menuWidth = mobileMsgActionMenu.offsetWidth || 210;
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
      if (e.target.closest("button, input, label, select, textarea, a")) return;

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
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
        clearTimer();
      }
    });

    bubble.addEventListener("pointerup", clearTimer);
    bubble.addEventListener("pointercancel", clearTimer);

    bubble.addEventListener("contextmenu", (e) => {
      if (isMobileLayoutActive()) {
        e.preventDefault();
      }
    });

    bubble.addEventListener(
      "click",
      (e) => {
        if (Date.now() < suppressNextBubbleClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
  }

  const roomRingColorCache = new Map();

  function hslToRgb(h, s, l) {
    const sn = s / 100;
    const ln = l / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0;
    let g = 0;
    let b = 0;
    if (h < 60) {
      r = c; g = x; b = 0;
    } else if (h < 120) {
      r = x; g = c; b = 0;
    } else if (h < 180) {
      r = 0; g = c; b = x;
    } else if (h < 240) {
      r = 0; g = x; b = c;
    } else if (h < 300) {
      r = x; g = 0; b = c;
    } else {
      r = c; g = 0; b = x;
    }
    return [
      Math.round((r + m) * 255),
      Math.round((g + m) * 255),
      Math.round((b + m) * 255)
    ];
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) {
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
      } else if (max === gn) {
        h = (bn - rn) / d + 2;
      } else {
        h = (rn - gn) / d + 4;
      }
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
        stops.push([
          parseInt(hex[0] + hex[0], 16),
          parseInt(hex[1] + hex[1], 16),
          parseInt(hex[2] + hex[2], 16)
        ]);
      } else if (hex.length >= 6) {
        stops.push([
          parseInt(hex.slice(0, 2), 16),
          parseInt(hex.slice(2, 4), 16),
          parseInt(hex.slice(4, 6), 16)
        ]);
      }
    }

    if (stops.length === 0) return null;
    const avg = stops.reduce(
      (acc, rgb) => [acc[0] + rgb[0], acc[1] + rgb[1], acc[2] + rgb[2]],
      [0, 0, 0]
    );
    return formatDarkenedRingFromRgb(
      avg[0] / stops.length,
      avg[1] / stops.length,
      avg[2] / stops.length
    );
  }

  function applySelectedRingColor(el, bgValue) {
    const targetBg = bgValue || BG_PRESETS[0].value;
    if (roomRingColorCache.has(targetBg)) {
      el.style.setProperty("--selected-ring-color", roomRingColorCache.get(targetBg));
      return;
    }

    const isImage =
      targetBg.startsWith("data:") ||
      targetBg.startsWith("http") ||
      targetBg.startsWith("blob:") ||
      targetBg.startsWith("/");

    if (!isImage) {
      const darkColor = extractColorStopsFromCss(targetBg) || "#1e293b";
      roomRingColorCache.set(targetBg, darkColor);
      el.style.setProperty("--selected-ring-color", darkColor);
      return;
    }

    el.style.setProperty("--selected-ring-color", "#1e293b");
    const img = new Image();
    if (!targetBg.startsWith("data:") && !targetBg.startsWith("blob:")) {
      img.crossOrigin = "anonymous";
    }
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
        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 128) continue;
          rSum += data[i];
          gSum += data[i + 1];
          bSum += data[i + 2];
          count += 1;
        }
        if (count > 0) {
          const darkColor = formatDarkenedRingFromRgb(rSum / count, gSum / count, bSum / count);
          roomRingColorCache.set(targetBg, darkColor);
          el.style.setProperty("--selected-ring-color", darkColor);
        }
      } catch {
        // ignore CORS errors
      }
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
    const isImage =
      bgValue.startsWith("data:") ||
      bgValue.startsWith("http") ||
      bgValue.startsWith("blob:") ||
      bgValue.startsWith("/");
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

  function applyChatPaneBackground(room) {
    if (!chatPane || !chatMessagesEl) return;
    if (room && room.isChildRoom) {
      chatPane.classList.add("is-child-room-pane");
      const bg = room.bgImage || BG_PRESETS[0].value;
      const isImage =
        bg.startsWith("data:") ||
        bg.startsWith("http") ||
        bg.startsWith("blob:") ||
        bg.startsWith("/");
      if (isImage) {
        chatPane.style.setProperty("--child-pane-bg", `url("${bg}")`);
      } else {
        chatPane.style.setProperty("--child-pane-bg", bg);
      }
    } else {
      chatPane.classList.remove("is-child-room-pane");
      chatPane.style.removeProperty("--child-pane-bg");
    }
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

  async function refreshPushUi() {
    if (!enablePushBtn || !pushStatusText) return;
    const status = await BACKEND.getPushStatus();
    if (pushIosHint) {
      pushIosHint.hidden = !status.needsHomeScreenOnIos;
    }
    if (!status.supported) {
      enablePushBtn.disabled = status.needsHomeScreenOnIos;
      enablePushBtn.textContent = "通知をONにする";
      pushStatusText.textContent = status.needsHomeScreenOnIos ? "ホーム画面に追加で有効化" : "このブラウザは非対応";
      return;
    }
    enablePushBtn.disabled = false;
    if (status.subscribed) {
      enablePushBtn.textContent = "通知をOFFにする";
      enablePushBtn.classList.remove("btn-primary");
      enablePushBtn.classList.add("btn-secondary");
      pushStatusText.textContent = "通知ON（この端末に届きます）";
    } else {
      enablePushBtn.textContent = "通知をONにする";
      enablePushBtn.classList.remove("btn-secondary");
      enablePushBtn.classList.add("btn-primary");
      pushStatusText.textContent = status.permission === "denied" ? "ブラウザ設定でブロック中" : "通知OFF";
    }
  }

  let didAutoPushInit = false;
  let gesturePushHandlerAttached = false;

  function attachFirstGesturePushEnable() {
    if (gesturePushHandlerAttached) return;
    gesturePushHandlerAttached = true;

    const onFirstGesture = (event) => {
      document.removeEventListener("click", onFirstGesture, true);
      if (isPushOptedOut()) return;
      if (enablePushBtn && event.target instanceof Node && enablePushBtn.contains(event.target)) return;
      if (!("Notification" in window) || Notification.permission !== "default") return;
      // Call synchronously inside the click handler so iOS/Safari preserves the user gesture
      BACKEND.enablePushNotifications()
        .then(() => refreshPushUi())
        .catch((error) => {
          console.warn("初回操作での通知ON:", error);
          refreshPushUi();
        });
    };

    document.addEventListener("click", onFirstGesture, true);
  }

  async function autoEnablePushOnStartup() {
    if (didAutoPushInit) return;
    didAutoPushInit = true;
    if (typeof BACKEND.getPushStatus !== "function" || typeof BACKEND.enablePushNotifications !== "function") return;
    if (isPushOptedOut()) {
      await refreshPushUi();
      return;
    }

    try {
      const status = await BACKEND.getPushStatus();
      if (!status.supported || status.subscribed || status.permission === "denied") {
        await refreshPushUi();
        return;
      }

      // 許可済み、または自動許可ダイアログを出せるブラウザではそのままONにする
      try {
        await BACKEND.enablePushNotifications();
      } catch (error) {
        console.warn("起動時の自動通知ON:", error);
      }

      const after = await BACKEND.getPushStatus();
      await refreshPushUi();

      // iOS PWA / Safari などユーザー操作が必須の環境では、最初のタップ/クリック時に許可を求める
      if (after.supported && !after.subscribed && after.permission === "default") {
        attachFirstGesturePushEnable();
      }
    } catch (error) {
      console.warn("通知ステータス確認:", error);
    }
  }

  function renderDeveloperModePanel() {
    if (!developerModePanel) return;
    const room = state.rooms.find((item) => item.id === state.selectedRoomId);
    const authorized = settingsTapCount >= 5 && room && room.createdBy === window.SoundwichAuth.uid;
    developerModePanel.hidden = !authorized;
    if (!authorized || !developerMemberList) return;
    developerMemberList.innerHTML = "";
    (room.members || []).filter((member) => member.uid !== window.SoundwichAuth.uid).forEach((member) => {
      const row = document.createElement("div"); row.className = "developer-member-row";
      const label = document.createElement("span"); label.textContent = `${member.name || "ユーザー"} (${member.id || ""})`;
      const remove = document.createElement("button"); remove.type = "button"; remove.className = "btn btn-danger btn-sm"; remove.textContent = "退出させる";
      remove.addEventListener("click", async () => {
        if (!confirm(`${member.name || "このメンバー"}をルームから退出させますか？`)) return;
        try { await BACKEND.removeRoomMember(room.id, member.uid); alert("メンバーを退出させました。"); }
        catch (error) { alert(`メンバーを退出させられませんでした: ${error.message}`); }
      });
      row.append(label, remove); developerMemberList.appendChild(row);
    });
  }

  function setTopDrawer(mode, forceOpen = false) {
    activeTopDrawer = (!forceOpen && activeTopDrawer === mode) ? null : mode;
    if (!activeTopDrawer) {
      topInlineDrawer.classList.remove("is-open");
      topInlineDrawer.setAttribute("aria-hidden", "true");
      return;
    }

    if (activeTopDrawer === "settings") {
      settingsUserIdDisplay.textContent = CURRENT_USER_ID;
      renderThemePaletteList();
      renderDeviceMode();
      renderDeveloperModePanel();
      refreshPushUi();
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

  function renderLinkPreviewCard(bubble, preview) {
    if (!preview || !preview.url || !preview.title) return;
    const card = document.createElement("a");
    card.className = "link-preview-card";
    card.href = preview.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    if (preview.image) {
      const thumb = document.createElement("img");
      thumb.className = "link-preview-thumb";
      thumb.src = preview.image;
      thumb.alt = "";
      thumb.loading = "lazy";
      thumb.addEventListener("error", () => thumb.remove());
      card.appendChild(thumb);
    }

    const body = document.createElement("div");
    body.className = "link-preview-body";

    const site = document.createElement("span");
    site.className = "link-preview-site";
    site.textContent = preview.siteName || new URL(preview.url).hostname;

    const title = document.createElement("strong");
    title.className = "link-preview-title";
    title.textContent = preview.title;

    body.append(site, title);

    if (preview.description) {
      const desc = document.createElement("span");
      desc.className = "link-preview-desc";
      desc.textContent = preview.description;
      body.appendChild(desc);
    }

    card.appendChild(body);
    bubble.appendChild(card);
  }

  function ensureLazyLinkPreview(url) {
    if (!url || linkPreviewCache.has(url) || linkPreviewInFlight.has(url)) return;
    linkPreviewInFlight.add(url);
    BACKEND.fetchLinkPreview(url)
      .then((preview) => {
        linkPreviewCache.set(url, preview || null);
        if (preview && preview.title) {
          const prevScroll = chatMessagesEl.scrollTop;
          const wasNearBottom = chatMessagesEl.scrollHeight - chatMessagesEl.scrollTop - chatMessagesEl.clientHeight < 60;
          renderChatPane();
          if (wasNearBottom) scrollChatToBottom();
          else chatMessagesEl.scrollTop = prevScroll;
        }
      })
      .catch(() => {
        linkPreviewCache.set(url, null);
      })
      .finally(() => {
        linkPreviewInFlight.delete(url);
      });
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
      geminiNote.textContent = "AIに質問";
      geminiButton.append(geminiAvatar, geminiLabel, geminiNote);
      geminiButton.addEventListener("mousedown", (event) => event.preventDefault());
      geminiButton.addEventListener("click", () => {
        const current = activeMentionMatch;
        if (!current) return;
        const mentionText = "@Gemini ";
        chatInput.value = chatInput.value.slice(0, current.start) + mentionText + chatInput.value.slice(current.end);
        const cursor = current.start + mentionText.length;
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
      button.addEventListener("click", () => {
        const current = activeMentionMatch;
        if (!current) return;
        const mentionText = `@${member.name || member.id} `;
        chatInput.value = chatInput.value.slice(0, current.start) + mentionText + chatInput.value.slice(current.end);
        const cursor = current.start + mentionText.length;
        chatInput.focus();
        chatInput.setSelectionRange(cursor, cursor);
        hideMentionSuggestions();
      });
      mentionSuggestionsEl.appendChild(button);
    });
    mentionSuggestionsEl.hidden = false;
  }

  function getRoomAnnouncements(roomId) {
    return (state.messagesByRoom[roomId] || [])
      .filter((msg) => msg.isAnnouncement && hasMessageContent(msg))
      .sort((a, b) => (Number(b.announcementAtMs || b.createdAtMs) || 0) - (Number(a.announcementAtMs || a.createdAtMs) || 0));
  }

  function getAnnouncementPreview(msg) {
    if (normalizeMessageText(msg?.text)) return normalizeMessageText(msg.text);
    if (msg?.poll?.question) return `投票：${msg.poll.question}`;
    if (msg?.roulette?.title) return `ルーレット：${msg.roulette.title}`;
    if (msg?.childRoomName) return `子チャット：${msg.childRoomName}`;
    if (getMessageImages(msg).length) return "画像・添付メッセージ";
    return "アナウンス";
  }

  function renderAnnouncementSection() {
    const roomId = state.selectedRoomId;
    const announcements = getRoomAnnouncements(roomId);
    if (!announcements.length) {
      chatAlarmSection.hidden = true;
      isAnnouncementExpanded = false;
      chatAlarmExpanded.classList.remove("is-open");
      chatAlarmExpanded.setAttribute("aria-hidden", "true");
      return;
    }

    const latest = announcements[0];
    const activeRoom = state.rooms.find((room) => room.id === roomId);
    chatAlarmTimeEl.textContent = latest.senderName || "ユーザー";
    chatAlarmTitleEl.textContent = getAnnouncementPreview(latest);
    chatAlarmMoreEl.textContent = isAnnouncementExpanded ? "閉じる ▴" : (announcements.length > 1 ? `他 ${announcements.length - 1}件 ▾` : "表示中 ▾");
    chatAlarmBar.setAttribute("aria-label", `アナウンス: ${latest.senderName || "ユーザー"} ${getAnnouncementPreview(latest)}`);
    chatAlarmBar.setAttribute("aria-expanded", String(isAnnouncementExpanded));
    chatAlarmSection.hidden = false;

    alarmListEl.innerHTML = "";
    announcements.forEach((msg) => {
      const item = document.createElement("div");
      item.className = "alarm-item announcement-item";
      const body = document.createElement("button");
      body.type = "button";
      body.className = "alarm-item-body announcement-item-body";
      const author = document.createElement("span");
      author.className = "alarm-item-time";
      author.textContent = `${msg.senderName || "ユーザー"} · ${msg.createdAt || ""}`;
      const text = document.createElement("span");
      text.className = "alarm-item-title";
      text.textContent = getAnnouncementPreview(msg);
      body.append(author, text);
      body.addEventListener("click", () => {
        isAnnouncementExpanded = false;
        renderAnnouncementSection();
        focusMessage(msg.id);
      });
      item.appendChild(body);

      if (msg.senderUid === window.SoundwichAuth.uid || activeRoom?.createdBy === window.SoundwichAuth.uid) {
        const unpin = document.createElement("button");
        unpin.type = "button";
        unpin.className = "alarm-delete-btn";
        unpin.textContent = "解除";
        unpin.setAttribute("aria-label", "アナウンスを解除");
        unpin.addEventListener("click", async () => {
          try { await BACKEND.setMessageAnnouncement(roomId, msg.id, false); }
          catch (error) { alert(`アナウンスを解除できませんでした: ${error.message}`); }
        });
        item.appendChild(unpin);
      }
      alarmListEl.appendChild(item);
    });

    chatAlarmExpanded.classList.toggle("is-open", isAnnouncementExpanded);
    chatAlarmExpanded.setAttribute("aria-hidden", String(!isAnnouncementExpanded));
    scheduleLiquidGlassUpdate();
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

  function setUserProfileBackdropImage(image) {
    if (!userProfileModal) return;
    if (image) {
      userProfileModal.style.setProperty("--profile-blur-image", `url("${String(image).replace(/"/g, "%22")}")`);
      userProfileModal.classList.add("has-profile-image");
    } else {
      userProfileModal.style.removeProperty("--profile-blur-image");
      userProfileModal.classList.remove("has-profile-image");
    }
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
    setUserProfileBackdropImage(fallbackProfile.image || "");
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
      setUserProfileBackdropImage(state.profile.avatarImage || "");
      return;
    }
    try {
      const profile = await BACKEND.getPublicProfileById(id);
      if (!profile) {
        userProfileStatus.textContent = "公開プロフィールが見つかりませんでした。";
        return;
      }
      userProfileName.textContent = profile.name || fallbackProfile.name || "ユーザー";
      userProfileBio.textContent = profile.bio || "自己紹介はまだありません。";
      userProfileId.textContent = profile.id || id;
      renderAvatarElement(userProfileAvatar, {
        name: profile.name,
        color: profile.color,
        image: profile.image
      });
      setUserProfileBackdropImage(profile.image || "");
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
    const img = ctx.createImageData(w, h);

    const sdf = (x, y) => {
      const qx = Math.abs(x - w / 2) - (w / 2 - r);
      const qy = Math.abs(y - h / 2) - (h / 2 - r);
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
          const t = 1 - inset / bezel;
          const strength = t * t;
          dx = (-nx / len) * strength;
          dy = (-ny / len) * strength;
        }
        const i = (y * w + x) * 4;
        img.data[i] = 128 + dx * 127;
        img.data[i + 1] = 128 + dy * 127;
        img.data[i + 2] = 128;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL();
  }

  function applyGlassRefractMap(el, mapId, key, radius, bezel, refractClass, shouldEnable) {
    if (!el) return;
    const isChromium =
      navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium") ?? false;
    if (!isChromium || !shouldEnable) {
      el.classList.remove(refractClass);
      return;
    }
    const w = Math.round(el.offsetWidth || el.getBoundingClientRect().width);
    const h = Math.round(el.offsetHeight || el.getBoundingClientRect().height);
    if (w < 12 || h < 12) {
      el.classList.remove(refractClass);
      return;
    }
    const mapEl = document.getElementById(mapId);
    if (!mapEl) return;

    const r = Math.min(radius, Math.floor(Math.min(w, h) / 2));
    const b = Math.min(bezel, Math.floor(Math.min(w, h) / 2));
    const sizeKey = `${w}x${h}x${r}`;
    if (glassLastSize[key] !== sizeKey) {
      glassLastSize[key] = sizeKey;
      mapEl.setAttribute("width", String(w));
      mapEl.setAttribute("height", String(h));
      mapEl.setAttribute("href", makeDisplacementMap(w, h, r, b));
    }
    el.classList.add(refractClass);
  }

  function scheduleLiquidGlassUpdate() {
    if (glassRafId) cancelAnimationFrame(glassRafId);
    glassRafId = requestAnimationFrame(() => {
      glassRafId = 0;
      const inMobileChat = isMobileLayoutActive() && Boolean(state.isMobileChatOpen);
      applyGlassRefractMap(chatAlarmSection, "lg-map-announcement", "announcement", 22, 18, "is-refracting-announcement", inMobileChat && !chatAlarmSection.hidden);
      applyGlassRefractMap(chatHeader, "lg-map-header", "header", 40, 20, "is-refracting-header", inMobileChat && Boolean(isMobileBarOpen));
      applyGlassRefractMap(mobileMsgActionMenu, "lg-map-menu", "menu", 24, 16, "is-refracting-menu", Boolean(mobileMsgActionMenu && !mobileMsgActionMenu.hidden));
      applyGlassRefractMap(addRoomChooser, "lg-map-chooser", "chooser", 30, 16, "is-refracting-chooser", Boolean(isAddRoomChooserOpen));
    });
  }

  // iPhone PWAでのスクロール震え対策：キーボードが開いていないときはvisualViewportの揺れを無視する
  function syncMobileViewportForKeyboard() {
    const mode = state.deviceMode || "auto";
    const isAutoMobile = mode === "auto" && window.innerWidth <= 768;
    const vv = window.visualViewport;
    if (!isAutoMobile || !vv) {
      viewportStage.style.removeProperty("--app-vv-height");
      viewportStage.style.removeProperty("--app-vv-offset-top");
      appFrame.classList.remove("is-keyboard-open");
      wasMobileKeyboardOpen = false;
      lastKeyboardHeight = 0;
      return;
    }

    const isKeyboardOpen = vv.height < window.innerHeight * 0.84;
    if (!isKeyboardOpen) {
      viewportStage.style.removeProperty("--app-vv-height");
      viewportStage.style.setProperty("--app-vv-offset-top", "0px");
      appFrame.classList.remove("is-keyboard-open");
      wasMobileKeyboardOpen = false;
      lastKeyboardHeight = 0;
      return;
    }

    const roundedH = Math.round(vv.height);
    if (Math.abs(roundedH - lastKeyboardHeight) >= 8 || !wasMobileKeyboardOpen) {
      lastKeyboardHeight = roundedH;
      viewportStage.style.setProperty("--app-vv-height", `${roundedH}px`);
    }
    viewportStage.style.setProperty("--app-vv-offset-top", `${Math.max(0, Math.round(vv.offsetTop))}px`);
    appFrame.classList.add("is-keyboard-open");
    if (!wasMobileKeyboardOpen && document.activeElement === chatInput) {
      requestAnimationFrame(() => scrollChatToBottom());
    }
    wasMobileKeyboardOpen = true;
    scheduleLiquidGlassUpdate();
  }

  function syncScrollableContainers() {
    [chatMessagesEl, roomListEl].forEach((el) => {
      if (!el) return;
      const needsScroll = el.scrollHeight > el.clientHeight + 2;
      el.classList.toggle("is-non-scrollable", !needsScroll);
    });
    updateScrollBottomButton();
  }

  function updateScrollBottomButton() {
    if (!chatScrollBottomBtn || !chatMessagesEl) return;
    const scrollable = chatMessagesEl.scrollHeight > chatMessagesEl.clientHeight + 24;
    const distance = chatMessagesEl.scrollHeight - chatMessagesEl.scrollTop - chatMessagesEl.clientHeight;
    chatScrollBottomBtn.hidden = !(scrollable && distance > 80);
  }

  function renderHeaderStateClasses() {
    const mobile = isMobileLayoutActive();
    appFrame.classList.toggle("is-mobile-chat", Boolean(state.isMobileChatOpen));
    appFrame.classList.toggle("is-mobile-bar-open", Boolean(isMobileBarOpen));
    appFrame.classList.toggle("is-pc-header-collapsed", !mobile && Boolean(isPcHeaderCollapsed));
    const expanded = mobile ? isMobileBarOpen : !isPcHeaderCollapsed;
    chatDotsBtn.setAttribute("aria-expanded", String(expanded));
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

  async function handleRoomDeleteOrLeave(roomId) {
    const room = state.rooms.find((item) => item.id === roomId);
    if (!room) return;
    const isOwner = isRoomOwnerUser(room);

    if (isOwner) {
      const hasChildren = !room.isChildRoom && state.rooms.some((r) => r.parentRoomId === room.id);
      const confirmMsg = hasChildren
        ? `「${room.name}」を完全に削除しますか？\n中の子チャット・メッセージ・予約コメントも全員の画面から削除され、元に戻せません。`
        : `「${room.name}」を完全に削除しますか？\nすべてのメッセージ・予約コメントも全員の画面から削除され、元に戻せません。`;
      if (!confirm(confirmMsg)) return;
      try {
        await BACKEND.deleteRoom(room.id);
        const removedIds = new Set([room.id]);
        if (!room.isChildRoom) {
          state.rooms.forEach((r) => {
            if (r.parentRoomId === room.id) removedIds.add(r.id);
          });
        }
        state.rooms = state.rooms.filter((item) => !removedIds.has(item.id));
        removedIds.forEach((id) => {
          delete state.messagesByRoom[id];
          delete state.schedulesByRoom[id];
        });
        if (removedIds.has(state.selectedRoomId)) {
          state.selectedRoomId = state.rooms[0]?.id || "";
          if (!state.selectedRoomId || isMobileLayoutActive()) state.isMobileChatOpen = false;
        }
        saveState();
        setChatDrawer(null);
        setComposerDrawer(null);
        renderRoomList();
        renderChatPane();
      } catch (error) {
        alert(`削除できませんでした: ${error.message}`);
      }
      return;
    }

    const leaveMsg = room.isChildRoom
      ? `子チャット「${room.name}」から退出しますか？`
      : `「${room.name}」から退出しますか？\n再参加するにはトークIDが必要です。`;
    if (!confirm(leaveMsg)) return;
    try {
      await withLoader(() => BACKEND.leaveRoom(room.id));
      state.rooms = state.rooms.filter((item) => item.id !== room.id);
      delete state.messagesByRoom[room.id];
      delete state.schedulesByRoom[room.id];
      if (state.selectedRoomId === room.id) {
        state.selectedRoomId = state.rooms[0]?.id || "";
        if (!state.selectedRoomId || isMobileLayoutActive()) state.isMobileChatOpen = false;
      }
      saveState();
      setChatDrawer(null);
      setComposerDrawer(null);
      renderRoomList();
      renderChatPane();
    } catch (error) {
      alert(`ルームから退出できませんでした: ${error.message}`);
    }
  }

  function buildRoomHierarchy() {
    const ordered = getOrderedRooms();
    const roomById = new Map(ordered.map((r) => [r.id, r]));
    const childrenByParent = new Map();
    const topLevelRooms = [];

    ordered.forEach((room) => {
      if (room.isChildRoom && room.parentRoomId && roomById.has(room.parentRoomId)) {
        if (!childrenByParent.has(room.parentRoomId)) {
          childrenByParent.set(room.parentRoomId, []);
        }
        childrenByParent.get(room.parentRoomId).push(room);
      } else {
        topLevelRooms.push(room);
      }
    });

    return { topLevelRooms, childrenByParent };
  }

  function ensureSelectedChildExpanded() {
    const selected = state.rooms.find((r) => r.id === state.selectedRoomId);
    if (selected && selected.isChildRoom && selected.parentRoomId) {
      expandedParentRoomIds.add(selected.parentRoomId);
    }
  }

  function toggleParentExpanded(parentId) {
    if (expandedParentRoomIds.has(parentId)) {
      expandedParentRoomIds.delete(parentId);
    } else {
      expandedParentRoomIds.add(parentId);
    }
    renderRoomList();
  }

  const TRASH_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;
  const LEAVE_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`;

  function createRoomCardElement(room, { children = [], isExpanded = false, isChild = false } = {}) {
    const hasChildren = !isChild && children.length > 0;
    const isOwner = isRoomOwnerUser(room);
    const card = document.createElement("div");
    card.className =
      "room-card" +
      (room.id === state.selectedRoomId ? " is-selected" : "") +
      (room.pinned ? " is-pinned" : "") +
      (hasChildren ? " has-children" : "") +
      (isExpanded ? " is-expanded" : "") +
      (isChild ? " is-child-card" : "");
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
            ${isChild
        ? ""
        : `<button type="button" class="room-card-add-child" title="子チャットを追加" aria-label="子チャットを追加">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                  <button type="button" class="pin-btn ${room.pinned ? "is-pinned" : ""}" title="${room.pinned ? "ピン止め解除" : "上部にピン止め"}" aria-label="${room.pinned ? "ピン止め解除" : "上部にピン止め"}" aria-pressed="${Boolean(room.pinned)}">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 17v5"></path>
                      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path>
                    </svg>
                  </button>`
      }
            <button type="button" class="room-card-edit" title="背景や名前を変更" aria-label="ルームを編集">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
            </button>
            <button type="button" class="room-card-danger ${isOwner ? "is-delete" : "is-leave"}" title="${isOwner ? "ルームを削除" : "ルームから退出"}" aria-label="${isOwner ? "ルームを削除" : "ルームから退出"}">
              ${isOwner ? TRASH_SVG : LEAVE_SVG}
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
          ${showMembers
        ? `<span class="stat-item" title="入っている人数">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>${room.memberCount}</span>
                </span>`
        : ""
      }
          ${hasChildren
        ? `<button type="button" class="room-stack-badge" title="${isExpanded ? "子チャットをたたむ" : "子チャットを展開"}" aria-expanded="${isExpanded}">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="14" height="11" rx="2"></rect>
                    <path d="M7 19h11a2 2 0 0 0 2-2V8"></path>
                  </svg>
                  <span>子 ${children.length}</span>
                  <svg class="room-stack-chevron" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>`
        : ""
      }
        </div>
      </div>
    `;

    card.querySelector(".room-card-name").textContent = isChild ? `↳ ${room.name}` : room.name;

    const handleCardActivate = () => {
      if (hasChildren) {
        if (!isExpanded) {
          expandedParentRoomIds.add(room.id);
          if (isMobileLayoutActive()) {
            renderRoomList();
            return;
          }
          selectRoom(room.id);
          return;
        }
        if (!isMobileLayoutActive() && state.selectedRoomId === room.id) {
          expandedParentRoomIds.delete(room.id);
          renderRoomList();
          return;
        }
      }
      selectRoom(room.id);
    };

    card.addEventListener("click", (e) => {
      if (e.target.closest(".room-card-edit, .pin-btn, .room-stack-badge, .room-card-danger, .room-card-add-child")) return;
      handleCardActivate();
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleCardActivate();
      }
    });

    const stackBadge = card.querySelector(".room-stack-badge");
    if (stackBadge) {
      stackBadge.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleParentExpanded(room.id);
      });
    }

    const addChildBtn = card.querySelector(".room-card-add-child");
    if (addChildBtn) {
      addChildBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openChildChatDrawer(room.id);
      });
    }

    const pinBtn = card.querySelector(".pin-btn");
    if (pinBtn) {
      pinBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleRoomPin(room.id);
      });
    }

    card.querySelector(".room-card-edit").addEventListener("click", (e) => {
      e.stopPropagation();
      openSidebarRoomPanel("edit", room.id);
    });

    card.querySelector(".room-card-danger").addEventListener("click", (e) => {
      e.stopPropagation();
      handleRoomDeleteOrLeave(room.id);
    });

    return card;
  }

  function renderRoomList() {
    roomListEl.innerHTML = "";
    if (state.rooms.length === 0) {
      const empty = document.createElement("div");
      empty.className = "room-list-empty";
      empty.textContent = "＋からルームを作成するか、トークIDで参加してください。";
      roomListEl.appendChild(empty);
      requestAnimationFrame(syncScrollableContainers);
      return;
    }

    ensureSelectedChildExpanded();
    const { topLevelRooms, childrenByParent } = buildRoomHierarchy();

    topLevelRooms.forEach((room) => {
      const children = childrenByParent.get(room.id) || [];
      const hasChildren = children.length > 0;
      const isExpanded = hasChildren && expandedParentRoomIds.has(room.id);

      const group = document.createElement("div");
      group.className =
        "room-group" +
        (hasChildren ? " is-has-children" : "") +
        (isExpanded ? " is-expanded" : "");

      const stackWrap = document.createElement("div");
      stackWrap.className = "room-card-stack";

      if (hasChildren && !isExpanded) {
        const layerCount = Math.min(2, children.length);
        stackWrap.classList.add(layerCount === 1 ? "has-stack-1" : "has-stack-2");
        for (let i = layerCount; i >= 1; i -= 1) {
          const backCard = document.createElement("div");
          backCard.className = `room-stack-back is-layer-${i}`;
          applyRoomBackground(backCard, children[i - 1]?.bgImage || room.bgImage);
          backCard.setAttribute("aria-hidden", "true");
          stackWrap.appendChild(backCard);
        }
      }

      stackWrap.appendChild(createRoomCardElement(room, { children, isExpanded, isChild: false }));
      group.appendChild(stackWrap);

      if (hasChildren) {
        const childrenAccordion = document.createElement("div");
        childrenAccordion.className = "room-children-accordion" + (isExpanded ? " is-open" : "");
        childrenAccordion.setAttribute("aria-hidden", String(!isExpanded));

        const childrenInner = document.createElement("div");
        childrenInner.className = "room-children-inner";

        const childrenList = document.createElement("div");
        childrenList.className = "room-children-list";

        children.forEach((child) => {
          const childItem = document.createElement("div");
          childItem.className = "room-child-item";
          childItem.appendChild(createRoomCardElement(child, { isChild: true }));
          childrenList.appendChild(childItem);
        });

        childrenInner.appendChild(childrenList);
        childrenAccordion.appendChild(childrenInner);
        group.appendChild(childrenAccordion);
      }

      roomListEl.appendChild(group);
    });

    requestAnimationFrame(syncScrollableContainers);
  }

  function updateHeaderRoomActionButtons(room) {
    const isOwner = isRoomOwnerUser(room);
    if (headerRoomActionBtn) {
      headerRoomActionBtn.innerHTML = isOwner
        ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`
        : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`;
      headerRoomActionBtn.title = isOwner ? "このルームを削除" : "このルームから退出";
      headerRoomActionBtn.setAttribute("aria-label", isOwner ? "このルームを削除" : "このルームから退出");
    }
    if (leaveRoomBtn) {
      leaveRoomBtn.textContent = isOwner ? "このルームを削除（全員から消去）" : "このルームから退出";
    }
  }

  function getMessageReactionEntries(msg) {
    const assets = window.SOUNDWICH_REACTIONS || [];
    const assetMap = new Map(assets.map((a) => [a.id, a]));
    if (Array.isArray(msg.reactionDetails) && msg.reactionDetails.length > 0) {
      return msg.reactionDetails
        .filter((d) => d && assetMap.has(d.reactionId) && d.publicId)
        .map((d) => ({
          reactionId: d.reactionId,
          publicId: d.publicId,
          asset: assetMap.get(d.reactionId)
        }));
    }
    const entries = [];
    const raw = msg.reactions && typeof msg.reactions === "object" ? msg.reactions : {};
    Object.entries(raw).forEach(([reactionId, users]) => {
      const asset = assetMap.get(reactionId);
      if (!asset || !Array.isArray(users)) return;
      users.forEach((publicId) => {
        if (publicId) entries.push({ reactionId, publicId, asset });
      });
    });
    return entries;
  }

  function renderChatPane() {
    const room = state.rooms.find((r) => r.id === state.selectedRoomId) || state.rooms[0];
    if (!room) {
      state.selectedRoomId = "";
      chatRoomTitleEl.textContent = "ルーム未選択";
      chatRoomSubEl.textContent = "";
      chatRoomIdBtn.hidden = true;
      if (headerRoomActionBtn) headerRoomActionBtn.hidden = true;
      applyChatPaneBackground(null);
      chatMessagesEl.innerHTML = "";
      const empty = document.createElement("div");
      empty.className = "chat-empty-state";
      empty.textContent = "左下の＋からトークルームを作成するか、招待されたトークIDで参加してください。";
      chatMessagesEl.appendChild(empty);
      chatAlarmSection.hidden = true;
      appMain.classList.remove("is-chat-open");
      renderHeaderStateClasses();
      requestAnimationFrame(syncScrollableContainers);
      return;
    }
    chatRoomIdBtn.hidden = Boolean(room.isChildRoom || !room.talkId);
    if (headerRoomActionBtn) headerRoomActionBtn.hidden = false;
    state.selectedRoomId = room.id;
    appMain.classList.toggle("is-chat-open", Boolean(state.isMobileChatOpen));
    renderHeaderStateClasses();

    chatRoomTitleEl.textContent = room.name;
    if (openChildChatBtn) openChildChatBtn.hidden = Boolean(room.isChildRoom);
    chatRoomIdBtn.textContent = `ID: ${room.talkId || room.id}`;
    chatRoomSubEl.textContent = Number(room.memberCount) > 0 ? `${room.memberCount}人` : "";
    updateHeaderRoomActionButtons(room);
    applyChatPaneBackground(room);

    renderAnnouncementSection();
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
      const canAnnounceMessage = canManageMessage || (!isAssistant && room.createdBy === window.SoundwichAuth.uid);
      const originalSenderName = msg.senderName || msg.sender || "ユーザー";
      const senderProfile = resolveMessageSenderProfile(msg, originalSenderName, room);
      const senderName = senderProfile.name || originalSenderName;
      const msgTime = msg.createdAt || msg.time || "";
      const msgImages = getMessageImages(msg);
      const msgType = msg.type || (msg.poll ? "poll" : msg.roulette ? "roulette" : msg.childRoomId ? "childChat" : msgImages.length > 0 ? "image" : "text");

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

        otherLayout.appendChild(senderAvatar);
        otherLayout.appendChild(bodyCol);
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
        (msgType === "childChat" ? " bubble-child-chat" : "") +
        (msgImages.length > 0 && !normalizeMessageText(msg.text) && !msg.replyTo && msgType !== "poll"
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
        quote.appendChild(qSender);
        quote.appendChild(qText);
        quote.addEventListener("click", () => focusMessage(msg.replyTo.id));
        bubble.appendChild(quote);
      }

      if (msgType === "poll" && msg.poll) {
        renderPollInsideBubble(bubble, room.id, msg, isMe);
      } else if (msgType === "roulette" && msg.roulette) {
        renderRouletteInsideBubble(bubble, msg);
      } else if (msgType === "childChat" && msg.childRoomId) {
        const childRoom = state.rooms.find((r) => r.id === msg.childRoomId);
        const childCard = document.createElement("button");
        childCard.type = "button";
        childCard.className = "child-chat-card";
        childCard.innerHTML =
          '<span class="child-chat-card-bg" aria-hidden="true"></span>' +
          '<span class="child-chat-card-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="4" y="4" width="13" height="11" rx="2.5"></rect>' +
          '<path d="M9 19h9a2 2 0 0 0 2-2V9"></path>' +
          '</svg>' +
          '</span>' +
          '<span class="child-chat-card-copy"><strong></strong><small>子チャットを開く</small></span>' +
          '<span class="child-chat-card-arrow" aria-hidden="true">›</span>';
        childCard.querySelector("strong").textContent = childRoom?.name || msg.childRoomName || "子チャット";
        const bgLayer = childCard.querySelector(".child-chat-card-bg");
        applyRoomBackground(bgLayer, childRoom?.bgImage || room.bgImage);
        childCard.addEventListener("click", () => {
          const child = state.rooms.find((r) => r.id === msg.childRoomId);
          if (!child) { alert("子チャットを読み込めません。親ルームのメンバーとして参加しているか確認してください。"); return; }
          expandedParentRoomIds.add(room.id);
          state.selectedRoomId = child.id;
          state.isMobileChatOpen = true;
          saveState();
          renderRoomList();
          renderChatPane();
          scrollChatToBottom();
        });
        bubble.appendChild(childCard);
      } else {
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
              if (expandedLongTextMsgIds.has(msg.id)) {
                expandedLongTextMsgIds.delete(msg.id);
              } else {
                expandedLongTextMsgIds.add(msg.id);
              }
              renderChatPane();
              chatMessagesEl.scrollTop = prevScrollTop;
            });
            bubble.appendChild(expandBtn);
          }

          const firstUrl = extractFirstUrl(msg.text);
          const ytId = firstUrl ? getYouTubeId(firstUrl) : "";
          if (ytId) {
            renderYouTubeEmbed(bubble, ytId);
          } else if (firstUrl) {
            const resolvedPreview = msg.linkPreview || linkPreviewCache.get(firstUrl);
            if (resolvedPreview && resolvedPreview.title) {
              renderLinkPreviewCard(bubble, resolvedPreview);
            } else if (!msg.linkPreview && !linkPreviewCache.has(firstUrl)) {
              ensureLazyLinkPreview(firstUrl);
            }
          }
        }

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

      attachMobileLongPress(bubble, row, room.id, msg);
      wrap.appendChild(bubble);
      bodyTarget.appendChild(wrap);

      const metaRow = document.createElement("div");
      metaRow.className = "comment-meta-row";

      const reactionStrip = document.createElement("div");
      reactionStrip.className = "reaction-strip";
      const currentReactions = msg.reactions && typeof msg.reactions === "object" ? msg.reactions : {};
      const allReactionEntries = getMessageReactionEntries(msg);
      const visibleReactionEntries = allReactionEntries.slice(0, 5);

      if (visibleReactionEntries.length > 0) {
        const stackWrap = document.createElement("div");
        stackWrap.className = "reaction-stack-wrap";

        const stackBtn = document.createElement("button");
        stackBtn.type = "button";
        stackBtn.className = "reaction-stack-btn";
        stackBtn.title = "タップしてリアクションした人を見る";
        stackBtn.setAttribute("aria-label", `リアクション ${allReactionEntries.length}件の詳細を見る`);
        stackBtn.setAttribute("aria-expanded", String(openReactionDetailMsgId === msg.id));

        visibleReactionEntries.forEach((entry) => {
          const iconSpan = document.createElement("span");
          iconSpan.className = "reaction-overlap-icon" + (entry.publicId === CURRENT_USER_ID ? " is-mine" : "");
          iconSpan.appendChild(createReactionCanvas(entry.asset));
          stackBtn.appendChild(iconSpan);
        });

        const detailPopover = document.createElement("div");
        detailPopover.className = "reaction-detail-popover";
        detailPopover.hidden = openReactionDetailMsgId !== msg.id;

        const buildDetailItems = () => {
          detailPopover.innerHTML = "";
          const head = document.createElement("div");
          head.className = "reaction-detail-head";
          head.textContent = `リアクション (${allReactionEntries.length})`;
          detailPopover.appendChild(head);

          allReactionEntries.forEach((entry) => {
            const reader = resolveReaderInfo(entry.publicId, room) || { name: entry.publicId, color: AVATAR_COLORS[0], image: "" };
            const rowItem = document.createElement("div");
            rowItem.className = "reaction-detail-row" + (entry.publicId === CURRENT_USER_ID ? " is-mine" : "");

            const av = document.createElement("span");
            av.className = "reaction-detail-avatar";
            applyReaderAvatar(av, reader);

            const nameSpan = document.createElement("span");
            nameSpan.className = "reaction-detail-name";
            nameSpan.textContent = entry.publicId === CURRENT_USER_ID ? `${reader.name}（あなた）` : reader.name;

            const reactIcon = createReactionCanvas(entry.asset);
            reactIcon.classList.add("reaction-detail-emoji");

            rowItem.append(av, nameSpan, reactIcon);

            if (entry.publicId === CURRENT_USER_ID) {
              const removeBtn = document.createElement("button");
              removeBtn.type = "button";
              removeBtn.className = "reaction-detail-remove";
              removeBtn.textContent = "解除";
              removeBtn.addEventListener("click", (ev) => {
                ev.stopPropagation();
                closeAllReactionPopups();
                toggleMessageReaction(room.id, msg, entry.reactionId);
              });
              rowItem.appendChild(removeBtn);
            }
            detailPopover.appendChild(rowItem);
          });
        };

        if (!detailPopover.hidden) buildDetailItems();

        stackBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const willOpen = detailPopover.hidden;
          closeAllReactionPopups();
          if (willOpen) {
            buildDetailItems();
            openReactionDetailMsgId = msg.id;
            const btnRect = stackBtn.getBoundingClientRect();
            const listRect = chatMessagesEl.getBoundingClientRect();
            detailPopover.classList.toggle("is-below", btnRect.top - listRect.top < 140);
            detailPopover.hidden = false;
          }
        });

        stackWrap.append(stackBtn, detailPopover);
        stackWrap.classList.add("is-top");
        wrap.classList.add("has-top-reactions");
        wrap.appendChild(stackWrap);
      }

      const addReactionBtn = document.createElement("button");
      addReactionBtn.type = "button";
      addReactionBtn.className = "reaction-add-btn";
      addReactionBtn.title = "リアクションを追加";
      addReactionBtn.setAttribute("aria-label", "リアクションを追加");
      addReactionBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"></path><circle cx="9.25" cy="9.75" r="0.85" fill="currentColor" stroke="none"></circle><circle cx="14.75" cy="9.75" r="0.85" fill="currentColor" stroke="none"></circle></svg>`;

      const reactionPicker = document.createElement("div");
      reactionPicker.className = "reaction-picker";
      reactionPicker.hidden = openReactionPickerMsgId !== msg.id;

      const buildReactionPickerItems = () => {
        if (reactionPicker.childNodes.length > 0) return;
        (window.SOUNDWICH_REACTIONS || []).forEach((asset) => {
          const pick = document.createElement("button");
          pick.type = "button";
          pick.className = "reaction-pick";
          pick.title = asset.name;
          pick.setAttribute("aria-label", asset.name);
          const myCurrent = Array.isArray(currentReactions[asset.id]) && currentReactions[asset.id].includes(CURRENT_USER_ID);
          if (myCurrent) pick.classList.add("is-selected");
          pick.appendChild(createReactionCanvas(asset));
          pick.addEventListener("click", (ev) => {
            ev.stopPropagation();
            closeAllReactionPopups();
            toggleMessageReaction(room.id, msg, asset.id);
          });
          reactionPicker.appendChild(pick);
        });
      };

      if (!reactionPicker.hidden) buildReactionPickerItems();

      addReactionBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const willOpen = reactionPicker.hidden;
        closeAllReactionPopups();
        if (willOpen) {
          buildReactionPickerItems();
          openReactionPickerMsgId = msg.id;
          const btnRect = addReactionBtn.getBoundingClientRect();
          const listRect = chatMessagesEl.getBoundingClientRect();
          reactionPicker.classList.toggle("is-below", btnRect.top - listRect.top < 64);
          reactionPicker.hidden = false;
        }
      });

      reactionStrip.append(addReactionBtn, reactionPicker);
      metaRow.appendChild(reactionStrip);

      const replyBtn = document.createElement("button");
      replyBtn.type = "button";
      replyBtn.className = "yt-reply-btn";
      replyBtn.title = "返信";
      replyBtn.setAttribute("aria-label", "返信");
      replyBtn.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>`;
      replyBtn.addEventListener("click", () => setReplyTarget(msg));
      metaRow.appendChild(replyBtn);

      if (canAnnounceMessage) {
        if (msgType !== "poll" || msg.isAnnouncement) {
          const announceBtn = document.createElement("button");
          announceBtn.type = "button";
          announceBtn.className = "yt-announce-btn" + (msg.isAnnouncement ? " is-active" : "");
          announceBtn.title = msg.isAnnouncement ? "アナウンスを解除" : "このコメントをアナウンスにする";
          announceBtn.setAttribute("aria-label", msg.isAnnouncement ? "アナウンスを解除" : "このコメントをアナウンスにする");
          announceBtn.setAttribute("aria-pressed", String(Boolean(msg.isAnnouncement)));
          announceBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10v4h4l5 4V6l-5 4H3z"></path><path d="M16 9a5 5 0 0 1 0 6"></path>${msg.isAnnouncement ? '<path d="M19 6a9 9 0 0 1 0 12"></path>' : ""}</svg>`;
          announceBtn.addEventListener("click", async () => {
            try {
              await BACKEND.setMessageAnnouncement(room.id, msg.id, !msg.isAnnouncement);
            } catch (error) {
              alert(`アナウンスを変更できませんでした: ${error.message}`);
            }
          });
          metaRow.appendChild(announceBtn);
        }
      }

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
        const visibleReaders = hasOverflow
          ? resolvedReaders.slice(0, MAX_VISIBLE_READ_AVATARS)
          : resolvedReaders;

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
            if (expandedReadReceiptMsgIds.has(msg.id)) {
              expandedReadReceiptMsgIds.delete(msg.id);
            } else {
              expandedReadReceiptMsgIds.add(msg.id);
            }
            renderChatPane();
            chatMessagesEl.scrollTop = prevScrollTop;
          });
          receiptRow.appendChild(moreBtn);
        }

        if (msgTime) {
          const timeEl = document.createElement("span");
          timeEl.className = "message-time";
          const prefix = msg.isScheduled ? "予約 · " : "";
          timeEl.textContent = msg.edited ? `${prefix}${msgTime} · 編集済み` : `${prefix}${msgTime}`;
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
          item.appendChild(dot);
          item.appendChild(nameSpan);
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
      bubble.style.whiteSpace = "pre-line";
      bubble.textContent = (geminiStatusByRoom.get(room.id) || ["Geminiに接続中…"]).join("\n");
      layout.append(avatar, bubble);
      pending.appendChild(layout);
      chatMessagesEl.appendChild(pending);
    }

    requestAnimationFrame(syncScrollableContainers);
  }

  function createReactionCanvas(asset) {
    const icon = document.createElement("span");
    icon.className = "reaction-pixel-art";
    icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${asset.svg || ""}</svg>`;
    return icon;
  }

  async function toggleMessageReaction(roomId, msg, reactionId) {
    const previousReactions = JSON.parse(JSON.stringify(msg.reactions || {}));
    const previousDetails = JSON.parse(JSON.stringify(msg.reactionDetails || []));
    const prevEntries = msg.reactions && typeof msg.reactions === "object" ? msg.reactions : {};
    const alreadyHadThis = Array.isArray(prevEntries[reactionId]) && prevEntries[reactionId].includes(CURRENT_USER_ID);
    const reactions = {};

    Object.entries(prevEntries).forEach(([key, users]) => {
      if (!Array.isArray(users)) return;
      const filtered = users.filter((id) => id !== CURRENT_USER_ID);
      if (filtered.length > 0) reactions[key] = filtered;
    });

    const nextDetails = (Array.isArray(msg.reactionDetails) ? msg.reactionDetails : [])
      .filter((item) => item && item.publicId !== CURRENT_USER_ID);

    if (!alreadyHadThis) {
      reactions[reactionId] = [...(reactions[reactionId] || []), CURRENT_USER_ID];
      nextDetails.push({
        reactionId,
        publicId: CURRENT_USER_ID,
        uid: window.SoundwichAuth.uid,
        createdAtMs: Date.now()
      });
    }

    msg.reactions = reactions;
    msg.reactionDetails = nextDetails;
    closeAllReactionPopups();
    renderChatPane();
    try {
      await BACKEND.toggleReaction(roomId, msg.id, reactionId);
    } catch (error) {
      msg.reactions = previousReactions;
      msg.reactionDetails = previousDetails;
      renderChatPane();
      alert(`リアクションを保存できませんでした: ${error.message}`);
    }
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
      btn.className =
        "poll-option" +
        (showResults && votedByMe ? " is-voted" : "") +
        (!showResults && votedByMe ? " is-pending" : "");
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
      left.appendChild(check);

      const label = document.createElement("span");
      label.className = "poll-option-label";
      label.textContent = opt.label;
      left.appendChild(label);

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

  function scrollChatToBottom(smooth = false) {
    if (smooth) {
      chatMessagesEl.scrollTo({ top: chatMessagesEl.scrollHeight, behavior: "smooth" });
    } else {
      chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
    }
    updateScrollBottomButton();
  }

  if (chatScrollBottomBtn) chatScrollBottomBtn.addEventListener("click", () => scrollChatToBottom(true));
  chatMessagesEl.addEventListener("scroll", updateScrollBottomButton, { passive: true });
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => syncScrollableContainers());
    ro.observe(chatMessagesEl);
    ro.observe(roomListEl);
  }

  function renderReplyBar() {
    if (!replyTarget) {
      replyBarEl.hidden = true;
      return;
    }
    const activeRoom = state.rooms.find((room) => room.id === state.selectedRoomId);
    const currentMember = activeRoom?.members?.find((member) => member.id === replyTarget.senderId);
    const currentSenderName = currentMember?.name || replyTarget.sender;
    replyBarSenderEl.textContent = `${currentSenderName} への返信`;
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
      item.appendChild(img);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "image-draft-remove";
      removeBtn.setAttribute("aria-label", `画像${idx + 1}を削除`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        pendingDraftImages.splice(idx, 1);
        renderImageDraftBar();
      });
      item.appendChild(removeBtn);

      imageDraftThumbs.appendChild(item);
    });

    imageDraftCount.textContent = `${pendingDraftImages.length} / ${MAX_CHAT_IMAGES}枚`;
    imageDraftBar.hidden = false;
  }

  function clearDraftImages() {
    pendingDraftImages = [];
    renderImageDraftBar();
  }

  function setReplyTarget(msg) {
    if (!hasMessageContent(msg)) return;
    const activeRoom = state.rooms.find((room) => room.id === state.selectedRoomId);
    const senderProfile = resolveMessageSenderProfile(msg, msg.senderName || msg.sender || "ユーザー", activeRoom);
    const sender = senderProfile.name || msg.senderName || msg.sender || "ユーザー";
    const imgCount = getMessageImages(msg).length;
    const preview = msg.poll
      ? `投票: ${msg.poll.question}`
      : normalizeMessageText(msg.text)
        ? msg.text
        : imgCount > 1
          ? `画像 ${imgCount}枚`
          : "画像";
    replyTarget = {
      id: msg.id,
      sender,
      senderId: msg.senderId || "",
      preview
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
    const targetRoom = state.rooms.find((r) => r.id === roomId);
    if (targetRoom && targetRoom.isChildRoom && targetRoom.parentRoomId) {
      expandedParentRoomIds.add(targetRoom.parentRoomId);
    } else if (state.rooms.some((r) => r.isChildRoom && r.parentRoomId === roomId)) {
      expandedParentRoomIds.add(roomId);
    }
    state.selectedRoomId = roomId;
    state.isMobileChatOpen = true;
    isMobileBarOpen = false;
    isAnnouncementExpanded = false;
    closeAllReactionPopups();
    setAddRoomChooser(false);
    setTopDrawer(null);
    setChatDrawer(null);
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
    closeAllReactionPopups();
    setTopDrawer(null);
    setChatDrawer(null);
    setComposerDrawer(null);
    clearReplyTarget();
    clearDraftImages();
    saveState();
    renderChatPane();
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

  const GEMINI_HISTORY_LIMIT = 12;

  function getGeminiCommand(text) {
    const match = String(text || "").match(/^\s*@(?:gemeni|gemini)\b(?:[\s:：,、-]+([\s\S]*))?\s*$/i);
    if (!match) return null;
    return (match[1] || "このルームの直近の会話を要約してください。").trim();
  }

  async function requestGeminiForCurrentRoom(promptText, questionText) {
    const roomId = state.selectedRoomId;
    const room = state.rooms.find((item) => item.id === roomId);
    if (!room) return false;
    const history = (state.messagesByRoom[roomId] || []).filter((item) => normalizeMessageText(item.text) && item.type !== "system")
      .slice(-GEMINI_HISTORY_LIMIT).map((item) => ({ name: item.senderName || (item.senderType === "assistant" ? "Gemini" : "ユーザー"), text: item.text }));
    const accepted = confirm(`Geminiに質問します。

このルームの直近最大${GEMINI_HISTORY_LIMIT}件のテキスト会話と、今回の質問がGoogle Geminiへ送信されます。画像そのものは送信しません。

無料枠では、送信内容がGoogleのサービス改善に利用される場合があります。住所・電話番号・パスワードなどの個人情報や、他の人に送信の同意を得ていない内容は含めないでください。

続行しますか？`);
    if (!accepted) return false;
    const posted = await sendMessage({ text: questionText });
    if (!posted) return false;
    geminiPendingRoomIds.add(roomId);
    geminiStatusByRoom.set(roomId, ["Workerに接続中…"]);
    renderChatPane();
    scrollChatToBottom();
    try {
      const kind = /ルーレット/.test(promptText) ? "roulette" : /投票/.test(promptText) ? "poll" : "";
      if (kind) {
        const generated = await BACKEND.generateStructuredContent(roomId, promptText, history, kind);
        if (kind === "poll") {
          activeComposerDrawer = null;
          setComposerDrawer("poll");
          pollQuestionInput.value = generated.question;
          draftPollOptions = generated.options.slice(0, 6);
          renderPollOptionsEditor();
          pollFormError.hidden = true;
        } else {
          activeComposerDrawer = null;
          setComposerDrawer("roulette");
          rouletteTitleInput.value = generated.title;
          draftRouletteOptions = generated.options.slice(0, 8);
          renderRouletteOptionsEditor();
          rouletteFormError.hidden = true;
        }
      } else {
        await BACKEND.askGemini(roomId, promptText, history, (text) => setGeminiStatus(roomId, text));
      }
    } catch (error) {
      alert(`Geminiを利用できませんでした: ${error.message}`);
    } finally {
      geminiPendingRoomIds.delete(roomId);
      geminiStatusByRoom.delete(roomId);
      renderChatPane();
    }
    return true;
  }

  function formatNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function polarToCartesian(cx, cy, r, angleDegFromTop) {
    const rad = ((angleDegFromTop - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function createSvgWedgePath(cx, cy, r, startDeg, endDeg) {
    const start = polarToCartesian(cx, cy, r, startDeg);
    const end = polarToCartesian(cx, cy, r, endDeg);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
  }

  function renderRouletteInsideBubble(container, msg) {
    const data = msg.roulette || {};
    const options = Array.isArray(data.options) ? data.options : [];
    const angle = Number(data.stopAngle) || 0;
    const selectedIndex = Math.max(0, Math.min(Number(data.selectedIndex) || 0, Math.max(0, options.length - 1)));
    const winnerText = options[selectedIndex] || "未設定";

    const title = document.createElement("div");
    title.className = "roulette-title";
    title.textContent = data.title || "ルーレット";

    const stage = document.createElement("div");
    stage.className = "roulette-stage";

    const pointer = document.createElement("div");
    pointer.className = "roulette-pointer";
    pointer.setAttribute("aria-hidden", "true");

    const wheel = document.createElement("div");
    wheel.className = "roulette-wheel";

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 220 220");
    svg.setAttribute("class", "roulette-wheel-svg");
    svg.setAttribute("aria-hidden", "true");

    const cx = 110;
    const cy = 110;
    const r = 104;
    const count = Math.max(1, options.length);
    const segDeg = 360 / count;

    if (options.length <= 1) {
      const circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", String(cx));
      circle.setAttribute("cy", String(cy));
      circle.setAttribute("r", String(r));
      circle.setAttribute("fill", ROULETTE_COLORS[0]);
      svg.appendChild(circle);
    } else {
      options.forEach((opt, i) => {
        const startDeg = i * segDeg;
        const endDeg = (i + 1) * segDeg;
        const midDeg = startDeg + segDeg / 2;

        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", createSvgWedgePath(cx, cy, r, startDeg, endDeg));
        path.setAttribute("fill", ROULETTE_COLORS[i % ROULETTE_COLORS.length]);
        path.setAttribute("stroke", "#ffffff");
        path.setAttribute("stroke-width", "2");
        svg.appendChild(path);

        const label = document.createElementNS(svgNS, "text");
        const rawLabel = String(opt || "");
        const shortLabel = rawLabel.length > 7 ? `${rawLabel.slice(0, 6)}…` : rawLabel;
        const isLeftHalf = midDeg > 180;
        const textX = isLeftHalf ? 54 : 166;
        const rot = isLeftHalf ? midDeg + 90 : midDeg - 90;
        label.setAttribute("x", String(textX));
        label.setAttribute("y", String(cy));
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("dominant-baseline", "central");
        label.setAttribute("transform", `rotate(${rot.toFixed(2)} ${cx} ${cy})`);
        label.setAttribute("class", "roulette-slice-label");
        label.textContent = shortLabel;
        svg.appendChild(label);
      });
    }

    const outerRing = document.createElementNS(svgNS, "circle");
    outerRing.setAttribute("cx", String(cx));
    outerRing.setAttribute("cy", String(cy));
    outerRing.setAttribute("r", String(r));
    outerRing.setAttribute("fill", "none");
    outerRing.setAttribute("stroke", "rgba(15, 23, 42, 0.14)");
    outerRing.setAttribute("stroke-width", "2.5");
    svg.appendChild(outerRing);

    wheel.appendChild(svg);

    const centerHub = document.createElement("span");
    centerHub.className = "roulette-center";
    centerHub.textContent = "soundwich";

    stage.append(pointer, wheel, centerHub);

    if (!rouletteSpinStartTimes.has(msg.id)) {
      const drawnAt = Number(data.drawnAtMs) || Number(msg.createdAtMs) || 0;
      const ageMs = Date.now() - drawnAt;
      if (drawnAt > 0 && ageMs >= 0 && ageMs < 15000) {
        rouletteSpinStartTimes.set(msg.id, Date.now());
      } else {
        rouletteSpinStartTimes.set(msg.id, 0);
        rouletteRevealedMsgIds.add(msg.id);
      }
    }

    const startTime = rouletteSpinStartTimes.get(msg.id) || 0;
    const elapsed = startTime > 0 ? Date.now() - startTime : ROULETTE_DURATION_MS;
    const isSpinning = startTime > 0 && elapsed < ROULETTE_DURATION_MS && !rouletteRevealedMsgIds.has(msg.id);

    const resultBox = document.createElement("div");
    resultBox.className = "roulette-result-box" + (!isSpinning ? " is-revealed" : "");

    const winnerWrap = document.createElement("span");
    winnerWrap.className = "roulette-result-winner";
    const winnerDot = document.createElement("span");
    winnerDot.className = "roulette-opt-dot";
    winnerDot.style.backgroundColor = ROULETTE_COLORS[selectedIndex % ROULETTE_COLORS.length];
    const winnerLabel = document.createElement("span");
    winnerLabel.textContent = isSpinning ? "抽選中…" : `結果：${winnerText}`;
    winnerWrap.append(winnerDot, winnerLabel);
    resultBox.appendChild(winnerWrap);

    const legend = document.createElement("div");
    legend.className = "roulette-legend";
    const legendItems = [];
    options.forEach((opt, i) => {
      const item = document.createElement("span");
      item.className = "roulette-legend-item" + (!isSpinning && i === selectedIndex ? " is-winner" : "");
      const dot = document.createElement("span");
      dot.className = "roulette-opt-dot";
      dot.style.backgroundColor = ROULETTE_COLORS[i % ROULETTE_COLORS.length];
      const text = document.createElement("span");
      text.textContent = String(opt || "");
      item.append(dot, text);
      legend.appendChild(item);
      legendItems.push(item);
    });

    if (isSpinning) {
      wheel.style.setProperty("--roulette-end", `${angle}deg`);
      wheel.style.animation = `soundwich-roulette-spin ${ROULETTE_DURATION_MS}ms cubic-bezier(0.12, 0.8, 0.14, 1) -${Math.max(0, elapsed)}ms forwards`;
      const remaining = Math.max(50, ROULETTE_DURATION_MS - elapsed);
      setTimeout(() => {
        rouletteRevealedMsgIds.add(msg.id);
        winnerLabel.textContent = `結果：${winnerText}`;
        resultBox.classList.add("is-revealed");
        if (legendItems[selectedIndex]) {
          legendItems[selectedIndex].classList.add("is-winner");
        }
      }, remaining);
    } else {
      wheel.style.transform = `rotate(${angle}deg)`;
    }

    container.append(title, stage, resultBox, legend);
  }

  async function sendRouletteMessage(title, options) {
    const roomId = state.selectedRoomId;
    if (!roomId) { alert("先にトークルームを作成してください。"); return; }
    const selectedIndex = Math.floor(Math.random() * options.length);
    const segment = 360 / options.length;
    const stopAngle = 360 * 6 + (360 - (selectedIndex + 0.5) * segment);
    const msg = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, roomId, type: "roulette",
      senderId: CURRENT_USER_ID, senderName: state.profile.name, isMe: true, text: "", likes: [], readBy: [],
      createdAt: formatNowTime(), createdAtMs: Date.now(), senderColor: state.profile.avatarColor,
      senderAvatar: state.profile.avatarImage || "", replyTo: replyTarget ? { ...replyTarget } : null,
      roulette: { title: title || "ルーレット", options, selectedIndex, stopAngle, drawnAtMs: Date.now(), drawnBy: CURRENT_USER_ID }
    };
    state.messagesByRoom[roomId] ||= []; state.messagesByRoom[roomId].push(msg);
    clearReplyTarget(); renderChatPane(); scrollChatToBottom();
    try { await BACKEND.saveMessage(roomId, msg); }
    catch (error) { state.messagesByRoom[roomId] = state.messagesByRoom[roomId].filter((m) => m.id !== msg.id); renderChatPane(); alert(`ルーレットを送信できませんでした: ${error.message}`); }
  }

  function renderChildBgPresets() {
    if (!childBgPresetGrid) return;
    renderBgPresetsInto(childBgPresetGrid, draftChildBg, (val) => {
      draftChildBg = val;
      renderChildBgPresets();
    });
  }

  function openChildChatDrawer(targetParentId = null) {
    const candidate = state.rooms.find((r) => r.id === (targetParentId || state.selectedRoomId));
    if (!candidate) {
      alert("親ルームを開いてから作成してください。");
      return;
    }
    const parent = candidate.isChildRoom && candidate.parentRoomId
      ? state.rooms.find((r) => r.id === candidate.parentRoomId)
      : candidate;
    if (!parent) {
      alert("親ルームが見つかりませんでした。");
      return;
    }

    if (state.selectedRoomId !== parent.id || (isMobileLayoutActive() && !state.isMobileChatOpen)) {
      selectRoom(parent.id);
    }

    draftChildParentId = parent.id;
    draftChildBg = parent.bgImage || BG_PRESETS[0].value;
    if (childChatParentLabel) childChatParentLabel.textContent = `親: ${parent.name}`;
    if (childChatNameInput) childChatNameInput.value = "";
    if (childChatFormError) childChatFormError.hidden = true;
    renderChildBgPresets();

    activeComposerDrawer = null;
    setComposerDrawer("childChat");
  }

  async function sendMessage({ text = "", image = "", images = [] }) {
    const trimmed = normalizeMessageText(text);
    const imageList = (Array.isArray(images) && images.length > 0 ? images : image ? [image] : [])
      .filter(Boolean)
      .slice(0, MAX_CHAT_IMAGES);
    if (!trimmed && imageList.length === 0) return false;

    const roomId = state.selectedRoomId;
    if (!roomId) {
      alert("先にトークルームを作成するか、トークIDで参加してください。");
      return false;
    }
    if (!state.messagesByRoom[roomId]) {
      state.messagesByRoom[roomId] = [];
    }

    const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const msgType = imageList.length > 0 ? "image" : "text";
    const created = {
      id: msgId,
      roomId,
      type: msgType,
      senderId: CURRENT_USER_ID,
      senderName: state.profile.name,
      isMe: true,
      text: trimmed,
      image: imageList[0] || undefined,
      images: imageList.length > 0 ? imageList : undefined,
      replyTo: replyTarget ? { ...replyTarget } : null,
      linkPreview: null,
      createdAt: formatNowTime(),
      likes: [],
      readBy: [],
      createdAtMs: Date.now(),
      senderColor: state.profile.avatarColor,
      senderAvatar: state.profile.avatarImage || ""
    };

    const firstUrl = extractFirstUrl(trimmed);
    if (firstUrl && linkPreviewCache.get(firstUrl)) {
      created.linkPreview = linkPreviewCache.get(firstUrl);
    }

    state.messagesByRoom[roomId].push(created);
    clearReplyTarget();
    renderChatPane();
    scrollChatToBottom();

    if (firstUrl && !created.linkPreview) {
      try {
        const fetched = await Promise.race([
          BACKEND.fetchLinkPreview(firstUrl),
          new Promise((resolve) => setTimeout(() => resolve(null), 2000))
        ]);
        if (fetched && fetched.title) {
          linkPreviewCache.set(firstUrl, fetched);
          created.linkPreview = fetched;
          renderChatPane();
          scrollChatToBottom();
        }
      } catch {
        // ignore link preview errors
      }
    }

    try {
      const saved = await BACKEND.saveMessage(roomId, created);
      Object.assign(created, saved);
      return true;
    } catch (error) {
      state.messagesByRoom[roomId] = state.messagesByRoom[roomId].filter((m) => m.id !== msgId);
      renderChatPane();
      alert(`送信できませんでした: ${error.message}`);
      return false;
    }
  }

  async function sendPollMessage({ question, options, allowMultiple }) {
    const roomId = state.selectedRoomId;
    if (!roomId) {
      alert("先にトークルームを作成するか、トークIDで参加してください。");
      return;
    }
    if (!state.messagesByRoom[roomId]) {
      state.messagesByRoom[roomId] = [];
    }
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
        options: options.map((label, idx) => ({
          id: `opt_${Date.now()}_${idx + 1}`,
          label,
          voterIds: []
        }))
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
    const list = Array.isArray(srcOrList)
      ? srcOrList.filter(Boolean)
      : srcOrList
        ? [srcOrList]
        : [];
    if (list.length === 0) return;
    imageViewerState = {
      images: list,
      index: Math.max(0, Math.min(startIndex, list.length - 1))
    };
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

  closeImageViewerBtn.addEventListener("click", () => {
    imageViewerModal.hidden = true;
  });

  imageViewerModal.addEventListener("click", (e) => {
    if (e.target === imageViewerModal) imageViewerModal.hidden = true;
  });

  function getRoomJoinUrl(room) {
    if (!room || !room.talkId || room.isChildRoom) return "";
    return `${window.location.origin}${window.location.pathname}?join=${encodeURIComponent(room.talkId)}`;
  }

  function renderRoomQr() {
    const block = document.getElementById("roomQrBlock");
    const box = document.getElementById("roomQrBox");
    const copyBtn = document.getElementById("copyRoomLinkBtn");
    if (!block || !box) return;
    const room = state.rooms.find((r) => r.id === state.selectedRoomId);
    const url = getRoomJoinUrl(room);
    if (!url || typeof window.qrcode !== "function") { block.hidden = true; return; }
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(url);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      block.hidden = false;
      if (copyBtn) copyBtn.onclick = () => copyTextWithFeedback(url, copyBtn, "招待リンクをコピー");
    } catch (error) {
      console.warn("QR生成:", error);
      block.hidden = true;
    }
  }

  let pendingJoinTalkId = (new URLSearchParams(window.location.search).get("join") || "").trim().toLowerCase();
  async function handleJoinLink() {
    const talkId = pendingJoinTalkId;
    pendingJoinTalkId = "";
    if (!talkId) return;
    try { window.history.replaceState(null, "", window.location.pathname + window.location.hash); } catch { }
    const joined = state.rooms.find((r) => (r.talkId || "").toLowerCase() === talkId);
    if (joined) { selectRoom(joined.id); return; }
    if (!confirm(`トークID「${talkId}」のルームに参加しますか？`)) return;
    try {
      const joinedRoom = await withLoader(() => BACKEND.joinRoomByTalkId(talkId));
      if (!state.rooms.some((r) => r.id === joinedRoom.id)) {
        state.rooms.unshift({
          id: joinedRoom.id, talkId: joinedRoom.talkId, createdBy: joinedRoom.createdBy || "",
          name: joinedRoom.name, bgImage: joinedRoom.bgImage || "", memberCount: joinedRoom.memberCount || 1,
          commentCount: joinedRoom.commentCount || 0, members: [], pinned: false, baseCommentOffset: 0
        });
      }
      state.selectedRoomId = joinedRoom.id;
      state.isMobileChatOpen = true;
      state.messagesByRoom[joinedRoom.id] = state.messagesByRoom[joinedRoom.id] || [];
      saveState();
      renderRoomList();
      renderChatPane();
      scrollChatToBottom();
    } catch (error) {
      alert(error.message || "ルームに参加できませんでした。");
    }
  }

  // ロード画面付きで非同期処理を実行（描画が終わるまで少し表示を残す）
  async function withLoader(task) {
    const loader = window.SoundwichLoader;
    if (loader) loader.show();
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    try {
      return await task();
    } finally {
      if (loader) setTimeout(() => loader.hide(), 250);
    }
  }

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
      renderRoomQr();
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
      updateHeaderRoomActionButtons(room);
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
        image: m.id === CURRENT_USER_ID ? state.profile.avatarImage : (m.image || "")
      });

      const nameEl = document.createElement("span");
      nameEl.textContent = m.id === CURRENT_USER_ID ? state.profile.name : m.name;

      const idEl = document.createElement("span");
      idEl.className = "member-inline-id";
      idEl.textContent = m.id;

      item.appendChild(av);
      item.appendChild(nameEl);
      item.appendChild(idEl);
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
      const target = await withLoader(() => BACKEND.inviteUser(room.id, targetId.toLowerCase()));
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
      dot.addEventListener("click", () => {
        draftProfileImage = "";
        draftProfileColor = color;
        renderProfilePreview();
      });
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
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    const candidate = `sw-${code}`;
    const exists =
      state.rooms.some((r) => r.talkId === candidate) ||
      (state.directoryRooms || []).some((r) => r.talkId === candidate);
    return exists ? generateTalkId() : candidate;
  }

  function copyTextWithFeedback(text, buttonEl, defaultLabel) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => { });
    }
    if (buttonEl._copyTimer) {
      clearTimeout(buttonEl._copyTimer);
    }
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
    buttonEl._copyTimer = setTimeout(() => {
      buttonEl.textContent = defaultLabel;
    }, 1200);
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
    if (!useWizard) {
      roomOptionsStep.hidden = false;
      roomNameNextBtn.hidden = true;
      return;
    }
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

    if (mode === "join") {
      joinTalkIdInput.focus();
    } else {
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

  openAddRoomBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setAddRoomChooser(!isAddRoomChooserOpen);
  });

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
    setTimeout(() => {
      syncMobileViewportForKeyboard();
      sidebarRoomPanel.scrollTo({ top: 0, behavior: "smooth" });
    }, 80);
  });

  regenRoomIdBtn.addEventListener("click", () => {
    draftTalkId = generateTalkId();
    updateRoomPreview();
  });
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
        const created = await withLoader(() => BACKEND.createRoom({ talkId: draftTalkId, name, bgImage: draftRoomBg }));
        state.rooms.unshift(created);
        state.messagesByRoom[created.id] = [];
        state.schedulesByRoom[created.id] = [];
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
    if (alreadyJoined) {
      selectRoom(alreadyJoined.id);
      closeSidebarRoomPanel();
      return;
    }
    try {
      const joinedRoom = await withLoader(() => BACKEND.joinRoomByTalkId(inputId));
      if (!state.rooms.some((r) => r.id === joinedRoom.id)) {
        state.rooms.unshift({
          id: joinedRoom.id,
          talkId: joinedRoom.talkId,
          createdBy: joinedRoom.createdBy || "",
          name: joinedRoom.name,
          bgImage: joinedRoom.bgImage || "",
          memberCount: joinedRoom.memberCount || 1,
          commentCount: joinedRoom.commentCount || 0,
          members: [],
          pinned: false,
          baseCommentOffset: 0
        });
      }
      state.selectedRoomId = joinedRoom.id;
      state.isMobileChatOpen = true;
      state.messagesByRoom[joinedRoom.id] = state.messagesByRoom[joinedRoom.id] || [];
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

  function formatLocalDatetimeInput(ms) {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function syncBotTriggerPanels() {
    const mode = botTriggerSelect ? botTriggerSelect.value : "keyword";
    if (botKeywordPanel) botKeywordPanel.hidden = mode !== "keyword";
    if (botDailyPanel) botDailyPanel.hidden = mode !== "daily";
    if (botIntervalPanel) botIntervalPanel.hidden = mode !== "interval";
  }

  async function loadBotForm() {
    if (!botForm) return;
    if (botFormError) botFormError.hidden = true;
    try {
      const bot = await BACKEND.getMyBot();
      if (bot) {
        botNameInput.value = bot.name || "";
        botPersonaInput.value = bot.persona || "";
        botTriggerSelect.value = bot.triggerType || "keyword";
        botKeywordsInput.value = (bot.keywords || []).join(", ");
        botDailyTimeInput.value = bot.dailyTime || "09:00";
        botIntervalHoursInput.value = bot.intervalHours || 3;
        botEnabledInput.checked = bot.enabled !== false;
        const botRoom = state.rooms.find((room) => room.id === bot.roomId);
        const here = bot.roomId === state.selectedRoomId;
        botStatusText.textContent = here ? "このルームにいます。発言は20分に1回まで。" : `いまは「${botRoom ? botRoom.name : "別のルーム"}」にいます。保存するとこのルームに移動します。`;
      } else {
        botStatusText.textContent = "1人1個まで・発言は20分に1回まで。何を話すかはGeminiが決めます。";
      }
      syncBotTriggerPanels();
    } catch (error) {
      if (botFormError) { botFormError.textContent = error.message || "ボット情報を読み込めませんでした。"; botFormError.hidden = false; }
    }
  }

  function setScheduleTriggerTab(mode) {
    scheduleTriggerMode = mode;
    if (scheduleTriggerTabs) {
      scheduleTriggerTabs.querySelectorAll(".schedule-tab-btn").forEach((btn) => {
        const active = btn.dataset.trigger === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }
    if (scheduleDailyPanel) scheduleDailyPanel.hidden = mode !== "daily";
    if (scheduleIntervalPanel) scheduleIntervalPanel.hidden = mode !== "interval";
    if (scheduleOncePanel) scheduleOncePanel.hidden = mode !== "once";
  }

  function syncSchedulePresetActive(kind, value) {
    const group = scheduleForm?.querySelector(`.schedule-presets[data-preset-kind="${kind}"]`);
    if (!group) return;
    group.querySelectorAll(".schedule-preset-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.value === String(value));
    });
  }

  function describeScheduleTrigger(item) {
    if (item.triggerType === "daily") return `毎日 ${item.dailyTime || "03:00"}`;
    if (item.triggerType === "interval") return `${item.intervalHours || 1}時間ごと`;
    if (item.onceAtMs) {
      const d = new Date(item.onceAtMs);
      return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} (1回)`;
    }
    return "日時指定";
  }

  function renderScheduleList() {
    if (!scheduleListEl || !toggleScheduleListBtn || !scheduleListWrap) return;
    const roomId = state.selectedRoomId;
    const list = state.schedulesByRoom[roomId] || [];
    toggleScheduleListBtn.textContent = `設定中の予約 (${list.length}件) ${isScheduleListOpen ? "▴" : "▾"}`;
    toggleScheduleListBtn.setAttribute("aria-expanded", String(isScheduleListOpen));
    scheduleListWrap.hidden = !isScheduleListOpen;
    scheduleListEl.innerHTML = "";

    if (!isScheduleListOpen) return;
    if (list.length === 0) {
      const empty = document.createElement("p");
      empty.className = "field-hint";
      empty.textContent = "このルームにはまだ予約コメントがありません。";
      scheduleListEl.appendChild(empty);
      return;
    }

    const room = state.rooms.find((r) => r.id === roomId);
    const isOwner = isRoomOwnerUser(room);

    list.forEach((item) => {
      const row = document.createElement("div");
      row.className = "schedule-list-item" + (item.enabled ? "" : " is-disabled");

      const body = document.createElement("div");
      body.className = "schedule-list-body";

      const meta = document.createElement("div");
      meta.className = "schedule-list-meta";
      const nextStr = item.enabled && item.nextRunAtMs
        ? ` · 次回 ${new Date(item.nextRunAtMs).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}`
        : (item.enabled ? "" : " · 停止中");
      meta.textContent = `${describeScheduleTrigger(item)}${nextStr}`;

      const textEl = document.createElement("div");
      textEl.className = "schedule-list-text";
      textEl.textContent = item.text || "";

      body.append(meta, textEl);
      row.appendChild(body);

      const canManage = isOwner || item.creatorUid === window.SoundwichAuth.uid;
      if (canManage) {
        const actions = document.createElement("div");
        actions.className = "schedule-list-actions";

        if (item.triggerType !== "once" || item.enabled) {
          const toggleBtn = document.createElement("button");
          toggleBtn.type = "button";
          toggleBtn.className = "btn btn-secondary btn-sm";
          toggleBtn.textContent = item.enabled ? "停止" : "再開";
          toggleBtn.addEventListener("click", async () => {
            try { await BACKEND.toggleScheduledComment(item.id, !item.enabled, item); }
            catch (error) { alert(`予約状態を変更できませんでした: ${error.message}`); }
          });
          actions.appendChild(toggleBtn);
        }

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "alarm-delete-btn";
        delBtn.textContent = "削除";
        delBtn.addEventListener("click", async () => {
          try { await BACKEND.deleteScheduledComment(item.id); }
          catch (error) { alert(`予約を削除できませんでした: ${error.message}`); }
        });
        actions.appendChild(delBtn);

        row.appendChild(actions);
      }

      scheduleListEl.appendChild(row);
    });
  }

  function setComposerDrawer(mode) {
    activeComposerDrawer = activeComposerDrawer === mode ? null : mode;
    const isPoll = activeComposerDrawer === "poll";
    const isRoulette = activeComposerDrawer === "roulette";
    const isChildChat = activeComposerDrawer === "childChat";
    const isSchedule = activeComposerDrawer === "schedule";
    const isBot = activeComposerDrawer === "bot";

    pollDrawerWrap.classList.toggle("is-open", isPoll);
    pollDrawerWrap.setAttribute("aria-hidden", String(!isPoll));
    rouletteDrawerWrap.classList.toggle("is-open", isRoulette);
    rouletteDrawerWrap.setAttribute("aria-hidden", String(!isRoulette));
    if (childChatDrawerWrap) {
      childChatDrawerWrap.classList.toggle("is-open", isChildChat);
      childChatDrawerWrap.setAttribute("aria-hidden", String(!isChildChat));
    }
    if (scheduleDrawerWrap) {
      scheduleDrawerWrap.classList.toggle("is-open", isSchedule);
      scheduleDrawerWrap.setAttribute("aria-hidden", String(!isSchedule));
    }

    if (botDrawerWrap) {
      botDrawerWrap.classList.toggle("is-open", isBot);
      botDrawerWrap.setAttribute("aria-hidden", String(!isBot));
    }
    if (openBotDrawerBtn) openBotDrawerBtn.classList.toggle("is-active", isBot);
    if (isBot) loadBotForm();

    openPollModalBtn.classList.toggle("is-active", isPoll);
    openRouletteDrawerBtn.classList.toggle("is-active", isRoulette);
    if (openScheduleDrawerBtn) openScheduleDrawerBtn.classList.toggle("is-active", isSchedule);
    if (openChildChatBtn) openChildChatBtn.classList.toggle("is-active", isChildChat);

    if (isPoll) {
      pollQuestionInput.value = ""; draftPollOptions = ["", ""];
      pollAllowMultipleInput.checked = false; pollFormError.hidden = true; renderPollOptionsEditor();
      setTimeout(() => pollQuestionInput.focus(), 100);
    }
    if (isRoulette) {
      rouletteTitleInput.value = ""; draftRouletteOptions = ["", "", ""];
      rouletteFormError.hidden = true; renderRouletteOptionsEditor();
      setTimeout(() => rouletteTitleInput.focus(), 100);
    }
    if (isChildChat && childChatNameInput) {
      setTimeout(() => childChatNameInput.focus(), 100);
    }
    if (isSchedule) {
      if (scheduleFormError) scheduleFormError.hidden = true;
      if (scheduleOnceDatetimeInput && !scheduleOnceDatetimeInput.value) {
        scheduleOnceDatetimeInput.value = formatLocalDatetimeInput(Date.now() + 3_600_000);
      }
      renderScheduleList();
      setTimeout(() => scheduleTextInput?.focus(), 100);
    }
  }

  closePollDrawerBtn.addEventListener("click", () => setComposerDrawer(null));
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

  let draftRouletteOptions = ["", "", ""];
  function renderRouletteOptionsEditor() {
    rouletteOptionsList.innerHTML = "";
    draftRouletteOptions.forEach((value, index) => {
      const row = document.createElement("div"); row.className = "poll-option-edit-row";
      const input = document.createElement("input"); input.type = "text"; input.className = "field-input"; input.maxLength = 40; input.placeholder = `項目 ${index + 1}`; input.value = value;
      input.addEventListener("input", () => { draftRouletteOptions[index] = input.value; }); row.appendChild(input);
      if (draftRouletteOptions.length > 2) { const remove = document.createElement("button"); remove.type = "button"; remove.className = "poll-remove-opt-btn"; remove.textContent = "×"; remove.addEventListener("click", () => { draftRouletteOptions.splice(index, 1); renderRouletteOptionsEditor(); }); row.appendChild(remove); }
      rouletteOptionsList.appendChild(row);
    });
    addRouletteOptionBtn.hidden = draftRouletteOptions.length >= 8;
  }

  openRouletteDrawerBtn.addEventListener("click", () => { closeComposerPlusMenu(); setComposerDrawer("roulette"); });
  closeRouletteDrawerBtn.addEventListener("click", () => setComposerDrawer(null));
  addRouletteOptionBtn.addEventListener("click", () => { if (draftRouletteOptions.length >= 8) return; draftRouletteOptions.push(""); renderRouletteOptionsEditor(); });
  rouletteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const options = draftRouletteOptions.map((item) => item.trim()).filter(Boolean);
    if (options.length < 2) { rouletteFormError.textContent = "項目を2つ以上入力してください。"; rouletteFormError.hidden = false; return; }
    await sendRouletteMessage(rouletteTitleInput.value.trim(), options);
    setComposerDrawer(null);
  });

  if (closeChildChatDrawerBtn) closeChildChatDrawerBtn.addEventListener("click", () => setComposerDrawer(null));
  if (childChatForm) {
    childChatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (childChatFormError) childChatFormError.hidden = true;
      const cleanName = (childChatNameInput?.value || "").trim().slice(0, 40);
      if (!cleanName) {
        if (childChatFormError) { childChatFormError.textContent = "子チャットの名前を入力してください。"; childChatFormError.hidden = false; }
        return;
      }
      const parent = state.rooms.find((r) => r.id === (draftChildParentId || state.selectedRoomId));
      if (!parent) return;

      if (childChatSubmitBtn) { childChatSubmitBtn.disabled = true; childChatSubmitBtn.textContent = "作成中…"; }
      try {
        const child = await withLoader(() => BACKEND.createChildRoom(parent.id, cleanName, draftChildBg));
        const card = {
          id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          roomId: parent.id,
          type: "childChat",
          childRoomId: child.id,
          childRoomName: child.name,
          text: "",
          senderId: CURRENT_USER_ID,
          senderName: state.profile.name,
          isMe: true,
          createdAt: formatNowTime(),
          createdAtMs: Date.now(),
          likes: [],
          readBy: []
        };
        state.messagesByRoom[parent.id] ||= [];
        state.messagesByRoom[parent.id].push(card);
        await BACKEND.saveMessage(parent.id, card);
        if (!state.rooms.some((room) => room.id === child.id)) state.rooms.unshift(child);
        state.messagesByRoom[child.id] ||= [];
        state.schedulesByRoom[child.id] ||= [];
        expandedParentRoomIds.add(parent.id);
        setComposerDrawer(null);
        state.selectedRoomId = child.id;
        state.isMobileChatOpen = true;
        saveState();
        renderRoomList();
        renderChatPane();
        scrollChatToBottom();
      } catch (error) {
        if (childChatFormError) {
          childChatFormError.textContent = `子チャットを作成できませんでした: ${error.message}`;
          childChatFormError.hidden = false;
        }
      } finally {
        if (childChatSubmitBtn) { childChatSubmitBtn.disabled = false; childChatSubmitBtn.textContent = "作成して開く"; }
      }
    });
  }

  if (closeScheduleDrawerBtn) closeScheduleDrawerBtn.addEventListener("click", () => setComposerDrawer(null));
  if (closeBotDrawerBtn) closeBotDrawerBtn.addEventListener("click", () => setComposerDrawer(null));
  if (openBotDrawerBtn) openBotDrawerBtn.addEventListener("click", () => { closeComposerPlusMenu(); setComposerDrawer("bot"); });
  if (botTriggerSelect) botTriggerSelect.addEventListener("change", syncBotTriggerPanels);
  if (botForm) {
    botForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (botFormError) botFormError.hidden = true;
      const roomId = state.selectedRoomId;
      if (!roomId) {
        if (botFormError) { botFormError.textContent = "先にトークルームを開いてください。"; botFormError.hidden = false; }
        return;
      }
      if (botSubmitBtn) { botSubmitBtn.disabled = true; botSubmitBtn.textContent = "保存中…"; }
      try {
        await BACKEND.saveMyBot(roomId, {
          name: botNameInput.value,
          persona: botPersonaInput.value,
          triggerType: botTriggerSelect.value,
          keywords: botKeywordsInput.value.split(/[,、，\s]+/),
          dailyTime: botDailyTimeInput.value,
          intervalHours: Number(botIntervalHoursInput.value || 3),
          enabled: botEnabledInput.checked
        });
        botStatusText.textContent = "保存しました。このルームにいます。発言は20分に1回まで。";
      } catch (error) {
        if (botFormError) { botFormError.textContent = error.message || "ボットを保存できませんでした。"; botFormError.hidden = false; }
      } finally {
        if (botSubmitBtn) { botSubmitBtn.disabled = false; botSubmitBtn.textContent = "ボットを保存"; }
      }
    });
  }
  if (scheduleTriggerTabs) {
    scheduleTriggerTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".schedule-tab-btn");
      if (!btn || !btn.dataset.trigger) return;
      setScheduleTriggerTab(btn.dataset.trigger);
    });
  }
  if (scheduleForm) {
    scheduleForm.addEventListener("click", (e) => {
      const presetBtn = e.target.closest(".schedule-preset-btn");
      if (!presetBtn) return;
      const kind = presetBtn.closest(".schedule-presets")?.dataset.presetKind;
      const val = presetBtn.dataset.value;
      if (kind === "daily" && scheduleDailyTimeInput) {
        scheduleDailyTimeInput.value = val;
        syncSchedulePresetActive("daily", val);
      } else if (kind === "interval" && scheduleIntervalHoursInput) {
        scheduleIntervalHoursInput.value = val;
        syncSchedulePresetActive("interval", val);
      }
    });
  }
  if (scheduleDailyTimeInput) scheduleDailyTimeInput.addEventListener("input", () => syncSchedulePresetActive("daily", scheduleDailyTimeInput.value));
  if (scheduleIntervalHoursInput) scheduleIntervalHoursInput.addEventListener("input", () => syncSchedulePresetActive("interval", scheduleIntervalHoursInput.value));
  if (toggleScheduleListBtn) {
    toggleScheduleListBtn.addEventListener("click", () => { isScheduleListOpen = !isScheduleListOpen; renderScheduleList(); });
  }
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (scheduleFormError) scheduleFormError.hidden = true;
      const roomId = state.selectedRoomId;
      if (!roomId) {
        if (scheduleFormError) { scheduleFormError.textContent = "先にトークルームを開いてください。"; scheduleFormError.hidden = false; }
        return;
      }
      const text = (scheduleTextInput?.value || "").trim();
      if (!text) {
        if (scheduleFormError) { scheduleFormError.textContent = "自動送信するコメントを入力してください。"; scheduleFormError.hidden = false; }
        return;
      }
      const payload = {
        text,
        triggerType: scheduleTriggerMode,
        dailyTime: scheduleDailyTimeInput?.value || "03:00",
        intervalHours: Number(scheduleIntervalHoursInput?.value || 1),
        onceAtMs: scheduleOnceDatetimeInput?.value ? Date.parse(scheduleOnceDatetimeInput.value) : NaN
      };
      if (scheduleSubmitBtn) { scheduleSubmitBtn.disabled = true; scheduleSubmitBtn.textContent = "保存中…"; }
      try {
        await BACKEND.createScheduledComment(roomId, payload);
        if (scheduleTextInput) scheduleTextInput.value = "";
        isScheduleListOpen = true;
        renderScheduleList();
      } catch (error) {
        if (scheduleFormError) {
          scheduleFormError.textContent = error.message || "予約を設定できませんでした。";
          scheduleFormError.hidden = false;
        }
      } finally {
        if (scheduleSubmitBtn) { scheduleSubmitBtn.disabled = false; scheduleSubmitBtn.textContent = "予約を設定"; }
      }
    });
  }

  function closeComposerPlusMenu() {
    composerPlusMenu.classList.remove("is-open");
    composerPlusMenu.setAttribute("aria-hidden", "true");
    openComposerPlusBtn.setAttribute("aria-expanded", "false");
  }
  openComposerPlusBtn.addEventListener("click", () => {
    const opening = !composerPlusMenu.classList.contains("is-open");
    composerPlusMenu.classList.toggle("is-open", opening);
    composerPlusMenu.setAttribute("aria-hidden", String(!opening));
    openComposerPlusBtn.setAttribute("aria-expanded", String(opening));
  });
  menuImageBtn.addEventListener("click", () => { closeComposerPlusMenu(); chatImageInput.click(); });
  openPollModalBtn.addEventListener("click", () => { closeComposerPlusMenu(); setComposerDrawer("poll"); });
  if (openScheduleDrawerBtn) openScheduleDrawerBtn.addEventListener("click", () => { closeComposerPlusMenu(); setComposerDrawer("schedule"); });
  openChildChatBtn.addEventListener("click", () => { closeComposerPlusMenu(); openChildChatDrawer(); });
  document.addEventListener("click", (event) => {
    if (!composerPlusMenu.contains(event.target) && !openComposerPlusBtn.contains(event.target)) closeComposerPlusMenu();
  });

  function resizeChatInput() {
    chatInput.style.height = "auto";
    const line = parseFloat(getComputedStyle(chatInput).lineHeight) || 22;
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, line * 5 + 20)}px`;
    chatInput.style.overflowY = chatInput.scrollHeight > line * 5 + 20 ? "auto" : "hidden";
  }
  chatInput.addEventListener("input", resizeChatInput);
  chatInput.addEventListener("keydown", (event) => {
    if (!isMobileLayoutActive() && event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      chatForm.requestSubmit();
    }
  });

  if (enablePushBtn) {
    enablePushBtn.addEventListener("click", async () => {
      enablePushBtn.disabled = true;
      try {
        const status = await BACKEND.getPushStatus();
        if (status.subscribed) {
          if (confirm("この端末のプッシュ通知をOFFにしますか？")) {
            await BACKEND.disablePushNotifications();
            setPushOptedOut(true);
          }
        } else {
          setPushOptedOut(false);
          await BACKEND.enablePushNotifications();
        }
      } catch (error) {
        alert(error.message || "通知設定を変更できませんでした。");
      } finally {
        await refreshPushUi();
      }
    });
  }

  if (clearRoomDataBtn) clearRoomDataBtn.addEventListener("click", async () => {
    const room = state.rooms.find((item) => item.id === state.selectedRoomId);
    if (!room || room.createdBy !== window.SoundwichAuth.uid) return;
    if (!confirm(`「${room.name}」のコメント・投票・ルーレットをすべて削除します。この操作は取り消せません。子チャット自体は削除しません。続行しますか？`)) return;
    try { await BACKEND.clearRoomMessages(room.id); alert("ルーム内のコメントを削除しました。"); }
    catch (error) { alert(`削除できませんでした: ${error.message}`); }
  });

  if (devDeleteRoomBtn) devDeleteRoomBtn.addEventListener("click", () => {
    handleRoomDeleteOrLeave(state.selectedRoomId);
  });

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
    openUserProfileDialog(id, {
      id,
      name: reader.left ? "ユーザー" : reader.name,
      color: reader.color,
      image: reader.image
    });
  });

  chatMessagesEl.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const avatar = event.target.closest(".message-sender-avatar.is-profile-trigger, .read-avatar.is-profile-trigger");
    if (!avatar) return;
    event.preventDefault();
    avatar.click();
  });

  closeUserProfileModalBtn.addEventListener("click", closeUserProfileDialog);
  userProfileModal.addEventListener("click", (event) => {
    if (event.target === userProfileModal) closeUserProfileDialog();
  });
  copyUserProfileIdBtn.addEventListener("click", () => {
    const id = userProfileId.textContent.trim();
    if (id && id !== "---" && id !== "取得できません") copyTextWithFeedback(id, copyUserProfileIdBtn, "コピー");
  });

  function handleSettingsDevTap(forceOpenOnUnlock = false) {
    settingsTapCount += 1;
    if (settingsTapCount >= 5) {
      setTopDrawer("settings", true);
      renderDeveloperModePanel();
      return;
    }
    setTopDrawer("settings", forceOpenOnUnlock);
  }

  openSettingsBtn.addEventListener("click", () => handleSettingsDevTap(false));
  if (settingsDrawerTitle) {
    settingsDrawerTitle.addEventListener("click", () => handleSettingsDevTap(true));
  }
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

  mobileOpenSettingsBtn.addEventListener("click", () => handleSettingsDevTap(false));

  document.addEventListener("pointerdown", (e) => {
    const target = e.target;

    if (
      !openSettingsBtn.contains(target) &&
      !mobileOpenSettingsBtn.contains(target) &&
      !topInlineDrawer.contains(target)
    ) {
      settingsTapCount = 0;
    }

    if (
      (openReactionPickerMsgId || openReactionDetailMsgId) &&
      !target.closest(".reaction-picker, .reaction-add-btn, .reaction-detail-popover, .reaction-stack-btn")
    ) {
      closeAllReactionPopups();
    }

    if (isAddRoomChooserOpen && !addRoomChooser.contains(target) && !openAddRoomBtn.contains(target)) {
      setAddRoomChooser(false);
    }

    if (
      !sidebarRoomPanel.hidden &&
      !sidebarRoomPanel.contains(target) &&
      !roomPeekDismiss.contains(target) &&
      !chooseCreateRoomBtn.contains(target) &&
      !chooseJoinRoomBtn.contains(target) &&
      !target.closest(".room-card-edit")
    ) {
      closeSidebarRoomPanel();
    }

    if (
      activeTopDrawer &&
      !topInlineDrawer.contains(target) &&
      !openSettingsBtn.contains(target) &&
      !openProfileBtn.contains(target) &&
      !mobileOpenSettingsBtn.contains(target)
    ) {
      setTopDrawer(null);
    }

    if (
      activeChatDrawer &&
      !chatInlineDrawer.contains(target) &&
      !openInviteBtn.contains(target) &&
      !editCurrentRoomBtn.contains(target)
    ) {
      setChatDrawer(null);
    }

    if (isAnnouncementExpanded && !chatAlarmSection.contains(target)) {
      isAnnouncementExpanded = false;
      renderAnnouncementSection();
    }

    if (
      activeComposerDrawer &&
      !pollDrawerWrap.contains(target) &&
      !rouletteDrawerWrap.contains(target) &&
      !(childChatDrawerWrap && childChatDrawerWrap.contains(target)) &&
      !(scheduleDrawerWrap && scheduleDrawerWrap.contains(target)) &&
      !(botDrawerWrap && botDrawerWrap.contains(target)) &&
      !(openBotDrawerBtn && openBotDrawerBtn.contains(target)) &&
      !openPollModalBtn.contains(target) &&
      !openRouletteDrawerBtn.contains(target) &&
      !(openScheduleDrawerBtn && openScheduleDrawerBtn.contains(target)) &&
      !openChildChatBtn.contains(target) &&
      !target.closest(".room-card-add-child")
    ) {
      setComposerDrawer(null);
    }

    if (mobileActionState && mobileMsgActionMenu && !mobileMsgActionMenu.contains(target)) {
      closeMobileActionMenu();
    }

    if (
      isMobileLayoutActive() &&
      isMobileBarOpen &&
      !chatHeader.contains(target) &&
      !chatInlineDrawer.contains(target) &&
      !topInlineDrawer.contains(target) &&
      !chatDotsBtn.contains(target)
    ) {
      isMobileBarOpen = false;
      renderHeaderStateClasses();
    }
  });

  if (mobileActionAnnounceBtn) {
    mobileActionAnnounceBtn.addEventListener("click", async () => {
      if (!mobileActionState) return;
      const { roomId, msg } = mobileActionState;
      closeMobileActionMenu();
      try {
        await BACKEND.setMessageAnnouncement(roomId, msg.id, !msg.isAnnouncement);
      } catch (error) {
        alert(`アナウンスを変更できませんでした: ${error.message}`);
      }
    });
  }

  mobileActionReplyBtn.addEventListener("click", () => {
    if (!mobileActionState) return;
    const { msg } = mobileActionState;
    closeMobileActionMenu();
    setReplyTarget(msg);
  });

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
      closeAllReactionPopups();
      closeMobileActionMenu();
      if (userProfileModal && !userProfileModal.hidden) {
        closeUserProfileDialog();
        return;
      }
      if (!imageViewerModal.hidden) {
        imageViewerModal.hidden = true;
      }
      return;
    }
    if (!imageViewerModal.hidden && imageViewerState.images.length > 1) {
      const len = imageViewerState.images.length;
      if (e.key === "ArrowLeft") {
        imageViewerState.index = (imageViewerState.index - 1 + len) % len;
        renderImageViewer();
      } else if (e.key === "ArrowRight") {
        imageViewerState.index = (imageViewerState.index + 1) % len;
        renderImageViewer();
      }
    }
  });

  let touchStartX = 0;
  chatPane.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  chatPane.addEventListener(
    "touchend",
    (e) => {
      if (!state.isMobileChatOpen) return;
      if (e.changedTouches && e.changedTouches[0]) {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (dx > 80) returnToRoomList();
      }
    },
    { passive: true }
  );

  chatRoomTrigger.addEventListener("click", () => chatHeader.classList.toggle("is-revealed"));
  chatRoomIdBtn.addEventListener("click", () => {
    const room = state.rooms.find((r) => r.id === state.selectedRoomId);
    if (!room) return;
    const label = `ID: ${room.talkId || room.id}`;
    copyTextWithFeedback(room.talkId || room.id, chatRoomIdBtn, label);
  });

  openInviteBtn.addEventListener("click", () => setChatDrawer("invite"));
  editCurrentRoomBtn.addEventListener("click", () => setChatDrawer("room-edit"));
  if (headerRoomActionBtn) headerRoomActionBtn.addEventListener("click", () => handleRoomDeleteOrLeave(state.selectedRoomId));
  if (leaveRoomBtn) leaveRoomBtn.addEventListener("click", () => handleRoomDeleteOrLeave(state.selectedRoomId));
  closeChatDrawerBtn1.addEventListener("click", () => setChatDrawer(null));
  closeChatDrawerBtn2.addEventListener("click", () => setChatDrawer(null));

  chatAlarmBar.addEventListener("click", () => {
    isAnnouncementExpanded = !isAnnouncementExpanded;
    renderAnnouncementSection();
  });

  cancelReplyBtn.addEventListener("click", clearReplyTarget);

  window.addEventListener("resize", () => {
    renderDeviceMode();
    renderHeaderStateClasses();
    syncMobileViewportForKeyboard();
    syncScrollableContainers();
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncMobileViewportForKeyboard);
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", (event) => {
      if (event.data?.type === "OPEN_ROOM" && event.data.roomId) {
        if (state.rooms.some((r) => r.id === event.data.roomId)) {
          selectRoom(event.data.roomId);
        }
      }
    });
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
    const replyingToGemini = Boolean(replyTarget && replyTarget.senderId === "gemini");
    const geminiPrompt = getGeminiCommand(textVal) || (replyingToGemini ? normalizeMessageText(textVal) && textVal.trim() : null);
    if (geminiPrompt && imagesToSend.length === 0) {
      hideMentionSuggestions();
      const sendButton = chatForm.querySelector('button[type="submit"]');
      if (sendButton) sendButton.disabled = true;
      chatInput.disabled = true;
      try {
        const accepted = await requestGeminiForCurrentRoom(geminiPrompt, textVal);
        if (accepted) {
          chatInput.value = "";
          resizeChatInput();
        }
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

  chatInput.addEventListener("input", updateMentionSuggestions);
  chatInput.addEventListener("keyup", (event) => {
    if (["ArrowUp", "ArrowDown", "Escape"].includes(event.key)) {
      if (event.key === "Escape") hideMentionSuggestions();
      else updateMentionSuggestions();
    }
  });
  chatInput.addEventListener("blur", () => setTimeout(hideMentionSuggestions, 120));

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

  // 初期描画
  applyThemePalette(state.themePalette);
  initColorDots();
  renderDeviceMode();
  renderProfile();
  renderRoomList();
  renderChatPane();
  renderReplyBar();
  renderImageDraftBar();
  resizeChatInput();
  syncMobileViewportForKeyboard();
  scrollChatToBottom();

  BACKEND.startSync(({ rooms, messagesByRoom, schedulesByRoom, ready }) => {
    const previousRoomId = state.selectedRoomId;
    state.rooms = rooms;
    state.messagesByRoom = messagesByRoom;
    state.schedulesByRoom = schedulesByRoom || {};
    if (!state.rooms.some((room) => room.id === previousRoomId)) {
      state.selectedRoomId = state.rooms[0]?.id || "";
      if (!state.selectedRoomId) state.isMobileChatOpen = false;
    }
    renderRoomList();
    renderChatPane();
    if (activeComposerDrawer === "schedule") renderScheduleList();
    if (ready && pendingJoinTalkId) handleJoinLink();
    if (!didInitialAutoScroll && ready) {
      didInitialAutoScroll = true;
      requestAnimationFrame(scrollChatToBottom);
    } else if (previousRoomId !== state.selectedRoomId) {
      requestAnimationFrame(scrollChatToBottom);
    }
    if (activeTopDrawer === "settings") renderDeveloperModePanel();
    if (state.selectedRoomId && state.messagesByRoom[state.selectedRoomId]) {
      BACKEND.markMessagesRead(state.selectedRoomId, state.messagesByRoom[state.selectedRoomId])
        .catch((error) => console.warn("既読保存:", error));
    }
    if (activeChatDrawer === "invite") renderInviteDrawer();
    if (ready) {
      window.SoundwichLoader?.hide();
      autoEnablePushOnStartup();
    }
  });
})();
