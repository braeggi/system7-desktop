import { describe, expect, it } from 'vitest'
import { sheetRect } from '../../src/lib/ui/mobile/sheetRect'

const iphone = { w: 390, h: 664 }

describe('sheetRect', () => {
  it('behält kleine Fenster in ihrer Größe und stellt sie mittig unter die Menüleiste', () => {
    expect(sheetRect({ w: 360, h: 240 }, iphone, 0)).toEqual({ x: 15, y: 36, w: 360, h: 254 })
  })

  it('gibt dem höheren Fensterkopf mit Greifbalken Platz, damit der Inhalt gleich groß bleibt', () => {
    expect(sheetRect({ w: 300, h: 200 }, iphone, 0).h).toBe(214)
  })

  it('macht zu breite Fenster so schmal, dass links und rechts ein Rand bleibt', () => {
    expect(sheetRect({ w: 560, h: 480 }, iphone, 0)).toMatchObject({ x: 8, w: 374, h: 494 })
  })

  it('macht zu hohe Fenster so niedrig, dass unten ein Rand bleibt', () => {
    expect(sheetRect({ w: 300, h: 900 }, iphone, 0)).toMatchObject({ y: 36, h: 620 })
  })

  it('setzt ein Dokument aus einem Ordner etwas tiefer, damit der Ordner sichtbar bleibt', () => {
    expect(sheetRect({ w: 360, h: 240 }, iphone, 1).y).toBe(50)
  })
})
