#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");

// Change to the correct directory
process.chdir(path.join(__dirname));

// Start Expo
const expo = spawn("npx", ["expo", "start"], {
  stdio: "inherit",
  shell: true,
});

expo.on("error", (error) => {
  console.error(`Error: ${error.message}`);
});

expo.on("close", (code) => {
  console.log(`Expo process exited with code ${code}`);
});
