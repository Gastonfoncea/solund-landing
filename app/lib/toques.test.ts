import { createHash } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import {
  appStoreUrl,
  armarToque,
  calcularHash,
  esBot,
  registrarToque,
  resolverCodigo,
} from "./toques";

const sha = (t: string) => createHash("sha256").update(t).digest("hex");
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Instagram 350.0";

describe("esBot", () => {
  it.each([
    "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    "Facebot",
    "meta-externalagent/1.1",
    "Googlebot/2.1",
    "SomeCrawler/1.0",
    "Spider-Man",
    "LinkPreview/2",
    "",
  ])("cuenta como bot: %s", (ua) => {
    expect(esBot(ua, "GET")).toBe(true);
  });
  it("HEAD no cuenta ni con user agent de iPhone", () => {
    expect(esBot(IPHONE, "HEAD")).toBe(true);
  });
  it("un iPhone real no es bot", () => {
    expect(esBot(IPHONE, "GET")).toBe(false);
  });
});

describe("codigos y destino", () => {
  it("steps y bio mapean a su origen y ct", () => {
    expect(resolverCodigo("steps")).toEqual({ origen: "dm", ct: "ig-dm" });
    expect(resolverCodigo("bio")).toEqual({ origen: "bio", ct: "ig-bio" });
    expect(resolverCodigo("otro")).toBeNull();
    expect(resolverCodigo("constructor")).toBeNull();
  });
  it("arma la URL del App Store", () => {
    expect(appStoreUrl("ig-dm")).toBe(
      "https://apps.apple.com/app/apple-store/id6794460644?pt=126821892&ct=ig-dm&mt=8",
    );
  });
});

describe("calcularHash", () => {
  const base = { sal: "S", ip: "1.2.3.4", userAgent: "UA", dia: "2026-12-16" };
  it("DM: sha256(sal + usuario en minúsculas), sin arroba ni espacios", () => {
    const esperado = sha("Smaria");
    for (const u of ["maria", "Maria", " @MARIA "]) {
      expect(calcularHash({ ...base, origen: "dm", usuario: u })).toBe(esperado);
    }
  });
  it("DM: no depende de IP ni del día", () => {
    const a = calcularHash({ ...base, origen: "dm", usuario: "maria" });
    const b = calcularHash({ ...base, ip: "9.9.9.9", dia: "2027-01-01", origen: "dm", usuario: "maria" });
    expect(a).toBe(b);
  });
  it("bio: sha256(sal + IP + UA + día), igual el mismo día, distinto otro día", () => {
    const h = calcularHash({ ...base, origen: "bio", usuario: null });
    expect(h).toBe(sha("S1.2.3.4UA2026-12-16"));
    expect(calcularHash({ ...base, origen: "bio", usuario: null })).toBe(h);
    expect(calcularHash({ ...base, dia: "2026-12-17", origen: "bio", usuario: null })).not.toBe(h);
  });
  it("bio ignora ?u=", () => {
    expect(calcularHash({ ...base, origen: "bio", usuario: "maria" })).toBe(
      sha("S1.2.3.4UA2026-12-16"),
    );
  });
  it("el hash no contiene el usuario ni la IP en claro", () => {
    const h = calcularHash({ ...base, origen: "dm", usuario: "prueba" });
    expect(h).toMatch(/^[0-9a-f]{64}$/);
    expect(h).not.toContain("prueba");
  });
});

describe("armarToque", () => {
  it("arma la fila del contrato", () => {
    const headers = new Headers({
      "user-agent": IPHONE,
      "x-forwarded-for": "1.2.3.4, 5.6.7.8",
      "x-vercel-ip-country": "US",
    });
    const t = armarToque({
      codigo: "bio",
      origen: "bio",
      usuario: null,
      headers,
      sal: "S",
      ahora: new Date("2026-12-16T10:00:00Z"),
    });
    expect(Object.keys(t).sort()).toEqual(["codigo", "origen", "pais", "ts", "u_hash", "ua_tipo"]);
    expect(t).toMatchObject({ ts: "2026-12-16T10:00:00.000Z", codigo: "bio", origen: "bio", ua_tipo: "ios", pais: "US" });
    expect(t.u_hash).toBe(sha("S1.2.3.4" + IPHONE + "2026-12-16"));
  });
});

describe("registrarToque", () => {
  const toque = { ts: "t", codigo: "bio", origen: "bio" as const, u_hash: "h", ua_tipo: "ios", pais: "US" };
  it("sin URL no rompe y loguea", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const f = vi.fn();
    await registrarToque(toque, undefined, f as unknown as typeof fetch);
    expect(f).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
  it("hace POST JSON con la fila", async () => {
    const f = vi.fn().mockResolvedValue(new Response("ok"));
    await registrarToque(toque, "https://x.test/exec", f as unknown as typeof fetch);
    expect(f.mock.calls[0][0]).toBe("https://x.test/exec");
    expect(f.mock.calls[0][1].method).toBe("POST");
    expect(JSON.parse(f.mock.calls[0][1].body)).toEqual(toque);
  });
  it("si el fetch falla no lanza", async () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const f = vi.fn().mockRejectedValue(new Error("caído"));
    await expect(registrarToque(toque, "https://x.test", f as unknown as typeof fetch)).resolves.toBeUndefined();
    err.mockRestore();
  });
});
