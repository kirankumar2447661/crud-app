const request = require("supertest");
const app = require("./index");
 

describe("Task CRUD API", () => {
  let createdTaskId;

  // CREATE
  it("should create a new task", async () => {
    const res = await request(app)
      .post("/createTask")
      .send({ title: "Test Task", dueDate: "2026-01-10" });

    expect(res.statusCode).toBe(201);
    expect(res.body.task).toHaveProperty("id");
    expect(res.body.task.title).toBe("Test Task");
    createdTaskId = res.body.task.id;
  });

  // READ
  it("should get all tasks", async () => {
    const res = await request(app).get("/getAllTasks");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  // UPDATE
  it("should update an existing task", async () => {
    const res = await request(app)
      .put(`/updateTasks/${createdTaskId}`)
      .send({ title: "Updated Task", dueDate: "2026-01-12" });

    expect(res.statusCode).toBe(200);
    expect(res.body.task.title).toBe("Updated Task");
    expect(res.body.task.dueDate).toBe("2026-01-12");
  });

  // DELETE
  it("should delete an existing task", async () => {
    const res = await request(app).delete(`/deleteTasks/${createdTaskId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Task deleted successfully");
  });

  // DELETE non-existing
  it("should return 404 when deleting non-existing task", async () => {
    const res = await request(app).delete(`/deleteTasks/9999`);
    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe("Task not found");
  });
});
