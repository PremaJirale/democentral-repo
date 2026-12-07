import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_demos_features_icon" AS ENUM('upload', 'folder', 'cloud', 'calendar', 'check', 'export', 'chat', 'db', 'users', 'shield', 'tag', 'lock', 'doc', 'coins', 'gavel', 'heart', 'truck', 'cart', 'clip', 'bank', 'search', 'sparkles', 'layers', 'bolt', 'mail', 'chart', 'signal', 'factory', 'leaf', 'satellite', 'ruler', 'plan', 'hardhat', 'camera', 'box', 'eye', 'wrench');
  CREATE TYPE "public"."enum_demos_hero_icon" AS ENUM('upload', 'folder', 'cloud', 'calendar', 'check', 'export', 'chat', 'db', 'users', 'shield', 'tag', 'lock', 'doc', 'coins', 'gavel', 'heart', 'truck', 'cart', 'clip', 'bank', 'search', 'sparkles', 'layers', 'bolt', 'mail', 'chart', 'signal', 'factory', 'leaf', 'satellite', 'ruler', 'plan', 'hardhat', 'camera', 'box', 'eye', 'wrench');
  CREATE TYPE "public"."enum_demos_content_status" AS ENUM('draft', 'approved-pending', 'approved');
  CREATE TYPE "public"."enum__demos_v_version_features_icon" AS ENUM('upload', 'folder', 'cloud', 'calendar', 'check', 'export', 'chat', 'db', 'users', 'shield', 'tag', 'lock', 'doc', 'coins', 'gavel', 'heart', 'truck', 'cart', 'clip', 'bank', 'search', 'sparkles', 'layers', 'bolt', 'mail', 'chart', 'signal', 'factory', 'leaf', 'satellite', 'ruler', 'plan', 'hardhat', 'camera', 'box', 'eye', 'wrench');
  CREATE TYPE "public"."enum__demos_v_version_hero_icon" AS ENUM('upload', 'folder', 'cloud', 'calendar', 'check', 'export', 'chat', 'db', 'users', 'shield', 'tag', 'lock', 'doc', 'coins', 'gavel', 'heart', 'truck', 'cart', 'clip', 'bank', 'search', 'sparkles', 'layers', 'bolt', 'mail', 'chart', 'signal', 'factory', 'leaf', 'satellite', 'ruler', 'plan', 'hardhat', 'camera', 'box', 'eye', 'wrench');
  CREATE TYPE "public"."enum__demos_v_version_content_status" AS ENUM('draft', 'approved-pending', 'approved');
  CREATE TABLE "demos_product_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "demos_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_agents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_demos_features_icon",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_business_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"metric" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_use_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "demos_tech_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar
  );
  
  CREATE TABLE "_demos_v_version_product_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_agents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__demos_v_version_features_icon",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_business_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"metric" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_use_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_demos_v_version_tech_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "demos" ADD COLUMN "hero_icon" "enum_demos_hero_icon" DEFAULT 'doc';
  ALTER TABLE "demos" ADD COLUMN "overview" varchar;
  ALTER TABLE "demos" ADD COLUMN "product_badge" varchar;
  ALTER TABLE "demos" ADD COLUMN "product_title" varchar;
  ALTER TABLE "demos" ADD COLUMN "product_text" varchar;
  ALTER TABLE "demos" ADD COLUMN "agents_intro" varchar;
  ALTER TABLE "demos" ADD COLUMN "video_length" varchar DEFAULT 'Walkthrough video';
  ALTER TABLE "demos" ADD COLUMN "content_status" "enum_demos_content_status" DEFAULT 'draft';
  ALTER TABLE "_demos_v" ADD COLUMN "version_hero_icon" "enum__demos_v_version_hero_icon" DEFAULT 'doc';
  ALTER TABLE "_demos_v" ADD COLUMN "version_overview" varchar;
  ALTER TABLE "_demos_v" ADD COLUMN "version_product_badge" varchar;
  ALTER TABLE "_demos_v" ADD COLUMN "version_product_title" varchar;
  ALTER TABLE "_demos_v" ADD COLUMN "version_product_text" varchar;
  ALTER TABLE "_demos_v" ADD COLUMN "version_agents_intro" varchar;
  ALTER TABLE "_demos_v" ADD COLUMN "version_video_length" varchar DEFAULT 'Walkthrough video';
  ALTER TABLE "_demos_v" ADD COLUMN "version_content_status" "enum__demos_v_version_content_status" DEFAULT 'draft';
  ALTER TABLE "demos_product_stats" ADD CONSTRAINT "demos_product_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_problems" ADD CONSTRAINT "demos_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_solutions" ADD CONSTRAINT "demos_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_steps" ADD CONSTRAINT "demos_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_agents" ADD CONSTRAINT "demos_agents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_features" ADD CONSTRAINT "demos_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_business_value" ADD CONSTRAINT "demos_business_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_use_cases" ADD CONSTRAINT "demos_use_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "demos_tech_stack" ADD CONSTRAINT "demos_tech_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."demos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_product_stats" ADD CONSTRAINT "_demos_v_version_product_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_problems" ADD CONSTRAINT "_demos_v_version_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_solutions" ADD CONSTRAINT "_demos_v_version_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_steps" ADD CONSTRAINT "_demos_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_agents" ADD CONSTRAINT "_demos_v_version_agents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_features" ADD CONSTRAINT "_demos_v_version_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_business_value" ADD CONSTRAINT "_demos_v_version_business_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_use_cases" ADD CONSTRAINT "_demos_v_version_use_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_demos_v_version_tech_stack" ADD CONSTRAINT "_demos_v_version_tech_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_demos_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "demos_product_stats_order_idx" ON "demos_product_stats" USING btree ("_order");
  CREATE INDEX "demos_product_stats_parent_id_idx" ON "demos_product_stats" USING btree ("_parent_id");
  CREATE INDEX "demos_problems_order_idx" ON "demos_problems" USING btree ("_order");
  CREATE INDEX "demos_problems_parent_id_idx" ON "demos_problems" USING btree ("_parent_id");
  CREATE INDEX "demos_solutions_order_idx" ON "demos_solutions" USING btree ("_order");
  CREATE INDEX "demos_solutions_parent_id_idx" ON "demos_solutions" USING btree ("_parent_id");
  CREATE INDEX "demos_steps_order_idx" ON "demos_steps" USING btree ("_order");
  CREATE INDEX "demos_steps_parent_id_idx" ON "demos_steps" USING btree ("_parent_id");
  CREATE INDEX "demos_agents_order_idx" ON "demos_agents" USING btree ("_order");
  CREATE INDEX "demos_agents_parent_id_idx" ON "demos_agents" USING btree ("_parent_id");
  CREATE INDEX "demos_features_order_idx" ON "demos_features" USING btree ("_order");
  CREATE INDEX "demos_features_parent_id_idx" ON "demos_features" USING btree ("_parent_id");
  CREATE INDEX "demos_business_value_order_idx" ON "demos_business_value" USING btree ("_order");
  CREATE INDEX "demos_business_value_parent_id_idx" ON "demos_business_value" USING btree ("_parent_id");
  CREATE INDEX "demos_use_cases_order_idx" ON "demos_use_cases" USING btree ("_order");
  CREATE INDEX "demos_use_cases_parent_id_idx" ON "demos_use_cases" USING btree ("_parent_id");
  CREATE INDEX "demos_tech_stack_order_idx" ON "demos_tech_stack" USING btree ("_order");
  CREATE INDEX "demos_tech_stack_parent_id_idx" ON "demos_tech_stack" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_product_stats_order_idx" ON "_demos_v_version_product_stats" USING btree ("_order");
  CREATE INDEX "_demos_v_version_product_stats_parent_id_idx" ON "_demos_v_version_product_stats" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_problems_order_idx" ON "_demos_v_version_problems" USING btree ("_order");
  CREATE INDEX "_demos_v_version_problems_parent_id_idx" ON "_demos_v_version_problems" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_solutions_order_idx" ON "_demos_v_version_solutions" USING btree ("_order");
  CREATE INDEX "_demos_v_version_solutions_parent_id_idx" ON "_demos_v_version_solutions" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_steps_order_idx" ON "_demos_v_version_steps" USING btree ("_order");
  CREATE INDEX "_demos_v_version_steps_parent_id_idx" ON "_demos_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_agents_order_idx" ON "_demos_v_version_agents" USING btree ("_order");
  CREATE INDEX "_demos_v_version_agents_parent_id_idx" ON "_demos_v_version_agents" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_features_order_idx" ON "_demos_v_version_features" USING btree ("_order");
  CREATE INDEX "_demos_v_version_features_parent_id_idx" ON "_demos_v_version_features" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_business_value_order_idx" ON "_demos_v_version_business_value" USING btree ("_order");
  CREATE INDEX "_demos_v_version_business_value_parent_id_idx" ON "_demos_v_version_business_value" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_use_cases_order_idx" ON "_demos_v_version_use_cases" USING btree ("_order");
  CREATE INDEX "_demos_v_version_use_cases_parent_id_idx" ON "_demos_v_version_use_cases" USING btree ("_parent_id");
  CREATE INDEX "_demos_v_version_tech_stack_order_idx" ON "_demos_v_version_tech_stack" USING btree ("_order");
  CREATE INDEX "_demos_v_version_tech_stack_parent_id_idx" ON "_demos_v_version_tech_stack" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "demos_product_stats" CASCADE;
  DROP TABLE "demos_problems" CASCADE;
  DROP TABLE "demos_solutions" CASCADE;
  DROP TABLE "demos_steps" CASCADE;
  DROP TABLE "demos_agents" CASCADE;
  DROP TABLE "demos_features" CASCADE;
  DROP TABLE "demos_business_value" CASCADE;
  DROP TABLE "demos_use_cases" CASCADE;
  DROP TABLE "demos_tech_stack" CASCADE;
  DROP TABLE "_demos_v_version_product_stats" CASCADE;
  DROP TABLE "_demos_v_version_problems" CASCADE;
  DROP TABLE "_demos_v_version_solutions" CASCADE;
  DROP TABLE "_demos_v_version_steps" CASCADE;
  DROP TABLE "_demos_v_version_agents" CASCADE;
  DROP TABLE "_demos_v_version_features" CASCADE;
  DROP TABLE "_demos_v_version_business_value" CASCADE;
  DROP TABLE "_demos_v_version_use_cases" CASCADE;
  DROP TABLE "_demos_v_version_tech_stack" CASCADE;
  ALTER TABLE "demos" DROP COLUMN "hero_icon";
  ALTER TABLE "demos" DROP COLUMN "overview";
  ALTER TABLE "demos" DROP COLUMN "product_badge";
  ALTER TABLE "demos" DROP COLUMN "product_title";
  ALTER TABLE "demos" DROP COLUMN "product_text";
  ALTER TABLE "demos" DROP COLUMN "agents_intro";
  ALTER TABLE "demos" DROP COLUMN "video_length";
  ALTER TABLE "demos" DROP COLUMN "content_status";
  ALTER TABLE "_demos_v" DROP COLUMN "version_hero_icon";
  ALTER TABLE "_demos_v" DROP COLUMN "version_overview";
  ALTER TABLE "_demos_v" DROP COLUMN "version_product_badge";
  ALTER TABLE "_demos_v" DROP COLUMN "version_product_title";
  ALTER TABLE "_demos_v" DROP COLUMN "version_product_text";
  ALTER TABLE "_demos_v" DROP COLUMN "version_agents_intro";
  ALTER TABLE "_demos_v" DROP COLUMN "version_video_length";
  ALTER TABLE "_demos_v" DROP COLUMN "version_content_status";
  DROP TYPE "public"."enum_demos_features_icon";
  DROP TYPE "public"."enum_demos_hero_icon";
  DROP TYPE "public"."enum_demos_content_status";
  DROP TYPE "public"."enum__demos_v_version_features_icon";
  DROP TYPE "public"."enum__demos_v_version_hero_icon";
  DROP TYPE "public"."enum__demos_v_version_content_status";`)
}
