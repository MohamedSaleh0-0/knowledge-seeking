const esbuild = require("esbuild");

const isWatchMode = process.argv.includes("--watch");

const buildOptions = {
  entryPoints: ["src/main.ts"],
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: "es2019",
  outfile: "main.js",
  sourcemap: true,
  external: ["obsidian"],
  logLevel: "info"
};

async function run() {
  const context = await esbuild.context(buildOptions);

  if (isWatchMode) {
    await context.watch();
    console.log("Watching for changes...");
    return;
  }

  await context.rebuild();
  await context.dispose();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
