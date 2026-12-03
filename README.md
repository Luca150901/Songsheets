# Song Sheets

Chord Sheets, Sets und Tonarten für die Band – als Web-App, die auf iPad, iPhone und Computer wie eine App läuft, auch offline.

## Auf GitHub veröffentlichen

1. Auf github.com einloggen → oben rechts **+** → **New repository**.
2. Name: `songsheets`, **Public**, dann **Create repository**.
3. Auf der leeren Projektseite: **uploading an existing file** anklicken.
4. Den **Inhalt** dieses Ordners hineinziehen (alle Dateien und die Ordner `fonts` und `icons`, nicht den Ordner `songsheets` selbst) → **Commit changes**.
5. **Settings** → links **Pages** → bei *Branch* `main` und `/ (root)` wählen → **Save**.
6. Nach 1–2 Minuten ist die App erreichbar unter
   `https://DEIN-GITHUB-NAME.github.io/songsheets/`

> Die Datei `.nojekyll` ist im Finder versteckt. Sie ist nicht zwingend nötig – fehlt sie, funktioniert die App trotzdem.

## Auf iPad / iPhone installieren

1. Den Link in **Safari** öffnen.
2. **Teilen** → **Zum Home-Bildschirm** → **Hinzufügen**.
3. Ab jetzt immer über das Icon starten: Vollbild, offline, eigener Speicher.

## Songs

- Die Songs werden **nur auf dem jeweiligen Gerät** gespeichert, nicht auf GitHub. Liedtexte landen dadurch nie öffentlich im Internet.
- Austausch zwischen Geräten oder mit der Band: **Backup sichern / laden** (links unten in der Liste).
- Ab und zu ein Backup in iCloud Drive sichern.

## Updates

Neue `index.html` auf GitHub hochladen (gleiche Datei ersetzen). Die Geräte holen sich die neue Version beim nächsten Öffnen mit Internet.
Bei Änderungen an Schriften oder Icons in `sw.js` die Zeile `VERSION` hochzählen, z. B. `songsheets-v2`.
