const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
// The translator is the website's own code, in src/lib of this repository. It is not copied.
config.watchFolders = [...(config.watchFolders ?? []), path.resolve(__dirname, "../src/lib")];
config.resolver.nodeModulesPaths = [path.resolve(__dirname, "node_modules")];
// A screen's code is run when it is first opened, so the app starts sooner.
config.transformer.getTransformOptions = async () => ({ transform: { experimentalImportSupport: true, inlineRequires: true } });
module.exports = config;
