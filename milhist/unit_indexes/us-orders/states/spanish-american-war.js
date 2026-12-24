// One row per designation and documented interval. Source indexes are zero-based.
// [first year, last year, unit, service, detail, marker, source]
window.usOrders.stateRoster = {
  note: "State and territorial volunteers appear alongside selected militia units. The three battalions of the 1st Territorial Infantry appear under Arizona, New Mexico and Oklahoma. Entries include independent companies, troops and batteries.",
  // Local copies of the period flags let canvas export PNGs even from file://.
  flags: {"45": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgd2lkdGg9IjEyMzUiCiAgIGhlaWdodD0iNjUwIgogICB2aWV3Qm94PSIwIDAgMzYuMSAxOSIKICAgdmVyc2lvbj0iMS4xIgogICBpZD0ic3ZnMTUiCiAgIHNvZGlwb2RpOmRvY25hbWU9IkZsYWdfb2ZfdGhlX1VuaXRlZF9TdGF0ZXNfKDE4OTbigJMxOTA4KS5zdmciCiAgIGlua3NjYXBlOnZlcnNpb249IjEuNC4yIChmNDMyN2Y0LCAyMDI1LTA1LTEzKSIKICAgeG1sbnM6aW5rc2NhcGU9Imh0dHA6Ly93d3cuaW5rc2NhcGUub3JnL25hbWVzcGFjZXMvaW5rc2NhcGUiCiAgIHhtbG5zOnNvZGlwb2RpPSJodHRwOi8vc29kaXBvZGkuc291cmNlZm9yZ2UubmV0L0RURC9zb2RpcG9kaS0wLmR0ZCIKICAgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlkPSJuYW1lZHZpZXcxNSIKICAgICBwYWdlY29sb3I9IiNmZmZmZmYiCiAgICAgYm9yZGVyY29sb3I9IiMwMDAwMDAiCiAgICAgYm9yZGVyb3BhY2l0eT0iMC4yNSIKICAgICBpbmtzY2FwZTpzaG93cGFnZXNoYWRvdz0iMiIKICAgICBpbmtzY2FwZTpwYWdlb3BhY2l0eT0iMC4wIgogICAgIGlua3NjYXBlOnBhZ2VjaGVja2VyYm9hcmQ9IjAiCiAgICAgaW5rc2NhcGU6ZGVza2NvbG9yPSIjZDFkMWQxIgogICAgIHNob3dncmlkPSJmYWxzZSIKICAgICBpbmtzY2FwZTp6b29tPSIwLjUzNTIyMjY3IgogICAgIGlua3NjYXBlOmN4PSI2MTcuNSIKICAgICBpbmtzY2FwZTpjeT0iMzI0LjE2NDE1IgogICAgIGlua3NjYXBlOndpbmRvdy13aWR0aD0iMTkyMCIKICAgICBpbmtzY2FwZTp3aW5kb3ctaGVpZ2h0PSIxMDk0IgogICAgIGlua3NjYXBlOndpbmRvdy14PSItMTEiCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii0xMSIKICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIgogICAgIGlua3NjYXBlOmN1cnJlbnQtbGF5ZXI9InN2ZzE1IiAvPgogIDxkZWZzCiAgICAgaWQ9ImRlZnMxMyI+CiAgICA8ZwogICAgICAgaWQ9ImIiPgogICAgICA8ZwogICAgICAgICBpZD0iYyI+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9Ii45MDIiCiAgICAgICAgICAgeT0iLjg1IgogICAgICAgICAgIGlkPSJ1c2UxIiAvPgogICAgICAgIDx1c2UKICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICB4PSIyLjcwOCIKICAgICAgICAgICB5PSIuODUiCiAgICAgICAgICAgaWQ9InVzZTIiIC8+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9IjQuNTEzIgogICAgICAgICAgIHk9Ii44NSIKICAgICAgICAgICBpZD0idXNlMyIgLz4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iNi4zMTciCiAgICAgICAgICAgeT0iLjg1IgogICAgICAgICAgIGlkPSJ1c2U0IiAvPgogICAgICAgIDx1c2UKICAgICAgICAgICB4bGluazpocmVmPSIjYSIKICAgICAgICAgICB4PSI4LjEyMyIKICAgICAgICAgICB5PSIuODUiCiAgICAgICAgICAgaWQ9InVzZTUiIC8+CiAgICAgICAgPHVzZQogICAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICAgIHg9IjkuOTI4IgogICAgICAgICAgIHk9Ii44NSIKICAgICAgICAgICBpZD0idXNlNiIgLz4KICAgICAgICA8dXNlCiAgICAgICAgICAgeGxpbms6aHJlZj0iI2EiCiAgICAgICAgICAgeD0iMTEuNzMyIgogICAgICAgICAgIHk9Ii44NSIKICAgICAgICAgICBpZD0idXNlNyIgLz4KICAgICAgPC9nPgogICAgICA8dXNlCiAgICAgICAgIHhsaW5rOmhyZWY9IiNhIgogICAgICAgICB4PSIxMy41MzciCiAgICAgICAgIHk9Ii44NSIKICAgICAgICAgaWQ9InVzZTgiIC8+CiAgICA8L2c+CiAgICA8ZwogICAgICAgaWQ9ImQiPgogICAgICA8dXNlCiAgICAgICAgIHhsaW5rOmhyZWY9IiNiIgogICAgICAgICBpZD0idXNlOSIgLz4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjYyIKICAgICAgICAgeD0iLjkwMiIKICAgICAgICAgeT0iMS43MDUiCiAgICAgICAgIGlkPSJ1c2UxMCIgLz4KICAgIDwvZz4KICAgIDxnCiAgICAgICBpZD0iZSI+CiAgICAgIDx1c2UKICAgICAgICAgeGxpbms6aHJlZj0iI2QiCiAgICAgICAgIGlkPSJ1c2UxMSIgLz4KICAgICAgPHVzZQogICAgICAgICB4bGluazpocmVmPSIjZCIKICAgICAgICAgeT0iMy40MSIKICAgICAgICAgaWQ9InVzZTEyIiAvPgogICAgICA8dXNlCiAgICAgICAgIHhsaW5rOmhyZWY9IiNkIgogICAgICAgICB5PSI2LjgyIgogICAgICAgICBpZD0idXNlMTMiIC8+CiAgICA8L2c+CiAgICA8cGF0aAogICAgICAgaWQ9ImEiCiAgICAgICB0cmFuc2Zvcm09InNjYWxlKC41ODUxNSkiCiAgICAgICBmaWxsPSIjZmZmIgogICAgICAgZD0iTTAtMSAuNTg4LjgwOS0uOTUyLS4zMDlILjk1MkwtLjU4OC44MDl6IiAvPgogIDwvZGVmcz4KICA8cGF0aAogICAgIGZpbGw9IiNiZjBhMzAiCiAgICAgZD0iTTAgMGgzNi4xdjE5SDB6IgogICAgIGlkPSJwYXRoMTMiIC8+CiAgPHBhdGgKICAgICBzdHJva2U9IiNGRkYiCiAgICAgc3Ryb2tlLXdpZHRoPSIxLjQ2MiIKICAgICBkPSJNMCAyLjE5MmgzNi4xTTAgNS4xMTVoMzYuMU0wIDguMDM4aDM2LjFNMCAxMC45NjFoMzYuMU0wIDEzLjg4NGgzNi4xTTAgMTYuODA3aDM2LjEiCiAgICAgaWQ9InBhdGgxNCIgLz4KICA8cGF0aAogICAgIGZpbGw9IiMwMDI4NjgiCiAgICAgZD0iTTAgMGgxNC40NHYxMC4yM0gweiIKICAgICBpZD0icGF0aDE1IgogICAgIHN0eWxlPSJmaWxsOiMwMDIwNWI7ZmlsbC1vcGFjaXR5OjEiIC8+CiAgPHVzZQogICAgIHhsaW5rOmhyZWY9IiNlIgogICAgIGlkPSJ1c2UxNSIgLz4KPC9zdmc+Cg=="},
  sources: [
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Alabama_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Alabama_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Alabama_Volunteer_Infantry_(Colored_Troops)"],
    ["Sharlot Hall Museum, Territorial Infantry", "https://archives.sharlothallmuseum.org/index.php/articles/days-past-articles/1/the-forgotten-regiment-didnt-see-action-in-spanish-american-war"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Arkansas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Arkansas_Volunteer_Infantry"],
    ["California Military Museum, 1st Heavy Artillery", "https://www.militarymuseum.org/CalHvyArty.html"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_California_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_California_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#7th_California_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#8th_California_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Colorado_Volunteer_Battery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Colorado_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Connecticut_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Connecticut_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Heavy_Battery_B,_Connecticut_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Heavy_Battery_C,_Connecticut_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Light_Battery_A,_Connecticut_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Delaware_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_District_of_Columbia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Florida_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Georgia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Georgia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Georgia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Batteries_A_and_B,_Georgia_Volunteer_Light_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Idaho_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Illinois_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#7th_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#8th_Illinois_Volunteer_Infantry_(Colored_Troops)"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#9th_Illinois_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Battery_A,_Illinois_Volunteer_Light_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#27th_Indiana_Volunteer_Battery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#28th_Indiana_Volunteer_Battery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#157th_Indiana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#158th_Indiana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#159th_Indiana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#160th_Indiana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#161st_Indiana_Volunteer_Infantry"],
    ["Indiana Historical Bureau, 1898 volunteer units", "https://www.in.gov/history/files/inspanishamerwar.pdf#page=6"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Iowa_Volunteer_Battery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_Iowa_Volunteer_Battery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#49th_Iowa_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#50th_Iowa_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#51st_Iowa_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#52d_Iowa_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#20th_Kansas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#21st_Kansas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#22d_Kansas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#23d_Kansas_Volunteer_Infantry_(Colored_Troops)"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Kentucky_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Kentucky_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Kentucky_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Kentucky_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Troops_A_and_B,_Kentucky_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Louisiana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Louisiana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Louisiana_Volunteer_Batteries_A,_B_and_C"],
    ["U.S. Army, Washington Artillery lineage", "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=480"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Batteries_A,_B,_C_and_D,_Maine_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Maine_Volunteer_Infantry"],
    ["Maine National Guard, Spanish-American War", "https://www.me.ng.mil/About/Our-History/The-Spanish-American-War/"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Maryland_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Maryland_Volunteer_Infantry"],
    ["U.S. Army, Field Artillery lineage", "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=343"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Massachusetts_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Massachusetts_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_Massachusetts_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#8th_Massachusetts_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#9th_Massachusetts_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#31st_Michigan_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#32d_Michigan_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#33d_Michigan_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#34th_Michigan_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#35th_Michigan_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#12th_Minnesota_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#13th_Minnesota_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#14th_Minnesota_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#15th_Minnesota_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Mississippi_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Mississippi_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Mississippi_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Missouri_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Missouri_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Missouri_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Missouri_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Missouri_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_Missouri_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Battery_A,_Missouri_Volunteer_Light_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Montana_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Nebraska_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Nebraska_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Nebraska_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Troop,_Nevada_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Nevada_Volunteer_Infantry_Battalion"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_New_Hampshire_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_New_Jersey_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_New_Jersey_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_New_Jersey_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_New_Jersey_Volunteer_Infantry"],
    ["Spanish-American War Centennial, 1st Territorial Infantry", "https://spanamwar.com/1stterritorial.htm"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Light_Battery,_New_York_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Light_Battery,_New_York_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#7th_Light_Battery,_New_York_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#8th_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#9th_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#12th_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#14th_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#22d_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#47th_New_York_Volunteer_Infantry"],
    ["New York State Military Museum, 65th Infantry", "https://museum.dmna.ny.gov/unit-history/conflict/spanish-american-war-1898/65th-regiment-infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#69th_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#71st_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#201st_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#202d_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#203d_New_York_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Troop_A,_New_York_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Troop_C,_New_York_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_North_Carolina_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_North_Carolina_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_North_Carolina_Volunteer_Infantry_(Colored_Troops)"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_North_Dakota_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Battalion,_Ohio_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Ohio_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#7th_Ohio_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#8th_Ohio_Volunteer_Infantry"],
    ["National Park Service, 9th Ohio Battalion", "https://home.nps.gov/articles/000/young9thohiobattalion.htm"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#10th_Ohio_Volunteer_Infantry"],
    ["Oklahoma Historical Society, Spanish-American War", "https://www.okhistory.org/publications/enc/entry.php?entry=SP002"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Oregon_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Battery_A,_Oregon_Volunteer_Light_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Battery_B,_Oregon_Volunteer_Light_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#5th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#6th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#8th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#9th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#10th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#12th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#13th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#14th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#15th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#16th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#18th_Pennsylvania_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Governor%27s_Troop,_Pennsylvania_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Light_Battery_A,_Pennsylvania_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Light_Battery_B,_Pennsylvania_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Light_Battery_C,_Pennsylvania_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Philadelphia_City_Troop,_Pennsylvania_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Sheridan%27s_Troop,_Pennsylvania_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Rhode_Island_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Light_Batteries_A_and_B,_Rhode_Island_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_South_Carolina_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_South_Carolina_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Heavy_Battery,_South_Carolina_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_South_Dakota_Volunteer_Infantry"],
    ["Spanish-American War Centennial, 1st Tennessee", "https://spanamwar.com/1sttennessee.html"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Tennessee_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Tennessee_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Tennessee_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Texas_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Texas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Texas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Texas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Texas_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Utah_Volunteer_Cavalry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Utah_Volunteer_Artillery"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Vermont_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Virginia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Virginia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Virginia_Volunteer_Infantry"],
    ["Virginia National Guard, 6th Virginia Volunteers", "https://va.ng.mil/News/Article/2511816/virginias-african-american-militiamen-remembering-the-6th-virginia-volunteers/"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Washington_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Washington_Volunteer_Infantry_Battalion"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_West_Virginia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_West_Virginia_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#1st_Wisconsin_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#2d_Wisconsin_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#3d_Wisconsin_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#4th_Wisconsin_Volunteer_Infantry"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Wisconsin_Volunteer_Light_Battery"],
    ["WyoHistory, Wyoming troops in the Philippines", "https://www.wyohistory.org/encyclopedia/wyoming-troops-philippines-1898"],
    ["Adjutant General’s 1899 volunteer register", "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain#Wyoming_Volunteer_Light_Battery"]
  ],
  states: {
    AL: { name: "Alabama", units: [
      [1898, 1898, "1st Alabama Volunteer Infantry", "Volunteers", "Mustered 9–24 May 1898 at Mobile.", "inf-reg-1", 0],
      [1898, 1898, "2nd Alabama Volunteer Infantry", "Volunteers", "Mustered 16 May–14 June 1898 at Mobile.", "inf-reg-2", 1],
      [1898, 1898, "3rd Alabama Volunteer Infantry", "Volunteers", "Black volunteers mustered 4 June–5 August 1898 at Mobile.", "inf-reg-3", 2]
    ] },
    AZ: { name: "Arizona Territory", units: [
      [1898, 1898, "Arizona Battalion, 1st Territorial Volunteer Infantry", "Volunteers", "The Arizona companies mustered at Fort Whipple in 1898 and included territorial guardsmen.", "inf-bn", 3]
    ] },
    AR: { name: "Arkansas", units: [
      [1898, 1898, "1st Arkansas Volunteer Infantry", "Volunteers", "Mustered 14–20 May 1898 at Little Rock.", "inf-reg-1", 4],
      [1898, 1898, "2nd Arkansas Volunteer Infantry", "Volunteers", "Mustered 14–25 May 1898 at Little Rock.", "inf-reg-2", 5]
    ] },
    CA: { name: "California", units: [
      [1898, 1898, "1st Battalion, California Volunteer Heavy Artillery", "Volunteers", "Four batteries formed in May 1898 for coastal defense at San Francisco.", "art-bn-1", 6],
      [1898, 1898, "1st California Volunteer Infantry", "Volunteers", "Mustered 6 May 1898 at San Francisco. Served in the Philippines that year.", "inf-reg-1", 7],
      [1898, 1898, "6th California Volunteer Infantry", "Volunteers", "Mustered 11 May 1898 at San Francisco.", "inf-reg-6", 8],
      [1898, 1898, "7th California Volunteer Infantry", "Volunteers", "Mustered 9 May 1898 at San Francisco.", "inf-reg-7", 9],
      [1898, 1898, "8th California Volunteer Infantry", "Volunteers", "Mustered 6–9 July 1898 at Fruitvale.", "inf-reg-8", 10]
    ] },
    CO: { name: "Colorado", units: [
      [1898, 1898, "1st Colorado Volunteer Battery", "Volunteers", "Mustered 18 July 1898 at Denver.", "art-co-1", 11],
      [1898, 1898, "1st Colorado Volunteer Infantry", "Volunteers", "Mustered 1 May 1898 at Denver. Served in the Philippines that year.", "inf-reg-1", 12]
    ] },
    CT: { name: "Connecticut", units: [
      [1898, 1898, "1st Connecticut Volunteer Infantry", "Volunteers", "Mustered 17 May–14 July 1898 in Connecticut.", "inf-reg-1", 13],
      [1898, 1898, "3rd Connecticut Volunteer Infantry", "Volunteers", "Mustered 2–6 July 1898 at Niantic.", "inf-reg-3", 14],
      [1898, 1898, "Heavy Battery B, Connecticut Volunteer Artillery", "Volunteers", "Mustered 19 May 1898 at Niantic.", "art-co", 15],
      [1898, 1898, "Heavy Battery C, Connecticut Volunteer Artillery", "Volunteers", "Mustered 19 May 1898 at Niantic.", "art-co", 16],
      [1898, 1898, "Light Battery A, Connecticut Volunteer Artillery", "Volunteers", "Mustered 19 May 1898 at Niantic.", "art-co", 17]
    ] },
    DE: { name: "Delaware", units: [
      [1898, 1898, "1st Delaware Volunteer Infantry", "Volunteers", "Mustered 9–19 May 1898 at Middletown.", "inf-reg-1", 18]
    ] },
    DC: { name: "District of Columbia", units: [
      [1898, 1898, "1st District of Columbia Volunteer Infantry", "Volunteers", "Mustered 10–17 May 1898 at Washington. Served in Cuba that year.", "inf-reg-1", 19]
    ] },
    FL: { name: "Florida", units: [
      [1898, 1898, "1st Florida Volunteer Infantry", "Volunteers", "Mustered 20–25 May 1898 at Tampa.", "inf-reg-1", 20]
    ] },
    GA: { name: "Georgia", units: [
      [1898, 1898, "1st Georgia Volunteer Infantry", "Volunteers", "Mustered 11–14 May 1898 at Griffin.", "inf-reg-1", 21],
      [1898, 1898, "2nd Georgia Volunteer Infantry", "Volunteers", "Mustered 11–14 May 1898 at Griffin.", "inf-reg-2", 22],
      [1898, 1898, "3rd Georgia Volunteer Infantry", "Volunteers", "Mustered 24 August 1898 at Griffin. Served in Cuba in 1899.", "inf-reg-3", 23],
      [1898, 1898, "Battery A, Georgia Volunteer Light Artillery", "Volunteers", "Mustered at Griffin in May 1898.", "art-co", 24],
      [1898, 1898, "Battery B, Georgia Volunteer Light Artillery", "Volunteers", "Mustered at Griffin in May 1898.", "art-co", 24]
    ] },
    ID: { name: "Idaho", units: [
      [1898, 1898, "1st Idaho Volunteer Infantry", "Volunteers", "Mustered 7–18 May 1898 at Boise. Served in the Philippines that year.", "inf-reg-1", 25]
    ] },
    IL: { name: "Illinois", units: [
      [1898, 1898, "1st Illinois Volunteer Cavalry", "Volunteers", "Mustered 20–21 May 1898 at Springfield.", "cav-reg-1", 26],
      [1898, 1898, "1st Illinois Volunteer Infantry", "Volunteers", "Mustered 13 May 1898 at Springfield. Served in Cuba that year.", "inf-reg-1", 27],
      [1898, 1898, "2nd Illinois Volunteer Infantry", "Volunteers", "Mustered 16 May 1898 at Springfield. Served in Cuba that year.", "inf-reg-2", 28],
      [1898, 1898, "3rd Illinois Volunteer Infantry", "Volunteers", "Mustered 7–10 May 1898 at Springfield. Served in Puerto Rico that year.", "inf-reg-3", 29],
      [1898, 1898, "4th Illinois Volunteer Infantry", "Volunteers", "Mustered 19–20 May 1898 at Springfield. Served in Cuba in 1899.", "inf-reg-4", 30],
      [1898, 1898, "5th Illinois Volunteer Infantry", "Volunteers", "Mustered 4–9 May 1898 at Springfield.", "inf-reg-5", 31],
      [1898, 1898, "6th Illinois Volunteer Infantry", "Volunteers", "Mustered 11 May 1898 at Springfield. Served in Puerto Rico that year.", "inf-reg-6", 32],
      [1898, 1898, "7th Illinois Volunteer Infantry", "Volunteers", "Mustered 18 May 1898 at Springfield.", "inf-reg-7", 33],
      [1898, 1898, "8th Illinois Volunteer Infantry", "Volunteers", "Black volunteers mustered 12–21 July 1898 at Springfield. Reached Cuba in 1898.", "inf-reg-8", 34],
      [1898, 1898, "9th Illinois Volunteer Infantry", "Volunteers", "Mustered 4–11 July 1898 at Springfield. Served in Cuba in 1899.", "inf-reg-9", 35],
      [1898, 1898, "Battery A, Illinois Volunteer Light Artillery", "Volunteers", "Mustered 12 May 1898 at Springfield. Served in Puerto Rico that year.", "art-co", 36]
    ] },
    IN: { name: "Indiana", units: [
      [1898, 1898, "27th Indiana Volunteer Battery", "Volunteers", "Mustered 10 May 1898 at Indianapolis. Served in Puerto Rico that year.", "art-co-27", 37],
      [1898, 1898, "28th Indiana Volunteer Battery", "Volunteers", "Mustered 12 May 1898 at Indianapolis.", "art-co-28", 38],
      [1898, 1898, "157th Indiana Volunteer Infantry", "Volunteers", "Mustered 10 May 1898 at Indianapolis.", "inf-reg-157", 39],
      [1898, 1898, "158th Indiana Volunteer Infantry", "Volunteers", "Mustered 10 May 1898 at Indianapolis.", "inf-reg-158", 40],
      [1898, 1898, "159th Indiana Volunteer Infantry", "Volunteers", "Mustered 12 May 1898 at Indianapolis.", "inf-reg-159", 41],
      [1898, 1898, "160th Indiana Volunteer Infantry", "Volunteers", "Mustered 12 May 1898 at Indianapolis. Served in Cuba in 1899.", "inf-reg-160", 42],
      [1898, 1898, "161st Indiana Volunteer Infantry", "Volunteers", "Mustered 11–13 July 1898 at Indianapolis. Served in Cuba that year.", "inf-reg-161", 43],
      [1898, 1898, "Company A, Indiana Volunteer Infantry", "Volunteers", "Independent company of Black volunteers mustered at Camp Mount on 15 July 1898.", "inf-co", 44],
      [1898, 1898, "Company B, Indiana Volunteer Infantry", "Volunteers", "Independent company of Black volunteers mustered at Camp Mount on 15 July 1898.", "inf-co", 44]
    ] },
    IA: { name: "Iowa", units: [
      [1898, 1898, "5th Iowa Volunteer Battery", "Volunteers", "Mustered 8 July 1898 at Des Moines.", "art-co-5", 45],
      [1898, 1898, "6th Iowa Volunteer Battery", "Volunteers", "Mustered 8 July 1898 at Des Moines.", "art-co-6", 46],
      [1898, 1898, "49th Iowa Volunteer Infantry", "Volunteers", "Mustered 2 June 1898 at Des Moines. Served in Cuba that year.", "inf-reg-49", 47],
      [1898, 1898, "50th Iowa Volunteer Infantry", "Volunteers", "Mustered 17–18 May 1898 at Des Moines.", "inf-reg-50", 48],
      [1898, 1898, "51st Iowa Volunteer Infantry", "Volunteers", "Mustered 30 May 1898 at Des Moines. Served in the Philippines that year.", "inf-reg-51", 49],
      [1898, 1898, "52nd Iowa Volunteer Infantry", "Volunteers", "Mustered 25 May 1898 at Des Moines.", "inf-reg-52", 50]
    ] },
    KS: { name: "Kansas", units: [
      [1898, 1898, "20th Kansas Volunteer Infantry", "Volunteers", "Mustered 9–13 May 1898 at Topeka. Served in the Philippines that year.", "inf-reg-20", 51],
      [1898, 1898, "21st Kansas Volunteer Infantry", "Volunteers", "Mustered 12–14 May 1898 at Topeka.", "inf-reg-21", 52],
      [1898, 1898, "22nd Kansas Volunteer Infantry", "Volunteers", "Mustered 11–17 May 1898 at Topeka.", "inf-reg-22", 53],
      [1898, 1898, "23rd Kansas Volunteer Infantry", "Volunteers", "Black volunteers mustered 2–19 July 1898 at Topeka. Reached Cuba in 1898.", "inf-reg-23", 54]
    ] },
    KY: { name: "Kentucky", units: [
      [1898, 1898, "1st Kentucky Volunteer Infantry", "Volunteers", "Mustered 1–10 June 1898 at Lexington. Served in Puerto Rico that year.", "inf-reg-1", 55],
      [1898, 1898, "2nd Kentucky Volunteer Infantry", "Volunteers", "Mustered 14–25 May 1898 at Lexington.", "inf-reg-2", 56],
      [1898, 1898, "3rd Kentucky Volunteer Infantry", "Volunteers", "Mustered 21–31 May 1898 at Lexington. Served in Cuba in 1899.", "inf-reg-3", 57],
      [1898, 1898, "4th Kentucky Volunteer Infantry", "Volunteers", "Mustered 4–27 July 1898 at Lexington.", "inf-reg-4", 58],
      [1898, 1898, "Troop A, Kentucky Volunteer Cavalry", "Volunteers", "Mustered at Lexington on 28 May 1898.", "cav-co", 59],
      [1898, 1898, "Troop B, Kentucky Volunteer Cavalry", "Volunteers", "Mustered at Lexington on 28 May 1898.", "cav-co", 59]
    ] },
    LA: { name: "Louisiana", units: [
      [1898, 1898, "1st Louisiana Volunteer Infantry", "Volunteers", "Mustered 8–18 May 1898 at New Orleans.", "inf-reg-1", 60],
      [1898, 1898, "2nd Louisiana Volunteer Infantry", "Volunteers", "Mustered 11–26 May 1898 at New Orleans. Served in Cuba that year.", "inf-reg-2", 61],
      [1898, 1898, "Battery A, Louisiana Volunteer Artillery", "Volunteers", "Mustered at New Orleans in July 1898.", "art-co", 62],
      [1898, 1898, "Battery B, Louisiana Volunteer Field Artillery", "Volunteers", "The Washington Artillery supplied this composite battery, mustered on 6 July 1898 at New Orleans.", "art-co", 63],
      [1898, 1898, "Battery C, Louisiana Volunteer Artillery", "Volunteers", "Mustered at New Orleans in July 1898.", "art-co", 62],
      [1898, 1898, "Washington Artillery Battalion, Louisiana", "Militia", "Remained in state service and furnished Battery B of the Louisiana Volunteer Field Artillery in July 1898.", "art-bn", 63]
    ] },
    ME: { name: "Maine", units: [
      [1898, 1898, "1st Maine Volunteer Heavy Artillery Battalion", "Volunteers", "Batteries A through D mustered at Augusta in 1898 and served in Cuba in 1899.", "art-bn-1", 64],
      [1898, 1898, "1st Maine Volunteer Infantry", "Volunteers", "Mustered 10–26 May 1898 at Augusta.", "inf-reg-1", 65],
      [1898, 1898, "2nd Maine Infantry, Maine National Guard", "Militia", "Mobilized at Augusta in 1898. Volunteers joined the 1st Maine Heavy Artillery.", "inf-reg-2", 66]
    ] },
    MD: { name: "Maryland", units: [
      [1898, 1898, "1st Maryland Volunteer Infantry", "Volunteers", "Mustered 16 May–29 June 1898 in Maryland.", "inf-reg-1", 67],
      [1898, 1898, "5th Maryland Volunteer Infantry", "Volunteers", "Mustered 14 May 1898 at Pimlico.", "inf-reg-5", 68]
    ] },
    MA: { name: "Massachusetts", units: [
      [1898, 1898, "1st Massachusetts Volunteer Heavy Artillery", "Volunteers", "Mustered at Fort Warren on 9 May 1898 and returned to state service in November.", "art-reg-1", 69],
      [1898, 1898, "2nd Massachusetts Volunteer Infantry", "Volunteers", "Mustered 8–10 May 1898 at South Framingham. Served in Cuba that year.", "inf-reg-2", 70],
      [1898, 1898, "5th Massachusetts Volunteer Infantry", "Volunteers", "Mustered 30 June and 2 July 1898 at South Framingham.", "inf-reg-5", 71],
      [1898, 1898, "6th Massachusetts Volunteer Infantry", "Volunteers", "Mustered 12–13 May 1898 at South Framingham. Served in Puerto Rico that year.", "inf-reg-6", 72],
      [1898, 1898, "8th Massachusetts Volunteer Infantry", "Volunteers", "Mustered 11–14 May 1898 at South Framingham. Served in Cuba in 1899.", "inf-reg-8", 73],
      [1898, 1898, "9th Massachusetts Volunteer Infantry", "Volunteers", "Mustered 9–12 May 1898 at South Framingham. Served in Cuba that year.", "inf-reg-9", 74]
    ] },
    MI: { name: "Michigan", units: [
      [1898, 1898, "31st Michigan Volunteer Infantry", "Volunteers", "Mustered 8–11 May 1898 at Island Lake. Served in Cuba in 1899.", "inf-reg-31", 75],
      [1898, 1898, "32nd Michigan Volunteer Infantry", "Volunteers", "Mustered 11–14 May 1898 at Island Lake.", "inf-reg-32", 76],
      [1898, 1898, "33rd Michigan Volunteer Infantry", "Volunteers", "Mustered 13–20 May 1898 at Island Lake. Served in Cuba that year.", "inf-reg-33", 77],
      [1898, 1898, "34th Michigan Volunteer Infantry", "Volunteers", "Mustered at Island Lake in 1898. Reached Cuba in June.", "inf-reg-34", 78],
      [1898, 1898, "35th Michigan Volunteer Infantry", "Volunteers", "Mustered 9–25 July 1898 at Island Lake.", "inf-reg-35", 79]
    ] },
    MN: { name: "Minnesota", units: [
      [1898, 1898, "12th Minnesota Volunteer Infantry", "Volunteers", "Mustered 6–7 May 1898 at St. Paul.", "inf-reg-12", 80],
      [1898, 1898, "13th Minnesota Volunteer Infantry", "Volunteers", "Mustered 7 May 1898 at St. Paul. Served in the Philippines that year.", "inf-reg-13", 81],
      [1898, 1898, "14th Minnesota Volunteer Infantry", "Volunteers", "Mustered 8 May 1898 at St. Paul.", "inf-reg-14", 82],
      [1898, 1898, "15th Minnesota Volunteer Infantry", "Volunteers", "Mustered 9–18 July 1898 at St. Paul.", "inf-reg-15", 83]
    ] },
    MS: { name: "Mississippi", units: [
      [1898, 1898, "1st Mississippi Volunteer Infantry", "Volunteers", "Mustered 16–26 May 1898 at Jackson.", "inf-reg-1", 84],
      [1898, 1898, "2nd Mississippi Volunteer Infantry", "Volunteers", "Mustered at Jackson in 1898.", "inf-reg-2", 85],
      [1898, 1898, "3rd Mississippi Volunteer Infantry", "Volunteers", "Mustered 22 July–4 August 1898 at Jackson.", "inf-reg-3", 86]
    ] },
    MO: { name: "Missouri", units: [
      [1898, 1898, "1st Missouri Volunteer Infantry", "Volunteers", "Mustered 13 May 1898 at Jefferson Barracks.", "inf-reg-1", 87],
      [1898, 1898, "2nd Missouri Volunteer Infantry", "Volunteers", "Mustered 12 May 1898 at Jefferson Barracks.", "inf-reg-2", 88],
      [1898, 1898, "3rd Missouri Volunteer Infantry", "Volunteers", "Mustered 14 May 1898 at Jefferson Barracks.", "inf-reg-3", 89],
      [1898, 1898, "4th Missouri Volunteer Infantry", "Volunteers", "Mustered 16 May 1898 at Jefferson Barracks.", "inf-reg-4", 90],
      [1898, 1898, "5th Missouri Volunteer Infantry", "Volunteers", "Mustered 18 May 1898 at Jefferson Barracks.", "inf-reg-5", 91],
      [1898, 1898, "6th Missouri Volunteer Infantry", "Volunteers", "Mustered 20 July–6 August 1898 at Jefferson Barracks. Served in Cuba that year.", "inf-reg-6", 92],
      [1898, 1898, "Battery A, Missouri Volunteer Light Artillery", "Volunteers", "Mustered 9 May 1898 at Jefferson Barracks. Served in Puerto Rico that year.", "art-co", 93]
    ] },
    MT: { name: "Montana", units: [
      [1898, 1898, "1st Montana Volunteer Infantry", "Volunteers", "Mustered 5–10 May 1898 at Helena. Served in the Philippines that year.", "inf-reg-1", 94]
    ] },
    NE: { name: "Nebraska", units: [
      [1898, 1898, "1st Nebraska Volunteer Infantry", "Volunteers", "Mustered 9–10 May 1898 at Lincoln. Served in the Philippines that year.", "inf-reg-1", 95],
      [1898, 1898, "2nd Nebraska Volunteer Infantry", "Volunteers", "Mustered 9–14 May 1898 at Lincoln.", "inf-reg-2", 96],
      [1898, 1898, "3rd Nebraska Volunteer Infantry", "Volunteers", "Mustered 1–17 July 1898 at Omaha. Served in Cuba in 1899.", "inf-reg-3", 97]
    ] },
    NV: { name: "Nevada", units: [
      [1898, 1898, "1st Troop, Nevada Volunteer Cavalry", "Volunteers", "Mustered at Cheyenne, Wyoming, on 8 June 1898 and reached the Philippines in December.", "cav-co-1", 98],
      [1898, 1898, "Nevada Volunteer Infantry Battalion", "Volunteers", "Mustered 19–22 July 1898 at Carson City.", "inf-bn", 99]
    ] },
    NH: { name: "New Hampshire", units: [
      [1898, 1898, "1st New Hampshire Volunteer Infantry", "Volunteers", "Mustered 8–14 May 1898 at Concord.", "inf-reg-1", 100]
    ] },
    NJ: { name: "New Jersey", units: [
      [1898, 1898, "1st New Jersey Volunteer Infantry", "Volunteers", "Mustered 5–12 May 1898 at Sea Girt.", "inf-reg-1", 101],
      [1898, 1898, "2nd New Jersey Volunteer Infantry", "Volunteers", "Mustered 13–15 May 1898 at Sea Girt.", "inf-reg-2", 102],
      [1898, 1898, "3rd New Jersey Volunteer Infantry", "Volunteers", "Mustered 11–13 May 1898 at Sea Girt.", "inf-reg-3", 103],
      [1898, 1898, "4th New Jersey Volunteer Infantry", "Volunteers", "Mustered 7–24 July 1898 at Sea Girt.", "inf-reg-4", 104]
    ] },
    NM: { name: "New Mexico Territory", units: [
      [1898, 1898, "New Mexico Battalion, 1st Territorial Volunteer Infantry", "Volunteers", "The New Mexico companies formed in Albuquerque, Las Vegas, Santa Fe and Las Cruces in 1898.", "inf-bn", 105]
    ] },
    NY: { name: "New York", units: [
      [1898, 1898, "1st New York Volunteer Infantry", "Volunteers", "Mustered 20 May 1898 at Hempstead. Served in Hawaii that year.", "inf-reg-1", 106],
      [1898, 1898, "2nd New York Volunteer Infantry", "Volunteers", "Mustered 16–17 May 1898 at Hempstead.", "inf-reg-2", 107],
      [1898, 1898, "3rd New York Volunteer Infantry", "Volunteers", "Mustered 17 May 1898 at Hempstead.", "inf-reg-3", 108],
      [1898, 1898, "4th Light Battery, New York Volunteer Artillery", "Volunteers", "Mustered 27 July 1898 at New York.", "art-co-4", 109],
      [1898, 1898, "5th Light Battery, New York Volunteer Artillery", "Volunteers", "Mustered 27 July 1898 at New York.", "art-co-5", 110],
      [1898, 1898, "7th Light Battery, New York Volunteer Artillery", "Volunteers", "Mustered 27 July 1898 at Rochester.", "art-co-7", 111],
      [1898, 1898, "8th New York Volunteer Infantry", "Volunteers", "Mustered 14–19 May 1898 at Peekskill.", "inf-reg-8", 112],
      [1898, 1898, "9th New York Volunteer Infantry", "Volunteers", "Mustered 17–21 May 1898 at Peekskill.", "inf-reg-9", 113],
      [1898, 1898, "12th New York Volunteer Infantry", "Volunteers", "Mustered 13 May 1898 at Peekskill. Served in Cuba in 1899.", "inf-reg-12", 114],
      [1898, 1898, "14th New York Volunteer Infantry", "Volunteers", "Mustered 13–16 May 1898 at Hempstead.", "inf-reg-14", 115],
      [1898, 1898, "22nd New York Volunteer Infantry", "Volunteers", "Mustered 24 May 1898 at Hempstead.", "inf-reg-22", 116],
      [1898, 1898, "47th New York Volunteer Infantry", "Volunteers", "Mustered 24 May 1898 at Hempstead. Served in Puerto Rico that year.", "inf-reg-47", 117],
      [1898, 1898, "65th New York Volunteer Infantry", "Volunteers", "The Buffalo National Guard regiment entered federal service at Camp Black on 17 May 1898.", "inf-reg-65", 118],
      [1898, 1898, "69th New York Volunteer Infantry", "Volunteers", "Mustered 19 May 1898 at Hempstead.", "inf-reg-69", 119],
      [1898, 1898, "71st New York Volunteer Infantry", "Volunteers", "Mustered 10–12 May 1898 at Hempstead. Served in Cuba that year.", "inf-reg-71", 120],
      [1898, 1898, "201st New York Volunteer Infantry", "Volunteers", "Mustered 16–26 July 1898 at New York.", "inf-reg-201", 121],
      [1898, 1898, "202nd New York Volunteer Infantry", "Volunteers", "Mustered 19 July–8 August 1898 at Buffalo. Served in Cuba that year.", "inf-reg-202", 122],
      [1898, 1898, "203rd New York Volunteer Infantry", "Volunteers", "Mustered 15–25 July 1898 at New York.", "inf-reg-203", 123],
      [1898, 1898, "Troop A, New York Volunteer Cavalry", "Volunteers", "Mustered 20 May 1898 at Hempstead. Served in Puerto Rico that year.", "cav-co", 124],
      [1898, 1898, "Troop C, New York Volunteer Cavalry", "Volunteers", "Mustered 20 May 1898 at Hempstead. Served in Puerto Rico that year.", "cav-co", 125]
    ] },
    NC: { name: "North Carolina", units: [
      [1898, 1898, "1st North Carolina Volunteer Infantry", "Volunteers", "Mustered 3–11 May 1898 at Raleigh. Served in Cuba that year.", "inf-reg-1", 126],
      [1898, 1898, "2nd North Carolina Volunteer Infantry", "Volunteers", "Mustered 9–27 May 1898 at Raleigh.", "inf-reg-2", 127],
      [1898, 1898, "3rd North Carolina Volunteer Infantry", "Volunteers", "Black volunteers mustered at Fort Macon from May to July 1898.", "inf-reg-3", 128]
    ] },
    ND: { name: "North Dakota", units: [
      [1898, 1898, "1st North Dakota Volunteer Infantry", "Volunteers", "Mustered 13–16 May 1898 at Fargo. Served in the Philippines that year.", "inf-reg-1", 129]
    ] },
    OH: { name: "Ohio", units: [
      [1898, 1898, "1st Battalion, Ohio Volunteer Artillery", "Volunteers", "Mustered 11 May 1898 at Columbus.", "art-bn-1", 130],
      [1898, 1898, "1st Ohio Volunteer Cavalry", "Volunteers", "Mustered 9–10 May 1898 in Ohio.", "cav-reg-1", 131],
      [1898, 1898, "1st Ohio Volunteer Infantry", "Volunteers", "Mustered 6 May–30 June 1898 at Columbus.", "inf-reg-1", 132],
      [1898, 1898, "2nd Ohio Volunteer Infantry", "Volunteers", "Mustered 10 May–30 June 1898 at Columbus.", "inf-reg-2", 133],
      [1898, 1898, "3rd Ohio Volunteer Infantry", "Volunteers", "Mustered 10 May–30 June 1898 at Columbus.", "inf-reg-3", 134],
      [1898, 1898, "4th Ohio Volunteer Infantry", "Volunteers", "Mustered 9–16 May 1898 at Columbus. Served in Puerto Rico that year.", "inf-reg-4", 135],
      [1898, 1898, "5th Ohio Volunteer Infantry", "Volunteers", "Mustered 11 May–30 June 1898 at Columbus.", "inf-reg-5", 136],
      [1898, 1898, "6th Ohio Volunteer Infantry", "Volunteers", "Mustered 12 May–2 July 1898 at Columbus. Served in Cuba in 1899.", "inf-reg-6", 137],
      [1898, 1898, "7th Ohio Volunteer Infantry", "Volunteers", "Mustered 13 May–30 June 1898 at Columbus.", "inf-reg-7", 138],
      [1898, 1898, "8th Ohio Volunteer Infantry", "Volunteers", "Mustered 13 May 1898 at Columbus. Served in Cuba that year.", "inf-reg-8", 139],
      [1898, 1898, "9th Ohio Volunteer Infantry Battalion", "Volunteers", "Major Charles Young led this Black National Guard battalion into federal service on 14 May 1898.", "inf-bn-9", 140],
      [1898, 1898, "10th Ohio Volunteer Infantry", "Volunteers", "Mustered 1–7 July 1898 at Columbus.", "inf-reg-10", 141]
    ] },
    OK: { name: "Oklahoma Territory", units: [
      [1898, 1898, "Oklahoma and Indian Territory Battalion, 1st Territorial Volunteer Infantry", "Volunteers", "The Oklahoma companies assembled at Fort Reno in 1898 and joined recruits from Muskogee in Indian Territory.", "inf-bn", 142]
    ] },
    OR: { name: "Oregon", units: [
      [1898, 1898, "2nd Oregon Volunteer Infantry", "Volunteers", "Mustered 7–15 May 1898 at Portland. Served in the Philippines that year.", "inf-reg-2", 143],
      [1898, 1898, "Battery A, Oregon Volunteer Light Artillery", "Volunteers", "Mustered 1 July 1898 at Portland.", "art-co", 144],
      [1898, 1898, "Battery B, Oregon Volunteer Light Artillery", "Volunteers", "Mustered 26 July 1898 at Portland.", "art-co", 145]
    ] },
    PA: { name: "Pennsylvania", units: [
      [1898, 1898, "1st Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 10–11 May 1898 at Mount Gretna.", "inf-reg-1", 146],
      [1898, 1898, "2nd Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 10–13 May 1898 at Mount Gretna.", "inf-reg-2", 147],
      [1898, 1898, "3rd Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 9 May–22 July 1898 in Pennsylvania.", "inf-reg-3", 148],
      [1898, 1898, "4th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 9 May–6 July 1898 in Pennsylvania. Served in Puerto Rico that year.", "inf-reg-4", 149],
      [1898, 1898, "5th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 11 May–20 July 1898 in Pennsylvania.", "inf-reg-5", 150],
      [1898, 1898, "6th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 10–13 May 1898 at Mount Gretna.", "inf-reg-6", 151],
      [1898, 1898, "8th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 11–12 May 1898 at Mount Gretna.", "inf-reg-8", 152],
      [1898, 1898, "9th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 11 May–12 July 1898 in Pennsylvania.", "inf-reg-9", 153],
      [1898, 1898, "10th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 11–12 May 1898 at Mount Gretna. Served in the Philippines that year.", "inf-reg-10", 154],
      [1898, 1898, "12th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 11–13 May 1898 at Mount Gretna.", "inf-reg-12", 155],
      [1898, 1898, "13th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 12–13 May 1898 at Mount Gretna.", "inf-reg-13", 156],
      [1898, 1898, "14th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 12 May 1898 at Mount Gretna.", "inf-reg-14", 157],
      [1898, 1898, "15th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 10–11 May 1898 at Mount Gretna.", "inf-reg-15", 158],
      [1898, 1898, "16th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 10 May and 18 July 1898 in Pennsylvania. Served in Puerto Rico that year.", "inf-reg-16", 159],
      [1898, 1898, "18th Pennsylvania Volunteer Infantry", "Volunteers", "Mustered 11–13 May 1898 at Mount Gretna.", "inf-reg-18", 160],
      [1898, 1898, "Governor's Troop, Pennsylvania Volunteer Cavalry", "Volunteers", "Mustered 13 May 1898 at Mount Gretna. Served in Puerto Rico that year.", "cav-co", 161],
      [1898, 1898, "Light Battery A, Pennsylvania Volunteer Artillery", "Volunteers", "Mustered 6 May 1898 at Mount Gretna. Served in Puerto Rico that year.", "art-co", 162],
      [1898, 1898, "Light Battery B, Pennsylvania Volunteer Artillery", "Volunteers", "Mustered 8 May 1898 at Mount Gretna. Served in Puerto Rico that year.", "art-co", 163],
      [1898, 1898, "Light Battery C, Pennsylvania Volunteer Artillery", "Volunteers", "Mustered 6 May 1898 at Mount Gretna. Served in Puerto Rico that year.", "art-co", 164],
      [1898, 1898, "Philadelphia City Troop, Pennsylvania Volunteer Cavalry", "Volunteers", "Mustered 7 May 1898 at Mount Gretna. Served in Puerto Rico that year.", "cav-co", 165],
      [1898, 1898, "Sheridan's Troop, Pennsylvania Volunteer Cavalry", "Volunteers", "Mustered 11 May 1898 at Mount Gretna. Served in Puerto Rico that year.", "cav-co", 166]
    ] },
    RI: { name: "Rhode Island", units: [
      [1898, 1898, "1st Rhode Island Volunteer Infantry", "Volunteers", "Mustered 10–17 May 1898 at Quonset Point.", "inf-reg-1", 167],
      [1898, 1898, "Light Battery A, Rhode Island Volunteer Artillery", "Volunteers", "Mustered at Quonset Point in June 1898.", "art-co", 168],
      [1898, 1898, "Light Battery B, Rhode Island Volunteer Artillery", "Volunteers", "Mustered at Quonset Point in June 1898.", "art-co", 168]
    ] },
    SC: { name: "South Carolina", units: [
      [1898, 1898, "1st South Carolina Volunteer Infantry", "Volunteers", "Mustered 10–26 May 1898 at Columbia.", "inf-reg-1", 169],
      [1898, 1898, "2nd South Carolina Volunteer Infantry", "Volunteers", "Mustered 14 May–23 August 1898 at Columbia. Served in Cuba in 1899.", "inf-reg-2", 170],
      [1898, 1898, "Heavy Battery, South Carolina Volunteer Artillery", "Volunteers", "Mustered 21 May 1898 at Columbia.", "art-co", 171]
    ] },
    SD: { name: "South Dakota", units: [
      [1898, 1898, "1st South Dakota Volunteer Infantry", "Volunteers", "Mustered 12–19 May 1898 at Sioux Falls. Served in the Philippines that year.", "inf-reg-1", 172]
    ] },
    TN: { name: "Tennessee", units: [
      [1898, 1898, "1st Tennessee Volunteer Infantry", "Volunteers", "Mustered at Nashville in May 1898 and served in the Philippines.", "inf-reg-1", 173],
      [1898, 1898, "2nd Tennessee Volunteer Infantry", "Volunteers", "Mustered 7–24 May 1898 at Nashville.", "inf-reg-2", 174],
      [1898, 1898, "3rd Tennessee Volunteer Infantry", "Volunteers", "Mustered 18–23 May 1898 at Nashville.", "inf-reg-3", 175],
      [1898, 1898, "4th Tennessee Volunteer Infantry", "Volunteers", "Mustered 1–13 July 1898 at Knoxville. Served in Cuba that year.", "inf-reg-4", 176]
    ] },
    TX: { name: "Texas", units: [
      [1898, 1898, "1st Texas Volunteer Cavalry", "Volunteers", "Mustered 14–15 May 1898 at Austin.", "cav-reg-1", 177],
      [1898, 1898, "1st Texas Volunteer Infantry", "Volunteers", "Mustered 10–12 May 1898 at Austin. Served in Cuba that year.", "inf-reg-1", 178],
      [1898, 1898, "2nd Texas Volunteer Infantry", "Volunteers", "Mustered 11–13 May 1898 at Austin.", "inf-reg-2", 179],
      [1898, 1898, "3rd Texas Volunteer Infantry", "Volunteers", "Mustered 6–14 May 1898 at Austin.", "inf-reg-3", 180],
      [1898, 1898, "4th Texas Volunteer Infantry", "Volunteers", "Mustered 8–30 July 1898 at Houston.", "inf-reg-4", 181]
    ] },
    UT: { name: "Utah", units: [
      [1898, 1898, "1st Troop, Utah Volunteer Cavalry", "Volunteers", "Mustered 12 May 1898 at Fort Douglas.", "cav-co-1", 182],
      [1898, 1898, "Utah Volunteer Light Artillery Battalion", "Volunteers", "Batteries A and B served in the Philippines. Battery C mustered at Fort Douglas in July 1898.", "art-bn", 183]
    ] },
    VT: { name: "Vermont", units: [
      [1898, 1898, "1st Vermont Volunteer Infantry", "Volunteers", "Mustered 16 May 1898 at Burlington.", "inf-reg-1", 184]
    ] },
    VA: { name: "Virginia", units: [
      [1898, 1898, "2nd Virginia Volunteer Infantry", "Volunteers", "Mustered 11–21 May 1898 at Richmond.", "inf-reg-2", 185],
      [1898, 1898, "3rd Virginia Volunteer Infantry", "Volunteers", "Mustered 13–26 May 1898 at Richmond.", "inf-reg-3", 186],
      [1898, 1898, "4th Virginia Volunteer Infantry", "Volunteers", "Mustered 9–25 May 1898 at Richmond. Served in Cuba that year.", "inf-reg-4", 187],
      [1898, 1898, "6th Virginia Volunteer Infantry", "Volunteers", "Two battalions of Black militia volunteers entered federal service and formed this regiment in 1898.", "inf-reg-6", 188]
    ] },
    WA: { name: "Washington", units: [
      [1898, 1898, "1st Washington Volunteer Infantry", "Volunteers", "Mustered 6–13 May 1898 at Tacoma. Served in the Philippines that year.", "inf-reg-1", 189],
      [1898, 1898, "Washington Volunteer Infantry Battalion", "Volunteers", "Mustered 2–15 July 1898 at Tacoma.", "inf-bn", 190]
    ] },
    WV: { name: "West Virginia", units: [
      [1898, 1898, "1st West Virginia Volunteer Infantry", "Volunteers", "Mustered 7–14 May 1898 at Charleston.", "inf-reg-1", 191],
      [1898, 1898, "2nd West Virginia Volunteer Infantry", "Volunteers", "Mustered 25 June–30 July 1898 at Charleston.", "inf-reg-2", 192]
    ] },
    WI: { name: "Wisconsin", units: [
      [1898, 1898, "1st Wisconsin Volunteer Infantry", "Volunteers", "Mustered 14 May 1898 at Milwaukee.", "inf-reg-1", 193],
      [1898, 1898, "2nd Wisconsin Volunteer Infantry", "Volunteers", "Mustered 12 May 1898 at Milwaukee. Served in Puerto Rico that year.", "inf-reg-2", 194],
      [1898, 1898, "3rd Wisconsin Volunteer Infantry", "Volunteers", "Mustered 11 May 1898 at Milwaukee. Served in Puerto Rico that year.", "inf-reg-3", 195],
      [1898, 1898, "4th Wisconsin Volunteer Infantry", "Volunteers", "Mustered 11 July 1898 at Milwaukee.", "inf-reg-4", 196],
      [1898, 1898, "Wisconsin Volunteer Light Battery", "Volunteers", "Mustered 9 July 1898 at Milwaukee.", "art-co", 197]
    ] },
    WY: { name: "Wyoming", units: [
      [1898, 1898, "1st Wyoming Volunteer Infantry Battalion", "Volunteers", "Four companies left Cheyenne in May 1898 for service in the Philippines.", "inf-bn-1", 198],
      [1898, 1898, "Wyoming Volunteer Light Battery", "Volunteers", "Mustered 16 June 1898 at Cheyenne. Served in the Philippines that year.", "art-co", 199]
    ] },
  }
};
