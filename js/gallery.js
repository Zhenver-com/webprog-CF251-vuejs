const { createApp } = Vue;

createApp({
  data() {
    return {
      rides: [
        {
          id: 1,
          tag: "CYCLING",
          title: "Highway Climb & View",
          caption: "Road cycling grind with mountain backdrop",
          alt: "Krissh Zhenver cycling on the highway with mountain view",
          src: "rides.jfif"
        },
        {
          id: 2,
          tag: "ENDURANCE",
          title: "Open Road Check",
          caption: "Helmet on, steady pace, street mode",
          alt: "Krissh Zhenver with red bike on highway",
          src: "rides.jfif"
        }
      ]
    };
  }
}).mount("#gallery-app");