CREATE TABLE `account` (
	`id` text PRIMARY KEY NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`user_id` text NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer,
	`refresh_token_expires_at` integer,
	`scope` text,
	`password` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `account_user_id_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `account_provider_account_unique` ON `account` (`provider_id`,`account_id`);--> statement-breakpoint
CREATE TABLE `entradas_coleccion` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`juego_plataforma_id` text NOT NULL,
	`estado` text DEFAULT 'pendiente' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`juego_plataforma_id`) REFERENCES `juegos_plataformas`(`id`) ON UPDATE no action ON DELETE restrict,
	CONSTRAINT "coleccion_estado_check" CHECK("entradas_coleccion"."estado" IN ('pendiente', 'jugando', 'terminado', 'abandonado'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `coleccion_usuario_juego_plataforma_unique` ON `entradas_coleccion` (`user_id`,`juego_plataforma_id`);--> statement-breakpoint
CREATE INDEX `coleccion_juego_plataforma_idx` ON `entradas_coleccion` (`juego_plataforma_id`);--> statement-breakpoint
CREATE TABLE `juegos` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`titulo` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `juegos_slug_unique` ON `juegos` (`slug`);--> statement-breakpoint
CREATE TABLE `juegos_plataformas` (
	`id` text PRIMARY KEY NOT NULL,
	`juego_id` text NOT NULL,
	`plataforma_id` text NOT NULL,
	FOREIGN KEY (`juego_id`) REFERENCES `juegos`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`plataforma_id`) REFERENCES `plataformas`(`id`) ON UPDATE no action ON DELETE restrict
);
--> statement-breakpoint
CREATE UNIQUE INDEX `juegos_plataformas_juego_plataforma_unique` ON `juegos_plataformas` (`juego_id`,`plataforma_id`);--> statement-breakpoint
CREATE INDEX `juegos_plataformas_plataforma_idx` ON `juegos_plataformas` (`plataforma_id`);--> statement-breakpoint
CREATE TABLE `plataformas` (
	`id` text PRIMARY KEY NOT NULL,
	`codigo` text NOT NULL,
	`nombre` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `plataformas_codigo_unique` ON `plataformas` (`codigo`);--> statement-breakpoint
CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`token` text NOT NULL,
	`user_id` text NOT NULL,
	`expires_at` integer NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `session_token_unique` ON `session` (`token`);--> statement-breakpoint
CREATE INDEX `session_user_id_idx` ON `session` (`user_id`);--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_email_unique` ON `user` (`email`);--> statement-breakpoint
CREATE TABLE `verification` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `verification_identifier_idx` ON `verification` (`identifier`);