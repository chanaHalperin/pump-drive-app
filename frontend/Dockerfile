# FROM node:18
# WORKDIR /app
# COPY package*.json ./
# RUN npm config set strict-ssl false && npm install
# CMD bash -c "npm run api & npm run dev -- --host"
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm config set strict-ssl false && npm install
COPY . .
CMD bash -c "npm run api & npm run dev -- --host"
