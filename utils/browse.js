const categories = require("./categories");
function browseOptions(input = {}) {
  const q = typeof input.q === "string" ? input.q.trim().slice(0,120) : "";
  const category = categories.includes(input.category) ? input.category : "";
  const sort = ["price-asc", "price-desc", "rating"].includes(input.sort) ? input.sort : "";
  const filter = {};
  if (category === "Other") filter.$and = [{ $or: [{ category: "Other" }, { category: { $exists: false } }] }];
  else if (category) filter.category = category;
  if (q) {
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = ["title", "location", "country"].map(field => ({ [field]: regex }));
  }
  return { filter, q, category, sort };
}
function averageRating(reviews = []) {
  const ratings = reviews.map(r => r?.rating).filter(n => Number.isFinite(n));
  return ratings.length ? ratings.reduce((a,b) => a+b,0)/ratings.length : null;
}
module.exports = { browseOptions, averageRating };
