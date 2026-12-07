CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "img" TEXT,
    "url" TEXT,
    "nome" TEXT,
    "link" TEXT,
    "mini_desc" VARCHAR(255),
    "descricao" TEXT,
    "obje" TEXT,
    "lance" TEXT,
    "abertura" TEXT,
    "type" TEXT,
    "tecno" JSONB,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);