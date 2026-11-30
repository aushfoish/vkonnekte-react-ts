<img width="100%"  alt="hero-photo" src="https://github.com/user-attachments/assets/e2c328b7-bbf4-48d2-8320-ed2197c967d0" />

# Vkonnekte — Социальная сеть

[👉 Ссылка на живой деплой ](https://vkonnekte.vercel.app/profile/c849ba0e-1a02-4d1b-8042-01d801e3c7b1)

---
## Архитектура

- **Стек:** Javascript, HTML5, React 19, Typescript, REST API/React Tanstack Query, Zustand, React Router DOM, Zod-validation, Supabase (таблицы и бакеты, без sdk)

## 🚀 Функционал

- **Система аккаунтов:** Полноценная система аккаунтов с навигацией между разными пользователями (данные анкеты и стены отображаются по запросу через ID), возможность заполнить анкету и загрузить фото (jpeg only)
  <div align="center">
     <img width="330" height="172" alt="демонстрация навигации по сайту" title="навигация по сайту" src="https://github.com/user-attachments/assets/b74cddb1-80b4-4ac0-b38f-30c60f815feb" />
  </div>
- **Лента постов:** У каждого аккаунта полноценная стена с пагинацией и с возможностью писать и редактировать посты, оставлять комментарии и рисовать граффити, данные о постах транслируются напрямую из таблиц через Websockets.
  <div align="center">
     <img width="120" height="258" alt="демонстрация ленты постов" title="лента" src="https://github.com/user-attachments/assets/fed2e6d3-de98-4871-8c0e-ec7d01f536b4" />
    <img width="330" height="256" alt="комментирование" title="комментирование" src="https://github.com/user-attachments/assets/896ef969-ab40-4982-a968-27bf6c17dafd" />

    <div align="center">
     <img width="450" height="138" alt="демонстрация вебсокетов" title="вебсокеты" src="https://github.com/user-attachments/assets/c2a29e20-4c7b-4d2e-b0da-1dd877fb6965" />
      <img width="330" height="126" alt="редактирование поста" title="редактирование поста" src="https://github.com/user-attachments/assets/7168df4c-fbad-439e-a92a-e3c2f19fe7de" />
  </div>
      
  </div>
- **Аудиоплеер:** MP3-плеер на HTML5 Audio API. Воспроизведение не прерывается при переходе между страницами. В панели управления реализована динамическая строка состояния (текущее время воспроизведения, интерактивная полоска хронометража и громкости), данная механика реализована благодаря Zustand
    <div align="center">
      <img width="400" alt="image" title="плеер" src="https://github.com/user-attachments/assets/a463064d-11fd-4c4e-9a15-81057b447ee6" />
    </div>
- **Модуль Граффити:** Кастомный графический редактор на HTML5 Canvas API. Есть возможность настройки цвета, толщины и интенсивности линий, готовые изображения сжимаются при сохранении и публикуются на стене
  <div align="center">
    <img width="330" height="294" title="Холст с граффити" alt="граффити" src="https://github.com/user-attachments/assets/1df8e9cd-83af-4e60-871f-e2b8af6f1467" />
  </div>
- **Авторизация:** Полноценная авторизация с логином и паролем через JWT-токены с проверкой "свежести" и обновлением
  <div align="center">
  <img width="400" alt="авторизация" title="авторизация" src="https://github.com/user-attachments/assets/141a5f54-a06c-4dc1-9cd0-0b9356f67f13" />
  </div>
- **UI/UX:** Адаптивная кроссбраузерная верстка с использованием SCSS Modules. Реализована валидация в форме постинга и авторизации (ограничение длины строки, запрет отправки пустых строк и защита от загрузки посторонних файлов на фронтенде и в базе данных). Индикация загрузки через лоадеры и скелетоны.
  <div align="center">
  <img width="350" height="157" alt="адаптив" src="https://github.com/user-attachments/assets/ffad026d-cb52-4513-a187-8af6d790fc51" />
  </div>
- **Оптимизация производительности & Ресайз:** При загрузке фото в профиль и отправке граффити файлы сжимаются с сохранением соотношения сторон для экономии места и повышения производительности сайта.
  <div align="center">
  <img width="330" height="189" alt="загрузка фото" src="https://github.com/user-attachments/assets/386d8a52-847b-4461-b55c-233149461ea8" />
  </div>
- **Обработка ошибок:** при падении сетевых запросов появляется явная индикация ошибок и возможность отправить повторный запрос
  <div align="center">
  <img width="389" alt="сетевые ошибки" title="сетевые ошибки" src="https://github.com/user-attachments/assets/45d14c94-90b7-4a09-81b6-73fe579b0566" />
  </div>
- **Касчество кода:** Настроены pre-commit хуки через Husky и lint-staged. Код автоматически проходит проверку линтером перед каждым коммитом, что исключает попадание синтаксических ошибок в репозиторий.
  <div align="center">
  <img width="400" height="83" alt="коммиты" src="https://github.com/user-attachments/assets/49bcb72b-e85a-4d2e-aa85-e9c225138856" />
  </div>
- **Файловая структура проекта:** архитектура файлов разделена на FSD для удобства масштабируемости и поддержки при росте функционала

---

## 🛠 Технологический стек

- **Core:** React 19, TypeScript, Vite.
- **State & Routing:** Zustand, React Router DOM.
- **Backend & API:** Supabase (PostgreSQL), Tanstack Query, WebSockets (Native Protocol).
- **Browser API:** HTML5 Canvas API, HTML5 Audio API, LocalStorage.
- **Styles & DevTools:** SCSS Modules, Git/GitHub (GitHub Pages).
- **CI/CD & Quality Control:** Husky, lint-staged, ESLint
- **Testing:** Vitest


## 🐳 Развертывание и запуск в Docker

### 📋 Предварительные требования:
Наличие установленного Docker Desktop на вашем ПК **[Docker Desktop](https://docker.com)**.

### 🛠️ Инструкция по развертыванию:

1. **Клонирование репозитория:**
   git clone https://github.com/aushfoish/vkonnekte-react-ts
   
2. **Переход в директорию проекта:**
   cd vkonnekte-react-ts
   
3. **Сборка:**
   docker build -t vkonnekte-react-ts .
   
4. **Запуск:**
   docker run -d -p 8080:80 vkonnekte-react-ts
   

После запуска приложение будет доступно по адресу **http://localhost:8080**


## Иллюстрации

<img width="330" height="126" alt="редактирование поста" title="редактирование поста" src="https://github.com/user-attachments/assets/994ffa17-2d46-4c70-b8b4-6dc458076439" />
<img width="120" height="258" alt="лента" title="лента постов" src="https://github.com/user-attachments/assets/ab29e5bd-e165-411c-b8a7-06ceb9b0bef3" />
<img width="330" height="256" alt="комментирование" src="https://github.com/user-attachments/assets/896ef969-ab40-4982-a968-27bf6c17dafd" />
<img width="330" height="189" alt="загрузка фото" src="https://github.com/user-attachments/assets/386d8a52-847b-4461-b55c-233149461ea8" />
<img width="330" height="294" alt="граффити" src="https://github.com/user-attachments/assets/1df8e9cd-83af-4e60-871f-e2b8af6f1467" />
<img width="450" height="138" alt="вебсокеты" src="https://github.com/user-attachments/assets/f7b2281c-81c7-4350-adff-f59d0f05c314" />
<img width="350" height="130" alt="валидация" src="https://github.com/user-attachments/assets/20b9f144-485c-465c-8c0f-6b7b668ac29f" />
<img width="350" height="157" alt="адаптив" src="https://github.com/user-attachments/assets/ffad026d-cb52-4513-a187-8af6d790fc51" />




<img src="/src/assets/readme/image 166.jpg" width="859px" alt="Скриншот главной страницы">
<img src="/src/assets/readme/image 167.jpg" width="859px" alt="Скриншот рисовалки">
<img src="/src/assets/readme/image 170.jpg" width="859px" alt="Скриншот модалки с авторизацией">
<img src="/src/assets/readme/image 169.jpg" width="859px" alt="Скриншот скелетона страницы">

