<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_DESCRIPTION, APP_NAME } from "$app/env/public";
    import { asset } from "$app/paths";
    import { page } from "$app/state";

    import Footer from "#lib/components/Footer.svelte";
    import Header from "#lib/components/Header.svelte";

    import "#lib/css/index.css";

    const { children, data } = $props();
</script>

<svelte:head>
    <title>{APP_NAME}</title>
    <meta name="description" content={APP_DESCRIPTION} />

    <link rel="canonical" href="{page.url.origin}{page.url.pathname}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={APP_NAME} />
    <meta property="og:title" content={APP_NAME} />
    <meta property="og:description" content={APP_DESCRIPTION} />
    <meta property="og:image" content={asset("favicon.ico")} />
    <meta property="og:url" content="{page.url.origin}{page.url.pathname}" />

    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Header authenticated={data.authenticated} role={data.role} />
{@render children()}
<Footer />
