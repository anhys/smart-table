// сервер ждёт дату в формате YYYY-MM-DD, где * заменяет один любой символ
const DATE_MASK = '****-**-**';

/**
 * Собирает из введённого значения маску даты: 2024-05 → 2024-05-**
 * @param {string} value
 * @returns {string}
 */
function makeDateMask(value) {
  const digits = [];
  for (const char of value) {
    if (char >= '0' && char <= '9') {
      digits.push(char);
    }
  }

  let mask = '';
  let position = 0;
  for (const cell of DATE_MASK) {
    if (cell === '-') {
      mask = mask + '-';
    } else if (position < digits.length) {
      mask = mask + digits[position];
      position = position + 1;
    } else {
      mask = mask + '*';
    }
  }
  return mask;
}

export function initFiltering(elements) {
  // заполняем выпадающие списки опциями: вызывается после получения индексов
  const updateIndexes = (elements, indexes) => {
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
  };

  // параметры фильтра при прошлом вызове: нужны, чтобы сбрасывать страницу
  let lastFilter = '';

  const applyFiltering = (query, state, action) => {
    // очистка поля по кнопке-крестику
    if (action && action.name === 'clear') {
      const wrapper = action.parentElement;
      const input = wrapper.querySelector('input');
      input.value = '';
    }

    // собираем непустые поля фильтра в параметры вида filter[имя]
    const filter = {};
    Object.keys(elements).forEach((key) => {
      const element = elements[key];
      if (!element) {
        return;
      }
      const isField = element.tagName === 'INPUT' || element.tagName === 'SELECT';
      if (!isField || !element.value) {
        return;
      }

      let value = element.value;
      if (element.name === 'date') {
        value = makeDateMask(value); // сервер принимает только полную маску
      }
      filter[`filter[${element.name}]`] = value;
    });

    const nextFilter = new URLSearchParams(filter).toString();
    const isFilterChanged = nextFilter !== lastFilter;
    lastFilter = nextFilter;

    const nextQuery = Object.assign({}, query, filter);
    if (isFilterChanged) {
      nextQuery.page = 1; // набор фильтров поменялся — смотрим с первой страницы
    }
    return nextQuery;
  };

  return {
    updateIndexes,
    applyFiltering,
  };
}