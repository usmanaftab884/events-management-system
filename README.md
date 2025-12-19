# Events Management System

A full-stack event management application built with **NestJS, PostgreSQL, Prisma, and React**. Implements complete CRUD operations with pagination and database seeding.

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/usmanaftab884/events-management-system.git
cd events-management-system

# 2. Setup and run the backend
cd backend
npm install
docker-compose up -d
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev

# 3. Setup and run the frontend (new terminal)
cd ../frontend
npm install
npm run dev
