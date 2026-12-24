import { smtpConfigurationClient } from "./smtp-configuration-client";

const respond = (body: unknown, status = 200) => ({ ok: true, status, json: async () => body });

describe("smtpConfigurationClient", () => {
  it("update sends PATCH with only the given fields", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ id: "c1" }));

    await smtpConfigurationClient.update("c1", { active: false });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/v1/smtp-configuration/c1",
      expect.objectContaining({ method: "PATCH", body: '{"active":false}' }),
    );
  });

  it("verify calls the verify endpoint of the encoded id", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond(undefined, 204));

    await smtpConfigurationClient.verify("a/b");

    expect((global.fetch as jest.Mock).mock.calls[0][0]).toBe(
      "/api/v1/smtp-configuration/a%2Fb/verify",
    );
  });
});
