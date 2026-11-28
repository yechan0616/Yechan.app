import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "timeline_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "timeline_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "certifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "certifications_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "timeline_links" CASCADE;
  DROP TABLE "timeline_links_locales" CASCADE;
  DROP TABLE "certifications" CASCADE;
  DROP TABLE "certifications_locales" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation_items_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  ALTER TABLE "projects" DROP CONSTRAINT IF EXISTS "projects_thumbnail_id_media_id_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT IF EXISTS "projects_rels_media_fk";
  
  ALTER TABLE "_projects_v" DROP CONSTRAINT IF EXISTS "_projects_v_version_thumbnail_id_media_id_fk";
  
  ALTER TABLE "_projects_v_rels" DROP CONSTRAINT IF EXISTS "_projects_v_rels_media_fk";
  
  ALTER TABLE "skills" DROP CONSTRAINT IF EXISTS "skills_icon_id_media_id_fk";
  
  ALTER TABLE "timeline" DROP CONSTRAINT IF EXISTS "timeline_project_id_projects_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_certifications_fk";
  
  ALTER TABLE "profile" DROP CONSTRAINT IF EXISTS "profile_profile_image_id_media_id_fk";
  
  ALTER TABLE "profile" DROP CONSTRAINT IF EXISTS "profile_banner_image_id_media_id_fk";
  
  ALTER TABLE "profile" DROP CONSTRAINT IF EXISTS "profile_resume_id_media_id_fk";
  
  DROP INDEX IF EXISTS "projects_thumbnail_idx";
  DROP INDEX IF EXISTS "projects_rels_media_id_idx";
  DROP INDEX IF EXISTS "_projects_v_version_version_thumbnail_idx";
  DROP INDEX IF EXISTS "_projects_v_rels_media_id_idx";
  DROP INDEX IF EXISTS "skills_icon_idx";
  DROP INDEX IF EXISTS "timeline_project_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_certifications_id_idx";
  DROP INDEX IF EXISTS "profile_profile_image_idx";
  DROP INDEX IF EXISTS "profile_banner_image_idx";
  DROP INDEX IF EXISTS "profile_resume_idx";
  ALTER TABLE "projects" DROP COLUMN "thumbnail_id";
  ALTER TABLE "projects" DROP COLUMN "type";
  ALTER TABLE "projects_locales" DROP COLUMN "role";
  ALTER TABLE "projects_locales" DROP COLUMN "team";
  ALTER TABLE "projects_locales" DROP COLUMN "body";
  ALTER TABLE "projects_rels" DROP COLUMN "media_id";
  ALTER TABLE "_projects_v" DROP COLUMN "version_thumbnail_id";
  ALTER TABLE "_projects_v" DROP COLUMN "version_type";
  ALTER TABLE "_projects_v_locales" DROP COLUMN "version_role";
  ALTER TABLE "_projects_v_locales" DROP COLUMN "version_team";
  ALTER TABLE "_projects_v_locales" DROP COLUMN "version_body";
  ALTER TABLE "_projects_v_rels" DROP COLUMN "media_id";
  ALTER TABLE "skills" DROP COLUMN "icon_id";
  ALTER TABLE "skills" DROP COLUMN "category";
  ALTER TABLE "skills" DROP COLUMN "is_primary";
  ALTER TABLE "skills" DROP COLUMN "show_in_skills";
  ALTER TABLE "skills" DROP COLUMN "url";
  ALTER TABLE "timeline" DROP COLUMN "project_id";
  ALTER TABLE "timeline_locales" DROP COLUMN "result";
  ALTER TABLE "media_locales" DROP COLUMN "caption";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "certifications_id";
  ALTER TABLE "profile" DROP COLUMN "profile_image_id";
  ALTER TABLE "profile" DROP COLUMN "banner_image_id";
  ALTER TABLE "profile" DROP COLUMN "resume_id";
  ALTER TABLE "profile_locales" DROP COLUMN "role";
  ALTER TABLE "site_settings" DROP COLUMN "show_last_updated";
  ALTER TABLE "site_settings_locales" DROP COLUMN "footer_text";
  DROP TYPE "public"."enum_projects_type";
  DROP TYPE "public"."enum__projects_v_version_type";
  DROP TYPE "public"."enum_skills_category";
  DROP TYPE "public"."enum_timeline_links_type";
  DROP TYPE "public"."enum_navigation_items_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_type" AS ENUM('work', 'personal', 'team', 'hackathon', 'competition', 'other');
  CREATE TYPE "public"."enum__projects_v_version_type" AS ENUM('work', 'personal', 'team', 'hackathon', 'competition', 'other');
  CREATE TYPE "public"."enum_skills_category" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum_timeline_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_navigation_items_type" AS ENUM('page', 'anchor', 'external');
  CREATE TABLE "timeline_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_timeline_links_type" DEFAULT 'other',
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "timeline_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "certifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"issued_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone,
  	"credential_id" varchar,
  	"url" varchar,
  	"order" numeric,
  	"is_visible" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "certifications_locales" (
  	"name" varchar NOT NULL,
  	"issuer" varchar,
  	"level" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_items_type" DEFAULT 'anchor',
  	"page_id" integer,
  	"anchor" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "navigation_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_locale_switcher" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "projects" ADD COLUMN "thumbnail_id" integer;
  ALTER TABLE "projects" ADD COLUMN "type" "enum_projects_type";
  ALTER TABLE "projects_locales" ADD COLUMN "role" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "team" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "body" jsonb;
  ALTER TABLE "projects_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "_projects_v" ADD COLUMN "version_thumbnail_id" integer;
  ALTER TABLE "_projects_v" ADD COLUMN "version_type" "enum__projects_v_version_type";
  ALTER TABLE "_projects_v_locales" ADD COLUMN "version_role" varchar;
  ALTER TABLE "_projects_v_locales" ADD COLUMN "version_team" varchar;
  ALTER TABLE "_projects_v_locales" ADD COLUMN "version_body" jsonb;
  ALTER TABLE "_projects_v_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "skills" ADD COLUMN "icon_id" integer;
  ALTER TABLE "skills" ADD COLUMN "category" "enum_skills_category";
  ALTER TABLE "skills" ADD COLUMN "is_primary" boolean DEFAULT false;
  ALTER TABLE "skills" ADD COLUMN "show_in_skills" boolean DEFAULT true;
  ALTER TABLE "skills" ADD COLUMN "url" varchar;
  ALTER TABLE "timeline" ADD COLUMN "project_id" integer;
  ALTER TABLE "timeline_locales" ADD COLUMN "result" varchar;
  ALTER TABLE "media_locales" ADD COLUMN "caption" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "certifications_id" integer;
  ALTER TABLE "profile" ADD COLUMN "profile_image_id" integer;
  ALTER TABLE "profile" ADD COLUMN "banner_image_id" integer;
  ALTER TABLE "profile" ADD COLUMN "resume_id" integer;
  ALTER TABLE "profile_locales" ADD COLUMN "role" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "show_last_updated" boolean DEFAULT false;
  ALTER TABLE "site_settings_locales" ADD COLUMN "footer_text" varchar;
  ALTER TABLE "timeline_links" ADD CONSTRAINT "timeline_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "timeline_links_locales" ADD CONSTRAINT "timeline_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."timeline_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certifications_locales" ADD CONSTRAINT "certifications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_locales" ADD CONSTRAINT "navigation_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "timeline_links_order_idx" ON "timeline_links" USING btree ("_order");
  CREATE INDEX "timeline_links_parent_id_idx" ON "timeline_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "timeline_links_locales_locale_parent_id_unique" ON "timeline_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "timeline_links_locales_parent_id_idx" ON "timeline_links_locales" USING btree ("_parent_id");
  CREATE INDEX "certifications_order_idx" ON "certifications" USING btree ("order");
  CREATE INDEX "certifications_is_visible_idx" ON "certifications" USING btree ("is_visible");
  CREATE INDEX "certifications_updated_at_idx" ON "certifications" USING btree ("updated_at");
  CREATE INDEX "certifications_created_at_idx" ON "certifications" USING btree ("created_at");
  CREATE UNIQUE INDEX "certifications_locales_locale_parent_id_unique" ON "certifications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "certifications_locales_parent_id_idx" ON "certifications_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_page_idx" ON "navigation_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "navigation_items_locales_locale_parent_id_unique" ON "navigation_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_items_locales_parent_id_idx" ON "navigation_items_locales" USING btree ("_parent_id");
  ALTER TABLE "projects" ADD CONSTRAINT "projects_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skills" ADD CONSTRAINT "skills_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "timeline" ADD CONSTRAINT "timeline_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certifications_fk" FOREIGN KEY ("certifications_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_profile_image_id_media_id_fk" FOREIGN KEY ("profile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_resume_id_media_id_fk" FOREIGN KEY ("resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "projects_thumbnail_idx" ON "projects" USING btree ("thumbnail_id");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_version_thumbnail_idx" ON "_projects_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "skills_icon_idx" ON "skills" USING btree ("icon_id");
  CREATE INDEX "timeline_project_idx" ON "timeline" USING btree ("project_id");
  CREATE INDEX "payload_locked_documents_rels_certifications_id_idx" ON "payload_locked_documents_rels" USING btree ("certifications_id");
  CREATE INDEX "profile_profile_image_idx" ON "profile" USING btree ("profile_image_id");
  CREATE INDEX "profile_banner_image_idx" ON "profile" USING btree ("banner_image_id");
  CREATE INDEX "profile_resume_idx" ON "profile" USING btree ("resume_id");`)
}
