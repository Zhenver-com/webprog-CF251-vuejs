const { createApp } = Vue;

createApp({
  data() {
    return {
      name: "Krissh Zhenver Macatuggal",
      nickname: "Zhen",
      course: "BS IT",
      section: "CF251",
      bioText:
        "BS IT student from CF251 who enjoys street rides, fast-paced action, and team games.",
      hobbies: [
        "Motorcycles",
        "Bicycles",
        "Racing",
        "Basketball"
      ]
    };
  }
}).mount("#profile-app");