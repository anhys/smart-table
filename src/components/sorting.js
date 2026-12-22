import { sortMap } from '../lib/sort.js';

export function initSorting(columns) {
  return (query, state, action) => {
    let field = null;
    let order = null;

    if (action && action.name === 'sort') {
      // следующее состояние по кругу: none → up → down → none
      action.dataset.value = sortMap[action.dataset.value];
      field = action.dataset.field;
      order = action.dataset.value;

      // сбрасываем сортировку остальных колонок
      columns.forEach((column) => {
        if (column.dataset.field !== action.dataset.field) {
          column.dataset.value = 'none';
        }
      });
    } else {
      // действие было не по сортировке — берём текущее состояние из кнопок
      columns.forEach((column) => {
        if (column.dataset.value !== 'none') {
          field = column.dataset.field;
          order = column.dataset.value;
        }
      });
    }

    if (!field || order === 'none') {
      return query; // сортировка не выбрана — параметр не добавляем
    }

    const sort = `${field}:${order}`;
    return Object.assign({}, query, { sort });
  };
}