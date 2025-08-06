# frontend/Dockerfile
FROM node:22-bullseye

WORKDIR /app

COPY package*.json ./

RUN npm install --save-dev @next/swc-linux-arm64-gnu

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]