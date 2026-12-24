// One row per designation and documented interval. Source indexes are zero-based.
// [first year, last year, unit, service, detail, marker, source]
window.usOrders.stateRoster = {
  note: "These volunteer and militia records identify the state or territory that raised each command. Joint Maryland and District of Columbia units appear under Maryland. Select a card for its service dates and source.",
  // Local copies of the period flags let canvas export PNGs even from file://.
  flags: {"27": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgd2lkdGg9IjEyMzUiCiAgIGhlaWdodD0iNjUwIgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmcxMyIKICAgc29kaXBvZGk6ZG9jbmFtZT0iRmxhZ19vZl90aGVfVW5pdGVkX1N0YXRlc18oMTg0NeKAkzE4NDYpLnN2ZyIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS40LjIgKGY0MzI3ZjQsIDIwMjUtMDUtMTMpIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaWQ9Im5hbWVkdmlldzEzIgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzAwMDAwMCIKICAgICBib3JkZXJvcGFjaXR5PSIwLjI1IgogICAgIGlua3NjYXBlOnNob3dwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZWNoZWNrZXJib2FyZD0iMCIKICAgICBpbmtzY2FwZTpkZXNrY29sb3I9IiNkMWQxZDEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlua3NjYXBlOnpvb209IjAuNTM1MjIyNjciCiAgICAgaW5rc2NhcGU6Y3g9IjYxNy41IgogICAgIGlua3NjYXBlOmN5PSIzMjQuMTY0MTUiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwOTQiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii0xMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTExIgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnMTMiIC8+CiAgPGRlZnMKICAgICBpZD0iZGVmczExIj4KICAgIDxnCiAgICAgICBpZD0iYiI+CiAgICAgIDxnCiAgICAgICAgIGlkPSJjIj4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iNDkiCiAgICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgICAgaWQ9InVzZTEiIC8+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9IjExNSIKICAgICAgICAgICB5PSI0My43NSIKICAgICAgICAgICBpZD0idXNlMiIgLz4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iMTgxIgogICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgIGlkPSJ1c2UzIiAvPgogICAgICAgIDx1c2UKICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICB4PSIyNDciCiAgICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgICAgaWQ9InVzZTQiIC8+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9IjMxMyIKICAgICAgICAgICB5PSI0My43NSIKICAgICAgICAgICBpZD0idXNlNSIgLz4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iMzc5IgogICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgIGlkPSJ1c2U2IiAvPgogICAgICA8L2c+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgIHg9IjQ0NSIKICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgIGlkPSJ1c2U3IiAvPgogICAgPC9nPgogICAgPGcKICAgICAgIGlkPSJkIj4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYiIKICAgICAgICAgaWQ9InVzZTgiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2MiCiAgICAgICAgIHg9IjMzIgogICAgICAgICB5PSI4Ny41IgogICAgICAgICBpZD0idXNlOSIgLz4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYiIKICAgICAgICAgeT0iMTc1IgogICAgICAgICBpZD0idXNlMTAiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2IiCiAgICAgICAgIHk9IjI2Mi41IgogICAgICAgICBpZD0idXNlMTEiIC8+CiAgICA8L2c+CiAgICA8cGF0aAogICAgICAgaWQ9ImEiCiAgICAgICB0cmFuc2Zvcm09InNjYWxlKDIwKSIKICAgICAgIGZpbGw9IiNmZmYiCiAgICAgICBkPSJNMC0xIC41ODguODA5LS45NTItLjMwOUguOTUyTC0uNTg4LjgwOXoiIC8+CiAgPC9kZWZzPgogIDxwYXRoCiAgICAgZmlsbD0iI2JmMGEzMCIKICAgICBkPSJNMCAwaDEyMzV2NjUwSDB6IgogICAgIGlkPSJwYXRoMTEiIC8+CiAgPHBhdGgKICAgICBzdHJva2U9IiNGRkYiCiAgICAgc3Ryb2tlLXdpZHRoPSI1MCIKICAgICBkPSJNMCA3NWgxMjM1TTAgMTc1aDEyMzVNMCAyNzVoMTIzNU0wIDM3NWgxMjM1TTAgNDc1aDEyMzVNMCA1NzVoMTIzNSIKICAgICBpZD0icGF0aDEyIiAvPgogIDxwYXRoCiAgICAgZmlsbD0iIzAwMjg2OCIKICAgICBkPSJNMCAwaDQ5NHYzNTBIMHoiCiAgICAgaWQ9InBhdGgxMyIKICAgICBzdHlsZT0iZmlsbDojMDAyMDViO2ZpbGwtb3BhY2l0eToxIiAvPgogIDx1c2UKICAgICB4bGluazpocmVmPSIjZCIKICAgICBpZD0idXNlMTMiIC8+Cjwvc3ZnPgo=", "29": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgd2lkdGg9IjEyMzUiCiAgIGhlaWdodD0iNjUwIgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmcxNCIKICAgc29kaXBvZGk6ZG9jbmFtZT0iRmxhZ19vZl90aGVfVW5pdGVkX1N0YXRlc18oMTg0N+KAkzE4NDgpLnN2ZyIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS40LjIgKGY0MzI3ZjQsIDIwMjUtMDUtMTMpIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaWQ9Im5hbWVkdmlldzE0IgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzAwMDAwMCIKICAgICBib3JkZXJvcGFjaXR5PSIwLjI1IgogICAgIGlua3NjYXBlOnNob3dwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZWNoZWNrZXJib2FyZD0iMCIKICAgICBpbmtzY2FwZTpkZXNrY29sb3I9IiNkMWQxZDEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlua3NjYXBlOnpvb209IjAuNTM1MjIyNjciCiAgICAgaW5rc2NhcGU6Y3g9IjYxNy41IgogICAgIGlua3NjYXBlOmN5PSIzMjQuMTY0MTUiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwOTQiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii0xMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTExIgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnMTQiIC8+CiAgPGRlZnMKICAgICBpZD0iZGVmczEyIj4KICAgIDxnCiAgICAgICBpZD0iYiI+CiAgICAgIDxnCiAgICAgICAgIGlkPSJjIj4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iNDQiCiAgICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgICAgaWQ9InVzZTEiIC8+CiAgICAgICAgPGcKICAgICAgICAgICBpZD0iZCI+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjEwMiIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTIiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjE2MCIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTMiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjIxOCIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTQiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjI3NiIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTUiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjMzNCIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTYiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjM5MiIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTciIC8+CiAgICAgICAgPC9nPgogICAgICA8L2c+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgIHg9IjQ1MCIKICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgIGlkPSJ1c2U4IiAvPgogICAgPC9nPgogICAgPGcKICAgICAgIGlkPSJlIj4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYiIKICAgICAgICAgaWQ9InVzZTkiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2MiCiAgICAgICAgIHg9IjI5IgogICAgICAgICB5PSI4Ny41IgogICAgICAgICBpZD0idXNlMTAiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2QiCiAgICAgICAgIHk9IjE3NSIKICAgICAgICAgaWQ9InVzZTExIiAvPgogICAgICA8dXNlCiAgICAgICAgIHhsaW5rOmhyZWY9IiNiIgogICAgICAgICB5PSIyNjIuNSIKICAgICAgICAgaWQ9InVzZTEyIiAvPgogICAgPC9nPgogICAgPHBhdGgKICAgICAgIGlkPSJhIgogICAgICAgdHJhbnNmb3JtPSJzY2FsZSgyMCkiCiAgICAgICBmaWxsPSIjZmZmIgogICAgICAgZD0iTTAtMSAuNTg4LjgwOS0uOTUyLS4zMDlILjk1MkwtLjU4OC44MDl6IiAvPgogIDwvZGVmcz4KICA8cGF0aAogICAgIGZpbGw9IiNiZjBhMzAiCiAgICAgZD0iTTAgMGgxMjM1djY1MEgweiIKICAgICBpZD0icGF0aDEyIiAvPgogIDxwYXRoCiAgICAgc3Ryb2tlPSIjRkZGIgogICAgIHN0cm9rZS13aWR0aD0iNTAiCiAgICAgZD0iTTAgNzVoMTIzNU0wIDE3NWgxMjM1TTAgMjc1aDEyMzVNMCAzNzVoMTIzNU0wIDQ3NWgxMjM1TTAgNTc1aDEyMzUiCiAgICAgaWQ9InBhdGgxMyIgLz4KICA8cGF0aAogICAgIGZpbGw9IiMwMDI4NjgiCiAgICAgZD0iTTAgMGg0OTR2MzUwSDB6IgogICAgIGlkPSJwYXRoMTQiCiAgICAgc3R5bGU9ImZpbGw6IzAwMjA1YjtmaWxsLW9wYWNpdHk6MSIgLz4KICA8dXNlCiAgICAgeGxpbms6aHJlZj0iI2UiCiAgICAgaWQ9InVzZTE0IiAvPgo8L3N2Zz4K"},
  sources: [
    ["War Department, Executive Document 62, Table C (1848), pp. 34–35", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=34"],
    ["War Department, Executive Document 62, Table C (1848), pp. 50–51", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=50"],
    ["War Department, Executive Document 62, Table C (1848), pp. 42–43", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=42"],
    ["War Department, Executive Document 62, Table C (1848), pp. 46–47", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=46"],
    ["War Department, Executive Document 62, Table C (1848), pp. 38–39", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=38"],
    ["War Department, Executive Document 62, Table C (1848), pp. 30–31", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=30"]
  ],
  states: {
    AL: { name: "Alabama", units: [
      [1846, 1847, "Coffee’s Alabama Volunteer Regiment", "Volunteers", "Mustered at Mobile in June 1846 and discharged at New Orleans in May 1847.", "inf-reg", 0],
      [1846, 1846, "Raiford’s Alabama Volunteer Battalion", "Volunteers", "Lt. Col. P. H. Raiford’s battalion served from May to August 1846.", "inf-bn", 0],
      [1847, 1848, "Siebels’s Alabama Volunteer Battalion", "Volunteers", "Maj. J. J. Siebels’s infantry battalion mustered at Mobile in December 1847.", "inf-bn", 0],
      [1846, 1846, "Withers’s Alabama Volunteer Regiment", "Volunteers", "The regiment mustered in and out at Mobile in May and June 1846.", "inf-reg-1", 0]
    ] },
    AR: { name: "Arkansas", units: [
      [1846, 1847, "1st Arkansas Mounted Volunteers", "Volunteers", "Col. Archibald Yell’s regiment mustered at Washington, Arkansas, in July 1846 and left service in June 1847.", "cav-reg-1", 1],
      [1846, 1847, "Gray’s Arkansas Volunteer Battalion", "Volunteers", "Mounted and infantry companies entered service at Fort Smith in July 1846. Their terms ended separately in February and April 1847.", "mixed-bn", 1]
    ] },
    FL: { name: "Florida", units: [
      [1848, 1848, "Fisher’s Florida Volunteer Company", "Volunteers", "Capt. W. Fisher’s infantry company mustered at Fort Brooke in January 1848.", "inf-co", 1],
      [1847, 1848, "Johnson’s Florida Volunteer Company", "Volunteers", "Capt. A. J. Johnson’s infantry company served from January 1847 to January 1848 at Fort Brooke.", "inf-co", 1],
      [1847, 1848, "Kelly’s Florida Volunteer Company", "Volunteers", "Capt. W. W. Kelly’s infantry company mustered at Pensacola in April 1847.", "inf-co", 1],
      [1847, 1848, "Livingston’s Florida Volunteer Company", "Volunteers", "Capt. R. G. Livingston’s infantry company mustered at Tallahassee in August 1847.", "inf-co", 1]
    ] },
    GA: { name: "Georgia", units: [
      [1846, 1847, "1st Georgia Volunteer Infantry", "Volunteers", "Col. H. R. Jackson’s regiment mustered at Columbus in June 1846 and left service at New Orleans in May 1847.", "inf-reg-1", 0],
      [1847, 1848, "Calhoun’s Georgia Mounted Volunteer Battalion", "Volunteers", "Lt. Col. J. H. Calhoun’s mounted companies mustered at Columbus in May 1847.", "cav-bn", 0],
      [1847, 1848, "Seymour’s Georgia Volunteer Battalion", "Volunteers", "The infantry companies mustered at Columbus between June and November 1847.", "inf-bn", 0]
    ] },
    IL: { name: "Illinois", units: [
      [1846, 1847, "1st Illinois Volunteer Infantry", "Volunteers", "Col. J. J. Hardin’s regiment entered service in June 1846 and mustered out on 17 June 1847.", "inf-reg-1", 2],
      [1846, 1847, "2nd Illinois Volunteer Infantry", "Volunteers", "Col. W. H. Bissell’s regiment entered service in June 1846 and mustered out on 18 June 1847.", "inf-reg-2", 2],
      [1846, 1847, "3rd Illinois Volunteer Infantry", "Volunteers", "Col. Ferris Foreman’s regiment entered service in July 1846 and mustered out on 25 May 1847.", "inf-reg-3", 2],
      [1846, 1847, "4th Illinois Volunteer Infantry", "Volunteers", "Col. E. D. Baker’s regiment entered service in July 1846 and mustered out on 28 May 1847.", "inf-reg-4", 2],
      [1847, 1848, "5th Illinois Volunteer Infantry", "Volunteers", "Col. E. W. B. Newby’s regiment mustered at Alton in June 1847.", "inf-reg-5", 2],
      [1847, 1848, "6th Illinois Volunteer Infantry", "Volunteers", "Col. J. Collins’s regiment mustered at Alton in August 1847.", "inf-reg-6", 2],
      [1847, 1848, "Dunlap’s Illinois Mounted Volunteer Battalion", "Volunteers", "The mounted battalion mustered at Alton in May 1847.", "cav-bn", 2]
    ] },
    IN: { name: "Indiana", units: [
      [1846, 1847, "1st Indiana Volunteer Infantry", "Volunteers", "Col. James P. Drake’s regiment mustered at New Albany in June 1846 and left service on 16 June 1847.", "inf-reg-1", 2],
      [1846, 1847, "2nd Indiana Volunteer Infantry", "Volunteers", "Col. Joseph Lane’s regiment mustered at New Albany in June 1846 and left service on 21 June 1847.", "inf-reg-2", 2],
      [1846, 1847, "3rd Indiana Volunteer Infantry", "Volunteers", "Col. James H. Lane’s regiment mustered at New Albany in June 1846 and left service on 24 June 1847.", "inf-reg-3", 2],
      [1847, 1848, "4th Indiana Volunteer Infantry", "Volunteers", "Col. W. A. Gorman’s regiment entered service in June 1847.", "inf-reg-4", 2],
      [1847, 1848, "5th Indiana Volunteer Infantry", "Volunteers", "Col. James H. Lane’s regiment mustered at Madison in October 1847.", "inf-reg-5", 2]
    ] },
    IA: { name: "Iowa", units: [
      [1847, 1848, "Morgan’s Iowa Mounted Volunteer Company", "Volunteers", "Capt. J. M. Morgan’s mounted company mustered at Fort Atkinson in July 1847.", "cav-co", 3],
      [1846, 1847, "Morgan’s Iowa Volunteer Infantry Company", "Volunteers", "Capt. J. M. Morgan’s infantry company mustered at Fort Atkinson in July 1846 and left service there in July 1847.", "inf-co", 3],
      [1846, 1846, "Parker’s Iowa Mounted Volunteer Company", "Volunteers", "This territorial company served at Fort Atkinson from September to November 1846.", "cav-co", 3]
    ] },
    KY: { name: "Kentucky", units: [
      [1846, 1847, "1st Kentucky Mounted Volunteers", "Volunteers", "Col. Humphrey Marshall’s regiment mustered at Louisville in June 1846 and left service in June 1847.", "cav-reg-1", 4],
      [1846, 1847, "1st Kentucky Volunteer Infantry", "Volunteers", "Col. Stephen Ormsby’s regiment mustered at New Orleans in May 1846 and left service in May 1847.", "inf-reg-1", 4],
      [1846, 1847, "2nd Kentucky Volunteer Infantry", "Volunteers", "Col. W. R. McKee’s regiment mustered at Louisville in June 1846 and left service in June 1847.", "inf-reg-2", 4],
      [1847, 1848, "3rd Kentucky Volunteer Infantry", "Volunteers", "Col. M. V. Thompson’s regiment mustered at Louisville on 3 October 1847.", "inf-reg-3", 4],
      [1847, 1848, "4th Kentucky Volunteer Infantry", "Volunteers", "Col. J. S. Williams’s regiment mustered at Louisville on 4 October 1847.", "inf-reg-4", 4]
    ] },
    LA: { name: "Louisiana", units: [
      [1846, 1846, "1st Louisiana Volunteer Infantry", "Volunteers", "Col. J. B. Walton’s regiment mustered at New Orleans on 9 May and left service on 9 August 1846.", "inf-reg-1", 4],
      [1846, 1846, "2nd Louisiana Volunteer Infantry", "Volunteers", "Col. S. F. Marks’s regiment mustered at New Orleans on 12 May and left service on 21 August 1846.", "inf-reg-2", 4],
      [1846, 1846, "3rd Louisiana Volunteer Infantry", "Volunteers", "Col. J. H. Dakin’s regiment mustered at New Orleans on 15 May and left service on 19 August 1846.", "inf-reg-3", 4],
      [1846, 1846, "4th Louisiana Volunteer Infantry", "Volunteers", "Col. H. Davis’s regiment mustered at New Orleans on 17 May and left service on 27 August 1846.", "inf-reg-4", 4],
      [1846, 1846, "5th Louisiana Volunteer Infantry", "Volunteers", "Col. B. Peyton’s regiment mustered at New Orleans on 22 May and left service on 19 August 1846.", "inf-reg-5", 4],
      [1846, 1846, "6th Louisiana Volunteer Infantry", "Volunteers", "Col. E. Featherston’s regiment mustered at New Orleans on 3 June and left service on 25 August 1846.", "inf-reg-6", 4],
      [1846, 1848, "De Russy’s Louisiana Volunteer Regiment", "Volunteers", "Mustered at New Orleans in December 1846 for the duration of the war.", "inf-reg", 4],
      [1847, 1848, "Fiesca’s Louisiana Volunteer Battalion", "Volunteers", "The battalion mustered at New Orleans in June 1847.", "inf-bn", 4],
      [1846, 1846, "Gally’s Louisiana Volunteer Artillery Battalion", "Volunteers", "Three artillery companies served at the second call from May to July 1846.", "art-bn", 4]
    ] },
    MD: { name: "Maryland", units: [
      [1847, 1848, "Hughes’s Maryland and District of Columbia Volunteers", "Volunteers", "Col. George W. Hughes commanded seven infantry companies mustered in June 1847.", "inf-reg", 5],
      [1846, 1847, "Watson’s Maryland and District of Columbia Volunteer Battalion", "Volunteers", "Six companies entered service in May 1846 and mustered out at Tampico in May 1847.", "inf-bn", 5]
    ] },
    MA: { name: "Massachusetts", units: [
      [1847, 1848, "1st Massachusetts Volunteer Infantry", "Volunteers", "Col. Caleb Cushing’s ten companies mustered in February 1847.", "inf-reg-1", 5]
    ] },
    MI: { name: "Michigan", units: [
      [1847, 1848, "Stockton’s Michigan Volunteer Regiment", "Volunteers", "Col. T. B. W. Stockton’s infantry regiment mustered at Detroit in December 1847.", "inf-reg", 2]
    ] },
    MS: { name: "Mississippi", units: [
      [1846, 1847, "1st Mississippi Rifles", "Volunteers", "Col. Jefferson Davis’s regiment mustered at Vicksburg in June 1846 and left service in June 1847.", "light-reg-1", 0],
      [1847, 1848, "2nd Mississippi Volunteer Infantry", "Volunteers", "Col. Reuben Davis commanded the second regiment raised at Vicksburg for the duration of the war.", "inf-reg-2", 0]
    ] },
    MO: { name: "Missouri", units: [
      [1846, 1847, "1st Missouri Mounted Volunteers", "Volunteers", "Col. A. W. Doniphan’s regiment entered service at Fort Leavenworth in June 1846 and left service at New Orleans in June 1847.", "cav-reg-1", 3],
      [1846, 1847, "2nd Missouri Mounted Volunteers", "Volunteers", "Col. Sterling Price’s regiment mustered at Fort Leavenworth in August 1846 and left service in October 1847.", "cav-reg-2", 3],
      [1846, 1846, "Easton’s Missouri Volunteer Regiment", "Volunteers", "Col. A. R. Easton’s infantry regiment served from May to August 1846 at St. Louis.", "inf-reg", 3],
      [1847, 1848, "Powell’s Missouri Mounted Volunteer Battalion", "Volunteers", "Lt. Col. L. E. Powell’s battalion mustered at Fort Leavenworth in August 1847.", "cav-bn", 3],
      [1847, 1848, "Ralls’s Missouri Mounted Volunteer Regiment", "Volunteers", "Col. J. Ralls’s regiment mustered at Fort Leavenworth in July 1847.", "cav-reg", 3],
      [1846, 1847, "Willock’s Missouri Mounted Volunteer Battalion", "Volunteers", "Mustered at Fort Leavenworth in August 1846 and discharged there in October 1847.", "cav-bn", 3]
    ] },
    NJ: { name: "New Jersey", units: [
      [1847, 1848, "Woodruff’s New Jersey Volunteer Battalion", "Volunteers", "Four companies mustered at Governors Island in September 1847.", "inf-bn", 5]
    ] },
    NY: { name: "New York", units: [
      [1846, 1848, "Burnett’s New York Volunteer Regiment", "Volunteers", "Mustered in December 1846. The 1848 War Department return numbers this regiment 2nd.", "inf-reg-2", 5],
      [1846, 1848, "Stevenson’s New York Volunteer Regiment", "Volunteers", "Mustered for California in August 1846. The 1848 War Department return numbers this regiment 1st.", "inf-reg-1", 5]
    ] },
    NC: { name: "North Carolina", units: [
      [1847, 1848, "1st North Carolina Volunteer Infantry", "Volunteers", "Col. R. T. Paine’s ten companies mustered at Wilmington in February 1847.", "inf-reg-1", 0]
    ] },
    OH: { name: "Ohio", units: [
      [1846, 1847, "1st Ohio Volunteer Infantry", "Volunteers", "Col. A. M. Mitchell’s regiment mustered at Cincinnati in June 1846 and left service on 12 June 1847.", "inf-reg-1", 4],
      [1846, 1847, "2nd Ohio Volunteer Infantry", "Volunteers", "Col. S. R. Curtis’s regiment mustered at Cincinnati in June 1846 and left service on 24 June 1847.", "inf-reg-2", 4],
      [1846, 1847, "3rd Ohio Volunteer Infantry", "Volunteers", "Col. G. W. Morgan’s regiment mustered at Cincinnati in June 1846 and left service on 22 June 1847.", "inf-reg-3", 4],
      [1847, 1848, "4th Ohio Volunteer Infantry", "Volunteers", "Col. C. H. Brough’s regiment mustered at Cincinnati in June 1847.", "inf-reg-4", 2],
      [1847, 1848, "5th Ohio Volunteer Infantry", "Volunteers", "Col. W. Irwin’s regiment mustered at Cincinnati in September 1847.", "inf-reg-5", 2]
    ] },
    PA: { name: "Pennsylvania", units: [
      [1846, 1848, "1st Pennsylvania Volunteer Infantry", "Volunteers", "Col. F. M. Wynkoop’s ten companies mustered in December 1846.", "inf-reg-1", 5],
      [1847, 1848, "2nd Pennsylvania Volunteer Infantry", "Volunteers", "Col. W. B. Roberts’s ten companies mustered in January 1847.", "inf-reg-2", 5]
    ] },
    SC: { name: "South Carolina", units: [
      [1846, 1848, "1st South Carolina Volunteers (Palmetto Regiment)", "Volunteers", "Col. P. M. Butler’s regiment mustered at Charleston in December 1846.", "inf-reg-1", 0]
    ] },
    TN: { name: "Tennessee", units: [
      [1846, 1847, "1st Tennessee Mounted Volunteers", "Volunteers", "Col. J. E. Thomas’s regiment mustered at Memphis in June 1846 and left service in May 1847.", "cav-reg-1", 4],
      [1846, 1847, "1st Tennessee Volunteer Infantry", "Volunteers", "Col. W. B. Campbell’s regiment mustered at Nashville in June 1846 and left service in May 1847.", "inf-reg-1", 4],
      [1846, 1847, "2nd Tennessee Volunteer Infantry", "Volunteers", "Col. W. T. Haskell’s regiment mustered at Memphis in June 1846 and left service in May 1847.", "inf-reg-2", 4],
      [1847, 1848, "3rd Tennessee Volunteer Infantry", "Volunteers", "Col. B. F. Cheatham’s regiment mustered at Nashville in October 1847.", "inf-reg-3", 4],
      [1847, 1848, "4th Tennessee Volunteer Infantry", "Volunteers", "Col. R. Waterhouse’s regiment mustered at Nashville in November 1847.", "inf-reg-4", 4],
      [1847, 1848, "5th Tennessee Volunteer Infantry", "Volunteers", "Col. G. R. McClelland’s regiment mustered at Knoxville in December 1847.", "inf-reg-5", 4]
    ] },
    TX: { name: "Texas", units: [
      [1847, 1848, "Bell’s Texas Mounted Volunteer Battalion", "Volunteers", "Lt. Col. Bell’s mounted command entered service in June 1847 for a twelve-month term.", "cav-bn", 1],
      [1846, 1846, "Cooper’s Texas Mounted Volunteer Battalion", "Volunteers", "The battalion mustered at San Antonio in July 1846 and left service in September.", "cav-bn", 1],
      [1847, 1848, "Hays’s Texas Mounted Regiment of 1847", "Volunteers", "The War Department lists a new twelve-month command under Col. J. C. Hays from July 1847.", "cav-reg", 1],
      [1846, 1846, "Hays’s Texas Mounted Volunteers", "Volunteers", "Col. J. C. Hays’s regiment entered service in June 1846 and mustered out in October 1846.", "cav-reg", 1],
      [1846, 1846, "Johnston’s Texas Volunteer Infantry", "Volunteers", "The regiment mustered at Point Isabel in July 1846 and left service at Camargo in August.", "inf-reg", 1],
      [1846, 1846, "Wood’s Texas Mounted Volunteers", "Volunteers", "Col. G. T. Wood’s regiment entered service in July 1846 and mustered out in October 1846.", "cav-reg", 1]
    ] },
    VA: { name: "Virginia", units: [
      [1847, 1848, "1st Virginia Volunteer Infantry", "Volunteers", "Col. J. F. Hamtramck’s regiment mustered at Richmond in January 1847.", "inf-reg-1", 0]
    ] },
    WI: { name: "Wisconsin Territory", units: [
      [1846, 1848, "Knowlton’s Wisconsin Volunteer Company", "Volunteers", "The territorial infantry company mustered at Fort Crawford in July 1846 and entered a second term in July 1847.", "inf-co", 3]
    ] },
  }
};
