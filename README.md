# Проверка итерируемости

Функция `canIterate(value)` проверяет наличие вызываемого метода `Symbol.iterator`. Для `Map`, `Set` и строки она возвращает `true`, для `null` и числа — `false`.

[Условие задания](https://github.com/netology-code/ajs-homeworks/tree/ajs8/symbols-iterators-generators)

## Запуск

Установите зависимости командой `npm ci` и запустите `npm start`. Откройте страницу по адресу из терминала. В консоли браузера появятся результаты проверки для Map, Set, null, числа и строки.

`npm run lint` проверяет код с помощью ESLint. `npm run build` собирает приложение в каталог `dist`.
