FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY kontakt.mjs ./
USER node
CMD ["node", "kontakt.mjs"]
