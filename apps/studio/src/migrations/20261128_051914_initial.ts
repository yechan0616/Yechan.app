import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('ko', 'en');
  CREATE TYPE "public"."enum_pages_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_pages_blocks_project_list_source" AS ENUM('all', 'featured', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum_pages_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  CREATE TYPE "public"."enum_pages_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum_pages_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_pages_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_project_list_source" AS ENUM('all', 'featured', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('ko', 'en');
  CREATE TYPE "public"."enum_projects_links_type" AS ENUM('website', 'github', 'app-store', 'play-store', 'demo', 'video', 'article', 'other');
  CREATE TYPE "public"."enum_projects_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_project_list_source" AS ENUM('all', 'featured', 'manual');
  CREATE TYPE "public"."enum_projects_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum_projects_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  CREATE TYPE "public"."enum_projects_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum_projects_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum_projects_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_projects_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum_projects_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_projects_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_projects_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_projects_date_precision" AS ENUM('year', 'month', 'day');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_type" AS ENUM('work', 'personal', 'team', 'hackathon', 'competition', 'other');
  CREATE TYPE "public"."enum__projects_v_version_links_type" AS ENUM('website', 'github', 'app-store', 'play-store', 'demo', 'video', 'article', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_project_list_source" AS ENUM('all', 'featured', 'manual');
  CREATE TYPE "public"."enum__projects_v_blocks_project_list_layout" AS ENUM('carousel', 'grid', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_timeline_types" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_skill_list_categories" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_skill_list_source" AS ENUM('showInSkills', 'category', 'manual');
  CREATE TYPE "public"."enum__projects_v_blocks_certification_list_display" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_media_size" AS ENUM('content', 'wide', 'full');
  CREATE TYPE "public"."enum__projects_v_blocks_card_grid_cards_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_card_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__projects_v_blocks_link_list_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum__projects_v_version_date_precision" AS ENUM('year', 'month', 'day');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_type" AS ENUM('work', 'personal', 'team', 'hackathon', 'competition', 'other');
  CREATE TYPE "public"."enum__projects_v_published_locale" AS ENUM('ko', 'en');
  CREATE TYPE "public"."enum_skills_category" AS ENUM('language', 'frontend', 'backend', 'database', 'mobile', 'devops', 'design', 'hardware', 'tool', 'other');
  CREATE TYPE "public"."enum_timeline_links_type" AS ENUM('website', 'github', 'article', 'video', 'other');
  CREATE TYPE "public"."enum_timeline_date_precision" AS ENUM('year', 'month', 'day');
  CREATE TYPE "public"."enum_timeline_type" AS ENUM('work', 'education', 'award', 'hackathon', 'competition', 'certification', 'project', 'activity', 'milestone', 'other');
  CREATE TYPE "public"."enum_profile_social_links_type" AS ENUM('github', 'instagram', 'linkedin', 'x', 'youtube', 'blog', 'email', 'other');
  CREATE TYPE "public"."enum_navigation_items_type" AS ENUM('page', 'anchor', 'external');
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_profile_image" boolean DEFAULT true,
  	"show_social_links" boolean DEFAULT true,
  	"show_banner" boolean DEFAULT false,
  	"align" "enum_pages_blocks_hero_align" DEFAULT 'left',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_project_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_project_list_source" DEFAULT 'all',
  	"layout" "enum_pages_blocks_project_list_layout" DEFAULT 'carousel',
  	"page_size" numeric,
  	"limit" numeric,
  	"show_stack" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_project_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_timeline_types" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_timeline_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group_by_year" boolean DEFAULT true,
  	"limit" numeric,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_timeline_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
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
  
  CREATE TABLE "pages_blocks_contact" (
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
  
  CREATE TABLE "pages_blocks_contact_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_locales" (
  	"heading" varchar,
  	"content" jsonb,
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
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"seo_og_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer,
  	"skills_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_profile_image" boolean DEFAULT true,
  	"show_social_links" boolean DEFAULT true,
  	"show_banner" boolean DEFAULT false,
  	"align" "enum__pages_v_blocks_hero_align" DEFAULT 'left',
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_project_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_project_list_source" DEFAULT 'all',
  	"layout" "enum__pages_v_blocks_project_list_layout" DEFAULT 'carousel',
  	"page_size" numeric,
  	"limit" numeric,
  	"show_stack" boolean DEFAULT true,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_project_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_timeline_types" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_timeline_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group_by_year" boolean DEFAULT true,
  	"limit" numeric,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_pages_v_blocks_contact" (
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
  
  CREATE TABLE "_pages_v_blocks_contact_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"is_visible" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_locales" (
  	"heading" varchar,
  	"content" jsonb,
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
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_seo_og_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer,
  	"skills_id" integer
  );
  
  CREATE TABLE "projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_projects_links_type" DEFAULT 'other',
  	"url" varchar
  );
  
  CREATE TABLE "projects_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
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
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"thumbnail_id" integer,
  	"date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"date_precision" "enum_projects_date_precision" DEFAULT 'year',
  	"status" "enum_projects_status",
  	"type" "enum_projects_type",
  	"is_featured" boolean DEFAULT false,
  	"order" numeric,
  	"is_visible" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_locales" (
  	"tagline" varchar,
  	"role" varchar,
  	"team" varchar,
  	"summary" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"skills_id" integer,
  	"media_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "_projects_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__projects_v_version_links_type" DEFAULT 'other',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_thumbnail_id" integer,
  	"version_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_date_precision" "enum__projects_v_version_date_precision" DEFAULT 'year',
  	"version_status" "enum__projects_v_version_status",
  	"version_type" "enum__projects_v_version_type",
  	"version_is_featured" boolean DEFAULT false,
  	"version_order" numeric,
  	"version_is_visible" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__projects_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_projects_v_locales" (
  	"version_tagline" varchar,
  	"version_role" varchar,
  	"version_team" varchar,
  	"version_summary" varchar,
  	"version_body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"skills_id" integer,
  	"media_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "skills" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"icon_id" integer,
  	"category" "enum_skills_category",
  	"is_primary" boolean DEFAULT false,
  	"show_in_skills" boolean DEFAULT true,
  	"url" varchar,
  	"order" numeric,
  	"is_visible" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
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
  
  CREATE TABLE "timeline" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"date_precision" "enum_timeline_date_precision" DEFAULT 'year',
  	"type" "enum_timeline_type",
  	"project_id" integer,
  	"is_highlighted" boolean DEFAULT false,
  	"order" numeric,
  	"is_visible" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "timeline_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"organization" varchar,
  	"result" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_full_url" varchar,
  	"sizes_full_width" numeric,
  	"sizes_full_height" numeric,
  	"sizes_full_mime_type" varchar,
  	"sizes_full_filesize" numeric,
  	"sizes_full_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"projects_id" integer,
  	"skills_id" integer,
  	"timeline_id" integer,
  	"certifications_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "profile_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_profile_social_links_type" DEFAULT 'other',
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "profile_social_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "profile" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"profile_image_id" integer,
  	"banner_image_id" integer,
  	"email" varchar,
  	"resume_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "profile_locales" (
  	"role" varchar,
  	"tagline" varchar,
  	"bio" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar,
  	"seo_og_image_id" integer,
  	"favicon_id" integer,
  	"show_last_updated" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"footer_text" varchar,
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
  
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_list" ADD CONSTRAINT "pages_blocks_project_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_list_locales" ADD CONSTRAINT "pages_blocks_project_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_project_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_types" ADD CONSTRAINT "pages_blocks_timeline_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_locales" ADD CONSTRAINT "pages_blocks_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_skill_list_categories" ADD CONSTRAINT "pages_blocks_skill_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_skill_list" ADD CONSTRAINT "pages_blocks_skill_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_skill_list_locales" ADD CONSTRAINT "pages_blocks_skill_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certification_list" ADD CONSTRAINT "pages_blocks_certification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certification_list_locales" ADD CONSTRAINT "pages_blocks_certification_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_certification_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact" ADD CONSTRAINT "pages_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_locales" ADD CONSTRAINT "pages_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_locales" ADD CONSTRAINT "pages_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_list" ADD CONSTRAINT "_pages_v_blocks_project_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_list_locales" ADD CONSTRAINT "_pages_v_blocks_project_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_project_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_types" ADD CONSTRAINT "_pages_v_blocks_timeline_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline" ADD CONSTRAINT "_pages_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_locales" ADD CONSTRAINT "_pages_v_blocks_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skill_list_categories" ADD CONSTRAINT "_pages_v_blocks_skill_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skill_list" ADD CONSTRAINT "_pages_v_blocks_skill_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skill_list_locales" ADD CONSTRAINT "_pages_v_blocks_skill_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_skill_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certification_list" ADD CONSTRAINT "_pages_v_blocks_certification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certification_list_locales" ADD CONSTRAINT "_pages_v_blocks_certification_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_certification_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact" ADD CONSTRAINT "_pages_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_locales" ADD CONSTRAINT "_pages_v_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_locales" ADD CONSTRAINT "_pages_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_og_image_id_media_id_fk" FOREIGN KEY ("version_seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_links" ADD CONSTRAINT "projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_links_locales" ADD CONSTRAINT "projects_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero" ADD CONSTRAINT "projects_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "projects" ADD CONSTRAINT "projects_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_links" ADD CONSTRAINT "_projects_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_links_locales" ADD CONSTRAINT "_projects_v_version_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero" ADD CONSTRAINT "_projects_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skills" ADD CONSTRAINT "skills_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "timeline_links" ADD CONSTRAINT "timeline_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "timeline_links_locales" ADD CONSTRAINT "timeline_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."timeline_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "timeline" ADD CONSTRAINT "timeline_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "timeline_locales" ADD CONSTRAINT "timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certifications_locales" ADD CONSTRAINT "certifications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_timeline_fk" FOREIGN KEY ("timeline_id") REFERENCES "public"."timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certifications_fk" FOREIGN KEY ("certifications_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_social_links" ADD CONSTRAINT "profile_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_social_links_locales" ADD CONSTRAINT "profile_social_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile_social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_profile_image_id_media_id_fk" FOREIGN KEY ("profile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_resume_id_media_id_fk" FOREIGN KEY ("resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "profile_locales" ADD CONSTRAINT "profile_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_favicon_id_media_id_fk" FOREIGN KEY ("favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_locales" ADD CONSTRAINT "navigation_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_project_list_order_idx" ON "pages_blocks_project_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_project_list_parent_id_idx" ON "pages_blocks_project_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_project_list_path_idx" ON "pages_blocks_project_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_project_list_locales_locale_parent_id_unique" ON "pages_blocks_project_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_project_list_locales_parent_id_idx" ON "pages_blocks_project_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_types_order_idx" ON "pages_blocks_timeline_types" USING btree ("order");
  CREATE INDEX "pages_blocks_timeline_types_parent_idx" ON "pages_blocks_timeline_types" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_timeline_locales_locale_parent_id_unique" ON "pages_blocks_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_timeline_locales_parent_id_idx" ON "pages_blocks_timeline_locales" USING btree ("_parent_id");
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
  CREATE INDEX "pages_blocks_contact_order_idx" ON "pages_blocks_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_parent_id_idx" ON "pages_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_path_idx" ON "pages_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_contact_locales_locale_parent_id_unique" ON "pages_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contact_locales_parent_id_idx" ON "pages_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_locales_locale_parent_id_unique" ON "pages_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_text_locales_parent_id_idx" ON "pages_blocks_rich_text_locales" USING btree ("_parent_id");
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
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_seo_seo_og_image_idx" ON "pages" USING btree ("seo_og_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_projects_id_idx" ON "pages_rels" USING btree ("projects_id");
  CREATE INDEX "pages_rels_skills_id_idx" ON "pages_rels" USING btree ("skills_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_project_list_order_idx" ON "_pages_v_blocks_project_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_project_list_parent_id_idx" ON "_pages_v_blocks_project_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_project_list_path_idx" ON "_pages_v_blocks_project_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_project_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_project_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_project_list_locales_parent_id_idx" ON "_pages_v_blocks_project_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_types_order_idx" ON "_pages_v_blocks_timeline_types" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_timeline_types_parent_idx" ON "_pages_v_blocks_timeline_types" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_order_idx" ON "_pages_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_parent_id_idx" ON "_pages_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_path_idx" ON "_pages_v_blocks_timeline" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_timeline_locales_locale_parent_id_unique" ON "_pages_v_blocks_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_locales_parent_id_idx" ON "_pages_v_blocks_timeline_locales" USING btree ("_parent_id");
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
  CREATE INDEX "_pages_v_blocks_contact_order_idx" ON "_pages_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_parent_id_idx" ON "_pages_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_path_idx" ON "_pages_v_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_locales_locale_parent_id_unique" ON "_pages_v_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_locales_parent_id_idx" ON "_pages_v_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_locales_parent_id_idx" ON "_pages_v_blocks_rich_text_locales" USING btree ("_parent_id");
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
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_seo_version_seo_og_image_idx" ON "_pages_v" USING btree ("version_seo_og_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_projects_id_idx" ON "_pages_v_rels" USING btree ("projects_id");
  CREATE INDEX "_pages_v_rels_skills_id_idx" ON "_pages_v_rels" USING btree ("skills_id");
  CREATE INDEX "projects_links_order_idx" ON "projects_links" USING btree ("_order");
  CREATE INDEX "projects_links_parent_id_idx" ON "projects_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_links_locales_locale_parent_id_unique" ON "projects_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_links_locales_parent_id_idx" ON "projects_links_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_order_idx" ON "projects_blocks_hero" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero_parent_id_idx" ON "projects_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_path_idx" ON "projects_blocks_hero" USING btree ("_path");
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
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_thumbnail_idx" ON "projects" USING btree ("thumbnail_id");
  CREATE INDEX "projects_date_idx" ON "projects" USING btree ("date");
  CREATE INDEX "projects_order_idx" ON "projects" USING btree ("order");
  CREATE INDEX "projects_is_visible_idx" ON "projects" USING btree ("is_visible");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE UNIQUE INDEX "projects_locales_locale_parent_id_unique" ON "projects_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_locales_parent_id_idx" ON "projects_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_skills_id_idx" ON "projects_rels" USING btree ("skills_id");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "projects_rels_projects_id_idx" ON "projects_rels" USING btree ("projects_id");
  CREATE INDEX "_projects_v_version_links_order_idx" ON "_projects_v_version_links" USING btree ("_order");
  CREATE INDEX "_projects_v_version_links_parent_id_idx" ON "_projects_v_version_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_links_locales_locale_parent_id_unique" ON "_projects_v_version_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_version_links_locales_parent_id_idx" ON "_projects_v_version_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_order_idx" ON "_projects_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero_parent_id_idx" ON "_projects_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_path_idx" ON "_projects_v_blocks_hero" USING btree ("_path");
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
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_thumbnail_idx" ON "_projects_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_projects_v_version_version_date_idx" ON "_projects_v" USING btree ("version_date");
  CREATE INDEX "_projects_v_version_version_order_idx" ON "_projects_v" USING btree ("version_order");
  CREATE INDEX "_projects_v_version_version_is_visible_idx" ON "_projects_v" USING btree ("version_is_visible");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_snapshot_idx" ON "_projects_v" USING btree ("snapshot");
  CREATE INDEX "_projects_v_published_locale_idx" ON "_projects_v" USING btree ("published_locale");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_locales_parent_id_idx" ON "_projects_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_skills_id_idx" ON "_projects_v_rels" USING btree ("skills_id");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_rels_projects_id_idx" ON "_projects_v_rels" USING btree ("projects_id");
  CREATE UNIQUE INDEX "skills_slug_idx" ON "skills" USING btree ("slug");
  CREATE INDEX "skills_icon_idx" ON "skills" USING btree ("icon_id");
  CREATE INDEX "skills_order_idx" ON "skills" USING btree ("order");
  CREATE INDEX "skills_is_visible_idx" ON "skills" USING btree ("is_visible");
  CREATE INDEX "skills_updated_at_idx" ON "skills" USING btree ("updated_at");
  CREATE INDEX "skills_created_at_idx" ON "skills" USING btree ("created_at");
  CREATE INDEX "timeline_links_order_idx" ON "timeline_links" USING btree ("_order");
  CREATE INDEX "timeline_links_parent_id_idx" ON "timeline_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "timeline_links_locales_locale_parent_id_unique" ON "timeline_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "timeline_links_locales_parent_id_idx" ON "timeline_links_locales" USING btree ("_parent_id");
  CREATE INDEX "timeline_date_idx" ON "timeline" USING btree ("date");
  CREATE INDEX "timeline_project_idx" ON "timeline" USING btree ("project_id");
  CREATE INDEX "timeline_order_idx" ON "timeline" USING btree ("order");
  CREATE INDEX "timeline_is_visible_idx" ON "timeline" USING btree ("is_visible");
  CREATE INDEX "timeline_updated_at_idx" ON "timeline" USING btree ("updated_at");
  CREATE INDEX "timeline_created_at_idx" ON "timeline" USING btree ("created_at");
  CREATE UNIQUE INDEX "timeline_locales_locale_parent_id_unique" ON "timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "timeline_locales_parent_id_idx" ON "timeline_locales" USING btree ("_parent_id");
  CREATE INDEX "certifications_order_idx" ON "certifications" USING btree ("order");
  CREATE INDEX "certifications_is_visible_idx" ON "certifications" USING btree ("is_visible");
  CREATE INDEX "certifications_updated_at_idx" ON "certifications" USING btree ("updated_at");
  CREATE INDEX "certifications_created_at_idx" ON "certifications" USING btree ("created_at");
  CREATE UNIQUE INDEX "certifications_locales_locale_parent_id_unique" ON "certifications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "certifications_locales_parent_id_idx" ON "certifications_locales" USING btree ("_parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_full_sizes_full_filename_idx" ON "media" USING btree ("sizes_full_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_skills_id_idx" ON "payload_locked_documents_rels" USING btree ("skills_id");
  CREATE INDEX "payload_locked_documents_rels_timeline_id_idx" ON "payload_locked_documents_rels" USING btree ("timeline_id");
  CREATE INDEX "payload_locked_documents_rels_certifications_id_idx" ON "payload_locked_documents_rels" USING btree ("certifications_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "profile_social_links_order_idx" ON "profile_social_links" USING btree ("_order");
  CREATE INDEX "profile_social_links_parent_id_idx" ON "profile_social_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "profile_social_links_locales_locale_parent_id_unique" ON "profile_social_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "profile_social_links_locales_parent_id_idx" ON "profile_social_links_locales" USING btree ("_parent_id");
  CREATE INDEX "profile_profile_image_idx" ON "profile" USING btree ("profile_image_id");
  CREATE INDEX "profile_banner_image_idx" ON "profile" USING btree ("banner_image_id");
  CREATE INDEX "profile_resume_idx" ON "profile" USING btree ("resume_id");
  CREATE UNIQUE INDEX "profile_locales_locale_parent_id_unique" ON "profile_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "profile_locales_parent_id_idx" ON "profile_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_seo_seo_og_image_idx" ON "site_settings" USING btree ("seo_og_image_id");
  CREATE INDEX "site_settings_favicon_idx" ON "site_settings" USING btree ("favicon_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_page_idx" ON "navigation_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "navigation_items_locales_locale_parent_id_unique" ON "navigation_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_items_locales_parent_id_idx" ON "navigation_items_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_project_list" CASCADE;
  DROP TABLE "pages_blocks_project_list_locales" CASCADE;
  DROP TABLE "pages_blocks_timeline_types" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_timeline_locales" CASCADE;
  DROP TABLE "pages_blocks_skill_list_categories" CASCADE;
  DROP TABLE "pages_blocks_skill_list" CASCADE;
  DROP TABLE "pages_blocks_skill_list_locales" CASCADE;
  DROP TABLE "pages_blocks_certification_list" CASCADE;
  DROP TABLE "pages_blocks_certification_list_locales" CASCADE;
  DROP TABLE "pages_blocks_contact" CASCADE;
  DROP TABLE "pages_blocks_contact_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_rich_text_locales" CASCADE;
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
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_project_list" CASCADE;
  DROP TABLE "_pages_v_blocks_project_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_types" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_skill_list_categories" CASCADE;
  DROP TABLE "_pages_v_blocks_skill_list" CASCADE;
  DROP TABLE "_pages_v_blocks_skill_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_certification_list" CASCADE;
  DROP TABLE "_pages_v_blocks_certification_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contact" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_locales" CASCADE;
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
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "projects_links" CASCADE;
  DROP TABLE "projects_links_locales" CASCADE;
  DROP TABLE "projects_blocks_hero" CASCADE;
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
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_locales" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_version_links" CASCADE;
  DROP TABLE "_projects_v_version_links_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_hero" CASCADE;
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
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_locales" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "skills" CASCADE;
  DROP TABLE "timeline_links" CASCADE;
  DROP TABLE "timeline_links_locales" CASCADE;
  DROP TABLE "timeline" CASCADE;
  DROP TABLE "timeline_locales" CASCADE;
  DROP TABLE "certifications" CASCADE;
  DROP TABLE "certifications_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "profile_social_links" CASCADE;
  DROP TABLE "profile_social_links_locales" CASCADE;
  DROP TABLE "profile" CASCADE;
  DROP TABLE "profile_locales" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation_items_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_hero_align";
  DROP TYPE "public"."enum_pages_blocks_project_list_source";
  DROP TYPE "public"."enum_pages_blocks_project_list_layout";
  DROP TYPE "public"."enum_pages_blocks_timeline_types";
  DROP TYPE "public"."enum_pages_blocks_skill_list_categories";
  DROP TYPE "public"."enum_pages_blocks_skill_list_source";
  DROP TYPE "public"."enum_pages_blocks_certification_list_display";
  DROP TYPE "public"."enum_pages_blocks_media_size";
  DROP TYPE "public"."enum_pages_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum_pages_blocks_card_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_link_list_links_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_align";
  DROP TYPE "public"."enum__pages_v_blocks_project_list_source";
  DROP TYPE "public"."enum__pages_v_blocks_project_list_layout";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_types";
  DROP TYPE "public"."enum__pages_v_blocks_skill_list_categories";
  DROP TYPE "public"."enum__pages_v_blocks_skill_list_source";
  DROP TYPE "public"."enum__pages_v_blocks_certification_list_display";
  DROP TYPE "public"."enum__pages_v_blocks_media_size";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_link_list_links_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_projects_links_type";
  DROP TYPE "public"."enum_projects_blocks_hero_align";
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
  DROP TYPE "public"."enum_projects_date_precision";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum_projects_type";
  DROP TYPE "public"."enum__projects_v_version_links_type";
  DROP TYPE "public"."enum__projects_v_blocks_hero_align";
  DROP TYPE "public"."enum__projects_v_blocks_project_list_source";
  DROP TYPE "public"."enum__projects_v_blocks_project_list_layout";
  DROP TYPE "public"."enum__projects_v_blocks_timeline_types";
  DROP TYPE "public"."enum__projects_v_blocks_skill_list_categories";
  DROP TYPE "public"."enum__projects_v_blocks_skill_list_source";
  DROP TYPE "public"."enum__projects_v_blocks_certification_list_display";
  DROP TYPE "public"."enum__projects_v_blocks_media_size";
  DROP TYPE "public"."enum__projects_v_blocks_card_grid_cards_links_type";
  DROP TYPE "public"."enum__projects_v_blocks_card_grid_columns";
  DROP TYPE "public"."enum__projects_v_blocks_link_list_links_type";
  DROP TYPE "public"."enum__projects_v_version_date_precision";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum__projects_v_version_type";
  DROP TYPE "public"."enum__projects_v_published_locale";
  DROP TYPE "public"."enum_skills_category";
  DROP TYPE "public"."enum_timeline_links_type";
  DROP TYPE "public"."enum_timeline_date_precision";
  DROP TYPE "public"."enum_timeline_type";
  DROP TYPE "public"."enum_profile_social_links_type";
  DROP TYPE "public"."enum_navigation_items_type";`)
}
