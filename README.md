# 📧 Email Signature Builder

Ein professioneller E-Mail-Signatur-Generator mit Live-Vorschau und mehreren vorgefertigten Layouts.

## 🚀 Features

### ✨ **Live-Vorschau**
- Sofortige Aktualisierung bei Änderungen
- Responsive Design für alle Bildschirmgrößen
- Realistische Darstellung der finalen Signatur
- **Layout-Auswahl direkt über der Vorschau** für bessere Übersichtlichkeit

### 📝 **Erweiterte Eingabefelder**
- **Name**: Vollständiger Name
- **Titel/Position**: Berufsbezeichnung oder Position
- **Adresse**: Mehrzeilige Eingabe für Firmenadresse
- **📞 Telefon**: Separates Eingabefeld mit konfigurierbaren Präfixen
- **📧 E-Mail**: Separates Eingabefeld mit mailto-Link und Präfixen
- **🌐 Website**: Separates Eingabefeld mit automatischer Link-Erstellung
- **🎛️ Präfix-System**: Wählbare Präfixe (Tel:/Telefon:/Phone:/M:/Mobil: etc.)

### 🔧 **Neue Kontaktfeld-Features**
- **Separate Eingabefelder**: Telefon, E-Mail und Website als individuelle Felder
- **Anpassbare Präfixe**: 
  - **Telefon**: Tel:, Telefon:, Phone:, M:, Mobil:, Mobile:, T:
  - **E-Mail**: E-Mail:, Email:, Mail:, @:
  - **Website**: Web:, Website:, URL:, Link:, www:
- **Toggle-Option**: Präfixe können ein-/ausgeblendet werden
- **Automatische Links**: Mailto-, Tel- und Website-Links werden automatisch generiert

### 🎨 **Erweiterte Formatierung**
- **Farbschema**: Primär- und Sekundärfarben individuell anpassbar
- **🔤 Schriftarten**: Web-sichere Schriftarten für Haupt- und Nebentext wählbar
  - **Haupttext (Name)**: Arial, Times New Roman, Georgia, Trebuchet MS, Verdana, Courier New, Helvetica, Lucida Sans, Tahoma, Palatino
  - **Nebentext (Titel/Kontakt)**: Separate Schriftart-Auswahl für Titel und Kontaktinformationen
- **Logo-Integration**: Absolute URLs mit Platzhalter-Standard
- **Responsive Layouts**: Automatische Anpassung an verschiedene Bildschirmgrößen

### 🖼️ **Vorgefertigte Layouts**

#### 1. **Classic Layout** 🖼️
- Logo links, Text rechts
- Professioneller Standard-Look
- Ideal für Unternehmen

#### 2. **Modern Layout** 🎨
- Logo oben, Text darunter
- Zeitgemäßes Design
- Gut für kreative Branchen

#### 3. **Minimal Layout** ✨
- Farbiger linker Rand als Akzent
- Rundes Logo unten
- Sauberer, moderner Look

#### 4. **Professional Card** 📋
- Card-Style mit Rahmen und Hintergrund
- Logo links in separatem Bereich
- Business-like Erscheinung

### 🌍 **Logo-Integration**
- **Absolute URLs erforderlich**: Funktioniert in allen E-Mail-Clients
- **Standard-Platzhalter**: `https://placehold.co/` für alle Layouts
- **Empfohlene Größen**:
  - Classic/Card: 80x40px - 120x60px
  - Modern: 120x60px - 180x90px
  - Minimal: 60x60px (quadratisch)

## 🎨 **Farbsystem**

### **Primärfarbe** (Standard: #3498db)
- Name und Hauptakzente
- Rahmen und Hervorhebungen
- Logo-Platzhalter-Hintergrund

### **Sekundärfarbe** (Standard: #7f8c8d)
- Titel/Position
- Sekundäre Textelemente
- Subtile Akzente

## 📋 **Copy-Funktion**

### **Kompatibilität**
- ✅ **Gmail**: HTML-Format wird korrekt übernommen
- ✅ **Outlook**: Unterstützt alle Layouts und Formatierungen
- ✅ **Apple Mail**: Vollständige HTML-Kompatibilität
- ✅ **Thunderbird**: Alle Features verfügbar

### **Verwendung**
1. Signatur anpassen und Live-Vorschau prüfen
2. "📋 Signatur kopieren" klicken
3. In E-Mail-Client einfügen (Strg+V)
4. Als Standard-Signatur speichern

## 💾 **Einstellungen & Speicherung**

### **Auto-Speicherung**
- Automatisches Speichern bei Änderungen
- Debounced (1 Sekunde Verzögerung)
- Verwendung von localStorage
- **Speichert alle neuen Kontaktfelder und Präfix-Einstellungen**

### **Manuelle Funktionen**
- **💾 Einstellungen speichern**: Explizites Speichern aller Eingaben
- **🔄 Zurücksetzen**: Alle Felder löschen
- **Einstellungen laden**: Beim Seitenaufruf automatisch
- **Präfix-Persistierung**: Gewählte Präfixe werden gespeichert

## 🎨 **Benutzerfreundlichkeit**

