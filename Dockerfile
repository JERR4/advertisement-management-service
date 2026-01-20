# Базовый образ с Node
FROM node:20-alpine

# Рабочая директория в контейнере
WORKDIR /app

# Сначала тащим package.json + lock-файл — чтобы кешировались зависимости
COPY package*.json ./

# Установка зависимостей (через npm ci, раз есть package-lock.json)
RUN npm ci

# Теперь копируем всё остальное
COPY . .

# Vite по дефолту 5173
EXPOSE 5173

# Запускаем dev-сервер Vite с доступом извне
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
