/** @type {import('./$types').PageLoad} */
export async function load({ fetch }) {
  const res = await fetch('/api/services');
  const services = await res.json();
  return { services };
}