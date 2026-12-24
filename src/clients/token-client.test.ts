import { tokenClient } from "./token-client";

const respond = (body: unknown, status = 200) => ({ ok: true, status, json: async () => body });

describe("tokenClient", () => {
  it("listAll targets the project's tokens and follows pagination", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce(respond({ data: [{ id: "1" }], meta: { nextPage: 2 } }))
      .mockResolvedValueOnce(respond({ data: [{ id: "2" }], meta: { nextPage: null } }));

    const tokens = await tokenClient.listAll("p/1");

    expect(tokens.map((t) => t.id)).toEqual(["1", "2"]);
    expect((global.fetch as jest.Mock).mock.calls.map((c) => c[0])).toEqual([
      "/api/v1/projects/p%2F1/tokens?page=1&size=100",
      "/api/v1/projects/p%2F1/tokens?page=2&size=100",
    ]);
  });

  it("create sends POST without a body and returns the plain token", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ id: "t1", token: "secret" }));

    const created = await tokenClient.create("p1");

    expect(created.token).toBe("secret");
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/v1/projects/p1/tokens",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("setActive sends PUT with the active flag", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ id: "t1" }));

    await tokenClient.setActive("p1", "t1", false);

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/v1/projects/p1/tokens/t1",
      expect.objectContaining({ method: "PUT", body: '{"active":false}' }),
    );
  });

  it("remove sends DELETE", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond(undefined, 204));

    await tokenClient.remove("p1", "t1");

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/v1/projects/p1/tokens/t1",
      expect.objectContaining({ method: "DELETE" }),
    );
  });
});
