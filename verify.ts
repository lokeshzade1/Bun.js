const BASE_URL = "http://localhost:3000";

async function runTests() {
  console.log("Starting verification...");

  // 1. GET /items (should be empty)
  let res = await fetch(`${BASE_URL}/items`);
  let data = await res.json();
  console.log("GET /items (initial):", res.status, data);
  if (data.length !== 0) throw new Error("Expected empty list");

  // 2. POST /items
  res = await fetch(`${BASE_URL}/items`, {
    method: "POST",
    body: JSON.stringify({ name: "Bun Item" }),
  });
  const newItem = await res.json();
  console.log("POST /items:", res.status, newItem);
  if (newItem.name !== "Bun Item") throw new Error("Name mismatch");
  const id = newItem.id;

  // 3. GET /items (should have 1 item)
  res = await fetch(`${BASE_URL}/items`);
  data = await res.json();
  console.log("GET /items (after post):", res.status, data);
  if (data.length !== 1) throw new Error("Expected 1 item");

  // 4. PUT /items/:id
  res = await fetch(`${BASE_URL}/items/${id}`, {
    method: "PUT",
    body: JSON.stringify({ name: "Updated Bun Item" }),
  });
  const updatedItem = await res.json();
  console.log("PUT /items/:id:", res.status, updatedItem);
  if (updatedItem.name !== "Updated Bun Item") throw new Error("Update failed");

  // 5. DELETE /items/:id
  res = await fetch(`${BASE_URL}/items/${id}`, { method: "DELETE" });
  console.log("DELETE /items/:id:", res.status);
  if (res.status !== 200) throw new Error("Delete failed");

  // 6. GET /items (should be empty again)
  res = await fetch(`${BASE_URL}/items`);
  data = await res.json();
  console.log("GET /items (final):", res.status, data);
  if (data.length !== 0) throw new Error("Expected empty list");

  console.log("All tests passed!");
}

runTests().catch((e) => {
  console.error("Test failed:", e);
  process.exit(1);
});
