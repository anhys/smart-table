import './fonts/ys-display/fonts.css';
import './style.css';
import { data as sourceData } from './data/dataset_1.js';
import { initData } from './data.js';
import { processFormData } from './lib/utils.js';
import { initTable } from './components/table.js';
import { initPagination } from './components/pagination.js';
import { initSearching } from './components/searching.js';
import { initSorting } from './components/sorting.js';
import { initFiltering } from './components/filtering.js';

// Исходные данные, используемые в render()
const { data, ...indexes } = initData(sourceData);

/**
 * Сбор и обработка полей из таблицы
 * @returns {Object}
 */
function collectState() {
  const state = processFormData(new FormData(sampleTable.container));
  const rowsPerPage = parseInt(state.rowsPerPage, 10); // число строк на странице
  const page = parseInt(state.page ?? 1, 10); // страница не выбрана — считаем первой

  return {
    ...state,
    rowsPerPage,
    page,
  };
}

/**
 * Перерисовка состояния таблицы при любых изменениях
 * @param {HTMLButtonElement?} action
 */
function render(action) {
  const state = collectState(); // состояние полей из таблицы
  let result = [...data]; // копия всех строк без обработки

  // Шаг 0: локальная обработка отключена, будем возвращать по одному компоненту
  // result = applySearching(result, state, action);
  // result = applyFiltering(result, state, action);
  // result = applySorting(result, state, action);
  // result = applyPagination(result, state, action);

  sampleTable.render(result);
}

const sampleTable = initTable(
  {
    tableTemplate: 'table',
    rowTemplate: 'row',
    before: ['search', 'header', 'filter'],
    after: ['pagination'],
  },
  render,
);

const applySearching = initSearching('search');

const applyPagination = initPagination(
  sampleTable.pagination.elements,
  (el, page, isCurrent) => {
    const input = el.querySelector('input');
    const label = el.querySelector('span');
    input.value = page;
    input.checked = isCurrent;
    label.textContent = page;
    return el;
  },
);

const applySorting = initSorting([
  sampleTable.header.elements.sortByDate,
  sampleTable.header.elements.sortByTotal,
]);

// Шаг 0: список продавцов придёт с сервера асинхронно, поэтому инициализацию гасим
// const applyFiltering = initFiltering(sampleTable.filter.elements, {
//   searchBySeller: indexes.sellers,
// });

const appRoot = document.querySelector('#app');
appRoot.appendChild(sampleTable.container);
render();