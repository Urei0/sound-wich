self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: "soundwich", body: event.data ? event.data.text() : "新しいメッセージがあります" };
  }

  const title = data.title || "soundwich";
  const options = {
    body: data.body || "新しいコメントが届きました",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: data.roomId ? `room-${data.roomId}` : "soundwich-msg",
    renotify: true,
    data: {
      roomId: data.roomId || "",
      url: data.roomId ? `./?room=${encodeURIComponent(data.roomId)}` : "./"
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = new URL(event.notification?.data?.url || "./", self.location.origin).href;
  const targetRoomId = event.notification?.data?.roomId || "";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientsList) => {
      for (const client of clientsList) {
        if ("focus" in client) {
          client.focus();
          if (targetRoomId) {
            client.postMessage({ type: "OPEN_ROOM", roomId: targetRoomId });
          }
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
