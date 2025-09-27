const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../src/app"); 
const User = require("../src/models/User");
const bcrypt = require("bcrypt");
let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  await User.deleteMany({});
});

describe("Auth routes", () => {
    /* 
    
    
    */
  it("should fail with empty username", async () => {
    const res = await request(app).post("/api/signup").send({
      username: "", 
      password: "ValidPass123",
      email: "emptyuser@test.com",
      phone: "1234567890",
      role: "passenger"
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("should fail with empty password", async () => {
    const res = await request(app).post("/api/signup").send({
      username: "newuser",
      password: "",
      email: "emptypass@test.com",
      phone: "1234567890",
      role: "passenger"
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("should fail with too short username", async () => {
    const res = await request(app).post("/api/signup").send({
      username: "a", 
      password: "ValidPass123",
      email: "shortuser@test.com",
      phone: "1234567890",
      role: "passenger"
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("should fail with too short password", async () => {
    const res = await request(app).post("/api/signup").send({
      username: "validuser",
      password: "12", 
      email: "shortpass@test.com",
      phone: "1234567890",
      role: "passenger"
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
  it("should signup a user", async () => {
    const res = await request(app).post("/api/signup").send({
      username: "testuser",
      password: "Test1234",
      email: "test@test.com",
      phone: "1234567890",
      role: "driver"
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);

    const user = await User.findOne({ username: "testuser" });
    expect(user).not.toBeNull();
  });

  it("should login and set a cookie", async () => {
    const user = new User({
      username: "testuser",
      password: await bcrypt.hash("Test1234", 10),
      email: "test@test.com",
      phone: "1234567890",
      role: "driver"
    });
    await user.save();

    const res = await request(app)
      .post("/api/login")
      .send({ username: "testuser", password: "Test1234" });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.headers["set-cookie"]).toBeDefined();
  });
});
