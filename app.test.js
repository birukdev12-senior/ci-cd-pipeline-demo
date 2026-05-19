const request = require("supertest");
const app = require("./server");

describe("GET /", () => {
  it("returns 200 and correct message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: "Hello CI/CD" });
  });
});
