import { Config } from "@remotion/cli/config";
Config.setEntryPoint("./src/index.ts");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
// WebGL lewat GPU (ANGLE). Komputer tanpa GPU: ganti "angle" dengan "swangle" (jauh lebih lambat).
Config.setChromiumOpenGlRenderer("angle");
