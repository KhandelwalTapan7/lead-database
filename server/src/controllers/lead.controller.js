import Lead from "../models/lead.model.js";

// GET /api/leads
export const listLeads = async (req, res) => {
  try {
    const { page = 1, limit = 10, q = "", status } = req.query;
    const filter = {};

    if (q) {
      filter.$or = [
        { name: new RegExp(q, "i") },
        { email: new RegExp(q, "i") },
        { phone: new RegExp(q, "i") },
      ];
    }
    if (status) filter.status = status;

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Lead.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Lead.countDocuments(filter),
    ]);

    res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    console.error("listLeads error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET /api/leads/:id
export const getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: "Lead not found" });
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
};

// POST /api/leads
export const createLead = async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.status(201).json(lead);
  } catch (err) {
    console.error("createLead error:", err);
    res.status(400).json({ error: err.message });
  }
};

// PATCH /api/leads/:id
export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!lead) return res.status(404).json({ error: "Lead not found" });
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE /api/leads/:id
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ error: "Lead not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
};
