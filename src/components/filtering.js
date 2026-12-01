import { createComparison, defaultRules } from '../lib/compare.js';

// #4.3 — настраиваем компаратор один раз
const compare = createComparison(defaultRules);

export function initFiltering(elements, indexes) {
  // #4.1 — заполнить выпадающие списки опциями
  Object.keys(indexes).forEach((elementName) => {
    const select = elements[elementName];
    const names = Object.values(indexes[elementName]);

    const options = names.map((name) => {
      const option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      return option;
    });

    select.append(...options);
  });

  return (data, state, action) => {
    // #4.2 — обработать очистку поля (опционально)
    if (action && action.name === 'clear') {
      const fieldName = action.dataset.field;
      const wrapper = action.parentElement;
      const input = wrapper.querySelector('input');

      input.value = '';
      state[fieldName] = '';
    }

    // #4.5 — отфильтровать данные используя компаратор
    return data.filter((row) => compare(row, state));
  };
}