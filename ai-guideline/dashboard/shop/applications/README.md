# Shop Applications

## Purpose

Applications manages the shop's customer-facing app outputs: PWA and Metaverse. Selldone does not build native Android or iOS apps. This section is mostly configuration and asset validation.

## Routes

| Path segment | Current route name | Purpose |
|---|---|---|
| `application/pwa` | `BPageShopApplicationsPwa` | PWA metadata, icons, install steps, and the start screens of iPhone and iPad. |
| `application/metaverse` | `BPageShopApplicationsMetaverse` | Metaverse space, assets, and related settings. |

## Required context

- `shop` from the shop shell.
- `APPLICATIONS` permission.
- Shop icon, logo, theme, and app-specific asset requirements.

## Core operations

- Configure PWA metadata, icons, splash behavior, and install settings.
- Upload the start screens of iPhone and iPad.
- Configure Metaverse scene, assets, or widgets.

## API calls

- PWA, Metaverse, and asset-upload endpoints are listed in `_generated/api-url-builders.md` with full `https://api.selldone.com/...` URLs.
- See `_generated/api-usage-by-area.md` areas `shop/applications`, `application`, and `components/app`.
- Use `_generated/api-url-builders.md` to resolve exact app asset and app configuration endpoints.

## UI behavior

- Asset inputs need preview, file-type validation, and dimension validation.
- Publishing should be presented as a checklist so missing assets/configuration are visible.
- App pages should reuse shop branding but keep platform-specific requirements separate.
