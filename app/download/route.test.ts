import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const pendientes: Array<() => unknown> = [];
vi.mock("next/server", () => ({
  after: (fn: () => unknown) => {
    pendientes.push(fn);
  },
}));

import { GET, HEAD } from "./route";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148";
const FB = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)";
const req = (ua: string, method = "GET") =>
  new Request("https://solund.app/download", {
    method,
    headers: { "user-agent": ua, "x-forwarded-for": "1.2.3.4", "x-vercel-ip-country": "US" },
  });

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  pendientes.length = 0;
  process.env.TOQUES_SAL = "sal";
  process.env.TOQUES_APPS_SCRIPT_URL = "https://script.test/exec";
  fetchMock = vi.fn().mockResolvedValue(new Response("ok"));
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.TOQUES_SAL;
  delete process.env.TOQUES_APPS_SCRIPT_URL;
});

const correrPendientes = () => Promise.all(pendientes.map((f) => f()));

describe("/download", () => {
  it("302 al App Store con ig-bio, sin cache, y registra codigo download / origen bio", async () => {
    const res = await GET(req(IPHONE));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "https://apps.apple.com/app/apple-store/id6794460644?pt=126821892&ct=ig-bio&mt=8",
    );
    expect(res.headers.get("cache-control")).toBe("no-store");
    await correrPendientes();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const fila = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(fila).toMatchObject({ codigo: "download", origen: "bio", ua_tipo: "ios", pais: "US" });
    expect(Object.keys(fila).sort()).toEqual(["codigo", "origen", "pais", "ts", "u_hash", "ua_tipo"]);
    expect(fila.u_hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("bots: redirige igual y no registra", async () => {
    const res = await GET(req(FB));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toContain("ct=ig-bio");
    expect(pendientes).toHaveLength(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("HEAD redirige y no registra", async () => {
    const res = await HEAD(req(IPHONE, "HEAD"));
    expect(res.status).toBe(302);
    expect(pendientes).toHaveLength(0);
  });

  it("user agent vacío: redirige y no registra", async () => {
    const res = await GET(req(""));
    expect(res.status).toBe(302);
    expect(pendientes).toHaveLength(0);
  });

  it("sin sal: redirige igual, no registra y loguea", async () => {
    delete process.env.TOQUES_SAL;
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const res = await GET(req(IPHONE));
    expect(res.status).toBe(302);
    expect(pendientes).toHaveLength(0);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
