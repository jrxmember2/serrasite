FROM node:22-alpine AS build

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runtime

# O site é estático e quem o entrega é o nginx. O Node só atende o formulário de contato, ao lado dele.
RUN apk add --no-cache nodejs
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=755 server/50-contato.sh /docker-entrypoint.d/50-contato.sh
COPY server/contato.mjs /srv/contato/contato.mjs
COPY --from=build /app/node_modules/nodemailer /srv/contato/node_modules/nodemailer
COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 80

# A publicação é automática a cada push na main. O Coolify só aposenta a versão no ar depois que a nova passa aqui.
# O intervalo curto encurta também a troca, quando as duas versões atendem juntas.
HEALTHCHECK --interval=5s --timeout=5s --start-period=20s --retries=6 CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
