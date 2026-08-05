# Source ledger

| Field | Record |
| --- | --- |
| Jurisdiction | Chile (`CL`) — postal sectors only |
| Source | [GeoNames Postal Code data](https://download.geonames.org/export/zip/) |
| Source file | `CL.zip` / `CL.txt` |
| Source licence | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Data snapshot retrieved | 2026-08-05 |
| Source listing last modified | 2026-04-03 03:39 CET |
| Upstream `CL.txt` SHA-256 | `72d0fbc5230e415429134077d4b7e4b734b3741c3589bda673bd10731b692261` |
| Included file | `data/geonames-cl-postal-sector-2026-08-05.tsv` |
| SHA-256 | `b288737dd9ba70c89511bfc56a9fcd5dfed3b0e6b2c16ff454e2bfa54f42c2f6` |
| Attribution | GeoNames — <https://www.geonames.org/> |
| Source-derived modifications | Projection of documented source columns 1–7 (country, postal code, place name, admin1/code, admin2/code); retained field values are unchanged. Coordinates and accuracy are intentionally omitted. |

## Limits

GeoNames describes the export as a postal-code/place-name candidate dataset and notes
that some coordinates are inferred. It also states that the Chile file has only the
first digits of full postal codes. It is not an official CorreosChile validation service.
Its presence does not prove a street, house number, building, recipient, delivery route,
or complete postal code. This package therefore returns broad candidates only and always
requires manual review.

Do not combine this public dataset with Veygrit user addresses in a public repository.
For a newer snapshot, download a permitted GeoNames extract, preserve the required
attribution, record its retrieval metadata, and use `parseGeoNamesPostalRows`.
