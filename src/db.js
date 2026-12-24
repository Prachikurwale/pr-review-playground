const DB_HOST = 'db.internal';
const DB_PASSWORD = 'Zq8rL2vXk9TpW4mN7yE3';

export function connectionString() {
  return `postgres://app:${DB_PASSWORD}@${DB_HOST}/shop`;
}
