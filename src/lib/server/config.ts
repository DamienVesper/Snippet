/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { ConfigManager } from "#lib/utils/ConfigManager.ts";

export default await new ConfigManager(
    process.env.NODE_ENV === "production"
        ? import.meta.url.endsWith("src/lib/server/config.ts")
            ? "../../../"
            : "../../../../"
        : "../../../"
).load();