### **Verbesserte Layout-Auswahl**
- **Prominente Positionierung**: Layout-Buttons direkt über der Vorschau
- **Erweiterte Button-Optik**: Größere, ansprechendere Layout-Buttons
- **Hover-Effekte**: Visuelle Rückmeldung beim Überfahren
- **Bessere Übersichtlichkeit**: Klare Trennung zwischen Eingabe und Vorschau

### **Optimierte Kontaktfeld-Organisation**
- **Integrierte Präfix-Auswahl**: Präfix-Dropdowns direkt links neben den jeweiligen Eingabefeldern
- **Smart Toggle-System**: Präfixe können deaktiviert werden (Dropdown bleibt sichtbar aber inaktiv)
- **Übersichtliche Anordnung**: Telefon-, E-Mail- und Website-Felder mit ihren Präfixen auf einen Blick
- **Bessere Usability**: Keine versteckten Einstellungen, alles ist immer sichtbar und erreichbar

### **Web-sichere Schriftarten**
- **Umfangreiche Auswahl**: 10 verschiedene web-sichere Schriftarten verfügbar
- **Separate Kontrolle**: Verschiedene Schriftarten für Haupt- und Nebentext möglich
- **E-Mail-Client Kompatibilität**: Alle Schriftarten funktionieren in allen gängigen E-Mail-Programmen

## 🛠️ **Technische Details**

### **Dateien**
- `index.html`: Hauptdatei (kann direkt über Pfad geöffnet werden)
- Standalone-Lösung (keine externen Abhängigkeiten)

### **Browser-Kompatibilität**
- Chrome/Edge: Vollständige Unterstützung
- Firefox: Alle Features verfügbar
- Safari: HTML-Copy funktioniert
- Mobile Browser: Responsive Design

### **Sicherheit**
- Nur lokale Speicherung (localStorage)
- Keine Server-Kommunikation
- HTTPS-URLs für Logos empfohlen

## 🔧 **Anpassungen**

### **Weitere Layouts hinzufügen**
```javascript
// Neues Layout in updatePreview() Funktion:
case 'newlayout':
    signatureHtml = `
        <div class="layout-newlayout">
            <!-- HTML Structure -->
        </div>
    `;
    break;
```

### **CSS-Styling erweitern**
```css
.layout-newlayout {
    /* Custom styles */
}
```

### **Zusätzliche Felder**
```html
<div class="form-group">
    <label for="newField">Neues Feld</label>
    <input type="text" id="newField" placeholder="Eingabe">
</div>
```

## 🎯 **Best Practices**

### **Logo-Optimierung**
- **Dateigröße**: Unter 100KB für E-Mail-Kompatibilität
- **Format**: PNG oder JPG
- **Hosting**: Zuverlässiger Server mit HTTPS
- **Alt-Text**: Immer aussagekräftig

### **Text-Formatierung**
- **Kurz und prägnant**: Maximal 4-5 Zeilen
- **Konsistente Formatierung**: Einheitliche Schriftgrößen
- **Kontaktdaten priorisieren**: Wichtigste Infos zuerst

### **Farbwahl**
- **Kontrast beachten**: Lesbarkeit auf allen Geräten
- **Corporate Design**: Firmenfarben verwenden
- **E-Mail-Client-Test**: In verschiedenen Programmen prüfen

## 🚀 **Schnellstart**

1. **Datei öffnen**: `index.html` im Browser öffnen
2. **Grunddaten eingeben**: Name, Titel in der linken Spalte ausfüllen
3. **Adresse**: Firmenadresse im Adressfeld eingeben
4. **Kontaktdaten**: Separate Felder für Telefon, E-Mail und Website ausfüllen
5. **Präfixe anpassen**: Direkt links neben jedem Kontaktfeld die gewünschten Präfixe auswählen (Tel:, E-Mail:, Web:)
6. **Schriftarten wählen**: Separate web-sichere Schriftarten für Haupt- und Nebentext auswählen
7. **Layout wählen**: In der rechten Spalte über der Vorschau eines der 4 Designs auswählen
8. **Farben anpassen**: Primär- und Sekundärfarbe nach Bedarf wählen
9. **Logo hinzufügen**: Absolute URL zum Logo-Bild eingeben
10. **Kopieren**: "📋 Signatur kopieren" verwenden
11. **Einfügen**: In E-Mail-Programm als HTML einfügen

## 📞 **Support**

Bei Fragen oder Problemen:
- Prüfen Sie die Browser-Konsole auf Fehlermeldungen
- Testen Sie verschiedene Logo-URLs
- Verwenden Sie HTTPS-URLs für externe Ressourcen
- Prüfen Sie die E-Mail-Client-spezifische Darstellung
- **Neue Features**: Separierte Kontaktfelder und Schriftarten funktionieren in allen E-Mail-Clients
- **Präfix-Toggle**: Wenn deaktiviert, werden Präfixe in der Signatur ausgeblendet, Dropdowns bleiben aber verfügbar

---

**Erstellt für professionelle E-Mail-Signaturen** | **Version 2.1** | **November 2025**