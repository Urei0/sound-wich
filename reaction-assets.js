/* soundwich reaction icons (SVG, viewBox 0 0 24 24). ids are unchanged so saved reactions keep working. */
(() => {
  const svgs = {
    heart: '<path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 2.6 5 6 5c2.1 0 3.6 1.1 6 3.4C14.4 6.1 15.9 5 18 5c3.4 0 5.1 3.4 3.6 6.7C19.5 16.4 12 21 12 21z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2" stroke-linejoin="round"/><path d="M6.5 8.2c1-.9 2.3-.8 3 .1" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>',
    star: '<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="#fbbf24" stroke="#d97706" stroke-width="1.2" stroke-linejoin="round"/>',
    smile: '<circle cx="12" cy="12" r="9.5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/><circle cx="8.6" cy="10" r="1.5" fill="#1f2937"/><circle cx="15.4" cy="10" r="1.5" fill="#1f2937"/><path d="M7.2 13.6c1.2 2.6 3.2 3.7 4.8 3.7s3.6-1.1 4.8-3.7" fill="none" stroke="#1f2937" stroke-width="1.7" stroke-linecap="round"/>',
    clap: '<g stroke="#15803d" stroke-width="1.2" stroke-linejoin="round"><rect x="3.2" y="8.5" width="8" height="12" rx="4" transform="rotate(-28 7.2 14.5)" fill="#22c55e"/><rect x="11.2" y="5.5" width="8" height="12" rx="4" transform="rotate(28 15.2 11.5)" fill="#4ade80"/></g><g stroke="#f59e0b" stroke-width="1.7" stroke-linecap="round"><path d="M12 1.8v2.4"/><path d="M5.8 3.8l1.4 1.8"/><path d="M18.2 3.8l-1.4 1.8"/></g>',
    wow: '<circle cx="12" cy="12" r="9.5" fill="#a855f7" stroke="#7e22ce" stroke-width="1.2"/><circle cx="8.6" cy="9.6" r="1.6" fill="#fff"/><circle cx="15.4" cy="9.6" r="1.6" fill="#fff"/><circle cx="8.6" cy="9.8" r=".8" fill="#1f2937"/><circle cx="15.4" cy="9.8" r=".8" fill="#1f2937"/><ellipse cx="12" cy="16" rx="2.4" ry="3" fill="#1f2937"/>'
  };
  const names = { heart: "ハート", star: "スター", smile: "にこにこ", clap: "拍手", wow: "びっくり" };
  window.SOUNDWICH_REACTIONS = Object.keys(svgs).map((id) => ({ id, name: names[id], svg: svgs[id] }));
})();
