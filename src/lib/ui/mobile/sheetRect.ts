import type { Size } from '../../content/types'
import { MENU_BAR_H } from '../../geometry/layout'
import type { Rect } from '../../windows/windows.svelte'

const EDGE = 8
const GAP_BELOW_MENU = 14
const STACK_OFFSET = 14
const GRAB_BAR_EXTRA_HEIGHT = 14

export function sheetRect(size: Size, vp: Size, level: number): Rect {
  const y = MENU_BAR_H + GAP_BELOW_MENU + level * STACK_OFFSET
  const w = Math.min(size.w, vp.w - 2 * EDGE)
  const h = Math.min(size.h + GRAB_BAR_EXTRA_HEIGHT, vp.h - y - EDGE)
  return { x: Math.round((vp.w - w) / 2), y, w, h }
}
