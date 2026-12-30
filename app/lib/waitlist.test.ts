import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { normalizarEmail, normalizarOrigen, normalizarPais } from "./waitlist";

describe("normalizarEmail", () => {
  it("recorta y pasa a minúsculas", () => {
    expect(normalizarEmail("  Ana.Paz+area@Mail.Example.com ")).toBe(
      "ana.paz+area@mail.example.com",
    );
  });

  it.each([
    "",
    "ana",
    "ana@",
    "@x.com",
    "ana@x",
    "a b@x.com",
    "a..b@x.com",
    "ana.@x.com",
    "a@x.com,b@x.com",
    "=cmd@x.com",
    "+1@x.com",
    "<a@x.com>",
    `${"a".repeat(65)}@x.com`,
    `a@${"b".repeat(260)}.com`,
  ])("rechaza %s", (valor) => {
    expect(normalizarEmail(valor)).toBeNull();
  });

  it("rechaza lo que no es texto", () => {
    expect(normalizarEmail(null)).toBeNull();
    expect(normalizarEmail(["a@x.com"])).toBeNull();
  });
});

describe("origen y país", () => {
  it("el origen sale de una lista cerrada", () => {
    expect(normalizarOrigen("ig-dm")).toBe("ig-dm");
    expect(normalizarOrigen("ig-bio")).toBe("ig-bio");
    expect(normalizarOrigen("=HYPERLINK()")).toBe("otro");
    expect(normalizarOrigen(undefined)).toBe("otro");
  });

  it("el país son dos letras o nada", () => {
    expect(normalizarPais("us")).toBe("US");
    expect(normalizarPais("=1")).toBe("");
    expect(normalizarPais(null)).toBe("");
  });
});

/* El script de la planilla, corrido con los servicios de Google falsos. */
function cargarScript(secreto: string | null = "s3") {
  const filas: string[][] = [];
  const hoja = {
    getLastRow: () => filas.length,
    appendRow: (f: string[]) => filas.push(f),
    getRange: (fila: number, col: number, n: number) => ({
      getValues: () =>
        filas.slice(fila - 1, fila - 1 + n).map((f) => [f[col - 1]]),
    }),
  };
  const contexto = vm.createContext({
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: () => secreto }),
    },
    LockService: {
      getScriptLock: () => ({ waitLock() {}, releaseLock() {} }),
    },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: () => hoja,
        insertSheet: () => hoja,
      }),
      flush() {},
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (texto: string) => ({ setMimeType: () => texto }),
    },
  });
  vm.runInContext(
    readFileSync(
      path.resolve(__dirname, "../../docs/area-waitlist/waitlist.gs"),
      "utf8",
    ),
    contexto,
  );
  const post = (cuerpo: unknown) =>
    JSON.parse(
      (contexto.doPost as (e: unknown) => string)({
        postData: { contents: JSON.stringify(cuerpo) },
      }),
    );
  const get = () => JSON.parse((contexto.doGet as () => string)());
  return { filas, post, get };
}

const ALTA = {
  secreto: "s3",
  ts: "2026-12-30T12:00:00.000Z",
  email: "ana@example.com",
  origen: "ig-dm",
  pais: "US",
};

describe("waitlist.gs", () => {
  it("guarda una vez y no repite", () => {
    const { filas, post } = cargarScript();
    expect(post(ALTA)).toEqual({ ok: true });
    expect(post({ ...ALTA, email: "ANA@example.com" })).toEqual({
      ok: true,
      repetido: true,
    });
    expect(filas).toEqual([
      ["ts", "email", "origen", "pais"],
      [ALTA.ts, ALTA.email, "ig-dm", "US"],
    ]);
  });

  it("sin el secreto correcto no escribe", () => {
    for (const secreto of ["s3", null]) {
      const { filas, post } = cargarScript(secreto);
      expect(post({ ...ALTA, secreto: "otro" })).toEqual({ ok: false });
      expect(post({ ...ALTA, secreto: undefined })).toEqual({ ok: false });
      expect(filas).toEqual([]);
    }
  });

  it("neutraliza fórmulas", () => {
    const { filas, post } = cargarScript();
    post({ ...ALTA, email: "=1+1@x.com", ts: "=NOW()", pais: "+1" });
    expect(filas[1]).toEqual(["'=NOW()", "'=1+1@x.com", "ig-dm", "'+1"]);
  });

  it("GET no devuelve datos", () => {
    const { post, get } = cargarScript();
    post(ALTA);
    expect(get()).toEqual({ ok: false });
  });
});
