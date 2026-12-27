export function createTasksController(model) {
  return {
    async list(req, res) {
      const status = typeof req.query.status === "string" ? req.query.status : undefined;
      const items = await model.findAll(status);
      res.status(200).json({ count: items.length, data: items });
    },

    async getOne(req, res) {
      const item = await model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ error: { status: 404, message: "Task not found" } });
      }
      res.status(200).json({ data: item });
    },

    async create(req, res) {
      const created = await model.create(req.body);
      res.set("Location", `/api/tasks/${created.id}`);
      res.status(201).json({ data: created });
    },

    async replace(req, res) {
      const updated = await model.replace(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: { status: 404, message: "Task not found" } });
      }
      res.status(200).json({ data: updated });
    },

    async patch(req, res) {
      const updated = await model.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: { status: 404, message: "Task not found" } });
      }
      res.status(200).json({ data: updated });
    },

    async remove(req, res) {
      const deleted = await model.remove(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: { status: 404, message: "Task not found" } });
      }
      res.status(204).send();
    }
  };
}
