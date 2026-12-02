From node:20-alpine
WorkDir /app
COPY package.json ./
# RUN npm ci --omit=dev
RUN npm install
copy . .
Expose 3000
CMD ["node","server.js"]