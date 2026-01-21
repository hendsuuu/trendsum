-- CreateTable
CREATE TABLE "TrendSnapshot" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "platform" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "timeWindow" TEXT NOT NULL,
    "takenAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "TrendSnapshotItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "snapshotId" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "delta" INTEGER,
    "category" TEXT,
    "sourceUrl" TEXT,
    CONSTRAINT "TrendSnapshotItem_snapshotId_fkey" FOREIGN KEY ("snapshotId") REFERENCES "TrendSnapshot" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
