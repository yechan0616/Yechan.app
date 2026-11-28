import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_skill_list_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_skill_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_skill_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_certification_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_certification_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_list_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_list_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_skill_list_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_skill_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_skill_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_certification_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_certification_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_list_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_list_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_page_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_page_intro_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_overview_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_overview_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_overview" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_project_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_project_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_skill_list_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_skill_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_skill_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_certification_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_certification_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_rich_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_card_grid_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_card_grid_cards_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_link_list_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_link_list_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_link_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_link_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_page_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_page_intro_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_overview_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_overview_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_overview" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_project_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_project_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_skill_list_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_skill_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_skill_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_certification_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_certification_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_rich_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_card_grid_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_card_grid_cards_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_link_list_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_link_list_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_link_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_link_list_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_skill_list_categories" CASCADE;
  DROP TABLE "pages_blocks_skill_list" CASCADE;
  DROP TABLE "pages_blocks_skill_list_locales" CASCADE;
  DROP TABLE "pages_blocks_certification_list" CASCADE;
  DROP TABLE "pages_blocks_certification_list_locales" CASCADE;
  DROP TABLE "pages_blocks_media" CASCADE;
  DROP TABLE "pages_blocks_media_locales" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_links" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_links_locales" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_card_grid" CASCADE;
  DROP TABLE "pages_blocks_card_grid_locales" CASCADE;
  DROP TABLE "pages_blocks_link_list_links" CASCADE;
  DROP TABLE "pages_blocks_link_list_links_locales" CASCADE;
  DROP TABLE "pages_blocks_link_list" CASCADE;
  DROP TABLE "pages_blocks_link_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_skill_list_categories" CASCADE;
  DROP TABLE "_pages_v_blocks_skill_list" CASCADE;
  DROP TABLE "_pages_v_blocks_skill_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_certification_list" CASCADE;
  DROP TABLE "_pages_v_blocks_certification_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_media" CASCADE;
  DROP TABLE "_pages_v_blocks_media_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards_links" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_link_list_links" CASCADE;
  DROP TABLE "_pages_v_blocks_link_list_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_link_list" CASCADE;
  DROP TABLE "_pages_v_blocks_link_list_locales" CASCADE;
  DROP TABLE "projects_blocks_hero" CASCADE;
  DROP TABLE "projects_blocks_page_intro" CASCADE;
  DROP TABLE "projects_blocks_page_intro_locales" CASCADE;
  DROP TABLE "projects_blocks_overview_sections" CASCADE;
  DROP TABLE "projects_blocks_overview_sections_locales" CASCADE;
  DROP TABLE "projects_blocks_overview" CASCADE;
  DROP TABLE "projects_blocks_project_list" CASCADE;
  DROP TABLE "projects_blocks_project_list_locales" CASCADE;
  DROP TABLE "projects_blocks_timeline_types" CASCADE;
  DROP TABLE "projects_blocks_timeline" CASCADE;
  DROP TABLE "projects_blocks_timeline_locales" CASCADE;
  DROP TABLE "projects_blocks_skill_list_categories" CASCADE;
  DROP TABLE "projects_blocks_skill_list" CASCADE;
  DROP TABLE "projects_blocks_skill_list_locales" CASCADE;
  DROP TABLE "projects_blocks_certification_list" CASCADE;
  DROP TABLE "projects_blocks_certification_list_locales" CASCADE;
  DROP TABLE "projects_blocks_contact" CASCADE;
  DROP TABLE "projects_blocks_contact_locales" CASCADE;
  DROP TABLE "projects_blocks_rich_text" CASCADE;
  DROP TABLE "projects_blocks_rich_text_locales" CASCADE;
  DROP TABLE "projects_blocks_media" CASCADE;
  DROP TABLE "projects_blocks_media_locales" CASCADE;
  DROP TABLE "projects_blocks_card_grid_cards_links" CASCADE;
  DROP TABLE "projects_blocks_card_grid_cards_links_locales" CASCADE;
  DROP TABLE "projects_blocks_card_grid_cards" CASCADE;
  DROP TABLE "projects_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "projects_blocks_card_grid" CASCADE;
  DROP TABLE "projects_blocks_card_grid_locales" CASCADE;
  DROP TABLE "projects_blocks_link_list_links" CASCADE;
  DROP TABLE "projects_blocks_link_list_links_locales" CASCADE;
  DROP TABLE "projects_blocks_link_list" CASCADE;
  DROP TABLE "projects_blocks_link_list_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_hero" CASCADE;
  DROP TABLE "_projects_v_blocks_page_intro" CASCADE;
  DROP TABLE "_projects_v_blocks_page_intro_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_overview_sections" CASCADE;
  DROP TABLE "_projects_v_blocks_overview_sections_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_overview" CASCADE;
  DROP TABLE "_projects_v_blocks_project_list" CASCADE;
  DROP TABLE "_projects_v_blocks_project_list_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_types" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_skill_list_categories" CASCADE;
  DROP TABLE "_projects_v_blocks_skill_list" CASCADE;
  DROP TABLE "_projects_v_blocks_skill_list_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_certification_list" CASCADE;
  DROP TABLE "_projects_v_blocks_certification_list_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_contact" CASCADE;
  DROP TABLE "_projects_v_blocks_contact_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_rich_text" CASCADE;
  DROP TABLE "_projects_v_blocks_rich_text_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_media" CASCADE;
  DROP TABLE "_projects_v_blocks_media_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_card_grid_cards_links" CASCADE;
  DROP TABLE "_projects_v_blocks_card_grid_cards_links_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_card_grid_cards" CASCADE;
  DROP TABLE "_projects_v_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_card_grid" CASCADE;
  DROP TABLE "_projects_v_blocks_card_grid_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_link_list_links" CASCADE;
  DROP TABLE "_projects_v_blocks_link_list_links_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_link_list" CASCADE;
  DROP TABLE "_projects_v_blocks_link_list_locales" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_skills_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_skills_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_projects_fk";
  
  ALTER TABLE "_projects_v_rels" DROP CONSTRAINT "_projects_v_rels_projects_fk";
  
  DROP INDEX "pages_rels_skills_id_idx";
  DROP INDEX "_pages_v_rels_skills_id_idx";
  DROP INDEX "projects_rels_projects_id_idx";
  DROP INDEX "_projects_v_rels_projects_id_idx";
  ALTER TABLE "pages_blocks_project_list" ALTER COLUMN "page_size" SET DEFAULT 5;
  ALTER TABLE "_pages_v_blocks_project_list" ALTER COLUMN "page_size" SET DEFAULT 5;
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "show_profile_image";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "show_social_links";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "show_banner";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "align";
  ALTER TABLE "pages_blocks_project_list" DROP COLUMN "layout";
  ALTER TABLE "pages_blocks_project_list" DROP COLUMN "limit";
  ALTER TABLE "pages_blocks_project_list" DROP COLUMN "show_stack";
  ALTER TABLE "pages_blocks_timeline" DROP COLUMN "group_by_year";
  ALTER TABLE "pages_blocks_timeline" DROP COLUMN "limit";
  ALTER TABLE "pages_rels" DROP COLUMN "skills_id";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "show_profile_image";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "show_social_links";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "show_banner";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "align";
  ALTER TABLE "_pages_v_blocks_project_list" DROP COLUMN "layout";
  ALTER TABLE "_pages_v_blocks_project_list" DROP COLUMN "limit";
  ALTER TABLE "_pages_v_blocks_project_list" DROP COLUMN "show_stack";
  ALTER TABLE "_pages_v_blocks_timeline" DROP COLUMN "group_by_year";
  ALTER TABLE "_pages_v_blocks_timeline" DROP COLUMN "limit";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "skills_id";
  ALTER TABLE "projects_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_projects_v_rels" DROP COLUMN "projects_id";
  DROP TYPE "public"."enum_pages_blocks_hero_align";
  DROP TYPE "public"."enum_pages_blocks_project_list_layout";
  DROP TYPE "public"."enum_pages_blocks_skill_list_categories";
  DROP TYPE "public"."enum_pages_blocks_skill_list_source";
  DROP TYPE "public"."enum_pages_blocks_certification_list_display";
  DROP TYPE "public"."enum_pages_blocks_media_size";
  DROP TYPE "public"."enum_pages_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum_pages_blocks_card_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_link_list_links_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_align";
  DROP TYPE "public"."enum__pages_v_blocks_project_list_layout";
  DROP TYPE "public"."enum__pages_v_blocks_skill_list_categories";
  DROP TYPE "public"."enum__pages_v_blocks_skill_list_source";
  DROP TYPE "public"."enum__pages_v_blocks_certification_list_display";
  DROP TYPE "public"."enum__pages_v_blocks_media_size";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_link_list_links_type";
  DROP TYPE "public"."enum_projects_blocks_hero_align";
  DROP TYPE "public"."enum_projects_blocks_overview_sections_source";
  DROP TYPE "public"."enum_projects_blocks_project_list_source";
  DROP TYPE "public"."enum_projects_blocks_project_list_layout";
  DROP TYPE "public"."enum_projects_blocks_timeline_types";
  DROP TYPE "public"."enum_projects_blocks_skill_list_categories";
  DROP TYPE "public"."enum_projects_blocks_skill_list_source";
  DROP TYPE "public"."enum_projects_blocks_certification_list_display";
  DROP TYPE "public"."enum_projects_blocks_media_size";
  DROP TYPE "public"."enum_projects_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum_projects_blocks_card_grid_columns";
  DROP TYPE "public"."enum_projects_blocks_link_list_links_type";
  DROP TYPE "public"."enum__projects_v_blocks_hero_align";
  DROP TYPE "public"."enum__projects_v_blocks_overview_sections_source";
  DROP TYPE "public"."enum__projects_v_blocks_project_list_source";
  DROP TYPE "public"."enum__projects_v_blocks_project_list_layout";
  DROP TYPE "public"."enum__projects_v_blocks_timeline_types";
  DROP TYPE "public"."enum__projects_v_blocks_skill_list_categories";
  DROP TYPE "public"."enum__projects_v_blocks_skill_list_source";
  DROP TYPE "public"."enum__projects_v_blocks_certification_list_display";
  DROP TYPE "public"."enum__projects_v_blocks_media_size";
  DROP TYPE "public"."enum__projects_v_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum__projects_v_blocks_card_grid_columns";
  DROP TYPE "public"."enum__projects_v_blocks_link_list_links_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_pages_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum_pages_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum_pages_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_pages_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_projects_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_overview_sections_source" AS ENUM('featuredProjects', 'projects', 'timeline');
  CREATE TYPE "public"."enum_projects_blocks_project_list_source" AS ENUM('all', 'featured', 'manual');
  CREATE TYPE "public"."enum_projects_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum_projects_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'learning', 'milestone', 'other');
  CREATE TYPE "public"."enum_projects_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum_projects_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum_projects_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_projects_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum_projects_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_projects_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_projects_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_overview_sections_source" AS ENUM('featuredProjects', 'projects', 'timeline');
  CREATE TYPE "public"."enum__projects_v_blocks_project_list_source" AS ENUM('all', 'featured', 'manual');
  CREATE TYPE "public"."enum__projects_v_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'learning', 'milestone', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum__projects_v_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum__projects_v_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__projects_v_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TABLE "pages_blocks_skill_list_categories" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_skill_list_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_skill_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_skill_list_source" DEFAULT 'showInSkills',
  	"show_icons" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_skill_list_locales" (
  	"heading" varchar,
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_certification_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"display" "enum_pages_blocks_certification_list_display" DEFAULT 'inline',
  	"show_issuer" boolean DEFAULT false,
  	"show_date" boolean DEFAULT false,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_certification_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"size" "enum_pages_blocks_media_size" DEFAULT 'content',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_media_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_pages_blocks_card_grid_cards_links_type" DEFAULT 'other',
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_pages_blocks_card_grid_columns" DEFAULT '3',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_pages_blocks_link_list_links_type" DEFAULT 'other',
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_link_list_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_skill_list_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_skill_list_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_skill_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_skill_list_source" DEFAULT 'showInSkills',
  	"show_icons" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_skill_list_locales" (
  	"heading" varchar,
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_certification_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"display" "enum__pages_v_blocks_certification_list_display" DEFAULT 'inline',
  	"show_issuer" boolean DEFAULT false,
  	"show_date" boolean DEFAULT false,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certification_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"size" "enum__pages_v_blocks_media_size" DEFAULT 'content',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__pages_v_blocks_card_grid_cards_links_type" DEFAULT 'other',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__pages_v_blocks_card_grid_columns" DEFAULT '3',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__pages_v_blocks_link_list_links_type" DEFAULT 'other',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_list_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_profile_image" boolean DEFAULT true,
  	"show_social_links" boolean DEFAULT true,
  	"show_banner" boolean DEFAULT false,
  	"align" "enum_projects_blocks_hero_align" DEFAULT 'left',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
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
  
  CREATE TABLE "projects_blocks_project_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_projects_blocks_project_list_source" DEFAULT 'all',
  	"layout" "enum_projects_blocks_project_list_layout" DEFAULT 'carousel',
  	"page_size" numeric,
  	"limit" numeric,
  	"show_stack" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_project_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_timeline_types" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_blocks_timeline_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group_by_year" boolean DEFAULT true,
  	"limit" numeric,
  	"page_size" numeric DEFAULT 6,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_timeline_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_skill_list_categories" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_blocks_skill_list_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_skill_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_projects_blocks_skill_list_source" DEFAULT 'showInSkills',
  	"show_icons" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_skill_list_locales" (
  	"heading" varchar,
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_certification_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"display" "enum_projects_blocks_certification_list_display" DEFAULT 'inline',
  	"show_issuer" boolean DEFAULT false,
  	"show_date" boolean DEFAULT false,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_certification_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_email" boolean DEFAULT true,
  	"show_social_links" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_contact_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_rich_text_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"size" "enum_projects_blocks_media_size" DEFAULT 'content',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_media_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_card_grid_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_projects_blocks_card_grid_cards_links_type" DEFAULT 'other',
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_card_grid_cards_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "projects_blocks_card_grid_cards_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_projects_blocks_card_grid_columns" DEFAULT '3',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_card_grid_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_projects_blocks_link_list_links_type" DEFAULT 'other',
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_link_list_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_link_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_profile_image" boolean DEFAULT true,
  	"show_social_links" boolean DEFAULT true,
  	"show_banner" boolean DEFAULT false,
  	"align" "enum__projects_v_blocks_hero_align" DEFAULT 'left',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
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
  
  CREATE TABLE "_projects_v_blocks_project_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__projects_v_blocks_project_list_source" DEFAULT 'all',
  	"layout" "enum__projects_v_blocks_project_list_layout" DEFAULT 'carousel',
  	"page_size" numeric,
  	"limit" numeric,
  	"show_stack" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_project_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_types" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_blocks_timeline_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group_by_year" boolean DEFAULT true,
  	"limit" numeric,
  	"page_size" numeric DEFAULT 6,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_skill_list_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_blocks_skill_list_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_skill_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__projects_v_blocks_skill_list_source" DEFAULT 'showInSkills',
  	"show_icons" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_skill_list_locales" (
  	"heading" varchar,
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_certification_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"display" "enum__projects_v_blocks_certification_list_display" DEFAULT 'inline',
  	"show_issuer" boolean DEFAULT false,
  	"show_date" boolean DEFAULT false,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_certification_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_email" boolean DEFAULT true,
  	"show_social_links" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_contact_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_rich_text_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"size" "enum__projects_v_blocks_media_size" DEFAULT 'content',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_media_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_card_grid_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__projects_v_blocks_card_grid_cards_links_type" DEFAULT 'other',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_card_grid_cards_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_card_grid_cards_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__projects_v_blocks_card_grid_columns" DEFAULT '3',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_card_grid_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__projects_v_blocks_link_list_links_type" DEFAULT 'other',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_link_list_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_link_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_project_list" ALTER COLUMN "page_size" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_project_list" ALTER COLUMN "page_size" DROP DEFAULT;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "show_profile_image" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "show_social_links" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "show_banner" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "align" "enum_pages_blocks_hero_align" DEFAULT 'left';
  ALTER TABLE "pages_blocks_project_list" ADD COLUMN "layout" "enum_pages_blocks_project_list_layout" DEFAULT 'carousel';
  ALTER TABLE "pages_blocks_project_list" ADD COLUMN "limit" numeric;
  ALTER TABLE "pages_blocks_project_list" ADD COLUMN "show_stack" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_timeline" ADD COLUMN "group_by_year" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_timeline" ADD COLUMN "limit" numeric;
  ALTER TABLE "pages_rels" ADD COLUMN "skills_id" integer;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "show_profile_image" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "show_social_links" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "show_banner" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "align" "enum__pages_v_blocks_hero_align" DEFAULT 'left';
  ALTER TABLE "_pages_v_blocks_project_list" ADD COLUMN "layout" "enum__pages_v_blocks_project_list_layout" DEFAULT 'carousel';
  ALTER TABLE "_pages_v_blocks_project_list" ADD COLUMN "limit" numeric;
  ALTER TABLE "_pages_v_blocks_project_list" ADD COLUMN "show_stack" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_timeline" ADD COLUMN "group_by_year" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_timeline" ADD COLUMN "limit" numeric;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "skills_id" integer;
  ALTER TABLE "projects_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "_projects_v_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "pages_blocks_skill_list_categories" ADD CONSTRAINT "pages_blocks_skill_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_skill_list" ADD CONSTRAINT "pages_blocks_skill_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_skill_list_locales" ADD CONSTRAINT "pages_blocks_skill_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certification_list" ADD CONSTRAINT "pages_blocks_certification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certification_list_locales" ADD CONSTRAINT "pages_blocks_certification_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_certification_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media" ADD CONSTRAINT "pages_blocks_media_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media" ADD CONSTRAINT "pages_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_locales" ADD CONSTRAINT "pages_blocks_media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_links" ADD CONSTRAINT "pages_blocks_card_grid_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_links_locales" ADD CONSTRAINT "pages_blocks_card_grid_cards_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD CONSTRAINT "pages_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD CONSTRAINT "pages_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_locales" ADD CONSTRAINT "pages_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid" ADD CONSTRAINT "pages_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_locales" ADD CONSTRAINT "pages_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list_links" ADD CONSTRAINT "pages_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list_links_locales" ADD CONSTRAINT "pages_blocks_link_list_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_list_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list" ADD CONSTRAINT "pages_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list_locales" ADD CONSTRAINT "pages_blocks_link_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skill_list_categories" ADD CONSTRAINT "_pages_v_blocks_skill_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skill_list" ADD CONSTRAINT "_pages_v_blocks_skill_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skill_list_locales" ADD CONSTRAINT "_pages_v_blocks_skill_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certification_list" ADD CONSTRAINT "_pages_v_blocks_certification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certification_list_locales" ADD CONSTRAINT "_pages_v_blocks_certification_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_certification_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media" ADD CONSTRAINT "_pages_v_blocks_media_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media" ADD CONSTRAINT "_pages_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_locales" ADD CONSTRAINT "_pages_v_blocks_media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_links" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_links_locales" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid_cards_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD CONSTRAINT "_pages_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_locales" ADD CONSTRAINT "_pages_v_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list_links" ADD CONSTRAINT "_pages_v_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list_links_locales" ADD CONSTRAINT "_pages_v_blocks_link_list_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_list_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list" ADD CONSTRAINT "_pages_v_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list_locales" ADD CONSTRAINT "_pages_v_blocks_link_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero" ADD CONSTRAINT "projects_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_intro" ADD CONSTRAINT "projects_blocks_page_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_intro_locales" ADD CONSTRAINT "projects_blocks_page_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_page_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_overview_sections" ADD CONSTRAINT "projects_blocks_overview_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_overview_sections_locales" ADD CONSTRAINT "projects_blocks_overview_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_overview_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_overview" ADD CONSTRAINT "projects_blocks_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_project_list" ADD CONSTRAINT "projects_blocks_project_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_project_list_locales" ADD CONSTRAINT "projects_blocks_project_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_project_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_types" ADD CONSTRAINT "projects_blocks_timeline_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline" ADD CONSTRAINT "projects_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_locales" ADD CONSTRAINT "projects_blocks_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_skill_list_categories" ADD CONSTRAINT "projects_blocks_skill_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_skill_list" ADD CONSTRAINT "projects_blocks_skill_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_skill_list_locales" ADD CONSTRAINT "projects_blocks_skill_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_certification_list" ADD CONSTRAINT "projects_blocks_certification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_certification_list_locales" ADD CONSTRAINT "projects_blocks_certification_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_certification_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact" ADD CONSTRAINT "projects_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_locales" ADD CONSTRAINT "projects_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_rich_text" ADD CONSTRAINT "projects_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_rich_text_locales" ADD CONSTRAINT "projects_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_media" ADD CONSTRAINT "projects_blocks_media_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_media" ADD CONSTRAINT "projects_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_media_locales" ADD CONSTRAINT "projects_blocks_media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid_cards_links" ADD CONSTRAINT "projects_blocks_card_grid_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid_cards_links_locales" ADD CONSTRAINT "projects_blocks_card_grid_cards_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_card_grid_cards_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid_cards" ADD CONSTRAINT "projects_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid_cards" ADD CONSTRAINT "projects_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid_cards_locales" ADD CONSTRAINT "projects_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid" ADD CONSTRAINT "projects_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_card_grid_locales" ADD CONSTRAINT "projects_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list_links" ADD CONSTRAINT "projects_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list_links_locales" ADD CONSTRAINT "projects_blocks_link_list_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_link_list_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list" ADD CONSTRAINT "projects_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list_locales" ADD CONSTRAINT "projects_blocks_link_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero" ADD CONSTRAINT "_projects_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_intro" ADD CONSTRAINT "_projects_v_blocks_page_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_intro_locales" ADD CONSTRAINT "_projects_v_blocks_page_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_page_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_overview_sections" ADD CONSTRAINT "_projects_v_blocks_overview_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_overview_sections_locales" ADD CONSTRAINT "_projects_v_blocks_overview_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_overview_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_overview" ADD CONSTRAINT "_projects_v_blocks_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_project_list" ADD CONSTRAINT "_projects_v_blocks_project_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_project_list_locales" ADD CONSTRAINT "_projects_v_blocks_project_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_project_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_types" ADD CONSTRAINT "_projects_v_blocks_timeline_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline" ADD CONSTRAINT "_projects_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_locales" ADD CONSTRAINT "_projects_v_blocks_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_skill_list_categories" ADD CONSTRAINT "_projects_v_blocks_skill_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_skill_list" ADD CONSTRAINT "_projects_v_blocks_skill_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_skill_list_locales" ADD CONSTRAINT "_projects_v_blocks_skill_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_certification_list" ADD CONSTRAINT "_projects_v_blocks_certification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_certification_list_locales" ADD CONSTRAINT "_projects_v_blocks_certification_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_certification_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact" ADD CONSTRAINT "_projects_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_locales" ADD CONSTRAINT "_projects_v_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_rich_text" ADD CONSTRAINT "_projects_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_rich_text_locales" ADD CONSTRAINT "_projects_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_media" ADD CONSTRAINT "_projects_v_blocks_media_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_media" ADD CONSTRAINT "_projects_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_media_locales" ADD CONSTRAINT "_projects_v_blocks_media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid_cards_links" ADD CONSTRAINT "_projects_v_blocks_card_grid_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid_cards_links_locales" ADD CONSTRAINT "_projects_v_blocks_card_grid_cards_links_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_card_grid_cards_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid_cards" ADD CONSTRAINT "_projects_v_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid_cards" ADD CONSTRAINT "_projects_v_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid_cards_locales" ADD CONSTRAINT "_projects_v_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid" ADD CONSTRAINT "_projects_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_card_grid_locales" ADD CONSTRAINT "_projects_v_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list_links" ADD CONSTRAINT "_projects_v_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list_links_locales" ADD CONSTRAINT "_projects_v_blocks_link_list_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_link_list_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list" ADD CONSTRAINT "_projects_v_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list_locales" ADD CONSTRAINT "_projects_v_blocks_link_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_skill_list_categories_order_idx" ON "pages_blocks_skill_list_categories" USING btree ("order");
  CREATE INDEX "pages_blocks_skill_list_categories_parent_idx" ON "pages_blocks_skill_list_categories" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_skill_list_order_idx" ON "pages_blocks_skill_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_skill_list_parent_id_idx" ON "pages_blocks_skill_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_skill_list_path_idx" ON "pages_blocks_skill_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_skill_list_locales_locale_parent_id_unique" ON "pages_blocks_skill_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_skill_list_locales_parent_id_idx" ON "pages_blocks_skill_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certification_list_order_idx" ON "pages_blocks_certification_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_certification_list_parent_id_idx" ON "pages_blocks_certification_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certification_list_path_idx" ON "pages_blocks_certification_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_certification_list_locales_locale_parent_id_uni" ON "pages_blocks_certification_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_certification_list_locales_parent_id_idx" ON "pages_blocks_certification_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_order_idx" ON "pages_blocks_media" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_parent_id_idx" ON "pages_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_path_idx" ON "pages_blocks_media" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_media_idx" ON "pages_blocks_media" USING btree ("media_id");
  CREATE UNIQUE INDEX "pages_blocks_media_locales_locale_parent_id_unique" ON "pages_blocks_media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_media_locales_parent_id_idx" ON "pages_blocks_media_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_links_order_idx" ON "pages_blocks_card_grid_cards_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_cards_links_parent_id_idx" ON "pages_blocks_card_grid_cards_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_card_grid_cards_links_locales_locale_parent_id_" ON "pages_blocks_card_grid_cards_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_links_locales_parent_id_idx" ON "pages_blocks_card_grid_cards_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_order_idx" ON "pages_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_cards_parent_id_idx" ON "pages_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_image_idx" ON "pages_blocks_card_grid_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_card_grid_cards_locales_locale_parent_id_unique" ON "pages_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_locales_parent_id_idx" ON "pages_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_order_idx" ON "pages_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_parent_id_idx" ON "pages_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_path_idx" ON "pages_blocks_card_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_card_grid_locales_locale_parent_id_unique" ON "pages_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_card_grid_locales_parent_id_idx" ON "pages_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_list_links_order_idx" ON "pages_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_list_links_parent_id_idx" ON "pages_blocks_link_list_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_link_list_links_locales_locale_parent_id_unique" ON "pages_blocks_link_list_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_list_links_locales_parent_id_idx" ON "pages_blocks_link_list_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_list_order_idx" ON "pages_blocks_link_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_list_parent_id_idx" ON "pages_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_list_path_idx" ON "pages_blocks_link_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_link_list_locales_locale_parent_id_unique" ON "pages_blocks_link_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_list_locales_parent_id_idx" ON "pages_blocks_link_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_skill_list_categories_order_idx" ON "_pages_v_blocks_skill_list_categories" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_skill_list_categories_parent_idx" ON "_pages_v_blocks_skill_list_categories" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_skill_list_order_idx" ON "_pages_v_blocks_skill_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_skill_list_parent_id_idx" ON "_pages_v_blocks_skill_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_skill_list_path_idx" ON "_pages_v_blocks_skill_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_skill_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_skill_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_skill_list_locales_parent_id_idx" ON "_pages_v_blocks_skill_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certification_list_order_idx" ON "_pages_v_blocks_certification_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certification_list_parent_id_idx" ON "_pages_v_blocks_certification_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certification_list_path_idx" ON "_pages_v_blocks_certification_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_certification_list_locales_locale_parent_id_" ON "_pages_v_blocks_certification_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_certification_list_locales_parent_id_idx" ON "_pages_v_blocks_certification_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_order_idx" ON "_pages_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_parent_id_idx" ON "_pages_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_path_idx" ON "_pages_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_media_idx" ON "_pages_v_blocks_media" USING btree ("media_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_media_locales_locale_parent_id_unique" ON "_pages_v_blocks_media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_media_locales_parent_id_idx" ON "_pages_v_blocks_media_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_links_order_idx" ON "_pages_v_blocks_card_grid_cards_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_links_parent_id_idx" ON "_pages_v_blocks_card_grid_cards_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_card_grid_cards_links_locales_locale_parent_" ON "_pages_v_blocks_card_grid_cards_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_links_locales_parent_id_idx" ON "_pages_v_blocks_card_grid_cards_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_order_idx" ON "_pages_v_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_parent_id_idx" ON "_pages_v_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_image_idx" ON "_pages_v_blocks_card_grid_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_card_grid_cards_locales_locale_parent_id_uni" ON "_pages_v_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_locales_parent_id_idx" ON "_pages_v_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_order_idx" ON "_pages_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_parent_id_idx" ON "_pages_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_path_idx" ON "_pages_v_blocks_card_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_card_grid_locales_locale_parent_id_unique" ON "_pages_v_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_locales_parent_id_idx" ON "_pages_v_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_links_order_idx" ON "_pages_v_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_list_links_parent_id_idx" ON "_pages_v_blocks_link_list_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_list_links_locales_locale_parent_id_uni" ON "_pages_v_blocks_link_list_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_links_locales_parent_id_idx" ON "_pages_v_blocks_link_list_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_order_idx" ON "_pages_v_blocks_link_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_list_parent_id_idx" ON "_pages_v_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_path_idx" ON "_pages_v_blocks_link_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_link_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_locales_parent_id_idx" ON "_pages_v_blocks_link_list_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_order_idx" ON "projects_blocks_hero" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero_parent_id_idx" ON "projects_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_path_idx" ON "projects_blocks_hero" USING btree ("_path");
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
  CREATE INDEX "projects_blocks_project_list_order_idx" ON "projects_blocks_project_list" USING btree ("_order");
  CREATE INDEX "projects_blocks_project_list_parent_id_idx" ON "projects_blocks_project_list" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_project_list_path_idx" ON "projects_blocks_project_list" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_project_list_locales_locale_parent_id_unique" ON "projects_blocks_project_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_project_list_locales_parent_id_idx" ON "projects_blocks_project_list_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_timeline_types_order_idx" ON "projects_blocks_timeline_types" USING btree ("order");
  CREATE INDEX "projects_blocks_timeline_types_parent_idx" ON "projects_blocks_timeline_types" USING btree ("parent_id");
  CREATE INDEX "projects_blocks_timeline_order_idx" ON "projects_blocks_timeline" USING btree ("_order");
  CREATE INDEX "projects_blocks_timeline_parent_id_idx" ON "projects_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_timeline_path_idx" ON "projects_blocks_timeline" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_timeline_locales_locale_parent_id_unique" ON "projects_blocks_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_timeline_locales_parent_id_idx" ON "projects_blocks_timeline_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_skill_list_categories_order_idx" ON "projects_blocks_skill_list_categories" USING btree ("order");
  CREATE INDEX "projects_blocks_skill_list_categories_parent_idx" ON "projects_blocks_skill_list_categories" USING btree ("parent_id");
  CREATE INDEX "projects_blocks_skill_list_order_idx" ON "projects_blocks_skill_list" USING btree ("_order");
  CREATE INDEX "projects_blocks_skill_list_parent_id_idx" ON "projects_blocks_skill_list" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_skill_list_path_idx" ON "projects_blocks_skill_list" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_skill_list_locales_locale_parent_id_unique" ON "projects_blocks_skill_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_skill_list_locales_parent_id_idx" ON "projects_blocks_skill_list_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_certification_list_order_idx" ON "projects_blocks_certification_list" USING btree ("_order");
  CREATE INDEX "projects_blocks_certification_list_parent_id_idx" ON "projects_blocks_certification_list" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_certification_list_path_idx" ON "projects_blocks_certification_list" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_certification_list_locales_locale_parent_id_" ON "projects_blocks_certification_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_certification_list_locales_parent_id_idx" ON "projects_blocks_certification_list_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_contact_order_idx" ON "projects_blocks_contact" USING btree ("_order");
  CREATE INDEX "projects_blocks_contact_parent_id_idx" ON "projects_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_contact_path_idx" ON "projects_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_contact_locales_locale_parent_id_unique" ON "projects_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_contact_locales_parent_id_idx" ON "projects_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_rich_text_order_idx" ON "projects_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "projects_blocks_rich_text_parent_id_idx" ON "projects_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_rich_text_path_idx" ON "projects_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_rich_text_locales_locale_parent_id_unique" ON "projects_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_rich_text_locales_parent_id_idx" ON "projects_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_media_order_idx" ON "projects_blocks_media" USING btree ("_order");
  CREATE INDEX "projects_blocks_media_parent_id_idx" ON "projects_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_media_path_idx" ON "projects_blocks_media" USING btree ("_path");
  CREATE INDEX "projects_blocks_media_media_idx" ON "projects_blocks_media" USING btree ("media_id");
  CREATE UNIQUE INDEX "projects_blocks_media_locales_locale_parent_id_unique" ON "projects_blocks_media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_media_locales_parent_id_idx" ON "projects_blocks_media_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_card_grid_cards_links_order_idx" ON "projects_blocks_card_grid_cards_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_card_grid_cards_links_parent_id_idx" ON "projects_blocks_card_grid_cards_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_card_grid_cards_links_locales_locale_parent_" ON "projects_blocks_card_grid_cards_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_card_grid_cards_links_locales_parent_id_idx" ON "projects_blocks_card_grid_cards_links_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_card_grid_cards_order_idx" ON "projects_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "projects_blocks_card_grid_cards_parent_id_idx" ON "projects_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_card_grid_cards_image_idx" ON "projects_blocks_card_grid_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "projects_blocks_card_grid_cards_locales_locale_parent_id_uni" ON "projects_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_card_grid_cards_locales_parent_id_idx" ON "projects_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_card_grid_order_idx" ON "projects_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "projects_blocks_card_grid_parent_id_idx" ON "projects_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_card_grid_path_idx" ON "projects_blocks_card_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_card_grid_locales_locale_parent_id_unique" ON "projects_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_card_grid_locales_parent_id_idx" ON "projects_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_link_list_links_order_idx" ON "projects_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_link_list_links_parent_id_idx" ON "projects_blocks_link_list_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_link_list_links_locales_locale_parent_id_uni" ON "projects_blocks_link_list_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_link_list_links_locales_parent_id_idx" ON "projects_blocks_link_list_links_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_link_list_order_idx" ON "projects_blocks_link_list" USING btree ("_order");
  CREATE INDEX "projects_blocks_link_list_parent_id_idx" ON "projects_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_link_list_path_idx" ON "projects_blocks_link_list" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_link_list_locales_locale_parent_id_unique" ON "projects_blocks_link_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_link_list_locales_parent_id_idx" ON "projects_blocks_link_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_order_idx" ON "_projects_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero_parent_id_idx" ON "_projects_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_path_idx" ON "_projects_v_blocks_hero" USING btree ("_path");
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
  CREATE INDEX "_projects_v_blocks_overview_path_idx" ON "_projects_v_blocks_overview" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_project_list_order_idx" ON "_projects_v_blocks_project_list" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_project_list_parent_id_idx" ON "_projects_v_blocks_project_list" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_project_list_path_idx" ON "_projects_v_blocks_project_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_project_list_locales_locale_parent_id_uni" ON "_projects_v_blocks_project_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_project_list_locales_parent_id_idx" ON "_projects_v_blocks_project_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_types_order_idx" ON "_projects_v_blocks_timeline_types" USING btree ("order");
  CREATE INDEX "_projects_v_blocks_timeline_types_parent_idx" ON "_projects_v_blocks_timeline_types" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_order_idx" ON "_projects_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_timeline_parent_id_idx" ON "_projects_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_path_idx" ON "_projects_v_blocks_timeline" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_timeline_locales_locale_parent_id_unique" ON "_projects_v_blocks_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_locales_parent_id_idx" ON "_projects_v_blocks_timeline_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_skill_list_categories_order_idx" ON "_projects_v_blocks_skill_list_categories" USING btree ("order");
  CREATE INDEX "_projects_v_blocks_skill_list_categories_parent_idx" ON "_projects_v_blocks_skill_list_categories" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_skill_list_order_idx" ON "_projects_v_blocks_skill_list" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_skill_list_parent_id_idx" ON "_projects_v_blocks_skill_list" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_skill_list_path_idx" ON "_projects_v_blocks_skill_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_skill_list_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_skill_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_skill_list_locales_parent_id_idx" ON "_projects_v_blocks_skill_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_certification_list_order_idx" ON "_projects_v_blocks_certification_list" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_certification_list_parent_id_idx" ON "_projects_v_blocks_certification_list" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_certification_list_path_idx" ON "_projects_v_blocks_certification_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_certification_list_locales_locale_parent_" ON "_projects_v_blocks_certification_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_certification_list_locales_parent_id_idx" ON "_projects_v_blocks_certification_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_contact_order_idx" ON "_projects_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_contact_parent_id_idx" ON "_projects_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_contact_path_idx" ON "_projects_v_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_contact_locales_locale_parent_id_unique" ON "_projects_v_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_contact_locales_parent_id_idx" ON "_projects_v_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_rich_text_order_idx" ON "_projects_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_rich_text_parent_id_idx" ON "_projects_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_rich_text_path_idx" ON "_projects_v_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_projects_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_rich_text_locales_parent_id_idx" ON "_projects_v_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_media_order_idx" ON "_projects_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_media_parent_id_idx" ON "_projects_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_media_path_idx" ON "_projects_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_media_media_idx" ON "_projects_v_blocks_media" USING btree ("media_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_media_locales_locale_parent_id_unique" ON "_projects_v_blocks_media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_media_locales_parent_id_idx" ON "_projects_v_blocks_media_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_links_order_idx" ON "_projects_v_blocks_card_grid_cards_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_links_parent_id_idx" ON "_projects_v_blocks_card_grid_cards_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_card_grid_cards_links_locales_locale_pare" ON "_projects_v_blocks_card_grid_cards_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_links_locales_parent__idx" ON "_projects_v_blocks_card_grid_cards_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_order_idx" ON "_projects_v_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_parent_id_idx" ON "_projects_v_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_image_idx" ON "_projects_v_blocks_card_grid_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_card_grid_cards_locales_locale_parent_id_" ON "_projects_v_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_cards_locales_parent_id_idx" ON "_projects_v_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_order_idx" ON "_projects_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_card_grid_parent_id_idx" ON "_projects_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_path_idx" ON "_projects_v_blocks_card_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_card_grid_locales_locale_parent_id_unique" ON "_projects_v_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_card_grid_locales_parent_id_idx" ON "_projects_v_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_links_order_idx" ON "_projects_v_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_link_list_links_parent_id_idx" ON "_projects_v_blocks_link_list_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_link_list_links_locales_locale_parent_id_" ON "_projects_v_blocks_link_list_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_links_locales_parent_id_idx" ON "_projects_v_blocks_link_list_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_order_idx" ON "_projects_v_blocks_link_list" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_link_list_parent_id_idx" ON "_projects_v_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_path_idx" ON "_projects_v_blocks_link_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_link_list_locales_locale_parent_id_unique" ON "_projects_v_blocks_link_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_locales_parent_id_idx" ON "_projects_v_blocks_link_list_locales" USING btree ("_parent_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_skills_id_idx" ON "pages_rels" USING btree ("skills_id");
  CREATE INDEX "_pages_v_rels_skills_id_idx" ON "_pages_v_rels" USING btree ("skills_id");
  CREATE INDEX "projects_rels_projects_id_idx" ON "projects_rels" USING btree ("projects_id");
  CREATE INDEX "_projects_v_rels_projects_id_idx" ON "_projects_v_rels" USING btree ("projects_id");`)
}
