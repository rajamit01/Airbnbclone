import express from "express";
import listing from "../models/listing.js";
import review from "../models/review.js";

const router = express.Router({ mergeParams: true });

// CREATE REVIEW ROUTE
router.post("/", async (req, res) => {
  const findlisting = await listing.findById(req.params.id);

  const newreview = new review(req.body.review);

  findlisting.review.push(newreview);

  await newreview.save();
  await findlisting.save();

  res.redirect(`/listing/${findlisting._id}`);
});

export default router;
