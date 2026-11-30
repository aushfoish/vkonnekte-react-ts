https://github.com/user-attachments/assets/141557a4-95c6-49b8-9eb7-0bf87c978cc2

# Vkonnekte — Социальная сеть

[👉 Ссылка на живой деплой ](https://vkonnekte.vercel.app/profile/c849ba0e-1a02-4d1b-8042-01d801e3c7b1)

---
## Архитектура

- **Стек:** Javascript, HTML5, React 19, Typescript, REST API/React Tanstack Query, Zustand, React Router DOM, Zod-validation, Supabase (таблицы и бакеты, без sdk)

## 🚀 Функционал

- **Система аккаунтов:** Полноценная система аккаунтов с навигацией между разными пользователями (данные анкеты и стены отображаются по запросу через ID), возможность заполнить анкету и загрузить фото (jpeg only)
  <img width="1041" height="466" alt="image" src="https://github.com/user-attachments/assets/d4e0a32c-cd62-428e-a8cf-a3bacd2be99c" />

- **Лента постов:** У каждого аккаунта полноценная стена с возможностью писать посты, оставлять комментарии и рисовать граффити
  <div display="flex" flex-direction="row"></div>
   <video src="https://github.com/user-attachments/assets/141557a4-95c6-49b8-9eb7-0bf87c978cc2" autoplay loop muted playsinline alt="бесконечная лента"></video>
   <video src="https://github.com/user-attachments/assets/b49d2aba-cc65-434f-a386-131806e26b65" autoplay loop muted playsinline alt="редактирование поста"></video>
   <video src="https://github.com/user-attachments/assets/9fb1c7a3-c171-424b-bbac-16fd5892a194" autoplay loop muted playsinline alt="комментирование"></video>

- **Аудиоплеер:** MP3-плеер на HTML5 Audio API. Воспроизведение не прерывается при переходе между страницами. В панели управления реализована динамическая строка состояния (текущее время воспроизведения, интерактивная полоска хронометража и громкости), данная механика реализована благодаря Zustand
  <img src="/src/assets/readme/image 168.jpg" width="859px" alt="Скриншот страницы с музыкой">

- **Модуль Граффити:** Кастомный графический редактор на HTML5 Canvas API. Есть возможность настройки цвета, толщины и интенсивности линий, готовые изображения сжимаются при сохранении и публикуются на стене
  <video src="https://github.com/user-attachments/assets/45f0c36d-7f98-4ec8-ba57-ad00a3b5c6fd" autoplay loop muted playsinline alt="рисование граффити"></video>
  
- **Авторизация:** Полноценная авторизация с логином и паролем через JWT-токены с проверкой "свежести" и обновлением
  <img width="1077" height="369" alt="image" src="https://github.com/user-attachments/assets/0c58f86c-f629-4e04-a450-b8d01e8799db" />

- **UI/UX:** Адаптивная кроссбраузерная верстка с использованием SCSS Modules. Реализована валидация в форме постинга и авторизации (ограничение длины строки, запрет отправки пустых строк и защита от загрузки посторонних файлов на фронтенде и в базе данных). Индикация загрузки через лоадеры и скелетоны.
  <video src="https://github.com/user-attachments/assets/5fd68d11-dfd9-44c9-a82b-3e793c13084c" autoplay loop muted playsinline alt="адаптив"></video>

- **Оптимизация производительности & Ресайз:** При загрузке фото в профиль и отправке граффити файлы сжимаются с сохранением соотношения сторон для экономии места и повышения производительности сайта.
  
- **Обработка ошибок:** при падении сетевых запросов появляется явная индикация ошибок и возможность отправить повторный запрос
  <img src="/src/assets/readme/image 171.jpg" width="859px" alt="Скриншот примера обработки ошибки fetch'а">
  
- **Касчество кода:** Настроены pre-commit хуки через Husky и lint-staged. Код автоматически проходит проверку линтером перед каждым коммитом, что исключает попадание синтаксических ошибок в репозиторий.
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


<video src="https://github.com/user-attachments/assets/6160d043-cc76-4ed6-ba93-c13e85bbe08d" autoplay loop muted playsinline alt="редактирование анкеты"></video>
<video src="https://github.com/user-attachments/assets/5c43b5da-519b-439f-8466-de1564603f18" autoplay loop muted playsinline alt="демонстрация вебсокетов"></video>
<video src="https://github.com/user-attachments/assets/454cd17c-35d4-4b7f-87cc-f3f7b1ee9b6c" autoplay loop muted playsinline alt="валидация полей"></video>



<img src="/src/assets/readme/image 166.jpg" width="859px" alt="Скриншот главной страницы">
<img src="/src/assets/readme/image 167.jpg" width="859px" alt="Скриншот рисовалки">
<img src="/src/assets/readme/image 170.jpg" width="859px" alt="Скриншот модалки с авторизацией">
<img src="/src/assets/readme/image 169.jpg" width="859px" alt="Скриншот скелетона страницы">

