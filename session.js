/* ============================================================
   UPDATE THIS PART EVERY WEEK
   1. date:    the Thursday this link is for, as YYYY-MM-DD
   2. youtube: the YouTube live link for that session
   3. topic:   the title of that session
   The page shows the video only for the matching Thursday, so an
   old link never appears by mistake.
   ============================================================ */
const THIS_WEEK = {
  date: "2027-01-07",
  youtube: "https://www.youtube.com/live/xiECxEWjrSI",
  topic: "Are You Surviving or Flourishing?"
};
/* ============================================================ */

(function () {
  const FIRST = Date.UTC(2027, 0, 7, 19);      // Thursday 7 January 2027, 8:00 PM in Nigeria
  const WEEK = 7 * 24 * 60 * 60 * 1000;
  const OPEN_FOR = 2.5 * 60 * 60 * 1000;       // keep the room open until 10:30 PM
  const passed = Date.now() - FIRST - OPEN_FOR;
  const next = new Date(FIRST + (passed > 0 ? Math.ceil(passed / WEEK) * WEEK : 0));
  const day = next.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
  const fill = (name, text) => document.querySelectorAll("[data-" + name + "]").forEach((e) => { e.textContent = text; });

  fill("next", day);
  fill("next-label", passed > 0 || next.getTime() !== FIRST ? "Next session" : "First session");

  const room = document.getElementById("room");
  if (!room) return;
  const current = THIS_WEEK.date === next.toISOString().slice(0, 10);
  if (current && THIS_WEEK.topic) fill("topic", THIS_WEEK.topic);
  const id = (THIS_WEEK.youtube.match(/(?:v=|youtu\.be\/|\/live\/|\/embed\/)([\w-]{11})/) || [])[1];
  if (!current || !id) return;                  // the "room opens soon" panel stays

  const frame = document.createElement("iframe");
  frame.src = "https://www.youtube.com/embed/" + id;
  frame.title = THIS_WEEK.topic;
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allowFullscreen = true;
  room.replaceChildren(frame);
  fill("status", "Your live room is ready.");
  const watch = document.getElementById("watch");
  watch.href = "https://www.youtube.com/watch?v=" + id;
  watch.hidden = false;
})();
