import express from "express";
import College from "../models/College.js";

const router = express.Router();

function handleError(res, error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ error: error.message });
    }

    if (error.code === 11000) {
        return res.status(409).json({ error: "Email already exists" });
    }

    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
}

router.post("/", async (req, res) => {
    try {
        const college = await College.create(req.body);
        return res.status(201).json(college);
    } catch (error) {
        return handleError(res, error);
    }
});

router.get("/", async (_req, res) => {
    try {
        const colleges = await College.find();
        return res.json(colleges);
    } catch (error) {
        return handleError(res, error);
    }
});

router.get("/:id", async (req, res) => {
    try {
        const college = await College.findById(req.params.id);
        if (!college) {
            return res.status(404).json({ error: "College record not found" });
        }
        return res.json(college);
    } catch (error) {
        return handleError(res, error);
    }
});

router.put("/:id", async (req, res) => {
    try {
        const college = await College.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!college) {
            return res.status(404).json({ error: "College record not found" });
        }
        return res.json(college);
    } catch (error) {
        return handleError(res, error);
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const college = await College.findByIdAndDelete(req.params.id);
        if (!college) {
            return res.status(404).json({ error: "College record not found" });
        }
        return res.json({ message: "College record deleted successfully" });
    } catch (error) {
        return handleError(res, error);
    }
});

export default router;
