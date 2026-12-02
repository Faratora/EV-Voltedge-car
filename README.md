# EV Voltedge

Лендинг электромобилей/зарядных устройств EV Voltedge.

## Стек
- Чистый HTML + CSS + JavaScript (без сборки).
- Swiper для слайдера (в `libs/swiper`).
- Шрифт Syne (Google Fonts).

## Запуск локально
Достаточно любого статического сервера, например:

```bash
python -m http.server 8080
```

Затем открыть `http://localhost:8080`.

## Структура
```
index.html
css/
  main.css        # единственная точка импорта
  base/           # reset, vars, base
  layout/         # nav, footer
  sections/       # hero, features, story, power, gallery, book
  components/     # button, tag, title, card, form, icons, swiper и т.д.
js/main.js        # Swiper, мобильное меню, форма
libs/swiper/      # библиотека Swiper
img/              # используемые изображения
```

## Деплой
GitHub Pages через `.github/workflows/deploy.yml`.