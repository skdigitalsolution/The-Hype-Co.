# Desktop measurements

All measurements in CSS pixels. Heights include shared footer. Travel is the wrapper limit. Header height is independent of flow. Lines count text baselines per title block. The links open settled views.

|Viewport|Height|Travel|Header|Title size / leading|Lines|Title inset|Hero art|Intro width|Team cols|
|---|---:|---:|---:|---|---|---:|---|---:|---:|
|[1920x1080](references/desktop/1920x1080-settled.jpg)|10937|9857|99|213.3 / 170.7|1 + 1|27|881×615|424|3|
|[1440x900](references/desktop/1440x900-settled.jpg)|8622|7722|74|160 / 128|1 + 1|20|661×462|318|3|
|[1280x800](references/desktop/1280x800-settled.jpg)|7695|6895|66|142.2 / 113.8|1 + 1|18|587×410|282|3|

## Vertical map

Hero height reaches the story wrapper. The story column includes path whitespace around the two inner panels. Remaining cells show top / height. Rounded boundaries can differ by one pixel.

|Viewport|Hero|Story|Panel 1|Panel 2|Team|Gallery|Rules|Scope|Footer|
|---|---|---|---|---|---|---|---|---|---|
|[1920x1080](references/measurements/1920x1080-settled.json)|1085|1085 / 2912|1831 / 699|2957 / 656|3997 / 1323|5320 / 1571|6890 / 2055|8945 / 912|9857 / 1080|
|[1440x900](references/measurements/1440x900-settled.json)|814|814 / 2312|1374 / 592|2286 / 552|3126 / 992|4118 / 1178|5296 / 1740|7036 / 686|7722 / 900|
|[1280x800](references/measurements/1280x800-settled.json)|723|723 / 2086|1221 / 556|2062 / 491|2809 / 882|3691 / 1047|4738 / 1547|6285 / 611|6895 / 800|

## Rendered boxes

|Viewport|Story art 1|Story art 2|First card|Portrait|Tile|Value row|Pill field|First pill|
|---|---|---|---|---|---|---|---|---|
|1920x1080|476×497|512×473|598×829|578×663|533×533|1869×432|1872×360|291×74|
|1440x900|403×421|431×398|449×622|433×496|400×400|1402×360|1404×272|219×56|
|1280x800|379×396|383×354|399×553|385×441|356×356|1246×320|1248×243|194×50|

At 1440 the left title starts x20 y96 and spans 1388px. The second starts y224 in a 1280px box. Text aligns toward opposite ends. The first story row gap is 64px. Card origins 18, 495 and 971 imply gaps of roughly 28px. The gallery uses 8px gaps and the pill field 16px. The first pill has a 100px radius. No main video box was measured. Preserve fluid margins, using the project gutter clamp and 120rem container with full-bleed bands. Do not force reference line lengths onto the licensed substitutes.
