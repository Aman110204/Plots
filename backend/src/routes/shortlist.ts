import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

const shortlistInclude = {
  plot: { select: { id: true, title: true, city: true, locality: true, sizeSqFt: true, price: true, status: true, plotType: true, amenities: true, facing: true, address: true, createdAt: true } },
};

// GET /shortlist
router.get("/", requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const shortlist = await prisma.shortlist.findMany({
      where: { userId: req.user!.userId },
      include: shortlistInclude,
    });
    res.json({ success: true, data: { shortlist } });
  } catch (err) {
    console.error("[GET /shortlist]", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// POST /shortlist
router.post("/", requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { plotId } = req.body;
    if (!plotId) {
      res.status(400).json({ success: false, error: "plotId is required" });
      return;
    }
    // Verify plot exists
    const plot = await prisma.plot.findUnique({ where: { id: plotId } });
    if (!plot) {
      res.status(404).json({ success: false, error: "Plot not found" });
      return;
    }
    const shortlist = await prisma.shortlist.create({
      data: { userId: req.user!.userId, plotId },
      include: shortlistInclude,
    });
    res.status(201).json({ success: true, data: { shortlist }, message: "Added to shortlist" });
  } catch (err: unknown) {
    const e = err as { code?: string };
    if (e.code === "P2002") {
      res.status(409).json({ success: false, error: "Already in shortlist" });
      return;
    }
    console.error("[POST /shortlist]", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// DELETE /shortlist/:plotId
router.delete("/:plotId", requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await prisma.shortlist.deleteMany({
      where: { userId: req.user!.userId, plotId: req.params.plotId },
    });
    res.json({ success: true, message: "Removed from shortlist" });
  } catch (err) {
    console.error("[DELETE /shortlist/:plotId]", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

export default router;
