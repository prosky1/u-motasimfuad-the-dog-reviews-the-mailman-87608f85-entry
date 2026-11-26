import { writeFileSync, mkdirSync } from "node:fs";

function dogReview(): string {
  const stars = "One star.";
  const grievance =
    "He delivers bills so my human can be sad, then jogs off before I can file my complaint directly with his ankle.";
  return `${stars} ${grievance}`;
}

const review = dogReview();
if (review.length < 1 || review.length > 200) {
  throw new Error(`entry length ${review.length} outside 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
