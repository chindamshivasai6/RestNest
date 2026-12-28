const test = require("node:test");
const assert = require("node:assert/strict");
const geocode = require("../utils/geocode");
test("geocode accepts point and rejects fallback", async () => {
  const original = global.fetch;
  try {
    global.fetch = async () => ({
      ok: true,
      json: async () => ({
        features: [
          {
            geometry: { type: "Point", coordinates: [72, 19] },
            properties: { result_type: "city", rank: { confidence: 0.9 } },
          },
        ],
      }),
    });
    assert.deepEqual(await geocode("Mumbai", "India"), {
      type: "Point",
      coordinates: [72, 19],
    });
    global.fetch = async () => ({
      ok: true,
      json: async () => ({
        features: [
          {
            geometry: { type: "Point", coordinates: [72, 19] },
            properties: { result_type: "country" },
          },
        ],
      }),
    });
    await assert.rejects(geocode("bad", "India"), /reliably/);
  } finally {
    global.fetch = original;
  }
});
