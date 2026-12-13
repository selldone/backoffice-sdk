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

import type {ApiAgencyClient} from "../ApiAgencyClient";
import type {AgencyClient} from "@selldone/core-js/models/agency/agency-client.model";

export default function list(
    this: ApiAgencyClient,
    agency_id: number,
    offset: number,
    limit: number,
    options?: api.agency.clients.get.IParams,

) {
    const params = { ...options,offset: offset, limit: limit}
    const url = window.API.GET_MY_AGENCY_CLIENTS(agency_id);
    return this.getNow<api.agency.clients.get.IResponse>(url, params);
}

//█████████████████████████████████████████████████████████████
//―――――――――――――――― 🦫 Types ――――――――――――――――
//█████████████████████████████████████████████████████████████

export namespace api.agency.clients.get{
    export type HealthFlag = "expired" | "expiring" | "unlinked" | "outstanding" | "healthy" | "other";
    export type Filter = HealthFlag | "all" | "attention" | "active" | "lifetime" | "direct";

    export interface IResponse {
        clients: Array<AgencyClient & {
            health_flags?: HealthFlag[];
            last_collected_at?: string | null;
        }>;
        total: number;
        counts?: Partial<Record<Filter, number>>;
        expiry_window_days?: number;
        health_fees_available?: boolean;
    }

    export interface IParams {
        health?: boolean | 1;
        filter?: Filter;
        search?: string | null;
        plan?: string | null;
        sortBy?: string | null;
        sortDesc?: boolean;
    }

}
