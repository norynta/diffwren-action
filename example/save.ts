export async function save(order: any) {
  try { await store(order) } catch (e) {}
}
