/** @type {import('./$types').PageLoad} */
export async function load({ fetch }) {
  // позже заменим на DB, сейчас можно оставить как есть
  // либо вернуть пусто:
  // return {};
  const res = await fetch('/api/services');
  const services = await res.json();
  return { services };
}