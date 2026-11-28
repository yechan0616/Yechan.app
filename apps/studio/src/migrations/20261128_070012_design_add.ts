import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_overview_sections_source" AS ENUM('featuredProjects', 'projects', 'timeline');
  CREATE TYPE "public"."enum__pages_v_blocks_overview_sections_source" AS ENUM('featuredProjects', 'projects', 'timeline');
  CREATE TYPE "public"."enum_projects_blocks_overview_sections_source" AS ENUM('featuredProjects', 'projects', 'timeline');
  CREATE TYPE "public"."enum__projects_v_blocks_overview_sections_source" AS ENUM('featuredProjects', 'projects', 'timeline');
  ALTER TYPE "public"."enum_pages_blocks_timeline_types" ADD VALUE 'learning' BEFORE 'milestone';
  ALTER TYPE "public"."enum__pages_v_blocks_timeline_types" ADD VALUE 'learning' BEFORE 'milestone';
  ALTER TYPE "public"."enum_projects_blocks_timeline_types" ADD VALUE 'learning' BEFORE 'milestone';
  ALTER TYPE "public"."enum__projects_v_blocks_timeline_types" ADD VALUE 'learning' BEFORE 'milestone';
  ALTER TYPE "public"."enum_timeline_type" ADD VALUE 'learning' BEFORE 'milestone';
  CREATE TABLE "pages_blocks_page_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"back_href" varchar DEFAULT '/',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_intro_locales" (
  	"back_label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_overview_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_overview_sections_source" DEFAULT 'featuredProjects',
  	"limit" numeric DEFAULT 3,
  	"view_all_href" varchar
  );
  
  CREATE TABLE "pages_blocks_overview_sections_locales" (
  	"heading" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_overview" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_href" varchar DEFAULT '/',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_intro_locales" (
  	"back_label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_overview_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_overview_sections_source" DEFAULT 'featuredProjects',
  	"limit" numeric DEFAULT 3,
  	"view_all_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_overview_sections_locales" (
  	"heading" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_overview" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_page_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"back_href" varchar DEFAULT '/',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_page_intro_locales" (
  	"back_label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_overview_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_projects_blocks_overview_sections_source" DEFAULT 'featuredProjects',
  	"limit" numeric DEFAULT 3,
  	"view_all_href" varchar
  );
  
  CREATE TABLE "projects_blocks_overview_sections_locales" (
  	"heading" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_overview" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_page_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_href" varchar DEFAULT '/',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_page_intro_locales" (
  	"back_label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_overview_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__projects_v_blocks_overview_sections_source" DEFAULT 'featuredProjects',
  	"limit" numeric DEFAULT 3,
  	"view_all_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_overview_sections_locales" (
  	"heading" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_overview" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_timeline" ADD COLUMN "page_size" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_timeline" ADD COLUMN "page_size" numeric DEFAULT 6;
  ALTER TABLE "projects_blocks_timeline" ADD COLUMN "page_size" numeric DEFAULT 6;
  ALTER TABLE "projects_locales" ADD COLUMN "scope" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "stack_note" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "design_focus" varchar;
  ALTER TABLE "_projects_v_blocks_timeline" ADD COLUMN "page_size" numeric DEFAULT 6;
  ALTER TABLE "_projects_v_locales" ADD COLUMN "version_scope" varchar;
  ALTER TABLE "_projects_v_locales" ADD COLUMN "version_stack_note" varchar;
  ALTER TABLE "_projects_v_locales" ADD COLUMN "version_design_focus" varchar;
  ALTER TABLE "pages_blocks_page_intro" ADD CONSTRAINT "pages_blocks_page_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_intro_locales" ADD CONSTRAINT "pages_blocks_page_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_overview_sections" ADD CONSTRAINT "pages_blocks_overview_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_overview_sections_locales" ADD CONSTRAINT "pages_blocks_overview_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_overview_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_overview" ADD CONSTRAINT "pages_blocks_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_intro" ADD CONSTRAINT "_pages_v_blocks_page_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_intro_locales" ADD CONSTRAINT "_pages_v_blocks_page_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_overview_sections" ADD CONSTRAINT "_pages_v_blocks_overview_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_overview_sections_locales" ADD CONSTRAINT "_pages_v_blocks_overview_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_overview_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_overview" ADD CONSTRAINT "_pages_v_blocks_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_process_steps" ADD CONSTRAINT "projects_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_process_steps_locales" ADD CONSTRAINT "projects_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_intro" ADD CONSTRAINT "projects_blocks_page_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_intro_locales" ADD CONSTRAINT "projects_blocks_page_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_page_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_overview_sections" ADD CONSTRAINT "projects_blocks_overview_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_overview_sections_locales" ADD CONSTRAINT "projects_blocks_overview_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_overview_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_overview" ADD CONSTRAINT "projects_blocks_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_process_steps" ADD CONSTRAINT "_projects_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_process_steps_locales" ADD CONSTRAINT "_projects_v_version_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_intro" ADD CONSTRAINT "_projects_v_blocks_page_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_intro_locales" ADD CONSTRAINT "_projects_v_blocks_page_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_page_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_overview_sections" ADD CONSTRAINT "_projects_v_blocks_overview_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_overview_sections_locales" ADD CONSTRAINT "_projects_v_blocks_overview_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_overview_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_overview" ADD CONSTRAINT "_projects_v_blocks_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_page_intro_order_idx" ON "pages_blocks_page_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_intro_parent_id_idx" ON "pages_blocks_page_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_intro_path_idx" ON "pages_blocks_page_intro" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_page_intro_locales_locale_parent_id_unique" ON "pages_blocks_page_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_page_intro_locales_parent_id_idx" ON "pages_blocks_page_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_overview_sections_order_idx" ON "pages_blocks_overview_sections" USING btree ("_order");
  CREATE INDEX "pages_blocks_overview_sections_parent_id_idx" ON "pages_blocks_overview_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_overview_sections_locales_locale_parent_id_uniq" ON "pages_blocks_overview_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_overview_sections_locales_parent_id_idx" ON "pages_blocks_overview_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_overview_order_idx" ON "pages_blocks_overview" USING btree ("_order");
  CREATE INDEX "pages_blocks_overview_parent_id_idx" ON "pages_blocks_overview" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_overview_path_idx" ON "pages_blocks_overview" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_intro_order_idx" ON "_pages_v_blocks_page_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_intro_parent_id_idx" ON "_pages_v_blocks_page_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_intro_path_idx" ON "_pages_v_blocks_page_intro" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_page_intro_locales_locale_parent_id_unique" ON "_pages_v_blocks_page_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_page_intro_locales_parent_id_idx" ON "_pages_v_blocks_page_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_overview_sections_order_idx" ON "_pages_v_blocks_overview_sections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_overview_sections_parent_id_idx" ON "_pages_v_blocks_overview_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_overview_sections_locales_locale_parent_id_u" ON "_pages_v_blocks_overview_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_overview_sections_locales_parent_id_idx" ON "_pages_v_blocks_overview_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_overview_order_idx" ON "_pages_v_blocks_overview" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_overview_parent_id_idx" ON "_pages_v_blocks_overview" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_overview_path_idx" ON "_pages_v_blocks_overview" USING btree ("_path");
  CREATE INDEX "projects_process_steps_order_idx" ON "projects_process_steps" USING btree ("_order");
  CREATE INDEX "projects_process_steps_parent_id_idx" ON "projects_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_process_steps_locales_locale_parent_id_unique" ON "projects_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_process_steps_locales_parent_id_idx" ON "projects_process_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_page_intro_order_idx" ON "projects_blocks_page_intro" USING btree ("_order");
  CREATE INDEX "projects_blocks_page_intro_parent_id_idx" ON "projects_blocks_page_intro" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_page_intro_path_idx" ON "projects_blocks_page_intro" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_page_intro_locales_locale_parent_id_unique" ON "projects_blocks_page_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_page_intro_locales_parent_id_idx" ON "projects_blocks_page_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_overview_sections_order_idx" ON "projects_blocks_overview_sections" USING btree ("_order");
  CREATE INDEX "projects_blocks_overview_sections_parent_id_idx" ON "projects_blocks_overview_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_overview_sections_locales_locale_parent_id_u" ON "projects_blocks_overview_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_overview_sections_locales_parent_id_idx" ON "projects_blocks_overview_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_overview_order_idx" ON "projects_blocks_overview" USING btree ("_order");
  CREATE INDEX "projects_blocks_overview_parent_id_idx" ON "projects_blocks_overview" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_overview_path_idx" ON "projects_blocks_overview" USING btree ("_path");
  CREATE INDEX "_projects_v_version_process_steps_order_idx" ON "_projects_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_projects_v_version_process_steps_parent_id_idx" ON "_projects_v_version_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_process_steps_locales_locale_parent_id_u" ON "_projects_v_version_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_version_process_steps_locales_parent_id_idx" ON "_projects_v_version_process_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_page_intro_order_idx" ON "_projects_v_blocks_page_intro" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_page_intro_parent_id_idx" ON "_projects_v_blocks_page_intro" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_page_intro_path_idx" ON "_projects_v_blocks_page_intro" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_page_intro_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_page_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_page_intro_locales_parent_id_idx" ON "_projects_v_blocks_page_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_overview_sections_order_idx" ON "_projects_v_blocks_overview_sections" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_overview_sections_parent_id_idx" ON "_projects_v_blocks_overview_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_overview_sections_locales_locale_parent_i" ON "_projects_v_blocks_overview_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_overview_sections_locales_parent_id_idx" ON "_projects_v_blocks_overview_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_overview_order_idx" ON "_projects_v_blocks_overview" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_overview_parent_id_idx" ON "_projects_v_blocks_overview" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_overview_path_idx" ON "_projects_v_blocks_overview" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_page_intro" CASCADE;
  DROP TABLE "pages_blocks_page_intro_locales" CASCADE;
  DROP TABLE "pages_blocks_overview_sections" CASCADE;
  DROP TABLE "pages_blocks_overview_sections_locales" CASCADE;
  DROP TABLE "pages_blocks_overview" CASCADE;
  DROP TABLE "_pages_v_blocks_page_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_page_intro_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_overview_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_overview_sections_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_overview" CASCADE;
  DROP TABLE "projects_process_steps" CASCADE;
  DROP TABLE "projects_process_steps_locales" CASCADE;
  DROP TABLE "projects_blocks_page_intro" CASCADE;
  DROP TABLE "projects_blocks_page_intro_locales" CASCADE;
  DROP TABLE "projects_blocks_overview_sections" CASCADE;
  DROP TABLE "projects_blocks_overview_sections_locales" CASCADE;
  DROP TABLE "projects_blocks_overview" CASCADE;
  DROP TABLE "_projects_v_version_process_steps" CASCADE;
  DROP TABLE "_projects_v_version_process_steps_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_page_intro" CASCADE;
  DROP TABLE "_projects_v_blocks_page_intro_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_overview_sections" CASCADE;
  DROP TABLE "_projects_v_blocks_overview_sections_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_overview" CASCADE;
  ALTER TABLE "pages_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_timeline_types";
  CREATE TYPE "public"."enum_pages_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  ALTER TABLE "pages_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE "public"."enum_pages_blocks_timeline_types" USING "value"::"public"."enum_pages_blocks_timeline_types";
  ALTER TABLE "_pages_v_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_timeline_types";
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  ALTER TABLE "_pages_v_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE "public"."enum__pages_v_blocks_timeline_types" USING "value"::"public"."enum__pages_v_blocks_timeline_types";
  ALTER TABLE "projects_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_blocks_timeline_types";
  CREATE TYPE "public"."enum_projects_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  ALTER TABLE "projects_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE "public"."enum_projects_blocks_timeline_types" USING "value"::"public"."enum_projects_blocks_timeline_types";
  ALTER TABLE "_projects_v_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum__projects_v_blocks_timeline_types";
  CREATE TYPE "public"."enum__projects_v_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  ALTER TABLE "_projects_v_blocks_timeline_types" ALTER COLUMN "value" SET DATA TYPE "public"."enum__projects_v_blocks_timeline_types" USING "value"::"public"."enum__projects_v_blocks_timeline_types";
  ALTER TABLE "timeline" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "public"."enum_timeline_type";
  CREATE TYPE "public"."enum_timeline_type" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  ALTER TABLE "timeline" ALTER COLUMN "type" SET DATA TYPE "public"."enum_timeline_type" USING "type"::"public"."enum_timeline_type";
  ALTER TABLE "pages_blocks_timeline" DROP COLUMN "page_size";
  ALTER TABLE "_pages_v_blocks_timeline" DROP COLUMN "page_size";
  ALTER TABLE "projects_blocks_timeline" DROP COLUMN "page_size";
  ALTER TABLE "projects_locales" DROP COLUMN "scope";
  ALTER TABLE "projects_locales" DROP COLUMN "stack_note";
  ALTER TABLE "projects_locales" DROP COLUMN "design_focus";
  ALTER TABLE "_projects_v_blocks_timeline" DROP COLUMN "page_size";
  ALTER TABLE "_projects_v_locales" DROP COLUMN "version_scope";
  ALTER TABLE "_projects_v_locales" DROP COLUMN "version_stack_note";
  ALTER TABLE "_projects_v_locales" DROP COLUMN "version_design_focus";
  DROP TYPE "public"."enum_pages_blocks_overview_sections_source";
  DROP TYPE "public"."enum__pages_v_blocks_overview_sections_source";
  DROP TYPE "public"."enum_projects_blocks_overview_sections_source";
  DROP TYPE "public"."enum__projects_v_blocks_overview_sections_source";`)
}
