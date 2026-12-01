# Geschenkbox: neue Optionen und Preise

## Was sich ändert
Bei allen Geschenkbox-Produkten (aktuell 2) gibt es künftig genau diese zwei Optionen im Auswahlfeld „Box-Inhalt":

| Option | Normalpreis | Rabatt | Jetzt |
|---|---|---|---|
| Kraftpapier Box Set | 20,00 € | 30 % | 14,00 € |
| Box ohne Glasröh/en | 16,00 € | 30 % | 11,20 € |

- Die alte Option „Nur Trockenblumen" wird ausgeblendet (nicht gelöscht, alte Bestellungen bleiben lesbar).
- „Box ohne Glasröh/en" wird wie auf Etsy als Standard vorausgewählt.
- Neue Geschenkbox-Produkte über „+ Neues Produkt" bekommen automatisch dieselben zwei Optionen mit diesen Preisen.
- Die Option „Variante 3,5 cm" und das Namensfeld bleiben unverändert.

## Technische Details
- Daten: in product_size_variants für beide Geschenkbox-Produkte „Kraftpapier-Box Set" umbenennen zu „Kraftpapier Box Set", 2000 Cent / 30 %; neue Zeile „Box ohne Glasröh/en" 1600 Cent / 30 %, is_default; „Nur Trockenblumen" is_active=false.
- Code: Standardvarianten für Kategorie geschenkbox in adminCreateProduct anpassen.
- Prüfung: Produktseite im Browser öffnen, beide Optionen und Preise kontrollieren.
