const DATE_MASK = '****-**-**';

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

  let lastFilter = '';

  const applyFiltering = (query, state, action) => {
    if (action && action.name === 'clear') {
      const wrapper = action.parentElement;
      const input = wrapper.querySelector('input');
      input.value = '';
    }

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
        value = makeDateMask(value); 
      }
      filter[`filter[${element.name}]`] = value;
    });

    const nextFilter = new URLSearchParams(filter).toString();
    const isFilterChanged = nextFilter !== lastFilter;
    lastFilter = nextFilter;

    const nextQuery = Object.assign({}, query, filter);
    if (isFilterChanged) {
      nextQuery.page = 1;
    }
    return nextQuery;
  };

  return {
    updateIndexes,
    applyFiltering,
  };
}