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

import {ApiBlogCategory} from "../ApiBlogCategory.ts";
import {BlogCategory} from "@selldone/core-js/models/shop/blog/blog-category.model";

export default function ApiShopBlogCategoriesListGet(
  this: ApiBlogCategory,
  shop_id: number,
  offset: number,
  limit: number,
  options?: api.shop.blog.categories.get.IParams,
) {
  const params = { ...options,offset: offset, limit: limit };

  const url = window.API.GET_SHOP_BLOG_CATEGORIES(shop_id);
  return this.getNow<api.shop.blog.categories.get.IResponse>(url, params);
}

//█████████████████████████████████████████████████████████████
//―――――――――――――――― 🦫 Types ――――――――――――――――
//█████████████████████████████████████████████████████████████

export namespace api.shop.blog.categories.get {
  export interface IResponse {
    categories: Partial<BlogCategory>[];
    total: number;
    /** With `stats: true`: reads and articles of each category; `id: null` = articles without one. */
    stats?: { id: number | null; name: string | null; reads: number; published: number; drafts: number; last_published_at: string | null }[];
  }

  export interface IParams {
    search?: string; // Optional: Search query
    sortBy?: string; // Optional: Sort by this field
    sortDesc?: boolean; // Optional: Whether to sort in descending order
    stats?: boolean; // Optional: Add the figures of each category
  }
}
