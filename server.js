import "dotenv/config";
import express from "express";
import { fileURLToPath } from "node:url";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.ts";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing. Add it to .env.");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
const app = express();
const port = Number(process.env.PORT || 3000);
const formPath = fileURLToPath(new URL("./FORM.html", import.meta.url));
const validGrades = new Set(["D1", "D2", "C3", "C4", "C5", "C6", "P7", "P8", "F9"]);

app.use(express.json({ limit: "20kb" }));
app.get("/", (_req, res) => res.sendFile(formPath));
app.get("/favicon.ico", (_req, res) => res.status(204).end());

app.post("/api/students", async (req, res) => {
  const { fullname, dob, gender, district, english, mathematics, science, sst } = req.body ?? {};
  const dateOfBirth = new Date(dob);
  const grades = [english, mathematics, science, sst];
  if (typeof fullname !== "string" || !fullname.trim() || fullname.length > 150 ||
      typeof dob !== "string" || Number.isNaN(dateOfBirth.getTime()) ||
      !["Male", "Female"].includes(gender) ||
      typeof district !== "string" || !district.trim() || district.length > 120 ||
      !grades.every((grade) => validGrades.has(grade))) {
    return res.status(400).json({ error: "Please provide valid student details and grades." });
  }
  try {
    const student = await prisma.studentRecord.create({
      data: { fullName: fullname.trim(), dateOfBirth, gender, district: district.trim(), english, mathematics, science, sst },
      select: { id: true },
    });
    return res.status(201).json({ message: "Student record saved.", id: student.id });
  } catch (error) {
    console.error("Could not save student record:", { message: error?.message, code: error?.code, cause: error?.cause?.message ?? error?.cause?.code, meta: error?.meta });
    const message = process.env.NODE_ENV === "production" ? "Could not save the record. Please try again." : (error?.message || "Database save failed.");
    return res.status(500).json({ error: message });
  }
});

app.listen(port, () => console.log(`Student form server listening on port ${port}`));




