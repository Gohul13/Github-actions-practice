
const request = require("supertest");
const app = require("../app");

describe("Express Application Tests", () => {

    test("GET / should return welcome message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Hello from GitHub Actions!");
    }); 

    test("GET /health should return healthy status", async () => {
        const response = await request(app).get("/health"); 

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("success");
        expect(response.body.message).toBe("Application is healthy - feature testing");
    });

});
