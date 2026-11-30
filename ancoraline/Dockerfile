FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY vite.ancoraline.config.js ./
COPY ancoraline ./ancoraline
RUN npm run build:ancoraline

FROM nginx:1.27-alpine AS runtime

COPY ancoraline/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist-ancoraline /usr/share/nginx/html

EXPOSE 80
