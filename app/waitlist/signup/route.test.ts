import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const URL_SCRIPT = "https://script.test/exec";

const req = (cuerpo: unknown, tipo = "application/json") =>
  new Request("https://solund.app/waitlist/signup", {
    method: "POST",
    headers: {
      "content-type": tipo,
      "x-vercel-ip-country": "US",
      "x-forwarded-for": "1.2.3.4",
      "user-agent": "iPhone",
    },
    body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
  });

const VALIDO = { email: "Ana@Example.com", from: "ig-dm", hp: "" };
const json = (cuerpo: unknown) => new Response(JSON.stringify(cuerpo));

let fetchMock: ReturnType<typeof vi.fn>;
let logs: unknown[];

beforeEach(() => {
  process.env.WAITLIST_APPS_SCRIPT_URL = URL_SCRIPT;
  process.env.WAITLIST_SECRET = "s3";
  fetchMock = vi.fn().mockImplementation(async () => json({ ok: true }));
  vi.stubGlobal("fetch", fetchMock);
  logs = [];
  vi.spyOn(console, "error").mockImplementation((...a) => void logs.push(a));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  delete process.env.WAITLIST_APPS_SCRIPT_URL;
  delete process.env.WAITLIST_SECRET;
});

describe("POST /waitlist/signup", () => {
  it("guarda solo ts, email, origen y país, con el secreto", async () => {
    const res = await POST(req(VALIDO));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(URL_SCRIPT);
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(init.redirect).toBe("follow");
    const enviado = JSON.parse(init.body);
    expect(enviado).toEqual({
      secreto: "s3",
      ts: expect.stringMatching(/^\d{4}-\d\d-\d\dT/),
      email: "ana@example.com",
      origen: "ig-dm",
      pais: "US",
    });
  });

  it("un repetido contesta igual que uno nuevo", async () => {
    fetchMock.mockImplementation(async () =>
      json({ ok: true, repetido: true }),
    );
    const res = await POST(req(VALIDO));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("mail inválido: 400 y no llama al script", async () => {
    const res = await POST(req({ email: "ana@" }));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ ok: false, error: "email" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("campo trampa lleno: no guarda ni dice ok", async () => {
    const res = await POST(req({ ...VALIDO, hp: "x" }));
    expect(res.status).toBe(400);
    expect((await res.json()).ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("cuerpo grande, roto o de otro tipo: se rechaza", async () => {
    const grande = await POST(req({ ...VALIDO, x: "a".repeat(5000) }));
    expect(grande.status).toBe(413);
    expect((await POST(req("{no"))).status).toBe(400);
    expect((await POST(req("null"))).status).toBe(400);
    const form = await POST(
      req("email=a@x.com", "application/x-www-form-urlencoded"),
    );
    expect(form.status).toBe(415);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["WAITLIST_APPS_SCRIPT_URL", "WAITLIST_SECRET"])(
    "sin %s: 503, nunca ok",
    async (variable) => {
      delete process.env[variable];
      const res = await POST(req(VALIDO));
      expect(res.status).toBe(503);
      expect((await res.json()).ok).toBe(false);
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["red caída", () => Promise.reject(new TypeError("fetch failed"))],
    ["tiempo agotado", () => Promise.reject(new DOMException("t", "TimeoutError"))],
    ["500", async () => new Response("no", { status: 500 })],
    ["200 con HTML", async () => new Response("<html>Error</html>")],
    ["ok false", async () => json({ ok: false })],
  ])("planilla caída (%s): 502, nunca ok, y sin mail en el log", async (_n, f) => {
    fetchMock.mockImplementation(f);
    const res = await POST(req(VALIDO));
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "unavailable" });
    expect(logs.length).toBeGreaterThan(0);
    expect(JSON.stringify(logs).toLowerCase()).not.toContain("example.com");
  });
});
