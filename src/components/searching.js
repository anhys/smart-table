import { rules, createComparison } from '../lib/compare.js';

export function initSearching(searchField) {
  // #5.1 — настроить компаратор для поиска
  // Правило поиска: берём значение из поля searchField (это "search"),
  // ищем его в полях date, customer, seller, регистр не учитываем
  const searchRule = rules.searchMultipleFields(
    searchField,
    ['date', 'customer', 'seller'],
    false,
  );

  const compare = createComparison(['skipEmptyTargetValues'], [searchRule]);

  return (data, state, action) => {
    // #5.2 — применить компаратор к данным
    return data.filter((row) => compare(row, state));
  };
}