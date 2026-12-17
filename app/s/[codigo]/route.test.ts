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
const ctx = (codigo: string) => ({ params: Promise.resolve({ codigo }) });
const req = (path: string, ua: string, method = "GET") =>
  new Request(`https://solund.app${path}`, {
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

describe("/s/[codigo]", () => {
  it("steps: 302 al App Store con ig-dm y registra un toque dm sin el usuario en claro", async () => {
    const res = await GET(req("/s/steps?u=Prueba", IPHONE), ctx("steps"));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "https://apps.apple.com/app/apple-store/id6794460644?pt=126821892&ct=ig-dm&mt=8",
    );
    await correrPendientes();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = fetchMock.mock.calls[0][1].body as string;
    const fila = JSON.parse(body);
    expect(fila).toMatchObject({ codigo: "steps", origen: "dm", ua_tipo: "ios", pais: "US" });
    expect(body).not.toMatch(/prueba/i);
    expect(fila.u_hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("bio: 302 con ig-bio y registra un toque bio", async () => {
    const res = await GET(req("/s/bio", IPHONE), ctx("bio"));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toContain("ct=ig-bio");
    expect(res.headers.get("location")).toContain("pt=126821892");
    await correrPendientes();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ codigo: "bio", origen: "bio" });
  });

  it("download: 302 con ig-bio y registra codigo download, origen bio", async () => {
    const res = await GET(req("/s/download", IPHONE), ctx("download"));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toContain("ct=ig-bio");
    await correrPendientes();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ codigo: "download", origen: "bio" });
  });

  it("dos toques del mismo usuario el mismo día dan el mismo hash", async () => {
    await GET(req("/s/steps?u=maria", IPHONE), ctx("steps"));
    await GET(req("/s/steps?u=MARIA", "otro UA iPhone"), ctx("steps"));
    await correrPendientes();
    const [a, b] = fetchMock.mock.calls.map((c) => JSON.parse(c[1].body).u_hash);
    expect(a).toBe(b);
  });

  it.each(["steps", "bio"])("bots (%s): redirige igual y no registra", async (codigo) => {
    const res = await GET(req(`/s/${codigo}?u=x`, FB), ctx(codigo));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toContain(codigo === "steps" ? "ct=ig-dm" : "ct=ig-bio");
    expect(pendientes).toHaveLength(0);
    await correrPendientes();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("HEAD redirige y no registra", async () => {
    const res = await HEAD(req("/s/bio", IPHONE, "HEAD"), ctx("bio"));
    expect(res.status).toBe(302);
    expect(pendientes).toHaveLength(0);
  });

  it("código desconocido: redirige con ig-otro y no cuenta", async () => {
    const res = await GET(req("/s/nada", IPHONE), ctx("nada"));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toContain("ct=ig-otro");
    expect(pendientes).toHaveLength(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("la redirección no espera al registro", async () => {
    let liberar!: () => void;
    fetchMock.mockReturnValue(new Promise<Response>((r) => { liberar = () => r(new Response("ok")); }));
    const res = await GET(req("/s/bio", IPHONE), ctx("bio"));
    expect(res.status).toBe(302);
    expect(fetchMock).not.toHaveBeenCalled(); // el registro todavía no arrancó
    const corriendo = correrPendientes();
    expect(fetchMock).toHaveBeenCalledTimes(1); // arranca recién después, y sigue colgado
    liberar();
    await corriendo;
  });

  it("sin variable de Apps Script: redirige igual y loguea", async () => {
    delete process.env.TOQUES_APPS_SCRIPT_URL;
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const res = await GET(req("/s/bio", IPHONE), ctx("bio"));
    expect(res.status).toBe(302);
    await correrPendientes();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it("sin sal: redirige igual, no registra y loguea", async () => {
    delete process.env.TOQUES_SAL;
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const res = await GET(req("/s/bio", IPHONE), ctx("bio"));
    expect(res.status).toBe(302);
    expect(pendientes).toHaveLength(0);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it("si el registro falla, la redirección ya salió y no lanza", async () => {
    fetchMock.mockRejectedValue(new Error("caído"));
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await GET(req("/s/bio", IPHONE), ctx("bio"));
    expect(res.status).toBe(302);
    await expect(correrPendientes()).resolves.toBeDefined();
    err.mockRestore();
  });
});
