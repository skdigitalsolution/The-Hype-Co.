# Responsive evidence

All measurements in CSS pixels. Heights include shared footer. Travel is the wrapper limit. Header height is independent of flow. Lines count text baselines per title block. The links open settled views.

|Viewport|Height|Travel|Header|Title size / leading|Lines|Title inset|Hero art|Intro width|Team cols|
|---|---:|---:|---:|---|---|---:|---|---:|---:|
|[1024x768](references/tablet/1024x768-settled.jpg)|6577|5809|55|113.8 / 91|1 + 1|14|470×328|226|3|
|[768x1024](references/tablet/768x1024-settled.jpg)|7357|6333|68|117.9 / 94.3|1 + 2|18|304×212|195|3|
|[767x844](references/mobile/767x844-settled.jpg)|8839|7995|109|178.5 / 142.8|2 + 3|28|353×247|231|3|
|[568x320](references/mobile/568x320-settled.jpg)|5910|5590|81|132.2 / 105.8|2 + 3|21|262×183|171|3|
|[430x932](references/mobile/430x932-settled.jpg)|7850|6918|86|70.6 / 56.5|2 + 2|0|200×140|127|1|
|[390x844](references/mobile/390x844-settled.jpg)|7118|6274|78|64 / 51.2|2 + 2|0|181×127|115|1|
|[375x812](references/mobile/375x812-settled.jpg)|6847|6035|75|61.5 / 49.2|2 + 2|0|174×122|111|1|
|[320x568](references/mobile/320x568-settled.jpg)|5448|4880|64|52.5 / 42|2 + 2|0|149×104|94|1|

## Vertical map

Hero height reaches the story wrapper. The story column includes path whitespace around the two inner panels. Remaining cells show top / height. Rounded boundaries can differ by one pixel.

|Viewport|Hero|Story|Panel 1|Panel 2|Team|Gallery|Rules|Scope|Footer|
|---|---|---|---|---|---|---|---|---|---|
|[1024x768](references/measurements/1024x768-settled.json)|579|579 / 1679|977 / 456|1660 / 393|2258 / 705|2963 / 838|3801 / 1519|5319 / 490|5809 / 768|
|[768x1024](references/measurements/768x1024-settled.json)|569|569 / 1420|864 / 327|1485 / 282|1988 / 776|2764 / 763|3528 / 2030|5558 / 775|6333 / 1024|
|[767x844](references/measurements/767x844-settled.json)|1072|1072 / 1717|1429 / 390|2087 / 345|2789 / 1073|3862 / 939|4802 / 1655|6457 / 1538|7995 / 844|
|[568x320](references/measurements/568x320-settled.json)|794|794 / 1271|1058 / 289|1545 / 256|2065 / 795|2860 / 696|3556 / 595|4150 / 1145|5295 / 320|
|[430x932](references/measurements/430x932-settled.json)|535|535 / 812|693 / 203|985 / 202|1346 / 1993|3340 / 743|4082 / 1891|5974 / 945|6918 / 932|
|[390x844](references/measurements/390x844-settled.json)|485|485 / 736|629 / 184|893 / 184|1221 / 1808|3029 / 674|3702 / 1712|5415 / 860|6274 / 844|
|[375x812](references/measurements/375x812-settled.json)|466|466 / 708|605 / 177|859 / 177|1174 / 1738|2912 / 648|3560 / 1648|5208 / 827|6035 / 812|
|[320x568](references/measurements/320x568-settled.json)|398|398 / 604|516 / 151|733 / 151|1002 / 1483|2485 / 553|3038 / 1132|4170 / 709|4880 / 568|

## Rendered boxes

|Viewport|Story art 1|Story art 2|First card|Portrait|Tile|Value row|Pill field|First pill|
|---|---|---|---|---|---|---|---|---|
|1024x768|310×324|306×283|319×442|309×354|284×284|997×307|998×196|156×40|
|768x1024|310×327|220×203|235×492|221×340|236×236|733×410|735×450|201×52|
|767x844|231×241|227×210|228×681|206×424|268×268|714×338|717×1173|304×77|
|568x320|171×178|168×156|169×504|153×314|198×198|529×128|531×875|226×58|
|430x932|132×139|93×86|330×552|314×478|212×212|412×373|412×656|181×47|
|390x844|120×126|85×78|299×501|283×432|192×192|374×338|374×598|164×43|
|375x812|115×121|82×75|288×482|274×417|185×185|360×325|360×576|158×41|
|320x568|71×74|70×64|246×411|234×356|158×158|307×227|307×495|135×35|

- 1024 retains desktop composition. 768 keeps visible links but wraps the second title block. At 767 a hamburger replaces them and the much larger five-line title pushes the illustration below the fold. The three cards still sit across at 767 and 568. At 430, 390, 375 and 320 they form one column.
- At 390 the story copy computes to 11.56px with 14.45px leading. The reference still puts art beside copy. Switch to readable stacked articles if needed. Gallery remains two rows. Rules remain sticky. There is no measured wholesale mobile motion removal. On a short screen avoid trapping text behind sticky rows.
- 568 landscape is an outlier. The title exceeds one screen. The footer starts at 5295 with a 320px box, yet scrollable content extends to 5910. Its last capture is largely blank. Allow intrinsic footer height and disable decorative stacking where content cannot fit.
- Taps opened the mobile drawer and contact. A portrait tap opens details. Preserve visible labels without hover and avoid replicating tiny touch targets. Emulation cannot certify physical iOS browser chrome, safe areas or momentum.
