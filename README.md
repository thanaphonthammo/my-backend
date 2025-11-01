# โปรเจกต์ NestJS เพื่อการเรียนรู้

โปรเจกต์ `my-backend` สร้างด้วย NestJS เพื่อให้ลองฝึกทำ Backend API แบบง่ายๆ เมื่อรันแล้วคุณจะได้ทดสอบ REST API สำหรับจัดการข้อมูลผู้ใช้ พร้อมเรียนรู้โครงสร้างพื้นฐานของแอป NestJS

## ความต้องการเบื้องต้น
- Node.js เวอร์ชัน 18 ขึ้นไป (แนะนำ 20 LTS) และ npm ที่ติดมากับ Node.js
- Nest CLI (ไม่บังคับแต่ช่วยตอนพัฒนา) ติดตั้งได้ด้วย `npm install -g @nestjs/cli`
- เครื่องสามารถเปิดพอร์ต `3000` ได้

ตรวจสอบเวอร์ชันที่ติดตั้งอยู่:
```bash
node -v
npm -v
```

## ขั้นตอนการติดตั้งและรัน
1. เปิดโฟลเดอร์โปรเจกต์นี้
2. ติดตั้ง dependency ทั้งหมด  
   ```bash
   npm install
   ```
3. รันเซิร์ฟเวอร์สำหรับพัฒนา (watch เปลี่ยนไฟล์ให้อัตโนมัติ)  
   ```bash
   npm run start:dev
   ```
4. เมื่อคำสั่งทำงานสำเร็จ NestJS จะเปิดเซิร์ฟเวอร์ที่ `http://localhost:3000`
5. กด `Ctrl + C` เพื่อหยุดเซิร์ฟเวอร์เมื่อไม่ต้องการใช้งาน

## ทดลองเรียกใช้งาน API
หลังจากเซิร์ฟเวอร์ทำงานแล้ว สามารถทดสอบด้วย curl หรือ Postman ได้ดังนี้

- ทักทายเพื่อเช็คความพร้อมของระบบ  
  ```bash
  curl http://localhost:3000/hello
  ```
  ควรได้ผลลัพธ์เป็น `Hello NestJS!`

- สร้างผู้ใช้ใหม่  
  ```bash
  curl -X POST http://localhost:3000/users \
    -H "Content-Type: application/json" \
    -d '{"name":"Alice","age":25}'
  ```

- แก้ไขข้อมูลผู้ใช้  
  ```bash
  curl -X PUT http://localhost:3000/users/123 \
    -H "Content-Type: application/json" \
    -d '{"name":"Alice Updated","age":26}'
  ```

- ลบผู้ใช้  
  ```bash
  curl -X DELETE http://localhost:3000/users/delete/123
  ```

ลองเปิด `src/users/user.controller.ts` เพื่อดูว่าคำสั่งเหล่านี้แม็ปกับเมธอดใน Controller อย่างไร

## โครงสร้างโค้ดที่ควรรู้
- `src/main.ts` จุดเริ่มต้นของแอป NestJS
- `src/app.module.ts` รวม module ที่ใช้งานทั้งหมด
- `src/app.controller.ts` + `src/app.service.ts` ให้ endpoint `GET /hello`
- `src/users/user.controller.ts` รวม endpoint สำหรับจัดการผู้ใช้

ไฟล์เหล่านี้ช่วยให้เห็นภาพรวมของ Controller, Service และการใช้ Decorator ใน NestJS

## คำสั่งที่มีประโยชน์เพิ่มเติม
- รันแอปแบบธรรมดา (ไม่ watch)  
  ```bash
  npm run start
  ```
- Build โค้ด TypeScript ไปยังโฟลเดอร์ `dist/`  
  ```bash
  npm run build
  ```
- รันโค้ดที่ build แล้วในโหมด production  
  ```bash
  npm run start:prod
  ```
- รันทดสอบหน่วย (unit test)  
  ```bash
  npm run test
  ```
- รันทดสอบ end-to-end  
  ```bash
  npm run test:e2e
  ```
- ตรวจ coverage  
  ```bash
  npm run test:cov
  ```

## แนวทางการต่อยอดการเรียนรู้
- เพิ่ม Service หรือ Module ใหม่เพื่อแยก business logic
- เสริม validation และ pipe เพื่อกรองข้อมูลจากผู้ใช้
- เชื่อมต่อฐานข้อมูลจริง เช่น PostgreSQL ผ่าน TypeORM หรือ Prisma
- เขียน unit test เพิ่มเติมให้ครอบคลุม business case ของตัวเอง

ขอให้สนุกกับการเรียนรู้ NestJS! 😊
