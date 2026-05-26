const USERS_KEY = "digital-money:users";
const TRANSACTIONS_KEY = "digital-money:transactions";

const SEED_USERS = [{ email: "teste@teste.com", password: "123" }];

function isBrowser() {
  return typeof window !== "undefined";
}

function read(key, fallback) {
  if (!isBrowser()) return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function seedUsersIfEmpty() {
  if (!isBrowser()) return;
  if (window.localStorage.getItem(USERS_KEY)) return;
  write(USERS_KEY, SEED_USERS);
}

export function getUsers() {
  return read(USERS_KEY, []);
}

export function getTransactions() {
  return read(TRANSACTIONS_KEY, []);
}

export function addTransaction(transaction) {
  const list = getTransactions();
  const next = {
    ...transaction,
    id: crypto.randomUUID(),
    date: new Date().toLocaleDateString("pt-BR"),
  };
  write(TRANSACTIONS_KEY, [...list, next]);
  return next;
}
