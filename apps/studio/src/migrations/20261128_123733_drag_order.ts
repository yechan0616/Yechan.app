import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { generateNKeysBetween } from 'payload/shared'

type Row = { id: number }

const assignKeys = async (db: MigrateUpArgs['db'], table: 'projects' | 'timeline', rows: Row[]) => {
  const keys = generateNKeysBetween(null, null, rows.length)
  for (const [index, row] of rows.entries()) {
    await db.execute(
      sql`UPDATE ${sql.identifier(table)} SET "_order" = ${keys[index]} WHERE "id" = ${row.id}`,
    )
  }
}

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DROP INDEX IF EXISTS "projects_order_idx";
  DROP INDEX IF EXISTS "_projects_v_version_version_order_idx";
  DROP INDEX IF EXISTS "timeline_order_idx";
  ALTER TABLE "projects" ADD COLUMN "_order" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version__order" varchar;
  ALTER TABLE "timeline" ADD COLUMN "_order" varchar;
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  CREATE INDEX "_projects_v_version_version__order_idx" ON "_projects_v" USING btree ("version__order");
  CREATE INDEX "timeline__order_idx" ON "timeline" USING btree ("_order");`)

  const projects = await db.execute(
    sql`SELECT "id" FROM "projects" ORDER BY "order" ASC NULLS LAST, "id" ASC`,
  )
  await assignKeys(db, 'projects', projects.rows as Row[])

  const timeline = await db.execute(
    sql`SELECT "id" FROM "timeline" ORDER BY "date" DESC NULLS LAST, "order" ASC NULLS LAST, "id" ASC`,
  )
  await assignKeys(db, 'timeline', timeline.rows as Row[])

  await db.execute(sql`
  UPDATE "_projects_v" AS v SET "version__order" = p."_order" FROM "projects" AS p WHERE v."parent_id" = p."id";
  ALTER TABLE "projects" DROP COLUMN "order";
  ALTER TABLE "_projects_v" DROP COLUMN "version_order";
  ALTER TABLE "timeline" DROP COLUMN "order";`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "projects" ADD COLUMN "order" numeric;
  ALTER TABLE "_projects_v" ADD COLUMN "version_order" numeric;
  ALTER TABLE "timeline" ADD COLUMN "order" numeric;
  UPDATE "projects" AS t SET "order" = r.n FROM (SELECT "id", row_number() OVER (ORDER BY "_order" COLLATE "C", "id") AS n FROM "projects") AS r WHERE t."id" = r."id";
  UPDATE "timeline" AS t SET "order" = r.n FROM (SELECT "id", row_number() OVER (ORDER BY "_order" COLLATE "C", "id") AS n FROM "timeline") AS r WHERE t."id" = r."id";
  UPDATE "_projects_v" AS v SET "version_order" = p."order" FROM "projects" AS p WHERE v."parent_id" = p."id";
  DROP INDEX "projects__order_idx";
  DROP INDEX "_projects_v_version_version__order_idx";
  DROP INDEX "timeline__order_idx";
  CREATE INDEX "projects_order_idx" ON "projects" USING btree ("order");
  CREATE INDEX "_projects_v_version_version_order_idx" ON "_projects_v" USING btree ("version_order");
  CREATE INDEX "timeline_order_idx" ON "timeline" USING btree ("order");
  ALTER TABLE "projects" DROP COLUMN "_order";
  ALTER TABLE "_projects_v" DROP COLUMN "version__order";
  ALTER TABLE "timeline" DROP COLUMN "_order";`)
}
