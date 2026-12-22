export function initSearching(searchField) {
  let lastSearch = '';

  return (query, state, action) => {
    const searchValue = state[searchField] ?? '';
    const search = searchValue.trim();
    const isSearchChanged = search !== lastSearch;
    lastSearch = search;

    const nextQuery = Object.assign({}, query);
    if (search) {
      nextQuery.search = search;
    }
    if (isSearchChanged) {
      nextQuery.page = 1;
    }
    return nextQuery;
  };
}