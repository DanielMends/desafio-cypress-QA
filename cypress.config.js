const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://lojaebac.ebaconline.art.br",
    chromeWebSecurity: false,
    modifyObstructiveCode: true,
    video: false,
    viewportWidth: 1280,
    viewportHeight: 720,
    retries: 1,
    defaultCommandTimeout: 40000,
    reporter: "mochawesome",
    reporterOptions: {
      reportDir: "cypress/report/mochawesome-report",
      overwrite: true,
      html: true,
      json: true,
      timestamp: "mmddyyyy_HHMMss"
    },
    setupNodeEvents(on, config) {
      on("before:browser:launch", (browser = {}, launchOptions) => {
        if (browser.family === "chromium") {
          launchOptions.args.push("--disable-web-security");
          launchOptions.args.push("--allow-running-insecure-content");
          launchOptions.args.push("--allow-insecure-localhost");
          launchOptions.args.push(
            "--disable-features=BlockInsecurePrivateNetworkRequest"
          );
        }
        return launchOptions;
      });
    }
  }
});
