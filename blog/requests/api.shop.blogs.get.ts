/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

import {ApiBlog} from "../ApiBlog";
import {Article} from "@selldone/core-js";

export default function ApiShopBlogsListGet(
  this: ApiBlog,
  shop_id: number,
  offset: number,
  limit: number,
  options?: api.shop.blogs.get.IParams,
) {
  const params = { ...options, offset: offset, limit: limit };

  const url = window.API.GET_SHOP_BLOGS(shop_id);
  return this.getNow<api.shop.blogs.get.IResponse>(url, params);
}

//█████████████████████████████████████████████████████████████
//―――――――――――――――― 🦫 Types ――――――――――――――――
//█████████████████████████████████████████████████████████████

export namespace api.shop.blogs.get {
  export interface IResponse {
    articles: Partial<Article>[];
    total: number;
    overview?: IOverview; // With `overview: true`
  }

  /** Figures of the whole blog, whatever the list is filtered by. Reads are lifetime counters. */
  export interface IOverview {
    counts: Record<"all" | "published" | "scheduled" | "draft", number>;
    totals: Record<"views" | "claps" | "comments" | "new_comments", number>;
    issues: Record<"comments" | "overdue" | "category" | "cover" | "description", number>;
    months: { month: string; articles: number; comments: number }[];
    categories: {
      id: number | null; // null: articles without a category
      name: string | null;
      reads: number;
      published: number;
      drafts: number;
      last_published_at: string | null;
    }[];
    top: Partial<Article>[];
    latest: Partial<Article> | null;
    next: Partial<Article> | null;
    oldest_draft: Partial<Article> | null;
  }

  export interface IParams {
    search?: string; // Optional: Search query
    cluster_id?: number; // Optional: Cluster ID
    category_id?: number; // Optional: Filter by blog category
    sortBy?: string; // Optional: Sort by this field
    sortDesc?: boolean; // Optional: Whether to sort in descending order
    state?: string; // Optional: published, scheduled or draft
    issue?: string; // Optional: comments, overdue, category, cover or description
    private?: boolean; // Optional: Only private or only public articles
    overview?: boolean; // Optional: Add the figures of the whole blog
    blog_id?: number; // Optional: Only the article of this blog id
  }
}
