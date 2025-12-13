FROM node:20-alpine
WORKDIR /usr/src/app
COPY package.json tsconfig.json tsconfig.build.json ./
RUN npm ci --production=false
COPY . .
RUN npm run prisma:generate || true
RUN npm run build || true
CMD ["node", "dist/main.js"]
