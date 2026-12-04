/* The Generous RIA site: the only file you edit each week.
   Anything left blank ("") is simply hidden on the page, so nothing shows a dead link.
   Only put things here you would be happy to see printed on the page. */
window.SITE = {

  /* Links. Paste the full address (starting with https://). */
  links: {
    register:     "",   // LinkedIn event page for the next episode
    scheduler:    "",   // Google Calendar booking page for invited guests (Wednesdays at noon ET)
    interestForm: "",   // form for "I'd like to join you"
    suggestForm:  "",   // form for "suggest a guest"
    youtube:      "",   // YouTube replays
    showNotes:    "",   // show notes
    notify:       "",   // sign up to be notified (top button until the register link exists)
    liNewsletter: "",   // The Generous RIA newsletter on LinkedIn
    fridayEmail:  "",   // sign-up page for the Friday email, made for show visitors
    calendar:     "",   // link that adds the show to a calendar
    booking:      "",   // Bob's "book me to speak" page
    linkedin:     "https://www.linkedin.com/in/bobdepasquale/"   // Bob's profile: the host button, and the guest buttons until forms exist
  },

  /* Optional: one Google Sheet with three tabs, each published as CSV
     (File > Share > Publish to web > pick the tab > Comma-separated values). Paste each address once.
     A blank address means that part comes from the lists below instead.
     Row 1 of each tab is a header row. Columns, in this order:
       Episodes:   date, title, blurb, status, link
                   date = 2027-01-06 (or any text, like "Dec 17 to Jan 5")
                   status = next | soon | break | aired
                   link = register link for "next", replay link for "aired" (optional)
       Highlights: title, blurb, link
       Quotes:     text, who   (only quotes the guest has OK'd in writing)
     Published tabs are effectively public: only put rows you'd print on the page. */
  sheets: {
    text:       "https://docs.google.com/spreadsheets/d/e/2PACX-1vRPpijCrsUQP64yiBjkcoqMiXYBs44j37x84xkNyIleVbZxNsYsGxJbzGTyea_G-iV3InXH-rFX_YqQ/pub?gid=2004&single=true&output=csv",   // "Site - Text" tab: all page wording, links and the guest spotlight (wins over the links above)
    episodes:   "https://docs.google.com/spreadsheets/d/e/2PACX-1vRPpijCrsUQP64yiBjkcoqMiXYBs44j37x84xkNyIleVbZxNsYsGxJbzGTyea_G-iV3InXH-rFX_YqQ/pub?gid=2001&single=true&output=csv",
    highlights: "",
    quotes:     ""
  },

  /* Episodes. status "next" becomes the big card at the top.
     Add guests only after they have confirmed. Example:
     { date: "YYYY-MM-DD", title: "Episode title", blurb: "One sentence about it.", status: "next", link: "https://..." } */
  episodes: [],

  /* Highlights: short clips. Example: { title: "A moment from Episode 1", blurb: "Sixty seconds on trust.", link: "https://..." } */
  highlights: [],

  /* Guest quotes. Only with the guest's written OK. Example: { text: "...", who: "Name, title, firm" } */
  quotes: []
};
