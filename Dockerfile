
# Aquí utilizo una imagen de Node.js como base.
FROM node:22-alpine

# Aquí establezco la carpeta de trabajo.
WORKDIR /app

# Aquí copio los archivos de dependencias.
COPY package*.json ./

# Aquí instalo las dependencias.
RUN npm install --omit=dev

# Aquí copio el resto de los archivos.
COPY . .

# Aquí indico el puerto de la aplicación.
EXPOSE 3000

# Aquí inicio el servidor.
CMD ["npm", "start"]