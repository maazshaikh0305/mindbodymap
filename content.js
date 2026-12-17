// All text content lives here so it can be edited without touching app.js.
const CONTENT = {
  // Paste the Google Form links here later (keep the quotes).
  preFormUrl: "",
  postFormUrl: "",

  // Usage log (proof that people used the tool). Set up in the steps below.
  // url must end in /formResponse. The entry.xxxx numbers come from your own form.
  logForm: {
    url: "",
    fields: {
      code: "entry.0000000001",
      group: "entry.0000000002",
      scenario: "entry.0000000003",
      event: "entry.0000000004"
    }
  },

  groups: {
    teen: {
      label: "Teenager",
      scenarios: [
        { id: "teen-exam", title: "Exam result", text: "Your exam result is out and it's lower than you expected. Your friends are comparing marks." },
        { id: "teen-friend", title: "Friend goes quiet", text: "A close friend stops replying to your messages, but you can see they've been online." },
        { id: "teen-social", title: "Left out", text: "You're scrolling social media and see photos of a get-together you weren't invited to." }
      ]
    },
    college: {
      label: "College student",
      scenarios: [
        { id: "col-presentation", title: "Presentation tomorrow", text: "You have to present to your class tomorrow and you don't feel ready." },
        { id: "col-deadlines", title: "Too many deadlines", text: "Three assignments are due this week and you've barely started one." },
        { id: "col-group", title: "Group project trouble", text: "In a group project, a teammate hasn't done their part and the deadline is close." }
      ]
    },
    adult: {
      label: "Adult",
      scenarios: [
        { id: "adu-deadline", title: "Deadline moved up", text: "Your manager moves an important deadline up by two days." },
        { id: "adu-family", title: "Family argument", text: "A disagreement with a family member turns into a loud argument." },
        { id: "adu-bill", title: "Unexpected bill", text: "An unexpected bill arrives just when money is already tight." }
      ]
    }
  }
};