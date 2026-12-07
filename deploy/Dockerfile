FROM nginx:1.28-alpine

LABEL ink.hollow.service="homepage"

COPY deploy/nginx.conf /etc/nginx/nginx.conf
COPY --chown=nginx:nginx *.html *.js *.css /usr/share/nginx/html/
COPY --chown=nginx:nginx assets/ /usr/share/nginx/html/assets/

RUN test -f /usr/share/nginx/html/index.html \
    && test -f /usr/share/nginx/html/profile.js \
    && test -f /usr/share/nginx/html/app.js \
    && test -f /usr/share/nginx/html/style.css

USER nginx
EXPOSE 8080
STOPSIGNAL SIGQUIT

HEALTHCHECK --interval=5s --timeout=3s --start-period=3s --retries=6 \
    CMD wget --quiet --output-document=/dev/null http://127.0.0.1:8080/ || exit 1

ENTRYPOINT ["nginx", "-g", "daemon off;"]
