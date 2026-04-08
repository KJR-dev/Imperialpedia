-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "ArticleStatus" AS ENUM ('DRAFT', 'REVIEW', 'PUBLISHED');

-- Step 1: Rename User table to users first
ALTER TABLE "User" RENAME TO "users";

-- Step 2: Convert existing role values before changing enum
UPDATE "users" SET "role" = 'ADMIN' WHERE "role" = 'USER';
UPDATE "users" SET "role" = 'ADMIN' WHERE "role" = 'CONTRIBUTOR';

-- Step 3: AlterEnum Role
ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT;
CREATE TYPE "Role_new" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'EDITOR', 'WRITER');
ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "Role_old";
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'WRITER';

-- Step 4: Convert status from Boolean to UserStatus enum
ALTER TABLE "users" ADD COLUMN "status_new" "UserStatus" NOT NULL DEFAULT 'ACTIVE';
UPDATE "users" SET "status_new" = CASE WHEN "status" = true THEN 'ACTIVE'::"UserStatus" ELSE 'INACTIVE'::"UserStatus" END;
ALTER TABLE "users" DROP COLUMN "status";
ALTER TABLE "users" RENAME COLUMN "status_new" TO "status";

-- CreateTable
CREATE TABLE "articles" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "categoryId" INTEGER,
    "status" "ArticleStatus" NOT NULL DEFAULT 'DRAFT',
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "featuredImage" TEXT,
    "authorId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "parentId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tags" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "tags_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "glossary" (
    "id" SERIAL NOT NULL,
    "term" TEXT NOT NULL,
    "definition" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "glossary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "analytics" (
    "id" SERIAL NOT NULL,
    "page" TEXT NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "seo" (
    "id" SERIAL NOT NULL,
    "pageUrl" TEXT NOT NULL,
    "indexed" BOOLEAN NOT NULL DEFAULT false,
    "lastCrawled" TIMESTAMP(3),
    "issues" TEXT,

    CONSTRAINT "seo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "settings" (
    "id" SERIAL NOT NULL,
    "siteName" TEXT NOT NULL DEFAULT 'Imperialpedia',
    "logo" TEXT,
    "featureFlags" JSONB NOT NULL DEFAULT '{}',
    "apiKeys" JSONB NOT NULL DEFAULT '{}',

    CONSTRAINT "settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ArticleTags" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ArticleTags_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_RelatedTerms" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_RelatedTerms_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex (users)
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- Drop old index if it exists
DROP INDEX IF EXISTS "User_email_key";

-- CreateIndex (articles)
CREATE UNIQUE INDEX "articles_slug_key" ON "articles"("slug");
CREATE INDEX "articles_slug_idx" ON "articles"("slug");
CREATE INDEX "articles_authorId_idx" ON "articles"("authorId");
CREATE INDEX "articles_categoryId_idx" ON "articles"("categoryId");
CREATE INDEX "articles_status_idx" ON "articles"("status");

-- CreateIndex (categories)
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");
CREATE INDEX "categories_slug_idx" ON "categories"("slug");
CREATE INDEX "categories_parentId_idx" ON "categories"("parentId");

-- CreateIndex (tags)
CREATE UNIQUE INDEX "tags_name_key" ON "tags"("name");
CREATE UNIQUE INDEX "tags_slug_key" ON "tags"("slug");
CREATE INDEX "tags_slug_idx" ON "tags"("slug");

-- CreateIndex (glossary)
CREATE UNIQUE INDEX "glossary_term_key" ON "glossary"("term");
CREATE UNIQUE INDEX "glossary_slug_key" ON "glossary"("slug");
CREATE INDEX "glossary_slug_idx" ON "glossary"("slug");

-- CreateIndex (analytics)
CREATE INDEX "analytics_page_idx" ON "analytics"("page");
CREATE INDEX "analytics_timestamp_idx" ON "analytics"("timestamp");

-- CreateIndex (seo)
CREATE UNIQUE INDEX "seo_pageUrl_key" ON "seo"("pageUrl");
CREATE INDEX "seo_pageUrl_idx" ON "seo"("pageUrl");

-- CreateIndex (join tables)
CREATE INDEX "_ArticleTags_B_index" ON "_ArticleTags"("B");
CREATE INDEX "_RelatedTerms_B_index" ON "_RelatedTerms"("B");

-- AddForeignKey
ALTER TABLE "articles" ADD CONSTRAINT "articles_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "articles" ADD CONSTRAINT "articles_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "categories" ADD CONSTRAINT "categories_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "_ArticleTags" ADD CONSTRAINT "_ArticleTags_A_fkey" FOREIGN KEY ("A") REFERENCES "articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_ArticleTags" ADD CONSTRAINT "_ArticleTags_B_fkey" FOREIGN KEY ("B") REFERENCES "tags"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_RelatedTerms" ADD CONSTRAINT "_RelatedTerms_A_fkey" FOREIGN KEY ("A") REFERENCES "glossary"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_RelatedTerms" ADD CONSTRAINT "_RelatedTerms_B_fkey" FOREIGN KEY ("B") REFERENCES "glossary"("id") ON DELETE CASCADE ON UPDATE CASCADE;
