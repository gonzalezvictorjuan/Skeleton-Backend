# Instalaciones

npm init -y
npm install express cors
npm install -D typescript @types/node @types/express ts-node-dev @typer/cors
npx tsc --init

# Crear

curl -X POST http://localhost:3000/api/persons -H "Content-Type: application/json" -d '{"name":"Juan","age":25,"email":"juan@test.com"}'

# Listar

curl http://localhost:3000/api/persons

# Obtener por ID

curl http://localhost:3000/api/persons/{id}

# Actualizar

curl -X PUT http://localhost:3000/api/persons/{id} -H "Content-Type: application/json" -d '{"age":26}'

# Eliminar

curl -X DELETE http://localhost:3000/api/persons/{id}
