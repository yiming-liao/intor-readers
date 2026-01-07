import type { KnipConfig } from "knip";

const config: KnipConfig = {
  ignore: [".config/**"],
  rules: { devDependencies: "off" },
};

export default config;
