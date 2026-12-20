export function moveItem(list, from, to) {
  if (to < 0 || to >= list.length) return list; // out of range, change nothing
  const next = [...list]; // copy first, never mutate state
  const [item] = next.splice(from, 1); // take the item out
  next.splice(to, 0, item); // put it in the new spot
  return next;
}
