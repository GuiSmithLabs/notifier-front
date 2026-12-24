import { projectClient } from "./project-client";

const respond = (body: unknown) => ({ ok: true, status: 200, json: async () => body });

describe("projectClient", () => {
  it("listAll reads every page of /v1/projects", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce(respond({ data: [{ id: "1" }], meta: { nextPage: 2 } }))
      .mockResolvedValueOnce(respond({ data: [{ id: "2" }], meta: { nextPage: null } }));

    const projects = await projectClient.listAll();

    expect(projects.map((p) => p.id)).toEqual(["1", "2"]);
    expect((global.fetch as jest.Mock).mock.calls.map((c) => c[0])).toEqual([
      "/api/v1/projects?page=1&size=100",
      "/api/v1/projects?page=2&size=100",
    ]);
  });

  it("update sends PATCH to the encoded id", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ id: "a/b" }));

    await projectClient.update("a/b", { active: false });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/v1/projects/a%2Fb",
      expect.objectContaining({ method: "PATCH", body: '{"active":false}' }),
    );
  });

  it("create sends POST to /v1/projects", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ id: "1" }));

    await projectClient.create({ name: "P" });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/v1/projects",
      expect.objectContaining({ method: "POST", body: '{"name":"P"}' }),
    );
  });
});
