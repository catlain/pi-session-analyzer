import path from "node:path";
import { createConfig } from "../vitest.config.base";

export default createConfig({
	alias: {
		"@earendil-works/pi-coding-agent": true,
		"@pi-atelier/shared-utils/tool-output": path.resolve(
			__dirname,
			"tests/__mocks__/tool-output.ts",
		),
	},
});
