import { sortCollection, sortMap } from '../lib/sort.js';

export function initSorting(columns) {
  return (data, state, action) => {
    let field = null;
    let order = null;

    if (action && action.name === 'sort') {
      // #3.1 — запоминаем выбранный режим сортировки
      action.dataset.value = sortMap[action.dataset.value]; // следующее состояние по кругу
      field = action.dataset.field; // по какому полю сортируем
      order = action.dataset.value; // в каком направлении

      // #3.2 — сбрасываем сортировки остальных колонок
      columns.forEach((column) => {
        if (column.dataset.field !== action.dataset.field) {
          column.dataset.value = 'none';
        }
      });
    } else {
      // @todo: #3.3 — получить выбранный режим сортировки
        columns.forEach((column) => {
        if (column.dataset.value !== 'none') {
          field = column.dataset.field;
          order = column.dataset.value;
        }
      });
    }

    return sortCollection(data, field, order);
  };
}