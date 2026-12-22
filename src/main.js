import './fonts/ys-display/fonts.css';
import './style.css';
import { initData } from './data.js';
import { processFormData } from './lib/utils.js';
import { initTable } from './components/table.js';
import { initPagination } from './components/pagination.js';
import { initSearching } from './components/searching.js';
import { initSorting } from './components/sorting.js';
import { initFiltering } from './components/filtering.js';

// данные приходят с сервера, локальный датасет больше не нужен
const api = initData();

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
async function render(action) {
  const state = collectState(); // состояние полей из таблицы
  let query = {}; // здесь формируем параметры запроса

  // Шаг 0: остальные компоненты вернём по одному
  // result = applySearching(result, state, action);
  // result = applyFiltering(result, state, action);
  // result = applySorting(result, state, action);
  query = applyPagination(query, state, action); // параметры страниц — до запроса

  const { total, items } = await api.getRecords(query);
  updatePagination(total, query); // пагинатор — после ответа
  sampleTable.render(items);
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

const { applyPagination, updatePagination } = initPagination(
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

/**
 * Подготовка перед первой отрисовкой: индексы нужны mapRecords
 */
async function init() {
  const indexes = await api.getIndexes(); // на шаге 4 передадим их в updateIndexes
}

init().then(render);