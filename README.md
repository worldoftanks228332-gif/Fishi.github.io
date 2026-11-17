# Портфолио разработчика Fishi

Современный, адаптивный одностраничный сайт-портфолио на чистом **HTML5, CSS3 и JavaScript** (без сторонних фреймворков и сборщиков).

## Состав архива
- `index.html` — структура страницы и весь текстовый контент с комментариями.
- `styles.css` — стили оформления, сетка адаптивности, тёмная (по умолчанию) и светлая темы.
- `script.js` — переключатель тем, плавная анимация при прокрутке, мобильное меню и копирование Discord.
- `README.md` — инструкция по редактированию и запуску на сервере.

---

## Где менять текст и цвета

### 1. Текст, проекты и контакты (`index.html`)
Откройте `index.html` в любом текстовом редакторе (VS Code, Notepad++, Sublime Text). Все секции подписаны комментариями вида `<!-- === ... === -->`:
- **Главный экран (Hero):** блок `<section class="hero section" id="hero">` — имя, специализация, описание, кнопки.
- **О себе:** блок `<section class="section" id="about">` — текст в тегах `<p>` внутри `.about-text`.
- **Навыки:** блок `<section class="section" id="skills">` — названия языков, подписи и проценты в `style="--progress: 95%;"`.
- **Услуги:** блок `<section class="section" id="services">` — карточки услуг `.service-card`.
- **Портфолио:** блок `<section class="section" id="portfolio">` — карточки работ `.project-card` (можно легко добавить новые проекты, скопировав `<article class="project-card card reveal">...`).
- **Контакты:** блок `<section class="section" id="contacts">` — ссылка Telegram (`https://t.me/LokoToco`) и атрибут `data-discord="iopossa"`.

### 2. Цвета и темы (`styles.css`)
В самом начале файла `styles.css` находятся CSS-переменные:
- `:root` — цвета **тёмной темы** (`--bg-main`, `--bg-surface`, `--accent-primary`, `--accent-secondary`).
- `[data-theme="light"]` — цвета **светлой темы**.
- Чтобы сделать светлую тему темой по умолчанию, поменяйте в первой строке `index.html` атрибут `data-theme="dark"` на `data-theme="light"`.

---

## Как запустить сайт на сервере

Поскольку сайт состоит из статических файлов, он не требует Node.js или базы данных и работает на любом веб-сервере:

### Вариант 1: VPS / VDS (Ubuntu / Debian + Nginx)
1. Подключитесь к серверу по SSH и установите Nginx:
   ```bash
   sudo apt update && sudo apt install nginx -y
   ```
2. Загрузите файлы (`index.html`, `styles.css`, `script.js`) в директорию `/var/www/fishi-portfolio` (через SFTP / FileZilla / `scp`).
3. Создайте конфиг сайта `/etc/nginx/sites-available/fishi`:
   ```nginx
   server {
       listen 80;
       server_name ваш-домен.ru;
       root /var/www/fishi-portfolio;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```
4. Активируйте конфиг и перезапустите Nginx:
   ```bash
   sudo ln -s /etc/nginx/sites-available/fishi /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
5. *(Опционально)* Подключите бесплатный HTTPS-сертификат через Certbot:
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   sudo certbot --nginx -d ваш-домен.ru
   ```

### Вариант 2: Бесплатный хостинг (GitHub Pages / Vercel / Netlify)
- **GitHub Pages:** создайте репозиторий, загрузите файлы в корень ветки `main`, затем в настройках репозитория (**Settings → Pages**) выберите источник `Deploy from a branch → main / (root)`.
- **Vercel / Netlify:** просто перетащите распакованную папку с сайтом в окно проекта на сайте хостинга — деплой займёт 10 секунд.

### Вариант 3: Обычный виртуальный хостинг (Timeweb, Beget, REG.RU и др.)
Загрузите файлы через файловый менеджер хостинга в корневую папку сайта (`public_html` или `www`).
