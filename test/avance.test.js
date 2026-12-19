import test from "node:test";
import assert from "node:assert/strict";
import { moveTask, pointsOf, sample } from "../src/board.js";

const avance = (tasks) => {
  const total = pointsOf(tasks);
  return total ? Math.round(pointsOf(tasks.filter((t) => t.status === "done")) * 100 / total) : 0;
};

test("Al terminar una historia del sprint aumenta el avance de ese sprint", () => {
  const { tasks } = sample();
  const delSprint = tasks.filter((t) => t.sprintId === "s2");
  assert.equal(avance(delSprint), 0);
  const [primera, ...resto] = delSprint;
  const terminada = moveTask(primera, "done", "s2");
  assert.equal(terminada.sprintId, "s2");
  assert.equal(avance([terminada, ...resto]), Math.round(primera.points * 100 / pointsOf(delSprint)));
  assert.equal(avance([terminada, ...resto.map((t) => moveTask(t, "done", "s2"))]), 100);
});

test("Una historia enviada al backlog pierde su sprint", () => {
  const { tasks } = sample();
  const asignada = tasks.find((t) => t.sprintId === "s1");
  assert.equal(moveTask(asignada, "backlog", "s1").sprintId, "");
});