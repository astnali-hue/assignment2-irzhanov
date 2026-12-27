import fs from "node:fs/promises";
import path from "node:path";

const ALLOWED_STATUS = new Set(["todo", "doing", "done"]);
const ALLOWED_PRIORITY = new Set(["low", "medium", "high"]);

export class TasksModel {
  constructor(filePath = path.resolve("data/tasks.json")) {
    this.filePath = filePath;
  }

  async readAll() {
    const raw = await fs.readFile(this.filePath, "utf8");
    return JSON.parse(raw.replace(/^\uFEFF/, ""));
  }

  async writeAll(items) {
    await fs.writeFile(this.filePath, JSON.stringify(items, null, 2) + "\n", "utf8");
  }

  validate(payload, mode = "create") {
    const errors = [];
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return ["Request body must be a JSON object"];
    }

    const requireAll = mode === "create" || mode === "replace";
    const hasTitle = Object.prototype.hasOwnProperty.call(payload, "title");
    const hasStatus = Object.prototype.hasOwnProperty.call(payload, "status");
    const hasPriority = Object.prototype.hasOwnProperty.call(payload, "priority");

    if (requireAll || hasTitle) {
      if (typeof payload.title !== "string" || payload.title.trim().length === 0) {
        errors.push("title is required");
      }
    }
    if (requireAll || hasStatus) {
      if (!ALLOWED_STATUS.has(payload.status)) {
        errors.push("status must be one of: todo, doing, done");
      }
    }
    if (requireAll || hasPriority) {
      if (!ALLOWED_PRIORITY.has(payload.priority)) {
        errors.push("priority must be one of: low, medium, high");
      }
    }
    if (mode === "patch" && !hasTitle && !hasStatus && !hasPriority) {
      errors.push("at least one field (title, status, priority) is required");
    }
    return errors;
  }

  async findAll(filterStatus) {
    const items = await this.readAll();
    if (!filterStatus) return items;
    return items.filter((item) => item.status === filterStatus);
  }

  async findById(id) {
    const items = await this.readAll();
    return items.find((item) => String(item.id) === String(id)) || null;
  }

  async create(data) {
    const items = await this.readAll();
    const maxId = items.reduce((acc, item) => Math.max(acc, Number(item.id) || 0), 0);
    const record = {
      id: maxId + 1,
      title: data.title.trim(),
      status: data.status,
      priority: data.priority
    };
    items.push(record);
    await this.writeAll(items);
    return record;
  }

  async replace(id, data) {
    const items = await this.readAll();
    const idx = items.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) return null;
    const updated = {
      id: items[idx].id,
      title: data.title.trim(),
      status: data.status,
      priority: data.priority
    };
    items[idx] = updated;
    await this.writeAll(items);
    return updated;
  }

  async update(id, patch) {
    const items = await this.readAll();
    const idx = items.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) return null;
    const current = items[idx];
    const updated = {
      ...current,
      ...(patch.title !== undefined ? { title: patch.title.trim() } : {}),
      ...(patch.status !== undefined ? { status: patch.status } : {}),
      ...(patch.priority !== undefined ? { priority: patch.priority } : {})
    };
    items[idx] = updated;
    await this.writeAll(items);
    return updated;
  }

  async remove(id) {
    const items = await this.readAll();
    const idx = items.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) return false;
    items.splice(idx, 1);
    await this.writeAll(items);
    return true;
  }
}
