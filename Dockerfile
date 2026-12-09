# Usar imagen oficial ligera de Node.js
FROM node:22-alpine

# Establecer directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias primero (aprovecha la caché de Docker)
COPY package*.json ./

# Instalar únicamente dependencias de producción
RUN npm ci --only=production

# Copiar el resto del código fuente
COPY . .

# Exponer el puerto en el que corre la aplicación
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["npm", "start"]