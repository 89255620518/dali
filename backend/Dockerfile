# backend/Dockerfile
FROM python:3.8-slim

WORKDIR /app

# Копируем и ставим зависимости
COPY requirements.txt ./
RUN pip3 install --upgrade pip \
 && pip3 install --no-cache-dir -r requirements.txt

# Копируем весь код
COPY . .

# Говорим Docker, что внутри приложение слушает 8000-й порт
EXPOSE 8000

# Запуск через gunicorn, слушает на 0.0.0.0:8000
CMD ["gunicorn", "menu.wsgi:application", "--bind", "0.0.0.0:8000"]
