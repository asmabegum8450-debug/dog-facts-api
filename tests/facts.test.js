const request = require("supertest");
const app = require("../app");

describe("Dog Facts API Tests", () => {

  // Normal Tests
  test("Get all facts", async () => {
    const res = await request(app).get("/facts");
    expect(res.statusCode).toBe(200);
  });

  test("Get 1 fact", async () => {
    const res = await request(app).get("/facts?number=1");
    expect(res.statusCode).toBe(200);
  });

  test("Get 3 facts", async () => {
    const res = await request(app).get("/facts?number=3");
    expect(res.statusCode).toBe(200);
  });

  // Edge Tests
  test("Invalid number 0", async () => {
    const res = await request(app).get("/facts?number=0");
    expect(res.statusCode).toBe(400);
  });

  test("Decimal number", async () => {
    const res = await request(app).get("/facts?number=2.5");
    expect(res.statusCode).toBe(400);
  });

  test("Large number", async () => {
    const res = await request(app).get("/facts?number=999");
    expect(res.statusCode).toBe(200);
  });

});
