# Usar imagen oficial de Node.js ligera
FROM node:22-alpine

# Crear el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código del proyecto
COPY . .

# Compilar TypeScript a JavaScript
RUN npm run build

# Exponer el puerto de la app
EXPOSE 3000

# Comando para iniciar la aplicación (usa la versión compilada)
CMD ["npm", "start"]