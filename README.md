# Инструкция по запуску программы

## Версия npm

v20.9

## 1. Клонируйте репозиторий (если нужно)

```bash
git clone <репозиторий>
cd nodejs-userservice
```

## 2. Установите зависимости

```bash
npm install
```

## 3. Создайте .env в корне проекта

Перенесите туда всё из файла .env.example

## 4. Запуск БД

```bash
docker-compose up -d
```

## 5. Запуск миграций

```bash
npx tsc
npx typeorm -d ./dist/ormconfig.js migration:run
```

## 6. Запуск программы

### 6.1 Через VSCODE

    Перейти к файлу server.ts и нажать F5

### 6.2 Через terminal

    ```bash
    npx tsc
    npx node dist/server.js
    ```

## 7. Примеры HTTP-запросов

### 7.1 POST http://localhost:3000/users/register (регистрация)

```json
{
  "firstname": "Иван",
  "lastname": "Иванов",
  "patronymic": "Иванович",
  "birth_date": "1990-01-01",
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

### 7.2 POST http://localhost:3000/users/login (авторизация)

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### 7.3 GET http://localhost:3000/users/me/<ваш_id> (получение пользователя - только для админа или для себя)

headers:

```
Authorization: Bearer <ваш_jwt_токен>
```

### 7.4 GET http://localhost:3000/users/ (получение списка всех пользователей - только для админа)

headers:

```
Authorization: Bearer <ваш_jwt_токен>
```

### 7.5 PATCH http://localhost:3000/users/block/<id> (блокировка пользователя - только для админа или для себя)

headers:

```
Authorization: Bearer <ваш_jwt_токен>
```
