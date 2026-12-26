# MusicClips – лабораторна 8: сторінка Item, стан і фільтри (React)

## Запуск

```
npm install
npm start
```

Сайт відкриється на http://localhost:3000

- `/` – головна сторінка
- `/catalog` – каталог кліпів (фільтри, пошук)
- `/catalog/:id` – сторінка одного кліпа

## Структура

```
src/
  components/   Header, Navigation, Logo, SocialLinks, Hero, PromoGrid, GenreCarousel,
                YouMayLike, ClipCard, FilterBar, Pager, PrimaryButton, Select, Input,
                RatingStars, Icons, Footer (+ css)
  pages/        Home, Catalog, ClipPage, ComingSoon
  context/      ClipsContext.jsx (useState + useContext)
  data/         clips.js, home.js
  utils/        format.js, filterClips.js
  assets/       картинки (svg)
```
