import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);

test("launcher icon renders without a private-use font glyph", () => {
  const icon = fs.readFileSync(
    "components/desktop/launcher-icon.svg",
    "utf8",
  );
  assert.match(icon, /<svg\b/);
  assert.match(icon, /<path\b/);

  const source = fs.readFileSync("components/desktop/LauncherButton.tsx", "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;
  const exports = {};
  const load = (specifier) => {
    if (specifier === "next/image") {
      return {
        default: (props) => {
          const imgProps = { ...props };
          delete imgProps.unoptimized;
          return React.createElement("img", imgProps);
        },
      };
    }
    if (specifier.endsWith(".svg")) {
      assert.equal(specifier, "./launcher-icon.svg");
      return { default: "/_next/static/media/launcher-icon.svg" };
    }
    return require(specifier);
  };
  new Function("require", "exports", compiled)(load, exports);

  const html = renderToStaticMarkup(
    React.createElement(exports.default),
  );
  assert.match(html, /<img\b/);
  assert.match(html, /src="[^"]*launcher-icon\.svg"/);
  assert.doesNotMatch(html, /|&quot;/);
  assert.match(html, /Menu/);
  assert.match(html, /aria-label="Mở launcher"/);
});
