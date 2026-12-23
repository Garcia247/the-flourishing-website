/* ============================================================
   UPDATE THIS PART EVERY WEEK
   1. date:    the Thursday this session is for, as YYYY-MM-DD
   2. youtube: the YouTube live link for that session
   3. topic:   the title of that session
   The site shows them only for the matching Thursday, so an
   old topic or link never appears by mistake.
   ============================================================ */
const THIS_WEEK = {
  date: "2027-01-07",
  youtube: "https://www.youtube.com/live/xiECxEWjrSI",
  topic: "Are You Surviving or Flourishing?"
};
/* The latest recording, for the replay page. Leave youtube as "" until there is one. */
const REPLAY = {
  youtube: "",
  topic: ""
};
/* ============================================================ */

(function () {
  const FIRST = Date.UTC(2027, 0, 7, 19);      // Thursday 7 January 2027, 8:00 PM in Nigeria
  const WEEK = 7 * 24 * 60 * 60 * 1000;
  const OPEN_FOR = 2.5 * 60 * 60 * 1000;       // keep the room open until 10:30 PM
  const passed = Date.now() - FIRST - OPEN_FOR;
  const next = new Date(FIRST + (passed > 0 ? Math.ceil(passed / WEEK) * WEEK : 0));
  const day = next.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
  const all = (q) => document.querySelectorAll(q);
  const fill = (name, text) => all("[data-" + name + "]").forEach((e) => { e.textContent = text; });
  const idOf = (link) => (link.match(/(?:v=|youtu\.be\/|\/live\/|\/embed\/)([\w-]{11})/) || [])[1];
  const play = (box, id, title) => {
    const f = document.createElement("iframe");
    f.src = "https://www.youtube.com/embed/" + id;
    f.title = title;
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.allowFullscreen = true;
    box.replaceChildren(f);
  };

  fill("next", day);
  fill("next-label", next.getTime() === FIRST ? "First session" : "Next session");

  /* Before this week's details are added, show general wording instead of last week's topic. */
  const current = THIS_WEEK.date === next.toISOString().slice(0, 10);
  all("[data-topic]").forEach((e) => { e.textContent = current ? THIS_WEEK.topic : e.dataset.topic || "This week\u2019s topic is coming soon"; });
  all("[data-this-week]").forEach((e) => { e.hidden = !current; });

  const room = document.getElementById("room"), id = idOf(THIS_WEEK.youtube);
  if (room && current && id) {
    play(room, id, THIS_WEEK.topic);
    const watch = document.getElementById("watch");
    watch.href = "https://www.youtube.com/watch?v=" + id;
    watch.hidden = false;
  }

  const replay = document.getElementById("replay"), old = idOf(REPLAY.youtube);
  if (replay && old) {
    play(replay, old, REPLAY.topic);
    fill("replay-topic", REPLAY.topic);
    fill("replay-note", "The Flourishing Sessions, with Garcia Ayoola David");
  }
})();
