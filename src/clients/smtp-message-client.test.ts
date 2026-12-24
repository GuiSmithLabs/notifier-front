import { smtpMessageClient } from "./smtp-message-client";

const respond = (body: unknown, status = 200) => ({ ok: true, status, json: async () => body });

describe("smtpMessageClient", () => {
  it("listAll sends the project in the query, as the API requires for admins", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ data: [], meta: { nextPage: null } }));

    await smtpMessageClient.listAll("p 1");

    expect((global.fetch as jest.Mock).mock.calls[0][0]).toBe(
      "/api/v1/smtp-message?projectId=p%201&page=1&size=100",
    );
  });

  it("attempts lists the attempts of the encoded message id", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ data: [], meta: { nextPage: null } }));

    await smtpMessageClient.attempts("a/b");

    expect((global.fetch as jest.Mock).mock.calls[0][0]).toBe(
      "/api/v1/smtp-message/a%2Fb/attempts?page=1&size=100",
    );
  });

  it("create sends POST with the input and remove sends DELETE", async () => {
    global.fetch = jest.fn().mockResolvedValue(respond({ id: "m1" }));
    const input = {
      projectId: "p1",
      configurationId: "c1",
      recipient: "a@b.com",
      subject: "S",
      html: "<p>x</p>",
    };

    await smtpMessageClient.create(input);
    await smtpMessageClient.remove("m1");

    const calls = (global.fetch as jest.Mock).mock.calls;
    expect(calls[0][1]).toEqual(
      expect.objectContaining({ method: "POST", body: JSON.stringify(input) }),
    );
    expect(calls[1][0]).toBe("/api/v1/smtp-message/m1");
    expect(calls[1][1]).toEqual(expect.objectContaining({ method: "DELETE" }));
  });
});
