# CRM «Тихий час» — программная часть

Программная часть выпускной квалификационной работы (специальность 09.02.07 — Информационные системы и программирование).

Документация (ТЗ, ПЗ, методический чек-лист, шаблоны ВКР) хранится в отдельном репозитории [Diplom](https://github.com/nabokovrustam23-debug/Diplom). Здесь — только исходный код и БД, чтобы экономить контекст при работе с нейросетями.

## Структура

| Путь | Что внутри |
|---|---|
| [`src/`](src/) | Исходный код приложения (ASP.NET Core 8 + EF Core 8, слоистая архитектура: Domain / Infrastructure / Web). |
| [`db/`](db/) | DDL-скрипты MS SQL Server, исходник DBML-диаграммы, миграция `migration-initial.sql`. |
| [`tests/`](tests/) | Юнит-тесты (xUnit + Moq + EFCore.InMemory). |
| `BarbershopCrm.sln` | Solution-файл .NET. |

## Стек

ASP.NET Core 8 · EF Core 8 · ASP.NET Core Identity · MS SQL Server (с SQLite-fallback для локальной разработки) · Razor Pages · xUnit.

## Команды

```bash
dotnet build
dotnet test
dotnet run --project src/BarbershopCrm.Web
```

Подробнее о структуре решения — в [`src/README.md`](src/README.md) и [`db/README.md`](db/README.md).
