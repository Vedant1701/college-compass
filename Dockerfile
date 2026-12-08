FROM node:22-bookworm-slim
WORKDIR /app
COPY --chown=node:node . .
RUN mkdir -p runtime && chown node:node runtime
USER node
ENV HOST=0.0.0.0 PORT=3000 DB_PATH=/app/runtime/compass.sqlite
EXPOSE 3000
CMD ["node","backend/server.mjs"]
