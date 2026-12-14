const { createApp } = Vue;

createApp({
  data() {
    return {
      greetingShown: false
    };
  },
  methods: {
    toggleGreeting() {
      this.greetingShown = !this.greetingShown;
    }
  }
}).mount("#app");