FROM nginx:alpine

COPY src/index.html /usr/share/nginx/html/index.html
COPY src/style.css  /usr/share/nginx/html/style.css
COPY src/app.js     /usr/share/nginx/html/app.js

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
