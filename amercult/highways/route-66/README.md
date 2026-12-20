# Route 66 explorer

The main page is `../route-66.html`. Its map links to 121 static pages in `landmarks/`: 100 attractions and heritage sites, 19 lost landmarks, and two former locations of relocated attractions. The existing American Culture styles and Route 66 article are retained.

## Editing

The research source of truth is `data/landmarks.json`. Edit a record's summary, location notes, dates, or source URLs there, then run this from the repository root:

```powershell
python scripts/build-route-66.py
```

This rebuilds the individual pages, GeoJSON, browser data, and landmark list within the marked explorer section of `route-66.html`. Text outside that section is preserved. Direct changes to generated landmark pages will be replaced by the next build. Keep `poi_id` and `detail_url` stable to preserve published links. If removing an entry, handle its old page/URL separately; the builder does not delete files.

The map interaction code is `assets/route-66-map.js`; styles are `assets/route-66-map.css`. Leaflet 1.9.4 is included locally under `assets/vendor/leaflet/`, with its BSD 2-Clause license. No package installation or build service is needed to host the result on GitHub Pages.

## Sources and map behavior

- Each landmark page links to its historical and location sources. Source research was checked on 2026-11-08. Inclusion as an attraction does not certify opening hours or public access.
- Former sites retain uncertainty notes. Lost and relocated records are separate; the former Gemini Giant marker is distinct from its current location. Unknown loss years remain unknown.
- `data/route-trace.js` contains the 232 segments from the previously supplied Route 66 GeoJSON. It includes alternatives and gaps and is not verified driving guidance. Original source rights are unchanged. Incorrect original folder labels were omitted from the display data.
- Base map: © OpenStreetMap contributors, https://www.openstreetmap.org/copyright . Tiles follow the provider configuration in `assets/map-config.js`. The browser uses normal caching and attribution. No tile prefetch or bulk download feature is included. Usage policy: https://operations.osmfoundation.org/policies/tiles/ . Configure another provider if site traffic exceeds the service's permitted use.
- All data and map scripts load locally. Internet access is needed for base map tiles and the site's existing Adobe font import. If JavaScript or tiles fail, static landmark links remain usable.
- `#landmark=R66H003` links directly to a marker. Landmark pages provide a return link that opens their marker. Filters operate on the full collection, independently of the current map view; use **Fit results** to frame matches.

Preview from the repository root using a local web server, for example `python -m http.server 8000`, then open `/amercult/highways/route-66.html`. Publishing uses the repository's normal GitHub Pages workflow; these files do not publish themselves.
