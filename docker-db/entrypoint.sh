#!/bin/sh

echo "Aguardando o banco de dados..."

while ! nc -z db 5432; do
  sleep 1
done

echo "Banco de dados pronto!"

npx prisma migrate dev

echo "Iniciando o servidor..."

npm start