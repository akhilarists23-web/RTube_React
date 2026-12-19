// =========================================================
// src/data/videos.js  -  the ONLY place video facts live
// ---------------------------------------------------------
// OLD (HTML version): "HTML in 10 Minutes, 1.2M views" was typed by hand
// in index.html, table-videos.html AND watch.html (3 copies that can drift).
//
// NEW (React version): each fact is written ONCE, here, as plain JavaScript.
// Every page reads from this array. Add a video here -> it appears on Home,
// the Table page, "Up next", the Channel count and gets its own watch page.
// =========================================================

import { htmlBasicsBonus, htmlBasicsDescription } from "./htmlBasicsText";

export const initialVideos = [
  {
    id: "html-basics",
    title: "HTML in 10 Minutes",
    channel: "CodeCampus",
    views: "1.2M",
    age: "2 weeks ago",
    duration: "10:24",
    thumb: "/images/thumbs/html-basics.jpg",
    videoFile: "/videos/html-basics.mp4",          // local <video> file
    youtubeId: "Kog-Ood-T04",                       // embedded <iframe>
    likes: 9800,
    description: htmlBasicsDescription,
    bonus: htmlBasicsBonus,
    notesFile: "/html-notes.pdf",                   // shows the "Download the notes" link
    chapters: [
      "00:00 Introduction",
      "01:30 What is HTML?",
      "03:10 Tags and attributes",
      "05:45 Links and images",
      "08:20 Lists, div and span",
    ],
    tags: ["html", "webdevelopment", "placements"],
    comments: [
      { user: "Priya_ECE", age: "2 days ago", text: "Finally understood div vs span. Thank you!" },
      { user: "Ravi.codes", age: "5 days ago", text: "Chapter 05:45 was the best part." },
      { user: "Anu K", age: "1 week ago", text: "Please make a CSS video next." },
    ],
  },
  {
    id: "css-flexbox",
    title: "CSS Flexbox Made Easy",
    channel: "CodeCampus",
    views: "845K",
    age: "1 month ago",
    duration: "14:02",
    thumb: "/images/thumbs/css-flexbox.jpg",
    likes: 6100,
    description: "display:flex, justify-content, align-items and gap - explained with a real video grid.",
    chapters: ["00:00 Why flexbox?", "02:40 Main axis vs cross axis", "07:15 gap and wrap", "11:00 Building the RTube grid"],
    tags: ["css", "flexbox", "webdevelopment"],
    comments: [{ user: "Anu K", age: "3 days ago", text: "You made the CSS video! Thanks." }],
  },
  {
    id: "js-basics",
    title: "JavaScript for Beginners",
    channel: "CodeCampus",
    views: "2.1M",
    age: "3 months ago",
    duration: "22:45",
    thumb: "/images/thumbs/js-basics.jpg",
    likes: 15400,
    description: "Variables, data types, functions, arrays and the DOM - everything you need before React.",
    chapters: ["00:00 Setup", "04:10 Variables and types", "10:30 Functions", "16:20 Arrays and objects", "20:00 The DOM"],
    tags: ["javascript", "beginners"],
    comments: [],
  },
  {
    id: "infosys-interview",
    title: "Cracking the Infosys Interview",
    channel: "CodeCampus",
    views: "530K",
    age: "5 days ago",
    duration: "18:30",
    thumb: "/images/thumbs/infosys-interview.jpg",
    isNew: true,                                    // shows the red NEW badge
    likes: 4200,
    description: "Aptitude, coding round and HR round - what to expect and how to prepare.",
    chapters: ["00:00 The 3 rounds", "05:00 Aptitude tips", "11:40 Coding round", "16:10 HR round"],
    tags: ["placements", "infosys", "interview"],
    comments: [{ user: "Kiran_MECH", age: "1 day ago", text: "Got selected! This helped a lot." }],
  },
  {
    id: "git-github",
    title: "Git & GitHub in 15 Minutes",
    channel: "CodeCampus",
    views: "312K",
    age: "2 months ago",
    duration: "15:11",
    thumb: "/images/thumbs/git-github.jpg",
    likes: 2900,
    description: "init, add, commit, push - and how to put your RTube project on GitHub.",
    chapters: ["00:00 What is Git?", "03:30 First commit", "08:45 Pushing to GitHub", "12:30 Pull requests"],
    tags: ["git", "github", "tools"],
    comments: [],
  },
  {
    id: "dsa-arrays",
    title: "DSA: Arrays Explained",
    channel: "CodeCampus",
    views: "678K",
    age: "3 weeks ago",
    duration: "12:08",
    thumb: "/images/thumbs/dsa-arrays.jpg",
    likes: 5300,
    description: "Indexing, traversal and the two-pointer technique with interview examples.",
    chapters: ["00:00 Part 1: Basics", "06:20 Part 2: Two-pointer technique"],
    tags: ["dsa", "arrays", "placements"],
    comments: [],
  },
];

// Used when an uploaded video has no thumbnail of its own.
export const DEFAULT_THUMB = "/images/banner.jpg";
