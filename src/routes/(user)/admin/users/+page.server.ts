/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { fail, type Actions } from "@sveltejs/kit";
import { asc, count, eq } from "drizzle-orm";

import { db } from "#lib/server/db.ts";
import { Media } from "#lib/server/db/models/Media.ts";
import { User } from "#lib/server/db/models/User.ts";
import { UserStatus } from "#lib/types/enums.ts";

import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
    const users = await db
        .select({
            avatar: User.avatar,
            discordId: User.discordId,
            role: User.role,
            status: User.status,
            username: User.username,
            createdAt: User.createdAt,
            lastLoginAt: User.lastLoginAt,
            uploads: count(Media.id)
        })
        .from(User)
        .leftJoin(Media, eq(User.id, Media.userId))
        .groupBy(User.id)
        .orderBy(asc(User.id));

    return { users };
};

export const actions: Actions = {
    delete: async ({ request }) => {
        const formData = await request.formData();

        const target = formData.get("target") as string | null;
        if (!target) return fail(400, { target, missing: true });

        // Currently, do nothing.
        return { success: true };
    },
    suspend: async ({ request }) => {
        const formData = await request.formData();

        const target = formData.get("target") as string | null;
        if (!target) return fail(400, { target, missing: true });

        await db.update(User).set({ status: UserStatus.Suspended }).where(eq(User.discordId, target));

        return { success: true };
    },
    verify: async ({ request }) => {
        const formData = await request.formData();

        const target = formData.get("target") as string | null;
        if (!target) return fail(400, { target, missing: true });

        await db.update(User).set({ status: UserStatus.Verified }).where(eq(User.discordId, target));

        return { success: true };
    }
};
