/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { defineRelations } from "drizzle-orm";

import { Media } from "./models/Media.ts";
import { Session } from "./models/Session.ts";
import { User } from "./models/User.ts";

export const relations = defineRelations({ Media, Session, User }, r => ({
    Media: {
        user: r.one.User({
            from: r.Media.userId,
            to: r.User.id
        })
    },
    Session: {
        user: r.one.User({
            from: r.Session.userId,
            to: r.User.id
        })
    },
    User: {
        media: r.many.Media(),
        sessions: r.many.Session()
    }
}));
