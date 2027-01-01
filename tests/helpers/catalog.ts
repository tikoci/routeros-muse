// T179: the model catalog echo tests run against. A fresh muse home has
// none, which also withholds live contextUsage (no window to measure
// against). Since muse 1.4.15 a catalog file seeded into the data home is
// ignored, so hand the rows over through muse's own `model_catalog`
// setting. It goes on argv because the server rewrites its private
// settings.json before every spawn (D44).
import * as nodeFs from "node:fs";
import * as path from "node:path";

const FIXTURE = path.join(
	import.meta.dir,
	"..",
	"fixtures",
	"model-catalog",
	"6d657461__p746268.json",
);

/** `muse serve` args that supply the fixture catalog. */
export function catalogArgs(): string[] {
	const { rows } = JSON.parse(nodeFs.readFileSync(FIXTURE, "utf8")) as {
		rows: unknown[];
	};
	return ["-c", `model_catalog=${JSON.stringify(rows)}`];
}
