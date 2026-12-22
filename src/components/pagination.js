import { getPages } from '../lib/utils.js';

export const initPagination = ({ pages, fromRow, toRow, totalRows }, createPage) => {
  // готовим шаблон кнопки страницы и очищаем контейнер
  const pageSample = pages.firstElementChild;
  const pageTemplate = pageSample.cloneNode(true);
  pageSample.remove();

  // число страниц при последней отрисовке: нужно для действий next и last
  let pageCount = 1;

  // первый этап: формируем параметры запроса до получения данных
  const applyPagination = (query, state, action) => {
    const limit = state.rowsPerPage;
    let page = query.page ?? state.page; // страницу мог сбросить поиск или фильтр

    if (action) {
      switch (action.name) {
        case 'prev':
          page = Math.max(1, page - 1);
          break;
        case 'next':
          page = Math.min(pageCount, page + 1);
          break;
        case 'first':
          page = 1;
          break;
        case 'last':
          page = pageCount;
          break;
      }
    }

    page = Math.max(1, page); // при пустом результате страниц нет, но номер не бывает нулевым

    return Object.assign({}, query, {
      limit,
      page,
    });
  };

  // второй этап: перерисовываем пагинатор по данным, полученным с сервера
  const updatePagination = (total, { page, limit }) => {
    pageCount = Math.ceil(total / limit);

    const visiblePages = getPages(page, pageCount, 5);
    const pageButtons = visiblePages.map((pageNumber) => {
      const el = pageTemplate.cloneNode(true);
      return createPage(el, pageNumber, pageNumber === page);
    });
    pages.replaceChildren(...pageButtons);

    const firstRow = total === 0 ? 0 : (page - 1) * limit + 1;
    fromRow.textContent = firstRow;
    toRow.textContent = Math.min(page * limit, total);
    totalRows.textContent = total;
  };

  return {
    updatePagination,
    applyPagination,
  };
};