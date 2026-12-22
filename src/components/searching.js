export function initSearching(searchField) {
  // поисковая строка при прошлом вызове: нужна, чтобы сбрасывать страницу
  let lastSearch = '';

  return (query, state, action) => {
    const searchValue = state[searchField] ?? '';
    const search = searchValue.trim(); // случайный пробел не должен менять выдачу
    const isSearchChanged = search !== lastSearch;
    lastSearch = search;

    const nextQuery = Object.assign({}, query);
    if (search) {
      nextQuery.search = search; // сервер ищет по дате, покупателю и продавцу
    }
    if (isSearchChanged) {
      nextQuery.page = 1; // новая строка поиска — смотрим с первой страницы
    }
    return nextQuery;
  };
}