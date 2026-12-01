import {cloneTemplate} from "../lib/utils.js";

/**
 * Инициализирует таблицу и вызывает коллбэк при любых изменениях и нажатиях на кнопки
 *
 * @param {Object} settings
 * @param {(action: HTMLButtonElement | undefined) => void} onAction
 * @returns {{container: Node, elements: *, render: render}}
 */
export function initTable(settings, onAction) {
    const {tableTemplate, rowTemplate, before, after} = settings;
    const root = cloneTemplate(tableTemplate);

    // @todo: #1.2 — вывести дополнительные шаблоны до и после таблицы
    const beforeNames = [...before].reverse(); 

    beforeNames.forEach((templateName) => {
      root[templateName] = cloneTemplate(templateName);
      root.container.prepend(root[templateName].container);
    });

    after.forEach((templateName) => {
      root[templateName] = cloneTemplate(templateName);
      root.container.append(root[templateName].container);
    });

    // @todo: #1.3 — обработать события и вызвать onAction()
    root.container.addEventListener("change", () => {
      onAction();
    });

    root.container.addEventListener("reset", () => {
      setTimeout(onAction);
    });

    root.container.addEventListener("submit", (event) => {
      event.preventDefault();
      onAction(event.submitter);
    });

    const render = (data) => {
    // @todo: #1.1 — преобразовать данные в массив строк на основе шаблона rowTemplate
    const nextRows = data.map((item) => {
    const row = cloneTemplate(rowTemplate);

    Object.keys(item).forEach((key) => {
      const cell = row.elements[key];
      if (!cell) {
        return; 
      }
      cell.textContent = item[key];
    });

    return row.container;
    });

    root.elements.rows.replaceChildren(...nextRows);
    };

    return {...root, render};
}