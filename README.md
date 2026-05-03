# Doors And Treasures — Pake desktop app

Репозиторий содержит Pake/Tauri-приложение для сайта [doors-treasures.com](https://www.doors-treasures.com/) с подключаемыми пользовательскими CSS и JavaScript.

## Что внутри

- `src-tauri/` — исходники Tauri-приложения Pake.
- `bin/` и `dist/cli.js` — CLI Pake для сборки приложения.
- `custom/custom.css` — пользовательские стили для сайта.
- `custom/custom.js` — пользовательские скрипты: плавающая панель, быстрые действия и горячие клавиши.
- `packaged/` — исходные файлы из переданного архива Pake (`pake-doorsandtreasures.exe` и ярлык удаления).

## Пользовательские стили и скрипты

Pake поддерживает инъекцию локальных `.css` и `.js` файлов через параметр `--inject`.

Текущие файлы подключены так:

```bash
--inject custom/custom.css,custom/custom.js
```

Чтобы добавить свои правки:

1. Отредактируй `custom/custom.css` для визуальных изменений.
2. Отредактируй `custom/custom.js` для пользовательской логики.
3. Пересобери приложение командой ниже.

В `custom/custom.js` уже добавлены горячие клавиши:

- `Alt + R` — обновить страницу игры.
- `Alt + C` — включить/выключить компактный режим.
- `Alt + H` — скрыть/показать плавающую панель.

Если панель скрыта, вернуть её можно через `Alt + H`.

## Подготовка

Требования Pake:

- Node.js 22 или новее.
- pnpm 10.26.2.
- Rust 1.85 или новее.
- Для Linux-сборки нужны системные зависимости Tauri/WebKitGTK.

Установка JS-зависимостей:

```bash
pnpm install
```

## Сборка CLI

```bash
pnpm run cli:build
```

## Локальный запуск для разработки

```bash
pnpm run dev -- https://www.doors-treasures.com/ \
  --name doorsandtreasures \
  --width 1280 \
  --height 800 \
  --new-window \
  --inject custom/custom.css,custom/custom.js
```

## Сборка приложения

Linux:

```bash
node dist/cli.js https://www.doors-treasures.com/ \
  --name doorsandtreasures \
  --icon src-tauri/png/doorsandtreasures_512.png \
  --width 1280 \
  --height 800 \
  --new-window \
  --inject custom/custom.css,custom/custom.js \
  --targets deb
```

Windows-сборку удобнее запускать на Windows runner/машине:

```powershell
node dist/cli.js https://www.doors-treasures.com/ `
  --name "Doors And Treasures" `
  --icon src-tauri\png\doorsandtreasures_256.ico `
  --width 1280 `
  --height 800 `
  --new-window `
  --inject custom/custom.css,custom/custom.js `
  --targets x64
```

## Проверки

```bash
pnpm run format:check
pnpm test
cargo fmt --all --manifest-path src-tauri/Cargo.toml -- --check
cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --all-features
```
