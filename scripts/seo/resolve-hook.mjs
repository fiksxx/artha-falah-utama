import { existsSync, statSync } from "node:fs";
import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SRC = resolvePath(dirname(fileURLToPath(import.meta.url)), "../../src");
const EXTENSIONS = [".ts", ".mts", "/index.ts"];

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function withExtension(path) {
  if (isFile(path)) return path;
  for (const ext of EXTENSIONS) {
    if (isFile(path + ext)) return path + ext;
  }
  return null;
}

export async function resolve(specifier, context, nextResolve) {
  let target = null;

  if (specifier.startsWith("@/")) {
    target = withExtension(resolvePath(SRC, specifier.slice(2)));
  } else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
    const base = dirname(fileURLToPath(context.parentURL));
    const candidate = resolvePath(base, specifier);
    if (!existsSync(candidate) || !isFile(candidate)) target = withExtension(candidate);
  }

  if (target) {
    return {
      url: pathToFileURL(target).href,
      // File sumber situs ditulis sebagai ES module.
      format: target.endsWith(".ts") || target.endsWith(".mts") ? "module-typescript" : undefined,
      shortCircuit: true,
    };
  }
  return nextResolve(specifier, context);
}
