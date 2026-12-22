const BASE_URL = 'https://webinars.webdev.education-services.ru/sp7-api';

export function initData() {
  // кешированные справочники и результат последнего запроса
  let sellers;
  let customers;
  let lastResult;
  let lastQuery;

  // приведение серверных строк к виду, который нужен таблице
  const mapRecords = (records) => records.map((item) => ({
    id: item.receipt_id,
    date: item.date,
    seller: sellers[item.seller_id],
    customer: customers[item.customer_id],
    total: item.total_amount,
  }));

  // справочники запрашиваем один раз, дальше отдаём из кеша
  const getIndexes = async () => {
    if (!sellers || !customers) {
      [sellers, customers] = await Promise.all([
        fetch(`${BASE_URL}/sellers`).then((res) => res.json()),
        fetch(`${BASE_URL}/customers`).then((res) => res.json()),
      ]);
    }
    return { sellers, customers };
  };

  // записи о продажах: isUpdated позволяет запросить данные мимо кеша
  const getRecords = async (query, isUpdated = false) => {
    const qs = new URLSearchParams(query);
    const nextQuery = qs.toString();

    if (lastQuery === nextQuery && !isUpdated) {
      return lastResult; // параметры не поменялись — отдаём сохранённые данные
    }

    const response = await fetch(`${BASE_URL}/records?${nextQuery}`);
    if (!response.ok) {
      const message = await response.text(); // сервер объясняет причину в теле ответа
      throw new Error(`Сервер ответил ${response.status}: ${message}`);
    }
    const records = await response.json();

    lastQuery = nextQuery;
    lastResult = {
      total: records.total,
      items: mapRecords(records.items),
    };
    return lastResult;
  };

  return {
    getIndexes,
    getRecords,
  };
}