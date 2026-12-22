import {cloneTemplate} from "../lib/utils.js";

export function initTable(settings, onAction) {
    const {tableTemplate, rowTemplate, before, after} = settings;
    const root = cloneTemplate(tableTemplate);

    const beforeNames = [...before].reverse(); 

    beforeNames.forEach((templateName) => {
      root[templateName] = cloneTemplate(templateName);
      root.container.prepend(root[templateName].container);
    });

    after.forEach((templateName) => {
      root[templateName] = cloneTemplate(templateName);
      root.container.append(root[templateName].container);
    });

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