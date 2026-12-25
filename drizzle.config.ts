/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { defineConfig } from "drizzle-kit";

import { ConfigManager } from "#lib/utils/ConfigManager.ts";

const config = await new ConfigManager("../../../").load();

export default defineConfig({
    out: "./build/drizzle",
    schema: "./src/lib/server/db/**/*.ts",
    dialect: "postgresql",
    dbCredentials: {
        url: `postgresql://${config.database.user}:${config.database.password}@${config.database.host}:${config.database.port}/${config.database.database}`
    },
    verbose: true
});
