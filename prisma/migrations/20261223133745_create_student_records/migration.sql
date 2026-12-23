-- CreateTable
CREATE TABLE "student_records" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "gender" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "english" TEXT NOT NULL,
    "mathematics" TEXT NOT NULL,
    "science" TEXT NOT NULL,
    "sst" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "student_records_pkey" PRIMARY KEY ("id")
);