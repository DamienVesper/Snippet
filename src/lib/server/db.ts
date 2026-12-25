/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { DATABASE_URL } from "$app/env/private";
import { drizzle } from "drizzle-orm/bun-sql";

import { relations } from "#lib/server/db/relations.ts";

export const db = drizzle(DATABASE_URL, { relations });
