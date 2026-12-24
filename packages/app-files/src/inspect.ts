// Finds a wrong file before it is uploaded.
import { readFileSync, statSync } from "node:fs";
import { basename } from "node:path";

import { unzipSync } from "fflate";

import { platformOf, type Platform } from "./builds.ts";

const maxReleaseFile = 2 * 1024 ** 3;

/** Throws when the file cannot be the given version of an app that runs on an emulator or simulator. */
export function inspectFile(path: string, version: string): Platform {
  const name = basename(path);
  const platform = platformOf(name);
  if (!platform) throw new Error(`${name}: expected an .apk, or a .zip with an iOS simulator app.`);
  if (/\.ipa$/i.test(name)) {
    throw new Error(
      `${name}: an .ipa is for real iPhones. Ask for a simulator build: the .app folder, as a .zip.`,
    );
  }
  if (statSync(path).size >= maxReleaseFile) {
    throw new Error(`${name}: GitHub releases take files of up to 2 GB.`);
  }

  const wanted = platform === "android" ? /^AndroidManifest\.xml$/ : /^(?:[^/]+\/)*[^/]+\.app\/Info\.plist$/;
  let info: Uint8Array | undefined;
  try {
    info = Object.values(unzipSync(readFileSync(path), { filter: (entry) => wanted.test(entry.name) }))[0];
  } catch (cause) {
    throw new Error(`${name}: the file is damaged or not a zip.`, { cause });
  }
  if (!info) {
    throw new Error(`${name}: ${platform === "android" ? "not an Android app" : "no .app folder inside"}.`);
  }

  if (platform === "ios" && !mentions(info, "iphonesimulator")) {
    throw new Error(`${name}: this app is built for real iPhones, not for the simulator.`);
  }
  // A release candidate such as 2.2.0-rc2 still says 2.2.0 inside.
  const inside = version.split("-")[0] ?? version;
  if (!mentions(info, inside)) {
    throw new Error(`${name}: the app does not say that it is version ${inside}. Check the version number.`);
  }
  return platform;
}

// Both files are binary. Searching their text is enough to check a value we already expect.
// shortcut: a short version such as 1.0 can also match by chance. Read the real field if that ever happens.
function mentions(data: Uint8Array, text: string): boolean {
  const buffer = Buffer.from(data);
  // 2.2.0 must not match inside 12.2.0 or 2.2.0.1.
  const whole = new RegExp(`(?<![\\d.])${text.replaceAll(".", String.raw`\.`)}(?![\\d.])`, "i");
  // UTF-16 text can start at an even or an odd byte.
  return [buffer.toString("latin1"), buffer.toString("utf16le"), buffer.subarray(1).toString("utf16le")].some(
    (content) => whole.test(content),
  );
}
