FROM node:20-alpine

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production

COPY src ./src
# ใส่ภาพตัวอย่างสำหรับ dev/demo (ตอนจริงคัดลอกภาพมาที่ /app/images)
COPY ./images ./images

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]
