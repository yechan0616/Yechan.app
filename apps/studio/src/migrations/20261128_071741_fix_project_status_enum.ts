import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_project_status" AS ENUM('in-progress', 'completed', 'maintained', 'archived');
  ALTER TABLE "projects" ALTER COLUMN "status" SET DATA TYPE "public"."enum_projects_project_status" USING "status"::text::"public"."enum_projects_project_status";
  ALTER TABLE "_projects_v" ALTER COLUMN "version_status" SET DATA TYPE "public"."enum_projects_project_status" USING "version_status"::text::"public"."enum_projects_project_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ALTER COLUMN "status" SET DATA TYPE "public"."enum_projects_status" USING "status"::text::"public"."enum_projects_status";
  ALTER TABLE "_projects_v" ALTER COLUMN "version_status" SET DATA TYPE "public"."enum__projects_v_version_status" USING "version_status"::text::"public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_projects_project_status";`)
}
