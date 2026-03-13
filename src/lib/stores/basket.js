import { writable } from "svelte/store";
import { browser } from "$app/environment";

function createBasket() {
  const { subscribe, set } = writable([]);

  async function request(method, body) {
    if (!browser) {
      return { ok: false, status: 0, data: { items: [] } };
    }

    const res = await fetch("/api/cart", {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: body ? JSON.stringify(body) : undefined
    });

    const data = await res.json().catch(() => ({ items: [] }));

    if (res.ok) {
      set(data.items ?? []);
    } else if (res.status === 401 || res.status === 403) {
      set([]);
    }

    return {
      ok: res.ok,
      status: res.status,
      data
    };
  }

  return {
    subscribe,

    setItems(items = []) {
      set(items);
    },

    reset() {
      set([]);
    },

    async refresh() {
      return request("GET");
    },

    async add(product) {
      return request("POST", {
        action: "add",
        product
      });
    },

    async increase(id) {
      return request("POST", {
        action: "increase",
        id
      });
    },

    async decrease(id) {
      return request("POST", {
        action: "decrease",
        id
      });
    },

    async remove(id) {
      return request("POST", {
        action: "remove",
        id
      });
    },

    async clear() {
      return request("DELETE");
    },

    getTotalItems(items) {
      return items.reduce((sum, item) => sum + item.quantity, 0);
    },

    getTotalPrice(items) {
      return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }
  };
}

export const basket = createBasket();
