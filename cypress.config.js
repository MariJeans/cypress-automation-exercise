const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://automationexercise.com',
    // Sitio público y lento: un margen mayor al default (4s) en lugar de timeouts sueltos en cada test
    defaultCommandTimeout: 10000,
    // 1 reintento solo en `cypress run` (CI): el sitio es público y a veces responde lento.
    // Un test que pasa al reintentar queda marcado como "flaky" en el reporte, no se oculta.
    retries: { runMode: 1, openMode: 0 },
    chromeWebSecurity: false, // Desactiva seguridad estricta para evitar conflictos de window
    blockHosts: [
      "*googlesyndication.com",
      "*adtrafficequality.google",
      "*://googlesyndication.com"
    ],
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
})