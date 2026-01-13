# Restaurant Feedback Analytics Dashboard (Thai AI)

แดชบอร์ดวิเคราะห์รีวิวร้านอาหารภาษาไทย สำหรับเจ้าของร้าน (Non‑technical)  
เปลี่ยนความคิดเห็นลูกค้าให้เป็น Insight ที่ “รู้ว่าต้องทำอะไรต่อ”

---

## Core Features
- วิเคราะห์รีวิวภาษาไทยแบบ End‑to‑End
- จัดลำดับปัญหา: ต้องแก้ทันที / เฝ้าระวัง / จุดแข็ง
- สรุปผลเป็น Insight ภาษาไทย อ่านง่าย
- Dashboard สวย ทันสมัย รองรับทุกอุปกรณ์

---

## AI Analysis Pipeline (5 Steps)
1. **Sentiment Analysis** – Positive / Negative / Neutral + confidence  
2. **Topic Extraction** – taste, service, price, cleanliness, speed  
3. **Sentiment–Topic Mapping** – สรุประดับรีวิวและระดับร้าน  
4. **Priority Matrix** – คำนวณความสำคัญของปัญหา  
5. **Insight Generation** – Executive summary + Action plan (ภาษาไทย)

---

## Tech Stack

### Frontend
- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS + shadcn/ui
- Framer Motion, Recharts
- TanStack React Query, Zod

### Backend
- FastAPI + Pydantic
- SQLite (พร้อมอัปเกรดเป็น PostgreSQL)
- OpenAPI Docs
- BackgroundTasks (MVP)

---

## API (Base: /api/v1)
- Health, Restaurants (CRUD)
- Reviews (add / upload CSV)
- Analyze (run, latest, history, export)
- Catalog (topics, sentiments)

---

## Main Pages
- `/` Landing
- `/restaurants` เลือกร้าน
- `/restaurants/[id]/upload` อัปโหลดรีวิว
- `/restaurants/[id]/dashboard` แดชบอร์ดหลัก
- `/restaurants/[id]/runs` ประวัติการวิเคราะห์

---

## Run Project

### Backend
```bash
uvicorn app.main:app --reload
```

### Frontend
```bash
pnpm install
pnpm dev
```

---

## Environment

**Backend**
```
DATABASE_URL=sqlite:///./app.db
RUN_MODE=mock
```

**Frontend**
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

---

## Vision
ระบบนี้ออกแบบมาเพื่อให้เจ้าของร้าน
- เห็นปัญหาชัด
- ตัดสินใจได้เร็ว
- พร้อมต่อยอดเป็น AI จริงและ SaaS ในอนาคต
