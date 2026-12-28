// One row per designation and documented interval. Source indexes are zero-based.
// [first year, last year, unit, service, detail, marker, source, companies, cumulative volunteers, optional strength at muster]
// Mixed company counts follow [infantry, mounted, artillery]. Table C counts include later recruits.
window.usOrders.stateRoster = {
  note: "These volunteer and militia records identify the state or territory that raised each command. Joint Maryland and District of Columbia units appear under Maryland. Company counts come from War Department muster rolls. Recruitment totals cover the full reporting period.",
  // Local copies of the period flags let canvas export PNGs even from file://.
  flags: {"28": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMTIzNSIgaGVpZ2h0PSI2NTAiIHZpZXdCb3g9IjAgMCAxMjM1IDY1MCI+CiAgPHRpdGxlPlVuaXRlZCBTdGF0ZXMsIDI4IHN0YXJzLCBKdWx5IDE4NDYgdG8gSnVseSAxODQ3PC90aXRsZT4KICA8ZGVmcz4KICAgIDxwYXRoIGlkPSJzdGFyIiBmaWxsPSIjZmZmIiB0cmFuc2Zvcm09InNjYWxlKDIwKSIgZD0iTTAtMSAuNTg4LjgwOS0uOTUyLS4zMDlILjk1MkwtLjU4OC44MDlaIi8+CiAgICA8ZyBpZD0icm93Ij4KICAgICAgPHVzZSB4bGluazpocmVmPSIjc3RhciIgeD0iMzciLz4KICAgICAgPHVzZSB4bGluazpocmVmPSIjc3RhciIgeD0iMTA3Ii8+CiAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3N0YXIiIHg9IjE3NyIvPgogICAgICA8dXNlIHhsaW5rOmhyZWY9IiNzdGFyIiB4PSIyNDciLz4KICAgICAgPHVzZSB4bGluazpocmVmPSIjc3RhciIgeD0iMzE3Ii8+CiAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3N0YXIiIHg9IjM4NyIvPgogICAgICA8dXNlIHhsaW5rOmhyZWY9IiNzdGFyIiB4PSI0NTciLz4KICAgIDwvZz4KICA8L2RlZnM+CiAgPHBhdGggZmlsbD0iI2JmMGEzMCIgZD0iTTAgMGgxMjM1djY1MEgweiIvPgogIDxwYXRoIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1MCIgZD0iTTAgNzVoMTIzNU0wIDE3NWgxMjM1TTAgMjc1aDEyMzVNMCAzNzVoMTIzNU0wIDQ3NWgxMjM1TTAgNTc1aDEyMzUiLz4KICA8cGF0aCBmaWxsPSIjMDAyMDViIiBkPSJNMCAwaDQ5NHYzNTBIMHoiLz4KICA8dXNlIHhsaW5rOmhyZWY9IiNyb3ciIHk9IjQzLjc1Ii8+CiAgPHVzZSB4bGluazpocmVmPSIjcm93IiB5PSIxMzEuMjUiLz4KICA8dXNlIHhsaW5rOmhyZWY9IiNyb3ciIHk9IjIxOC43NSIvPgogIDx1c2UgeGxpbms6aHJlZj0iI3JvdyIgeT0iMzA2LjI1Ii8+Cjwvc3ZnPgo=", "27": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgd2lkdGg9IjEyMzUiCiAgIGhlaWdodD0iNjUwIgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmcxMyIKICAgc29kaXBvZGk6ZG9jbmFtZT0iRmxhZ19vZl90aGVfVW5pdGVkX1N0YXRlc18oMTg0NeKAkzE4NDYpLnN2ZyIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS40LjIgKGY0MzI3ZjQsIDIwMjUtMDUtMTMpIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaWQ9Im5hbWVkdmlldzEzIgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzAwMDAwMCIKICAgICBib3JkZXJvcGFjaXR5PSIwLjI1IgogICAgIGlua3NjYXBlOnNob3dwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZWNoZWNrZXJib2FyZD0iMCIKICAgICBpbmtzY2FwZTpkZXNrY29sb3I9IiNkMWQxZDEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlua3NjYXBlOnpvb209IjAuNTM1MjIyNjciCiAgICAgaW5rc2NhcGU6Y3g9IjYxNy41IgogICAgIGlua3NjYXBlOmN5PSIzMjQuMTY0MTUiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwOTQiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii0xMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTExIgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnMTMiIC8+CiAgPGRlZnMKICAgICBpZD0iZGVmczExIj4KICAgIDxnCiAgICAgICBpZD0iYiI+CiAgICAgIDxnCiAgICAgICAgIGlkPSJjIj4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iNDkiCiAgICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgICAgaWQ9InVzZTEiIC8+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9IjExNSIKICAgICAgICAgICB5PSI0My43NSIKICAgICAgICAgICBpZD0idXNlMiIgLz4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iMTgxIgogICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgIGlkPSJ1c2UzIiAvPgogICAgICAgIDx1c2UKICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICB4PSIyNDciCiAgICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgICAgaWQ9InVzZTQiIC8+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9IjMxMyIKICAgICAgICAgICB5PSI0My43NSIKICAgICAgICAgICBpZD0idXNlNSIgLz4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iMzc5IgogICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgIGlkPSJ1c2U2IiAvPgogICAgICA8L2c+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgIHg9IjQ0NSIKICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgIGlkPSJ1c2U3IiAvPgogICAgPC9nPgogICAgPGcKICAgICAgIGlkPSJkIj4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYiIKICAgICAgICAgaWQ9InVzZTgiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2MiCiAgICAgICAgIHg9IjMzIgogICAgICAgICB5PSI4Ny41IgogICAgICAgICBpZD0idXNlOSIgLz4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYiIKICAgICAgICAgeT0iMTc1IgogICAgICAgICBpZD0idXNlMTAiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2IiCiAgICAgICAgIHk9IjI2Mi41IgogICAgICAgICBpZD0idXNlMTEiIC8+CiAgICA8L2c+CiAgICA8cGF0aAogICAgICAgaWQ9ImEiCiAgICAgICB0cmFuc2Zvcm09InNjYWxlKDIwKSIKICAgICAgIGZpbGw9IiNmZmYiCiAgICAgICBkPSJNMC0xIC41ODguODA5LS45NTItLjMwOUguOTUyTC0uNTg4LjgwOXoiIC8+CiAgPC9kZWZzPgogIDxwYXRoCiAgICAgZmlsbD0iI2JmMGEzMCIKICAgICBkPSJNMCAwaDEyMzV2NjUwSDB6IgogICAgIGlkPSJwYXRoMTEiIC8+CiAgPHBhdGgKICAgICBzdHJva2U9IiNGRkYiCiAgICAgc3Ryb2tlLXdpZHRoPSI1MCIKICAgICBkPSJNMCA3NWgxMjM1TTAgMTc1aDEyMzVNMCAyNzVoMTIzNU0wIDM3NWgxMjM1TTAgNDc1aDEyMzVNMCA1NzVoMTIzNSIKICAgICBpZD0icGF0aDEyIiAvPgogIDxwYXRoCiAgICAgZmlsbD0iIzAwMjg2OCIKICAgICBkPSJNMCAwaDQ5NHYzNTBIMHoiCiAgICAgaWQ9InBhdGgxMyIKICAgICBzdHlsZT0iZmlsbDojMDAyMDViO2ZpbGwtb3BhY2l0eToxIiAvPgogIDx1c2UKICAgICB4bGluazpocmVmPSIjZCIKICAgICBpZD0idXNlMTMiIC8+Cjwvc3ZnPgo=", "29": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgd2lkdGg9IjEyMzUiCiAgIGhlaWdodD0iNjUwIgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmcxNCIKICAgc29kaXBvZGk6ZG9jbmFtZT0iRmxhZ19vZl90aGVfVW5pdGVkX1N0YXRlc18oMTg0N+KAkzE4NDgpLnN2ZyIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS40LjIgKGY0MzI3ZjQsIDIwMjUtMDUtMTMpIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaWQ9Im5hbWVkdmlldzE0IgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzAwMDAwMCIKICAgICBib3JkZXJvcGFjaXR5PSIwLjI1IgogICAgIGlua3NjYXBlOnNob3dwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZWNoZWNrZXJib2FyZD0iMCIKICAgICBpbmtzY2FwZTpkZXNrY29sb3I9IiNkMWQxZDEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlua3NjYXBlOnpvb209IjAuNTM1MjIyNjciCiAgICAgaW5rc2NhcGU6Y3g9IjYxNy41IgogICAgIGlua3NjYXBlOmN5PSIzMjQuMTY0MTUiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwOTQiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii0xMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTExIgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnMTQiIC8+CiAgPGRlZnMKICAgICBpZD0iZGVmczEyIj4KICAgIDxnCiAgICAgICBpZD0iYiI+CiAgICAgIDxnCiAgICAgICAgIGlkPSJjIj4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iNDQiCiAgICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgICAgaWQ9InVzZTEiIC8+CiAgICAgICAgPGcKICAgICAgICAgICBpZD0iZCI+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjEwMiIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTIiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjE2MCIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTMiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjIxOCIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTQiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjI3NiIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTUiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjMzNCIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTYiIC8+CiAgICAgICAgICA8dXNlCiAgICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICAgIHg9IjM5MiIKICAgICAgICAgICAgIHk9IjQzLjc1IgogICAgICAgICAgICAgaWQ9InVzZTciIC8+CiAgICAgICAgPC9nPgogICAgICA8L2c+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgIHg9IjQ1MCIKICAgICAgICAgeT0iNDMuNzUiCiAgICAgICAgIGlkPSJ1c2U4IiAvPgogICAgPC9nPgogICAgPGcKICAgICAgIGlkPSJlIj4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYiIKICAgICAgICAgaWQ9InVzZTkiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2MiCiAgICAgICAgIHg9IjI5IgogICAgICAgICB5PSI4Ny41IgogICAgICAgICBpZD0idXNlMTAiIC8+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2QiCiAgICAgICAgIHk9IjE3NSIKICAgICAgICAgaWQ9InVzZTExIiAvPgogICAgICA8dXNlCiAgICAgICAgIHhsaW5rOmhyZWY9IiNiIgogICAgICAgICB5PSIyNjIuNSIKICAgICAgICAgaWQ9InVzZTEyIiAvPgogICAgPC9nPgogICAgPHBhdGgKICAgICAgIGlkPSJhIgogICAgICAgdHJhbnNmb3JtPSJzY2FsZSgyMCkiCiAgICAgICBmaWxsPSIjZmZmIgogICAgICAgZD0iTTAtMSAuNTg4LjgwOS0uOTUyLS4zMDlILjk1MkwtLjU4OC44MDl6IiAvPgogIDwvZGVmcz4KICA8cGF0aAogICAgIGZpbGw9IiNiZjBhMzAiCiAgICAgZD0iTTAgMGgxMjM1djY1MEgweiIKICAgICBpZD0icGF0aDEyIiAvPgogIDxwYXRoCiAgICAgc3Ryb2tlPSIjRkZGIgogICAgIHN0cm9rZS13aWR0aD0iNTAiCiAgICAgZD0iTTAgNzVoMTIzNU0wIDE3NWgxMjM1TTAgMjc1aDEyMzVNMCAzNzVoMTIzNU0wIDQ3NWgxMjM1TTAgNTc1aDEyMzUiCiAgICAgaWQ9InBhdGgxMyIgLz4KICA8cGF0aAogICAgIGZpbGw9IiMwMDI4NjgiCiAgICAgZD0iTTAgMGg0OTR2MzUwSDB6IgogICAgIGlkPSJwYXRoMTQiCiAgICAgc3R5bGU9ImZpbGw6IzAwMjA1YjtmaWxsLW9wYWNpdHk6MSIgLz4KICA8dXNlCiAgICAgeGxpbms6aHJlZj0iI2UiCiAgICAgaWQ9InVzZTE0IiAvPgo8L3N2Zz4K"},
  sources: [
    ["War Department, Executive Document 62, Table C (1848), pp. 34–35", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=34"],
    ["War Department, Executive Document 62, Table C (1848), pp. 50–51", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=50"],
    ["War Department, Executive Document 62, Table C (1848), pp. 42–43", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=42"],
    ["War Department, Executive Document 62, Table C (1848), pp. 46–47", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=46"],
    ["War Department, Executive Document 62, Table C (1848), pp. 38–39", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=38"],
    ["War Department, Executive Document 62, Table C (1848), pp. 30–31", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=30"],
    ["War Department, Executive Document 62, Table C (1848), pp. 52–53", "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=52"]
  ],
  states: {
    US: { name: "U.S. Army", units: [
      [1847, 1848, "Davis’s Company of Mormon Volunteers", "Volunteers", "Capt. D. C. Davis raised a new company at Los Angeles in July 1847.", "inf-co", 6, 1, 82, 82],
      [1846, 1847, "Mormon Battalion", "Volunteers", "Lt. Col. James Allen’s five companies mustered at Council Bluffs in July 1846.", "inf-bn", 6, 5, 503],
      [1847, 1848, "Boyd’s Remustered Mounted Volunteers", "Volunteers", "Capt. J. Boyd’s company mustered at Tampico in June 1847.", "cav-co", 6, 1, 105],
      [1847, 1848, "Meares’s Remustered Mounted Volunteers", "Volunteers", "Capt. G. Meares’s company mustered at Buena Vista in May 1847.", "cav-co", 6, 1, 109],
      [1847, 1848, "Wheat’s Remustered Mounted Volunteers", "Volunteers", "Capt. C. R. Wheat’s company mustered at Jalapa in May 1847.", "cav-co", 6, 1, 129]
    ] },
    AL: { name: "Alabama", units: [
      [1846, 1847, "Coffee’s Alabama Volunteer Regiment", "Volunteers", "Mustered at Mobile in June 1846 and discharged at New Orleans in May 1847.", "inf-reg", 0, 10, 945],
      [1847, 1848, "McGee’s Alabama Mounted Volunteers", "Volunteers", "Capt. J. McGee’s company entered service in June 1847.", "cav-co", 0, 1, 93],
      [1846, 1846, "Pratt’s Alabama Volunteer Battalion", "Volunteers", "Capt. W. H. Pratt mustered three companies at New Orleans in May.", "inf-bn", 0, 3, 278],
      [1846, 1846, "Raiford’s Alabama Volunteer Battalion", "Volunteers", "Lt. Col. P. H. Raiford’s battalion served from May to August 1846.", "inf-bn", 0, 4, 295],
      [1847, 1848, "Siebels’s Alabama Volunteer Battalion", "Volunteers", "Maj. J. J. Siebels’s infantry battalion mustered at Mobile in December 1847.", "inf-bn", 0, 5, 469],
      [1846, 1846, "Withers’s Alabama Volunteer Regiment", "Volunteers", "The regiment mustered in and out at Mobile in May and June 1846.", "inf-reg-1", 0, 12, 931]
    ] },
    AR: { name: "Arkansas", units: [
      [1846, 1847, "1st Arkansas Mounted Volunteers", "Volunteers", "Col. Archibald Yell’s regiment mustered at Washington, Arkansas, in July 1846 and left service in June 1847.", "cav-reg-1", 1, 10, 800],
      [1847, 1848, "Eugart’s Arkansas Mounted Volunteers", "Volunteers", "The mounted company mustered at Fort Smith in June 1847.", "cav-co", 1, 1, 100],
      [1846, 1847, "Gray’s Arkansas Volunteer Battalion", "Volunteers", "Mounted and infantry companies entered service at Fort Smith in July 1846. Their terms ended separately in February and April 1847.", "mixed-bn", 1, [3,2,0], 423]
    ] },
    CA: { name: "California", units: [
      [1846, 1847, "California Battalion", "Volunteers", "Maj. J. C. Frémont’s command included nine mounted companies and an artillery company.", "cav-bn", 6, [0,9,1], 511],
      [1846, 1847, "Maddox’s California Volunteers", "Volunteers", "Capt. W. A. T. Maddox’s company mustered at Monterey, California, in October 1846.", "inf-co", 6, 1, 47, 17]
    ] },
    FL: { name: "Florida", units: [
      [1848, 1848, "Fisher’s Florida Volunteer Company", "Volunteers", "Capt. W. Fisher’s infantry company mustered at Fort Brooke in January 1848.", "inf-co", 1, 1, 68, 42],
      [1847, 1848, "Johnson’s Florida Volunteer Company", "Volunteers", "Capt. A. J. Johnson’s infantry company served from January 1847 to January 1848 at Fort Brooke.", "inf-co", 1, 1, 94, 90],
      [1847, 1848, "Kelly’s Florida Volunteer Company", "Volunteers", "Capt. W. W. Kelly’s infantry company mustered at Pensacola in April 1847.", "inf-co", 1, 1, 80, 78],
      [1847, 1848, "Livingston’s Florida Volunteer Company", "Volunteers", "Capt. R. G. Livingston’s infantry company mustered at Tallahassee in August 1847.", "inf-co", 1, 1, 81, 79]
    ] },
    GA: { name: "Georgia", units: [
      [1846, 1847, "1st Georgia Volunteer Infantry", "Volunteers", "Col. H. R. Jackson’s regiment mustered at Columbus in June 1846 and left service at New Orleans in May 1847.", "inf-reg-1", 0, 10, 924],
      [1847, 1848, "Calhoun’s Georgia Mounted Volunteer Battalion", "Volunteers", "Lt. Col. J. H. Calhoun’s mounted companies mustered at Columbus in May 1847.", "cav-bn", 0, 7, 657],
      [1847, 1848, "Seymour’s Georgia Volunteer Battalion", "Volunteers", "The infantry companies mustered at Columbus between June and November 1847.", "inf-bn", 0, 5, 466]
    ] },
    IA: { name: "Iowa", units: [
      [1847, 1848, "Morgan’s Iowa Mounted Volunteer Company", "Volunteers", "Capt. J. M. Morgan’s mounted company mustered at Fort Atkinson in July 1847.", "cav-co", 3, 1, 78],
      [1846, 1847, "Morgan’s Iowa Volunteer Infantry Company", "Volunteers", "Capt. J. M. Morgan’s infantry company mustered at Fort Atkinson in July 1846 and left service there in July 1847.", "inf-co", 3, 1, 73, 73],
      [1846, 1846, "Parker’s Iowa Mounted Volunteer Company", "Volunteers", "This territorial company served at Fort Atkinson from September to November 1846.", "cav-co", 3, 1, 78]
    ] },
    IL: { name: "Illinois", units: [
      [1846, 1847, "1st Illinois Volunteer Infantry", "Volunteers", "Col. J. J. Hardin’s regiment entered service in June 1846 and mustered out on 17 June 1847.", "inf-reg-1", 2, 10, 927],
      [1846, 1847, "2nd Illinois Volunteer Infantry", "Volunteers", "Col. W. H. Bissell’s regiment entered service in June 1846 and mustered out on 18 June 1847.", "inf-reg-2", 2, 10, 902],
      [1846, 1847, "3rd Illinois Volunteer Infantry", "Volunteers", "Col. Ferris Foreman’s regiment entered service in July 1846 and mustered out on 25 May 1847.", "inf-reg-3", 2, 10, 910],
      [1846, 1847, "4th Illinois Volunteer Infantry", "Volunteers", "Col. E. D. Baker’s regiment entered service in July 1846 and mustered out on 28 May 1847.", "inf-reg-4", 2, 10, 819],
      [1847, 1848, "5th Illinois Volunteer Infantry", "Volunteers", "Col. E. W. B. Newby’s regiment mustered at Alton in June 1847.", "inf-reg-5", 2, 10, 1021],
      [1847, 1848, "6th Illinois Volunteer Infantry", "Volunteers", "Col. J. Collins’s regiment mustered at Alton in August 1847.", "inf-reg-6", 2, 10, 969],
      [1847, 1848, "Dunlap’s Illinois Mounted Volunteer Battalion", "Volunteers", "The mounted battalion mustered at Alton in May 1847.", "cav-bn", 2, 4, 425]
    ] },
    IN: { name: "Indiana", units: [
      [1846, 1847, "1st Indiana Volunteer Infantry", "Volunteers", "Col. James P. Drake’s regiment mustered at New Albany in June 1846 and left service on 16 June 1847.", "inf-reg-1", 2, 10, 856],
      [1846, 1847, "2nd Indiana Volunteer Infantry", "Volunteers", "Col. Joseph Lane’s regiment mustered at New Albany in June 1846 and left service on 21 June 1847.", "inf-reg-2", 2, 10, 853],
      [1846, 1847, "3rd Indiana Volunteer Infantry", "Volunteers", "Col. James H. Lane’s regiment mustered at New Albany in June 1846 and left service on 24 June 1847.", "inf-reg-3", 2, 10, 869],
      [1847, 1848, "4th Indiana Volunteer Infantry", "Volunteers", "Col. W. A. Gorman’s regiment entered service in June 1847.", "inf-reg-4", 2, 10, 919],
      [1847, 1848, "5th Indiana Volunteer Infantry", "Volunteers", "Col. James H. Lane’s regiment mustered at Madison in October 1847.", "inf-reg-5", 2, 10, 973]
    ] },
    KY: { name: "Kentucky", units: [
      [1846, 1847, "1st Kentucky Mounted Volunteers", "Volunteers", "Col. Humphrey Marshall’s regiment mustered at Louisville in June 1846 and left service in June 1847.", "cav-reg-1", 4, 10, 838],
      [1846, 1847, "1st Kentucky Volunteer Infantry", "Volunteers", "Col. Stephen Ormsby’s regiment mustered at New Orleans in May 1846 and left service in May 1847.", "inf-reg-1", 4, 11, 877],
      [1846, 1847, "2nd Kentucky Volunteer Infantry", "Volunteers", "Col. W. R. McKee’s regiment mustered at Louisville in June 1846 and left service in June 1847.", "inf-reg-2", 4, 10, 919],
      [1847, 1848, "3rd Kentucky Volunteer Infantry", "Volunteers", "Col. M. V. Thompson’s regiment mustered at Louisville on 3 October 1847.", "inf-reg-3", 4, 10, 1054],
      [1847, 1848, "4th Kentucky Volunteer Infantry", "Volunteers", "Col. J. S. Williams’s regiment mustered at Louisville on 4 October 1847.", "inf-reg-4", 4, 10, 1112]
    ] },
    LA: { name: "Louisiana", units: [
      [1846, 1846, "1st Louisiana Volunteer Infantry", "Volunteers", "Col. J. B. Walton’s regiment mustered at New Orleans on 9 May and left service on 9 August 1846.", "inf-reg-1", 4, 10, 698],
      [1846, 1846, "2nd Louisiana Volunteer Infantry", "Volunteers", "Col. S. F. Marks’s regiment mustered at New Orleans on 12 May and left service on 21 August 1846.", "inf-reg-2", 4, 10, 912],
      [1846, 1846, "3rd Louisiana Volunteer Infantry", "Volunteers", "Col. J. H. Dakin’s regiment mustered at New Orleans on 15 May and left service on 19 August 1846.", "inf-reg-3", 4, 10, 759],
      [1846, 1846, "4th Louisiana Volunteer Infantry", "Volunteers", "Col. H. Davis’s regiment mustered at New Orleans on 17 May and left service on 27 August 1846.", "inf-reg-4", 4, 10, 791],
      [1846, 1846, "5th Louisiana Volunteer Infantry", "Volunteers", "Col. B. Peyton’s regiment mustered at New Orleans on 22 May and left service on 19 August 1846.", "inf-reg-5", 4, 10, 864],
      [1846, 1846, "6th Louisiana Volunteer Infantry", "Volunteers", "Col. E. Featherston’s regiment mustered at New Orleans on 3 June and left service on 25 August 1846.", "inf-reg-6", 4, 10, 829],
      [1847, 1848, "Biscoe’s Louisiana Mounted Volunteer Battalion", "Volunteers", "Five mounted companies mustered at New Orleans in July 1847.", "cav-bn", 4, 5, 494],
      [1846, 1847, "Blanchard’s Louisiana Volunteers", "Volunteers", "Capt. A. G. Blanchard’s infantry company mustered at Matamoros in July 1846.", "inf-co", 4, 1, 95, 94],
      [1846, 1848, "De Russy’s Louisiana Volunteer Regiment", "Volunteers", "Mustered at New Orleans in December 1846 for the duration of the war.", "inf-reg", 4, 10, 1094],
      [1847, 1848, "Fiesca’s Louisiana Volunteer Battalion", "Volunteers", "The battalion mustered at New Orleans in June 1847.", "inf-bn", 4, 5, 656],
      [1846, 1846, "Gally’s Louisiana Volunteer Artillery Battalion", "Volunteers", "Three artillery companies served at the second call from May to July 1846.", "art-bn", 4, 3, 286]
    ] },
    MA: { name: "Massachusetts", units: [
      [1847, 1848, "1st Massachusetts Volunteer Infantry", "Volunteers", "Col. Caleb Cushing’s ten companies mustered in February 1847.", "inf-reg-1", 5, 10, 1047]
    ] },
    MD: { name: "Maryland", units: [
      [1847, 1848, "Hughes’s Maryland and District of Columbia Volunteers", "Volunteers", "Col. George W. Hughes commanded seven infantry companies mustered in June 1847.", "inf-reg", 5, [7,0,1], 802],
      [1846, 1847, "Watson’s Maryland and District of Columbia Volunteer Battalion", "Volunteers", "Six companies entered service in May 1846 and mustered out at Tampico in May 1847.", "inf-bn", 5, 6, 528]
    ] },
    MI: { name: "Michigan", units: [
      [1847, 1848, "Gage’s Michigan Volunteers", "Volunteers", "Capt. M. L. Gage’s infantry company mustered at Detroit in June 1847.", "inf-co", 2, 1, 84, 84],
      [1847, 1848, "Stockton’s Michigan Volunteer Regiment", "Volunteers", "Col. T. B. W. Stockton’s infantry regiment mustered at Detroit in December 1847.", "inf-reg", 2, 9, 888]
    ] },
    MO: { name: "Missouri", units: [
      [1846, 1847, "1st Missouri Mounted Volunteers", "Volunteers", "Col. A. W. Doniphan’s regiment entered service at Fort Leavenworth in June 1846 and left service at New Orleans in June 1847.", "cav-reg-1", 3, 9, 986],
      [1846, 1847, "2nd Missouri Mounted Volunteers", "Volunteers", "Col. Sterling Price’s regiment mustered at Fort Leavenworth in August 1846 and left service in October 1847.", "cav-reg-2", 3, 10, 845],
      [1846, 1847, "Clark’s Missouri volunteer battalion", "Volunteers", "Maj. M. L. Clark’s infantry and light artillery companies entered service in July 1846.", "mixed-bn", 3, [2,0,2], 380],
      [1847, 1848, "Easton’s Missouri infantry battalion", "Volunteers", "The five companies of this later command mustered in May 1847.", "inf-bn", 3, 5, 507],
      [1846, 1846, "Easton’s Missouri Volunteer Regiment", "Volunteers", "Col. A. R. Easton’s infantry regiment served from May to August 1846 at St. Louis.", "inf-reg", 3, 8, 687],
      [1847, 1848, "Gilpin’s Missouri Volunteer Battalion", "Volunteers", "Lt. Col. William Gilpin’s companies mustered in September 1847.", "mixed-bn", 3, [2,2,1], 444],
      [1846, 1847, "Holt’s Missouri Volunteer Infantry", "Volunteers", "Capt. T. H. Holt’s command mustered at Fort Leavenworth in August 1846.", "inf-reg-2", 3, 9, 933],
      [1847, 1848, "Powell’s Missouri Mounted Volunteer Battalion", "Volunteers", "Lt. Col. L. E. Powell’s battalion mustered at Fort Leavenworth in August 1847.", "cav-bn", 3, 5, 437],
      [1847, 1848, "Ralls’s Missouri Mounted Volunteer Regiment", "Volunteers", "Col. J. Ralls’s regiment mustered at Fort Leavenworth in July 1847.", "cav-reg", 3, 10, 1107],
      [1846, 1847, "Willock’s Missouri Mounted Volunteer Battalion", "Volunteers", "Mustered at Fort Leavenworth in August 1846 and discharged there in October 1847.", "cav-bn", 3, 4, 407]
    ] },
    MS: { name: "Mississippi", units: [
      [1846, 1847, "1st Mississippi Rifles", "Volunteers", "Col. Jefferson Davis’s regiment mustered at Vicksburg in June 1846 and left service in June 1847.", "light-reg-1", 0, 10, 942],
      [1847, 1848, "2nd Mississippi Volunteer Infantry", "Volunteers", "Col. Reuben Davis commanded the second regiment raised at Vicksburg for the duration of the war.", "inf-reg-2", 0, 10, 947],
      [1847, 1848, "Mississippi Volunteer Infantry Battalion", "Volunteers", "The War Department lists five companies mustered between September 1847 and January 1848.", "inf-bn", 0, 5, 431]
    ] },
    NC: { name: "North Carolina", units: [
      [1847, 1848, "1st North Carolina Volunteer Infantry", "Volunteers", "Col. R. T. Paine’s ten companies mustered at Wilmington in February 1847.", "inf-reg-1", 0, 10, 936]
    ] },
    NJ: { name: "New Jersey", units: [
      [1847, 1848, "Woodruff’s New Jersey Volunteer Battalion", "Volunteers", "Four companies mustered at Governors Island in September 1847.", "inf-bn", 5, 4, 424]
    ] },
    NM: { name: "New Mexico", units: [
      [1847, 1848, "Santa Fe horse battalion", "Volunteers", "Maj. R. Walker’s remustered volunteers included three mounted companies and a light artillery company.", "cav-bn", 6, [0,3,1], 365]
    ] },
    NY: { name: "New York", units: [
      [1846, 1848, "Burnett’s New York Volunteer Regiment", "Volunteers", "Mustered in December 1846. The 1848 War Department return numbers this regiment 2nd.", "inf-reg-2", 5, 10, 1486],
      [1846, 1848, "Stevenson’s New York Volunteer Regiment", "Volunteers", "Mustered for California in August 1846. The 1848 War Department return numbers this regiment 1st.", "inf-reg-1", 5, 10, 1179]
    ] },
    OH: { name: "Ohio", units: [
      [1846, 1847, "1st Ohio Volunteer Infantry", "Volunteers", "Col. A. M. Mitchell’s regiment mustered at Cincinnati in June 1846 and left service on 12 June 1847.", "inf-reg-1", 4, 10, 838],
      [1846, 1847, "2nd Ohio Volunteer Infantry", "Volunteers", "Col. S. R. Curtis’s regiment mustered at Cincinnati in June 1846 and left service on 24 June 1847.", "inf-reg-2", 4, 10, 810],
      [1846, 1847, "3rd Ohio Volunteer Infantry", "Volunteers", "Col. G. W. Morgan’s regiment mustered at Cincinnati in June 1846 and left service on 22 June 1847.", "inf-reg-3", 4, 10, 788],
      [1847, 1848, "4th Ohio Volunteer Infantry", "Volunteers", "Col. C. H. Brough’s regiment mustered at Cincinnati in June 1847.", "inf-reg-4", 2, 10, 1011],
      [1847, 1848, "5th Ohio Volunteer Infantry", "Volunteers", "Col. W. Irwin’s regiment mustered at Cincinnati in September 1847.", "inf-reg-5", 2, 10, 942],
      [1847, 1848, "Duncan’s Ohio Mounted Volunteers", "Volunteers", "Capt. J. R. Duncan’s mounted company mustered at Cincinnati in June 1847.", "cav-co", 2, 1, 97],
      [1847, 1848, "Kenneally’s and Riddle’s Ohio Volunteers", "Volunteers", "Two infantry companies mustered at Cincinnati in October 1847.", "inf-det", 2, 2, 208]
    ] },
    PA: { name: "Pennsylvania", units: [
      [1846, 1848, "1st Pennsylvania Volunteer Infantry", "Volunteers", "Col. F. M. Wynkoop’s ten companies mustered in December 1846.", "inf-reg-1", 5, 10, 1125],
      [1847, 1848, "2nd Pennsylvania Volunteer Infantry", "Volunteers", "Col. W. B. Roberts’s ten companies mustered in January 1847.", "inf-reg-2", 5, 10, 1055],
      [1847, 1848, "Pennsylvania volunteer companies", "Volunteers", "Two companies mustered in May and one in October 1847. The table groups them separately from the two regiments.", "inf-det", 5, 3, 284]
    ] },
    SC: { name: "South Carolina", units: [
      [1846, 1848, "1st South Carolina Volunteers (Palmetto Regiment)", "Volunteers", "Col. P. M. Butler’s regiment mustered at Charleston in December 1846.", "inf-reg-1", 0, 11, 1054]
    ] },
    TN: { name: "Tennessee", units: [
      [1846, 1847, "1st Tennessee Mounted Volunteers", "Volunteers", "Col. J. E. Thomas’s regiment mustered at Memphis in June 1846 and left service in May 1847.", "cav-reg-1", 4, 10, 944],
      [1846, 1847, "1st Tennessee Volunteer Infantry", "Volunteers", "Col. W. B. Campbell’s regiment mustered at Nashville in June 1846 and left service in May 1847.", "inf-reg-1", 4, 12, 1054],
      [1846, 1847, "2nd Tennessee Volunteer Infantry", "Volunteers", "Col. W. T. Haskell’s regiment mustered at Memphis in June 1846 and left service in May 1847.", "inf-reg-2", 4, 8, 695],
      [1847, 1848, "3rd Tennessee Volunteer Infantry", "Volunteers", "Col. B. F. Cheatham’s regiment mustered at Nashville in October 1847.", "inf-reg-3", 4, 10, 945],
      [1847, 1848, "4th Tennessee Volunteer Infantry", "Volunteers", "Col. R. Waterhouse’s regiment mustered at Nashville in November 1847.", "inf-reg-4", 4, 9, 800],
      [1847, 1848, "5th Tennessee Volunteer Infantry", "Volunteers", "Col. G. R. McClelland’s regiment mustered at Knoxville in December 1847.", "inf-reg-5", 4, 8, 972]
    ] },
    TX: { name: "Texas", units: [
      [1847, 1848, "Bell’s Texas Mounted Volunteer Battalion", "Volunteers", "Lt. Col. Bell’s mounted command entered service in June 1847 for a twelve-month term.", "cav-bn", 1, 8, 711],
      [1847, 1848, "Chevallie’s Texas Mounted Volunteers", "Volunteers", "Maj. M. H. Chevallie’s companies mustered at Monterrey and in Texas in the spring of 1847.", "cav-bn", 1, 5, 487],
      [1846, 1846, "Cooper’s Texas Mounted Volunteer Battalion", "Volunteers", "The battalion mustered at San Antonio in July 1846 and left service in September.", "cav-bn", 1, 12, 802],
      [1847, 1847, "Hays’s Texas Mounted Volunteers (May 1847)", "Volunteers", "Col. J. C. Hays mustered eleven companies at Austin in May. They left service in June.", "cav-reg", 1, 11, 870],
      [1847, 1848, "Hays’s Texas Mounted Regiment of 1847", "Volunteers", "The War Department lists a new twelve-month command under Col. J. C. Hays from July 1847.", "cav-reg", 1, 6, 641],
      [1846, 1846, "Hays’s Texas Mounted Volunteers", "Volunteers", "Col. J. C. Hays’s regiment entered service in June 1846 and mustered out in October 1846.", "cav-reg", 1, 8, 524],
      [1846, 1846, "Johnston’s Texas Volunteer Infantry", "Volunteers", "The regiment mustered at Point Isabel in July 1846 and left service at Camargo in August.", "inf-reg", 1, 9, 615],
      [1846, 1847, "McCulloch’s and Gray’s Texas Mounted Volunteers", "Volunteers", "Two companies entered service in October 1846 and left service in 1847.", "cav-det", 1, 2, 168],
      [1846, 1846, "Ross’s Texas Mounted Volunteers", "Volunteers", "Capt. S. P. Ross’s company served from July to October 1846.", "cav-co", 1, 1, 63],
      [1847, 1847, "Smith’s Texas Mounted Volunteer Battalion", "Volunteers", "Maj. T. J. Smith’s three companies entered service at San Antonio in April 1847.", "cav-bn", 1, 3, 146],
      [1846, 1846, "Wood’s Texas Mounted Volunteers", "Volunteers", "Col. G. T. Wood’s regiment entered service in July 1846 and mustered out in October 1846.", "cav-reg", 1, 10, 718]
    ] },
    VA: { name: "Virginia", units: [
      [1847, 1848, "1st Virginia Volunteer Infantry", "Volunteers", "Col. J. F. Hamtramck’s regiment mustered at Richmond in January 1847.", "inf-reg-1", 0, 14, 1303]
    ] },
    WI: { name: "Wisconsin Territory", units: [
      [1846, 1847, "Knowlton’s Wisconsin Volunteers (1846)", "Volunteers", "The territorial infantry company mustered at Fort Crawford in July 1846 for twelve months.", "inf-co", 3, 1, 77, 77],
      [1847, 1848, "Knowlton’s Wisconsin Volunteers (1847)", "Volunteers", "The company entered a second term at Fort Crawford in July 1847.", "inf-co", 3, 1, 69, 69]
    ] }
  }
};
