const pyodideBase = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
const numeric = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
const headerWord = /^[a-z][a-z0-9_.-]*$/i;
const scoreLabel = /^(prs|pgs|polygenic_score)$/i;
const traitLabel = /^(trait|pheno|phenotype)$/i;

function parseData(text, tool) {
  const rows = [];
  let first = true;
  let reverse = false;

  for (const [index, raw] of text.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const fields = line.includes(",") ? line.split(",").map((cell) => cell.trim()) : line.split(/\s+/);
    if (first && fields.length === 2 && fields.every((field) => headerWord.test(field) && !/^nan$/i.test(field))) {
      first = false;
      if (tool === "popout") {
        const [left, right] = fields;
        reverse = traitLabel.test(left) && scoreLabel.test(right);
        if (!reverse && !(scoreLabel.test(left) && traitLabel.test(right))) {
          throw new Error("Use PRS and Phenotype as the column headings, or supply numeric rows in that order.");
        }
      }
      continue;
    }
    first = false;
    if (fields.length !== 2 || !fields.every((field) => numeric.test(field) && Number.isFinite(Number(field)))) {
      throw new Error(`Line ${index + 1} must contain exactly two finite numbers.`);
    }
    if (reverse) fields.reverse();
    rows.push(fields);
  }

  const minimum = tool === "popout" ? 200 : 10;
  if (rows.length < minimum) {
    throw new Error(tool === "popout"
      ? "Provide at least 200 rows so the top and bottom 1% each contain at least two people."
      : "Provide at least 10 sibling pairs.");
  }
  if (rows.every(([value]) => Number(value) === Number(rows[0][0])) ||
      rows.every(([, value]) => Number(value) === Number(rows[0][1]))) {
    throw new Error("Both columns must contain more than one distinct value.");
  }
  return rows;
}

async function source(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not load " + url + ".");
  return response.text();
}

function getTraitName(file) {
  if (!file) return "example-trait";
  return file.name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9_-]+/gi, "-").replace(/^[-_]+|[-_]+$/g, "").slice(0, 48) || "trait";
}

async function runSibArc(rows, normalize, file) {
  self.postMessage({ status: "Loading Python for sibArc…" });
  importScripts(pyodideBase + "pyodide.js");
  const python = await loadPyodide({ indexURL: pyodideBase });
  const [, code] = await Promise.all([python.loadPackage(["scipy", "matplotlib"]), source("sibArc.py")]);

  // Supply an explicit header for the upstream reader, including for files submitted without one.
  python.FS.writeFile("trait.csv", ["Index,Trait", ...rows.map((row) => row.join(","))].join("\n"));
  python.FS.writeFile("sibArc.py", code);
  const traitName = getTraitName(file);
  python.globals.set("trait_name", traitName);
  self.postMessage({ status: "Running sibArc…" });
  const normalizeArg = normalize ? ', "--normalize"' : "";
  python.runPython(`
import random
import runpy
import sys
random.seed(0)
sys.argv = ["sibArc.py", "trait.csv", "--names", trait_name, "--out", "sibarc", "--silent"${normalizeArg}]
runpy.run_path("sibArc.py", run_name="__main__")
None
`);
  const prefix = normalize ? "sibarc.normalized" : "sibarc";
  let report = python.FS.readFile(prefix + ".result.out", { encoding: "utf8" });
  if (!report.trim()) throw new Error("sibArc returned an empty report.");
  if (!file) {
    report = report.split("\n").filter((line) => {
      const [, statistic, tail] = line.trim().split(/\s+/, 3);
      return statistic !== "tailTests" || ["tail", "0-0", "99-99"].includes(tail);
    }).join("\n");
  }
  return {
    report,
    traitName,
    figure: {
      png: python.FS.readFile(prefix + ".fig.png"),
      pdf: python.FS.readFile(prefix + ".fig.pdf"),
    },
  };
}

async function runPopout(rows) {
  self.postMessage({ status: "Loading POPout…" });
  importScripts("popout.js");
  const module = await createPopout({ noInitialRun: true, print: () => {}, printErr: (message) => console.error(message) });
  module.FS.writeFile("trait.pop", rows.map((row) => row.join(" ")).join("\n"));
  self.postMessage({ status: "Running POPout…" });
  const exit = module.callMain(["trait.pop", "--out", "results", "--plotData", "plot.tsv"]);
  if (exit !== 0) throw new Error("POPout did not complete.");
  const report = module.FS.readFile("results-popout.txt", { encoding: "utf8" });
  const plot = module.FS.readFile("plot.tsv", { encoding: "utf8" }).trim().split("\n").slice(1).map((line) => {
    const [, percentile, , observed, expected] = line.split("\t");
    return [Number(percentile) + 0.5, Number(observed), Number(expected)];
  }).filter((row) => row.every(Number.isFinite));
  // The WebAssembly C++ library can omit the requested padding before a boolean.
  return {
    report: report.replace(/(\S)(true|false)[ \t]*$/gm, (_, previous, flag) => previous + flag.padStart(8)),
    plot,
  };
}

self.onmessage = async ({ data: { tool, file, normalize } }) => {
  try {
    const example = tool === "popout" ? "POPout-example.pop" : "sibArc-example.csv";
    const content = file ? await file.text() : await source(example);
    const rows = parseData(content, tool);
    const output = tool === "popout" ? await runPopout(rows) : await runSibArc(rows, normalize, file);
    self.postMessage({ ...output, rows: rows.length });
  } catch (error) {
    console.error(error);
    const message = String(error.message ?? error);
    self.postMessage({ error: message.includes("Traceback") ? message.trim().split("\n").at(-1) : message });
  }
};
