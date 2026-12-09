# 1) Compila o TypeScript, para o script.js nunca ficar desatualizado
FROM node:22-slim AS build
WORKDIR /app
COPY Code/package*.json ./Code/
RUN npm ci --prefix ./Code
COPY Code/ ./Code/
RUN npm run build --prefix ./Code && \
    rm -rf ./Code/node_modules && \
    cp -a ./Code /site

# 2) Serve o site com Nginx
FROM nginx:alpine-slim
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /site/ /usr/share/nginx/html/
RUN sed -i 's/listen       80;/listen       10000;/g' /etc/nginx/conf.d/default.conf
RUN chown -R nginx:nginx /var/cache/nginx /var/log/nginx /etc/nginx/conf.d && \
    touch /var/run/nginx.pid && chown nginx:nginx /var/run/nginx.pid
USER nginx
EXPOSE 10000
CMD ["nginx", "-g", "daemon off;"]
