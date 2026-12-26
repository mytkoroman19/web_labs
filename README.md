# MusicClips – лабораторна 10: Redux, сторінка кошика (React + axios + Redux Toolkit)

## Запуск

Потрібні два термінали.

**1. Бекенд з лабораторної 5 (Node.js + Express)**
```
cd server
npm install
npm start
```
API працює на http://localhost:3000

**2. Фронтенд (React)**
```
npm install
npm start
```
Сайт відкриється на http://localhost:3001 (порт задано у файлі `.env`, бо 3000 зайнятий бекендом).

## Бекенд

Це сервер з лабораторної 5 (`server/server.js`, дані в пам'яті сервера). Для цієї роботи він доповнений:
- полями кліпу `genre`, `year`, `rating`, `price`, `description`, `about`;
- фільтрами в `GET /api/clips` через параметри URL;
- маршрутом `GET /api/filters`;
- затримкою відповіді 600 мс (`DELAY_MS`), щоб було видно Loader.

| Метод | URL | Дія |
|---|---|---|
| GET | `/api/clips?search=&sort=asc\|desc&artist=&genre=&minViews=&maxViews=&rating=` | кліпи з пошуком, фільтрами, сортуванням (перегляди в мільйонах) |
| GET | `/api/clips/total` | сума переглядів |
| GET | `/api/clips/:id` | один кліп (404, якщо немає) |
| GET | `/api/filters` | списки виконавців і жанрів |
| POST | `/api/clips` | створити кліп |
| PUT | `/api/clips/:id` | оновити кліп |
| DELETE | `/api/clips/:id` | видалити кліп |

Картинки кліпів сервер роздає з `server/assets`.

## Що зроблено

- усі запити – через axios, функції API (get / post / put / delete) в одному файлі `src/api/clipsApi.js`;
- каталог, сторінка кліпу і блок «You may like» отримують дані методом GET;
- фільтри передаються як параметри URL (`/catalog?genre=Pop&rating=5` → `GET /api/clips?genre=Pop&rating=5`);
- пошук за текстом працює локально по отриманих кліпах;
- поки немає відповіді, показується спінер `Loader`; при помилці – повідомлення і кнопка «Try again».

## Redux (кошик)

| Файл | Що в ньому |
|---|---|
| `src/redux/actions.js` | дії: `addToCart`, `increaseQuantity`, `decreaseQuantity`, `removeFromCart`, `clearCart` |
| `src/redux/reducers.js` | `cartReducer` (стан `{ items: [...] }`) і кореневий редуктор |
| `src/redux/selectors.js` | `selectCartItems`, `selectCartCount`, `selectCartTotal`, `selectQuantityById` |
| `src/redux/store.js` | `configureStore`, кошик зберігається в localStorage |

- сторінка кліпу: кнопка «Add to cart» → `dispatch(addToCart(clip, quality))`;
- **варіанти товару**: якість 720p / 1080p / 4K. Той самий кліп у різній якості – окремі рядки в кошику (ключ `id-якість`, наприклад `1-4K`), як однакові кросівки різних розмірів. Ціна залежить від якості: 720p – $2, 1080p – базова, 4K + $3 (`src/utils/quality.js`);
- сторінка `/cart`: товари беруться зі store через `useSelector`, кнопки +/−/× і «Clear cart» диспатчать дії через `useDispatch`;
- іконка кошика в хедері показує кількість товарів (`useSelector(selectCartCount)`).

## Структура

```
server/
  server.js            Express (з ЛР5): CRUD /api/clips, фільтри, /api/filters
  assets/              картинки кліпів
src/
  api/clipsApi.js      getClips, getClipById, getFilterOptions (axios)
  components/          Loader, ErrorMessage, Header, FilterBar, ClipCard, ... (+ css)
  pages/               Home, Catalog, ClipPage, Cart, ComingSoon
  redux/               actions.js, reducers.js, selectors.js, store.js
  context/             ClipsContext.jsx (плейлист: useState + useContext)
  utils/               filterClips.js (параметри фільтрів, пошук), format.js, quality.js (варіанти якості і ціни)
```
