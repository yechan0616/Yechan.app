import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_timeline" DROP COLUMN "page_size";
  ALTER TABLE "_pages_v_blocks_timeline" DROP COLUMN "page_size";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_timeline" ADD COLUMN "page_size" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_timeline" ADD COLUMN "page_size" numeric DEFAULT 6;`)
}
