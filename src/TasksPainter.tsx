import * as React from 'react'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { CSSProperties } from 'react'


export interface ColorLabel {
  id: string
  name: string
  description: string
  color: string
  icon: string
}


export interface MarkerPosition {
  top?: number | string
  right?: number | string
  bottom?: number | string
  left?: number | string
}

interface LabelDto {
  id: string
  name: string
  description: string
  hexColor: string
}

interface ApiResponse<T> {
  success: boolean
  code?: string
  data: T
}

interface TasksPainterService {
  getLabels(): Promise<ApiResponse<LabelDto[]>>
  createLabel(data: {
    name: string
    description: string
    hexColor: string
  }): Promise<ApiResponse<LabelDto>>
  editLabel(data: {
    labelId: string
    name: string
    description: string
    hexColor: string
  }): Promise<ApiResponse<LabelDto>>
  deleteProfileLabel(data: {
    labelId: string
  }): Promise<ApiResponse<LabelDto | null>>
  addLabel(data: {
    cardId: string
    labelId: string
  }): Promise<ApiResponse<LabelDto>>
  deleteLabel(data: {
    cardId: string
    labelId: string
  }): Promise<ApiResponse<LabelDto | null>>
  getCardLabels(cardId: string): Promise<ApiResponse<LabelDto[]>>
}

type GlobalWithServices = {
  ServicesCollection?: { tasksPainterService?: TasksPainterService }
}

function unwrap<T>(response: ApiResponse<T> | null | undefined): T {
  if (!response || !response.success) {
    const code = response && response.code ? response.code : 'Unknown'
    const error = new Error(code)
    ;(error as Error & { code?: string }).code = code
    throw error
  }
  return response.data
}

const MAX_DESCRIPTION = 250
const DEFAULT_COLOR = '#2563eb'
const DEFAULT_ICON = '💼'


const VIEWPORT_PADDING = 12
const TRIGGER_GAP = 8

const ICON_DELIMITER_START = '<![ICON['
const ICON_DELIMITER_END = ']]>'


const PRESET_COLORS = [
  '#2563eb', '#0891b2', '#14b8a6', '#16a34a', '#84cc16', '#f59e0b',
  '#f97316', '#ef4444', '#e11d48', '#ec4899', '#a855f7', '#6366f1',
] as const

const THEME_STORAGE_KEY = 'color-marker-theme'
type MarkerTheme = 'dark' | 'light'

function loadTheme(): MarkerTheme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'light'
      ? 'light'
      : 'dark'
  } catch {
    return 'dark'
  }
}


function parseIconInput(raw: string): {
  icon: string | null
  error: string | null
} {
  const value = raw.trim()
  if (!value) return { icon: null, error: null }

  let candidate = value
  const uPlus = value.match(/^U\+([0-9A-Fa-f]{1,6})$/i)
  const uBrace = value.match(/^\\u\{([0-9A-Fa-f]{1,6})\}$/i)
  const uShort = value.match(/^\\u([0-9A-Fa-f]{4})$/i)
  const hex = uPlus?.[1] ?? uBrace?.[1] ?? uShort?.[1]

  if (hex) {
    const codePoint = Number.parseInt(hex, 16)
    const isSurrogate = codePoint >= 0xd800 && codePoint <= 0xdfff
    if (codePoint > 0x10ffff || isSurrogate) {
      return { icon: null, error: 'Недопустимый код символа' }
    }
    candidate = String.fromCodePoint(codePoint)
  }

  if (!hex && /^[A-Za-z0-9]+$/.test(candidate)) {
    return { icon: null, error: 'Введите emoji или код вида U+1F680' }
  }

  const hasControlChar = Array.from(candidate).some((ch) => {
    const code = ch.codePointAt(0) ?? 0
    return code <= 0x1f || code === 0x7f
  })
  if (hasControlChar) {
    return { icon: null, error: 'Недопустимый символ' }
  }
  if (/\s/.test(candidate)) {
    return { icon: null, error: 'Введите одну иконку без пробелов' }
  }
  if (Array.from(candidate).length > 12) {
    return { icon: null, error: 'Слишком длинная последовательность' }
  }
  return { icon: candidate, error: null }
}


const ICON_OPTIONS = [
  '💼', '📞', '📧', '📅', '💰', '📦',
  '❓', '🎯', '⏰', '⚠️', '✅', '❗',
  '📌', '🔥', '⭐', '🚀', '💡', '🔔',
] as const

function toCssValue(value?: number | string): string | undefined {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

function isValidHex(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value)
}


function encodeDescription(description: string, icon: string): string {
  return `${ICON_DELIMITER_START}${encodeURIComponent(icon)}${ICON_DELIMITER_END}${description}`
}


function decodeDescription(raw: string): { icon: string; description: string } {
  const text = raw ?? ''
  if (text.startsWith(ICON_DELIMITER_START)) {
    const end = text.indexOf(ICON_DELIMITER_END, ICON_DELIMITER_START.length)
    if (end !== -1) {
      const encoded = text.slice(ICON_DELIMITER_START.length, end)
      let icon = DEFAULT_ICON
      try {
        const decoded = decodeURIComponent(encoded)
        if (decoded) icon = decoded
      } catch {
        icon = DEFAULT_ICON
      }
      return {
        icon,
        description: text.slice(end + ICON_DELIMITER_END.length),
      }
    }
  }
  return { icon: DEFAULT_ICON, description: text }
}


function dtoToLabel(dto: LabelDto): ColorLabel {
  const { icon, description } = decodeDescription(dto.description)
  return {
    id: dto.id,
    name: dto.name.trim().toLowerCase(),
    description: description.trim().toLowerCase().slice(0, MAX_DESCRIPTION),
    color: dto.hexColor.trim().toLowerCase(),
    icon,
  }
}

function wildcardToRegExp(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&')
  const source = escaped.replace(/\*/g, '.*').replace(/\?/g, '.')
  return new RegExp(source, 'i')
}

function matchesQuery(label: ColorLabel, query: string): boolean {
  const trimmed = query.trim()
  if (!trimmed) return true
  const regex = wildcardToRegExp(trimmed)
  return (
    regex.test(label.name) ||
    regex.test(label.description) ||
    regex.test(label.color)
  )
}

function hasCode(error: unknown, pattern: RegExp): boolean {
  if (typeof error !== 'object' || error === null) return false
  const code = (error as { code?: unknown }).code
  return typeof code === 'string' && pattern.test(code)
}

const MARKER_CSS_BASE = `
.marker-extension-trigger,
.marker-extension-trigger *,
.marker-extension-panel,
.marker-extension-panel * {
  box-sizing: border-box;
}

.marker-extension-trigger {
  position: fixed !important;
  z-index: 2147483001 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  width:48px;
  height: 48px;
  padding: 0;
  border: 1px solid #404040;
  border-radius: 12px;
  background: #171717;
  color: #60a5fa;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  line-height: 1;
  transition: color 0.15s, border-color 0.15s;
}
.marker-extension-trigger:hover {
  border-color: #3b82f6;
  color: #93c5fd;
}
.marker-extension-trigger svg {
  width: 24px;
  height: 24px;
  display: block;
}
.marker-extension-trigger-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  border-radius: 9999px;
  background: #3b82f6;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
}

.marker-extension-panel {
  position: fixed !important;
  z-index: 2147483000 !important;
  width: min(448px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  overflow-y: auto;
  padding: 20px;
  border: 1px solid #262626;
  border-radius: 16px;
  background: #171717;
  color: #e5e5e5;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
  font-family: ui-sans-serif, system-ui, 'Segoe UI', Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.4;
}
.marker-extension-panel button,
.marker-extension-panel input {
  font: inherit;
}

.marker-extension-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}
.marker-extension-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
}
.marker-extension-subtitle {
  margin: 4px 0 0;
  font-size: 14px;
  color: #737373;
}
.marker-extension-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.marker-extension-info {
  position: relative;
  display: inline-flex;
}
.marker-extension-icon-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid #525252;
  border-radius: 9999px;
  background: transparent;
  color: #a3a3a3;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
}
.marker-extension-icon-circle:hover,
.marker-extension-icon-circle:focus {
  border-color: #3b82f6;
  color: #60a5fa;
  outline: none;
}
.marker-extension-icon-circle svg {
  width: 16px;
  height: 16px;
  display: block;
}
.marker-extension-tooltip {
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 40;
  width: 256px;
  margin-top: 8px;
  padding: 10px;
  border: 1px solid #404040;
  border-radius: 8px;
  background: #262626;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
  font-size: 12px;
  line-height: 1.5;
  color: #d4d4d4;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s;
}
.marker-extension-tooltip p {
  margin: 0;
}
.marker-extension-tooltip p + p {
  margin-top: 4px;
}
.marker-extension-info:hover .marker-extension-tooltip,
.marker-extension-info:focus-within .marker-extension-tooltip {
  opacity: 1;
}
.marker-extension-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 9999px;
  background: transparent;
  color: #a3a3a3;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.marker-extension-close:hover {
  background: #262626;
  color: #e5e5e5;
}
.marker-extension-close svg {
  width: 16px;
  height: 16px;
  display: block;
}
`

const MARKER_CSS_FORM = `
.marker-extension-color-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.marker-extension-swatch {
  position: relative;
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border: 1px solid #404040;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}
.marker-extension-swatch-fill {
  position: absolute;
  inset: 0;
}
.marker-extension-swatch-icon {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  line-height: 1;
  pointer-events: none;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));
}
.marker-extension-swatch-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  opacity: 0;
  cursor: pointer;
}
.marker-extension-color-field {
  flex: 1;
  min-width: 0;
}
.marker-extension-label {
  display: block;
  margin-bottom: 4px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #737373;
}
.marker-extension-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #737373;
}
.marker-extension-label-count {
  letter-spacing: normal;
  text-transform: none;
}
.marker-extension-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #404040;
  border-radius: 8px;
  background: #262626;
  color: #f5f5f5;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
}
.marker-extension-input:focus {
  border-color: #3b82f6;
}
.marker-extension-input::placeholder {
  color: #525252;
}

.marker-extension-error-text {
  margin: 8px 0 0;
  font-size: 12px;
  color: #fb7185;
}
.marker-extension-field {
  margin-top: 16px;
}
.marker-extension-icon-grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: 6px;
}
.marker-extension-icon-btn {
  aspect-ratio: 1 / 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: #262626;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-icon-btn:hover {
  background: #404040;
}
.marker-extension-icon-btn.is-active {
  background: rgba(37, 99, 235, 0.2);
  box-shadow: 0 0 0 2px #3b82f6;
}
.marker-extension-fields {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.marker-extension-editing {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  border: 1px solid rgba(37, 99, 235, 0.3);
  border-radius: 8px;
  background: rgba(37, 99, 235, 0.1);
  font-size: 12px;
  color: #93c5fd;
}
.marker-extension-editing span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.marker-extension-editing-cancel {
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  color: #bfdbfe;
  font-weight: 500;
  cursor: pointer;
}
.marker-extension-editing-cancel:hover {
  text-decoration: underline;
}
.marker-extension-submit {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-submit.is-enabled {
  background: #2563eb;
  color: #ffffff;
}
.marker-extension-submit.is-enabled:hover {
  background: #3b82f6;
}
.marker-extension-submit.is-disabled {
  background: #262626;
  color: #737373;
  cursor: not-allowed;
}
.marker-extension-submit svg {
  width: 16px;
  height: 16px;
  display: block;
}
`

const MARKER_CSS_LIST = `
.marker-extension-dropdown {
  position: relative;
  margin-top: 16px;
}
.marker-extension-dropdown-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #404040;
  border-radius: 8px;
  background: #262626;
  color: #e5e5e5;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-dropdown-btn:hover {
  background: #404040;
}
.marker-extension-dropdown-label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.marker-extension-dropdown-count {
  padding: 2px 8px;
  border-radius: 9999px;
  background: #404040;
  font-size: 12px;
  color: #d4d4d4;
}
.marker-extension-chevron {
  width: 16px;
  height: 16px;
  display: block;
  transition: transform 0.15s;
}
.marker-extension-chevron.is-open {
  transform: rotate(180deg);
}
.marker-extension-dropdown-panel {
  margin-top: 8px;
  padding: 6px;
  border: 1px solid #262626;
  border-radius: 8px;
  background: #171717;
}
.marker-extension-search {
  padding: 4px;
}
.marker-extension-search-input {
  width: 100%;
  padding: 6px 10px;
  border: 1px solid #404040;
  border-radius: 6px;
  background: #262626;
  color: #f5f5f5;
  font-size: 12px;
  outline: none;
  transition: border-color 0.15s;
}
.marker-extension-search-input:focus {
  border-color: #3b82f6;
}
.marker-extension-search-input::placeholder {
  color: #525252;
}
.marker-extension-list-scroll {
  max-height: 224px;
  overflow-y: auto;
}
.marker-extension-empty {
  margin: 0;
  padding: 24px 12px;
  text-align: center;
  font-size: 14px;
  color: #737373;
}
.marker-extension-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.marker-extension-list-item {
  display: flex;
  align-items: center;
  gap: 4px;
}
.marker-extension-list-select {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-list-select:hover {
  background: #262626;
}
.marker-extension-list-swatch {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #404040;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1;
}
.marker-extension-list-text {
  min-width: 0;
  flex: 1;
}
.marker-extension-list-name {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 500;
  color: #f5f5f5;
}
.marker-extension-list-desc {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: #737373;
}
.marker-extension-list-color {
  flex-shrink: 0;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px;
  color: #737373;
}
.marker-extension-smallbtn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #737373;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.marker-extension-smallbtn svg {
  width: 16px;
  height: 16px;
  display: block;
}
.marker-extension-smallbtn.is-edit:hover {
  background: rgba(37, 99, 235, 0.1);
  color: #60a5fa;
}
.marker-extension-smallbtn.is-delete:hover {
  background: rgba(244, 63, 94, 0.1);
  color: #fb7185;
}
.marker-extension-confirm {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 6px 8px;
  border: none;
  border-radius: 8px;
  background: rgba(244, 63, 94, 0.15);
  color: #fb7185;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-confirm:hover {
  background: rgba(244, 63, 94, 0.25);
}
.marker-extension-alert-overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-radius: 16px;
  background: rgba(0, 0, 0, 0.6);
}
.marker-extension-alert {
  width: 100%;
  max-width: 320px;
  padding: 16px;
  border: 1px solid rgba(244, 63, 94, 0.4);
  border-radius: 12px;
  background: #171717;
  text-align: center;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
}
.marker-extension-alert-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #fb7185;
}
.marker-extension-alert-text {
  margin: 8px 0 0;
  font-size: 14px;
  color: #d4d4d4;
}
.marker-extension-alert-btn {
  margin-top: 16px;
  width: 100%;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: rgba(244, 63, 94, 0.15);
  color: #fda4af;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-alert-btn:hover {
  background: rgba(244, 63, 94, 0.25);
}
`

const MARKER_CSS_SELECTED = `
.marker-extension-selected {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.marker-extension-selected-preview {
  display: flex;
  align-items: center;
  gap: 12px;
}
.marker-extension-selected-swatch {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #404040;
  border-radius: 12px;
  font-size: 24px;
  line-height: 1;
}
.marker-extension-selected-meta {
  min-width: 0;
  flex: 1;
}
.marker-extension-selected-name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.marker-extension-selected-color {
  margin: 2px 0 0;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px;
  color: #a3a3a3;
}
.marker-extension-selected-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #d4d4d4;
  word-break: break-word;
}
.marker-extension-selected-desc-empty {
  color: #525252;
  font-style: italic;
}
.marker-extension-selected-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.marker-extension-selected-apply {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-selected-apply:hover {
  background: #3b82f6;
}
.marker-extension-selected-back {
  width: 100%;
  padding: 8px 16px;
  border: 1px solid #404040;
  border-radius: 8px;
  background: transparent;
  color: #d4d4d4;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.marker-extension-selected-back:hover {
  background: #262626;
  border-color: #525252;
}
`

const MARKER_CSS_THEME = `
.marker-extension-presets {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
}
.marker-extension-preset {
  aspect-ratio: 1 / 1;
  width: 100%;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 6px;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.15s;
}
.marker-extension-preset:hover {
  transform: scale(1.08);
}
.marker-extension-preset.is-active {
  box-shadow: 0 0 0 2px #2563eb;
}


.marker-extension-trigger.marker-extension-theme-light {
  background: #ffffff;
  border-color: #d4d4d8;
  color: #2563eb;
  box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.25);
}
.marker-extension-trigger.marker-extension-theme-light:hover {
  border-color: #2563eb;
  color: #1d4ed8;
}
.marker-extension-panel.marker-extension-theme-light {
  background: #ffffff;
  border-color: #e4e4e7;
  color: #18181b;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
.marker-extension-theme-light .marker-extension-title { color: #09090b; }
.marker-extension-theme-light .marker-extension-subtitle { color: #71717a; }
.marker-extension-theme-light .marker-extension-dropdown-count {
  background: #e4e4e7;
  color: #52525b;
}
.marker-extension-theme-light .marker-extension-icon-circle {
  border-color: #d4d4d8;
  color: #71717a;
}
.marker-extension-theme-light .marker-extension-close { color: #71717a; }
.marker-extension-theme-light .marker-extension-close:hover {
  background: #f4f4f5;
  color: #18181b;
}
.marker-extension-theme-light .marker-extension-tooltip {
  background: #ffffff;
  border-color: #e4e4e7;
  color: #3f3f46;
  box-shadow: 0 15px 40px -12px rgba(0, 0, 0, 0.25);
}
.marker-extension-theme-light .marker-extension-label,
.marker-extension-theme-light .marker-extension-label-row { color: #71717a; }
.marker-extension-theme-light .marker-extension-input,
.marker-extension-theme-light .marker-extension-search-input {
  background: #f4f4f5;
  border-color: #d4d4d8;
  color: #18181b;
}
.marker-extension-theme-light .marker-extension-input::placeholder,
.marker-extension-theme-light .marker-extension-search-input::placeholder {
  color: #a1a1aa;
}
.marker-extension-theme-light .marker-extension-swatch,
.marker-extension-theme-light .marker-extension-list-swatch,
.marker-extension-theme-light .marker-extension-selected-swatch {
  border-color: #d4d4d8;
}
.marker-extension-theme-light .marker-extension-preset { border-color: #d4d4d8; }
.marker-extension-theme-light .marker-extension-icon-btn { background: #f4f4f5; }
.marker-extension-theme-light .marker-extension-icon-btn:hover { background: #e4e4e7; }
.marker-extension-theme-light .marker-extension-editing {
  background: rgba(37, 99, 235, 0.08);
  border-color: rgba(37, 99, 235, 0.3);
  color: #1d4ed8;
}
.marker-extension-theme-light .marker-extension-editing-cancel { color: #1d4ed8; }
.marker-extension-theme-light .marker-extension-dropdown-btn {
  background: #f4f4f5;
  border-color: #d4d4d8;
  color: #18181b;
}
.marker-extension-theme-light .marker-extension-dropdown-btn:hover { background: #e4e4e7; }
.marker-extension-theme-light .marker-extension-dropdown-panel {
  background: #ffffff;
  border-color: #e4e4e7;
}
.marker-extension-theme-light .marker-extension-list-select:hover { background: #f4f4f5; }
.marker-extension-theme-light .marker-extension-list-name { color: #09090b; }
.marker-extension-theme-light .marker-extension-list-desc,
.marker-extension-theme-light .marker-extension-list-color,
.marker-extension-theme-light .marker-extension-empty { color: #71717a; }
.marker-extension-theme-light .marker-extension-smallbtn { color: #71717a; }
.marker-extension-theme-light .marker-extension-smallbtn.is-edit:hover {
  background: rgba(37, 99, 235, 0.1);
  color: #2563eb;
}
.marker-extension-theme-light .marker-extension-selected-name { color: #09090b; }
.marker-extension-theme-light .marker-extension-selected-color,
.marker-extension-theme-light .marker-extension-selected-desc { color: #3f3f46; }
.marker-extension-theme-light .marker-extension-selected-desc-empty { color: #a1a1aa; }
.marker-extension-theme-light .marker-extension-selected-back {
  border-color: #d4d4d8;
  color: #3f3f46;
}
.marker-extension-theme-light .marker-extension-selected-back:hover {
  background: #f4f4f5;
  border-color: #a1a1aa;
}
.marker-extension-theme-light .marker-extension-alert-overlay {
  background: rgba(0, 0, 0, 0.4);
}
.marker-extension-theme-light .marker-extension-alert { background: #ffffff; }
.marker-extension-theme-light .marker-extension-alert-text { color: #3f3f46; }


.marker-extension-theme-light .marker-extension-input:focus,
.marker-extension-theme-light .marker-extension-search-input:focus {
  border-color: #2563eb;
}
.marker-extension-theme-light .marker-extension-icon-circle:hover,
.marker-extension-theme-light .marker-extension-icon-circle:focus {
  border-color: #2563eb;
  color: #2563eb;
}
.marker-extension-theme-light .marker-extension-icon-btn.is-active {
  background: rgba(37, 99, 235, 0.15);
  box-shadow: 0 0 0 2px #2563eb;
}
.marker-extension-theme-light .marker-extension-submit.is-disabled {
  background: #e4e4e7;
  color: #71717a;
}
.marker-extension-theme-light .marker-extension-alert-btn {
  color: #e11d48;
}


.marker-extension-custom-icon {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.marker-extension-custom-icon-preview {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid #2563eb;
  border-radius: 8px;
  background: rgba(37, 99, 235, 0.15);
  font-size: 20px;
  line-height: 1;
}
.marker-extension-custom-icon-input {
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
}


.marker-extension-selected-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.marker-extension-selected-mark:hover {
  background: #1d4ed8;
}
.marker-extension-selected-mark:disabled {
  background: #262626;
  color: #737373;
  cursor: not-allowed;
}
.marker-extension-selected-feedback {
  margin: 0;
  font-size: 12px;
  color: #22c55e;
}
.marker-extension-theme-light .marker-extension-selected-mark:disabled {
  background: #e4e4e7;
  color: #71717a;
}
.marker-extension-theme-light .marker-extension-selected-feedback {
  color: #15803d;
}


.marker-extension-alert-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}
.marker-extension-alert-actions .marker-extension-alert-btn {
  flex: 1;
  width: auto;
  margin-top: 0;
}
.marker-extension-alert-btn--secondary {
  background: transparent;
  border: 1px solid #525252;
  color: #d4d4d4;
}
.marker-extension-alert-btn--secondary:hover {
  background: #262626;
}
.marker-extension-theme-light .marker-extension-alert-btn--secondary {
  border-color: #d4d4d8;
  color: #3f3f46;
}
.marker-extension-theme-light .marker-extension-alert-btn--secondary:hover {
  background: #f4f4f5;
}


.marker-extension-col-head {
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
}
.marker-extension-col-cell {
  padding: 4px 8px;
  vertical-align: middle;
}
.marker-extension-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}
.marker-extension-table-chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 1px 6px;
  border: 1px solid transparent;
  border-radius: 9999px;
  font-size: 11px;
  line-height: 1.5;
  white-space: nowrap;
}
`

const MARKER_STYLES =
  MARKER_CSS_BASE +
  MARKER_CSS_FORM +
  MARKER_CSS_LIST +
  MARKER_CSS_SELECTED +
  MARKER_CSS_THEME

export default function TasksPainter({
  position = { top: 120, right: 24 },
  onApply,
  requiredSelector,
  tableSelector = 'table.dv-table.dv-table-layout-fixed',
  service,
  getCardId,
  getSelectedCardIds,
  cardId,
  selectedCardIds,
  onMarked,
  cardLabelIds,
  onUnmarked,
  onLabelsChange,
}: {
  position?: MarkerPosition
  onApply?: (label: ColorLabel) => void
  tableSelector?: string
  service?: TasksPainterService
  getCardId?: (row: HTMLElement) => string | null
  getSelectedCardIds?: () => string[]
  requiredSelector?: string
  cardId?: string
  selectedCardIds?: string[]
  onMarked?: (label: ColorLabel, cardIds: string[]) => void
  cardLabelIds?: Record<string, string[]>
  onUnmarked?: (label: ColorLabel, cardIds: string[]) => void
  onLabelsChange?: (labels: ColorLabel[]) => void
}) {
  const resolvedService = useMemo<TasksPainterService | null>(() => {
    if (service) return service
    if (typeof window === 'undefined') return null
    return (
      (window as unknown as GlobalWithServices).ServicesCollection
        ?.tasksPainterService ?? null
    )
  }, [service])

  const api = useMemo(() => {
    if (!resolvedService) return null
    return {
      list: () =>
        resolvedService
          .getLabels()
          .then((response) => unwrap(response).map(dtoToLabel)),
      create: (name: string, description: string, hexColor: string) =>
        resolvedService
          .createLabel({ name, description, hexColor })
          .then((response) => dtoToLabel(unwrap(response))),
      edit: (
        labelId: string,
        name: string,
        description: string,
        hexColor: string,
      ) =>
        resolvedService
          .editLabel({ labelId, name, description, hexColor })
          .then((response) => dtoToLabel(unwrap(response))),
      remove: (labelId: string) =>
        resolvedService.deleteProfileLabel({ labelId }).then(() => undefined),
      addToCard: (cardId: string, labelId: string) =>
        resolvedService.addLabel({ cardId, labelId }).then(() => undefined),
      removeFromCard: (cardId: string, labelId: string) =>
        resolvedService.deleteLabel({ cardId, labelId }).then(() => undefined),
      getCardLabels: (cardId: string) =>
        resolvedService
          .getCardLabels(cardId)
          .then((response) => (unwrap(response) || []).map(dtoToLabel)),
    }
  }, [resolvedService])
  const [color, setColor] = useState(DEFAULT_COLOR)
  const [icon, setIcon] = useState<string>(DEFAULT_ICON)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [labels, setLabels] = useState<ColorLabel[]>([])
  const [panelOpen, setPanelOpen] = useState(false)
  const [listOpen, setListOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [error, setError] = useState<{ title: string; message: string } | null>(
    null,
  )
  const [loading, setLoading] = useState<boolean>(api !== null)
  const [loadError, setLoadError] = useState<boolean>(api === null)
  const [saving, setSaving] = useState(false)
  const [theme, setTheme] = useState<MarkerTheme>(loadTheme)
  const [customIconInput, setCustomIconInput] = useState('')
  const [customIconError, setCustomIconError] = useState<string | null>(null)
  const [elementPresent, setElementPresent] = useState<boolean>(() =>
    requiredSelector
      ? typeof document !== 'undefined' &&
        Boolean(document.querySelector(requiredSelector))
      : true,
  )
  const [marking, setMarking] = useState(false)
  const [cardFeedback, setCardFeedback] = useState<string | null>(null)
  const [pendingMark, setPendingMark] = useState<{
    label: ColorLabel
    toAdd: string[]
    toRemove: string[]
  } | null>(null)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [confirmIndex, setConfirmIndex] = useState<number | null>(null)
  const [coords, setCoords] = useState<{ left: number; top: number } | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const confirmTimer = useRef<number | null>(null)
  const cardCacheRef = useRef(new Map<string, ColorLabel[]>())
  const pendingCardsRef = useRef(new Set<string>())
  const syncTableRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!api) return
    const client = api
    let cancelled = false
    const load = async () => {
      try {
        const loaded = await client.list()
        if (!cancelled) {
          setLabels(loaded)
          setLoadError(false)
        }
      } catch {
        if (!cancelled) setLoadError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [api])

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
    }
  }, [theme])

  useEffect(() => {
    if (!requiredSelector) return
    const check = () => {
      setElementPresent(Boolean(document.querySelector(requiredSelector)))
    }
    const observer = new MutationObserver(check)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
    })
    return () => observer.disconnect()
  }, [requiredSelector])

  useEffect(() => {
    onLabelsChange?.(labels)
  }, [labels, onLabelsChange])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setListOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    return () => {
      if (confirmTimer.current !== null) {
        window.clearTimeout(confirmTimer.current)
      }
    }
  }, [])

  useLayoutEffect(() => {
    if (!panelOpen) return
    const panel = panelRef.current
    const trigger = triggerRef.current
    if (!panel || !trigger) return

    const update = () => {
      const rect = trigger.getBoundingClientRect()
      const panelWidth = panel.offsetWidth
      const panelHeight = panel.offsetHeight
      const maxLeft = window.innerWidth - panelWidth - VIEWPORT_PADDING
      const maxTop = window.innerHeight - panelHeight - VIEWPORT_PADDING
      const left = Math.min(
        Math.max(VIEWPORT_PADDING, rect.left),
        Math.max(VIEWPORT_PADDING, maxLeft),
      )
      const top = Math.min(
        Math.max(VIEWPORT_PADDING, rect.bottom + TRIGGER_GAP),
        Math.max(VIEWPORT_PADDING, maxTop),
      )
      setCoords({ left, top })
    }

    update()
    const ObserverCtor = (
      window as unknown as {
        ResizeObserver?: new (callback: () => void) => {
          observe(target: Element): void
          disconnect(): void
        }
      }
    ).ResizeObserver
    let observer: {
      observe(target: Element): void
      disconnect(): void
    } | null = null
    if (ObserverCtor) {
      observer = new ObserverCtor(update)
      observer.observe(panel)
    }
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      if (observer) observer.disconnect()
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [panelOpen])

  useEffect(() => {
    if (!resolvedService) return
    const serviceClient = resolvedService
    let table: HTMLTableElement | null = null
    let tableObserver: MutationObserver | null = null
    let scheduled = false
    let disposed = false

    function readCardId(row: Element): string | null {
      if (getCardId) return getCardId(row as HTMLElement)
      const link = row.querySelector('a')
      const href = link ? (link as HTMLAnchorElement).href : null
      if (href) {
        const segments = href.split('/').filter(Boolean)
        const last = segments[segments.length - 1]
        if (last) return last.split('?')[0].split('#')[0]
      }
      return row.getAttribute('data-card-id')
    }

    function renderChips(row: HTMLTableRowElement) {
      let cell = row.querySelector(
        '.marker-extension-col-cell',
      ) as HTMLTableCellElement | null
      if (!cell) {
        cell = document.createElement('td')
        cell.className = 'marker-extension-col-cell'
        const list = document.createElement('div')
        list.className = 'marker-extension-chip-list'
        cell.appendChild(list)
        row.appendChild(cell)
      }
      const list = cell.firstElementChild as HTMLElement | null
      if (!list) return
      const cardId = readCardId(row)
      const labels = cardId ? cardCacheRef.current.get(cardId) ?? [] : []
      const signature = labels
        .map((label) => `${label.id}:${label.name}:${label.color}:${label.icon}`)
        .join('|')
      if (cell.getAttribute('data-marker-signature') === signature) return
      cell.setAttribute('data-marker-signature', signature)
      list.textContent = ''
      for (const label of labels) {
        const chip = document.createElement('span')
        chip.className = 'marker-extension-table-chip'
        chip.style.color = label.color
        chip.style.borderColor = `${label.color}66`
        chip.style.backgroundColor = `${label.color}22`
        chip.textContent = (label.icon ? `${label.icon} ` : '') + label.name
        chip.title = label.description || label.name
        list.appendChild(chip)
      }
    }

    function ensureHeader() {
      if (!table) return
      const headRow = table.tHead
        ? table.tHead.rows[0]
        : table.querySelector('thead tr')
      if (!headRow) return
      if (!headRow.querySelector('.marker-extension-col-head')) {
        const th = document.createElement('th')
        th.className = 'marker-extension-col-head'
        th.textContent = 'Метки'
        headRow.appendChild(th)
      }
    }

    function syncAll() {
      if (!table || !document.contains(table)) {
        const found = document.querySelector(
          tableSelector,
        ) as HTMLTableElement | null
        if (found !== table) {
          table = found
          if (tableObserver) {
            tableObserver.disconnect()
            tableObserver = null
          }
          if (table) {
            tableObserver = new MutationObserver(scheduleSync)
            tableObserver.observe(table, { childList: true, subtree: true })
          }
        }
      }
      if (!table) return
      ensureHeader()
      const rows = table.tBodies.length
        ? Array.from(table.tBodies).reduce<HTMLTableRowElement[]>(
            (all, body) => all.concat(Array.from(body.rows)),
            [],
          )
        : Array.from(table.querySelectorAll<HTMLTableRowElement>('tbody tr'))
      for (const row of rows) {
        const cardId = readCardId(row)
        if (
          cardId &&
          !cardCacheRef.current.has(cardId) &&
          !pendingCardsRef.current.has(cardId)
        ) {
          pendingCardsRef.current.add(cardId)
          serviceClient
            .getCardLabels(cardId)
            .then((response) => {
              if (disposed) return
              try {
                cardCacheRef.current.set(
                  cardId,
                  unwrap(response).map(dtoToLabel),
                )
              } catch {
                // ignore
              }
              pendingCardsRef.current.delete(cardId)
              scheduleSync()
            })
            .catch(() => {
              pendingCardsRef.current.delete(cardId)
            })
        }
        renderChips(row)
      }
    }

    function scheduleSync() {
      if (scheduled || disposed) return
      scheduled = true
      const run = () => {
        scheduled = false
        if (!disposed) syncAll()
      }
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(run)
      } else {
        window.setTimeout(run, 0)
      }
    }

    syncTableRef.current = scheduleSync
    const bodyObserver = new MutationObserver(scheduleSync)
    bodyObserver.observe(document.body, { childList: true, subtree: true })
    scheduleSync()

    return () => {
      disposed = true
      bodyObserver.disconnect()
      if (tableObserver) tableObserver.disconnect()
      syncTableRef.current = null
    }
  }, [resolvedService, tableSelector, getCardId])

  const colorIsValid = isValidHex(color)
  const hexColor = color.toLowerCase()
  const canAdd = name.trim().length > 0 && colorIsValid
  const isCustomIcon = !(ICON_OPTIONS as readonly string[]).includes(icon)
  const missingElement = Boolean(requiredSelector) && !elementPresent

  function cardIdForRow(row: Element): string | null {
    if (getCardId) return getCardId(row as HTMLElement)
    const link = row.querySelector('a')
    const href = link ? (link as HTMLAnchorElement).href : null
    if (href) {
      const segments = href.split('/').filter(Boolean)
      const last = segments[segments.length - 1]
      if (last) return last.split('?')[0].split('#')[0]
    }
    return row.getAttribute('data-card-id')
  }

  function collectTargets(): string[] {
    if (getSelectedCardIds) {
      const custom = getSelectedCardIds()
      if (custom.length > 0) return Array.from(new Set(custom))
    }
    if (selectedCardIds && selectedCardIds.length > 0) {
      return Array.from(new Set(selectedCardIds))
    }
    if (cardId) return [cardId]
    const table = document.querySelector(tableSelector) as HTMLTableElement | null
    if (!table) return []
    let checks = Array.from(
      table.querySelectorAll<HTMLInputElement>('input.dv-checkbox__input'),
    )
    if (checks.length === 0) {
      checks = Array.from(
        table.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
      )
    }
    const ids: string[] = []
    for (const check of checks) {
      if (!check.checked) continue
      const row = check.closest('tr')
      if (!row) continue
      const id = cardIdForRow(row)
      if (id) ids.push(id)
    }
    return Array.from(new Set(ids))
  }

  function collectTableCardIds(): string[] {
    const table = document.querySelector(tableSelector) as HTMLTableElement | null
    if (!table) return []
    const rows = Array.from(
      table.querySelectorAll<HTMLTableRowElement>('tbody tr'),
    )
    const ids: string[] = []
    for (const row of rows) {
      const id = cardIdForRow(row)
      if (id) ids.push(id)
    }
    return Array.from(new Set(ids))
  }

  async function refreshCardLabels(ids: string[]) {
    if (!api || ids.length === 0) return
    const client = api
    await Promise.all(
      ids.map(async (id) => {
        try {
          const cardLabels = await client.getCardLabels(id)
          cardCacheRef.current.set(id, cardLabels)
        } catch {
          // ignore
        }
      }),
    )
    syncTableRef.current?.()
  }
  const filteredLabels = labels
    .map((label, index) => ({ label, index }))
    .filter(({ label }) => matchesQuery(label, query))
  const selectedLabel =
    selectedColor !== null
      ? labels.find((label) => label.color === selectedColor) ?? null
      : null

  function resetForm() {
    setColor(DEFAULT_COLOR)
    setIcon(DEFAULT_ICON)
    setCustomIconInput('')
    setCustomIconError(null)
    setName('')
    setDescription('')
    setSelectedColor(null)
    setCardFeedback(null)
    setEditingIndex(null)
  }

  function clearConfirm() {
    if (confirmTimer.current !== null) {
      window.clearTimeout(confirmTimer.current)
      confirmTimer.current = null
    }
    setConfirmIndex(null)
  }

  function findDuplicate(
    labelName: string,
    labelColor: string,
    excludeIndex: number | null,
  ): string | null {
    for (let i = 0; i < labels.length; i++) {
      if (excludeIndex !== null && i === excludeIndex) continue
      const existing = labels[i]
      if (existing.color.toLowerCase() === labelColor.toLowerCase()) {
        return 'Метка с таким цветом уже существует. Выберите другой цвет.'
      }
      if (existing.name.toLowerCase() === labelName.toLowerCase()) {
        return 'Метка с таким именем уже существует. Придумайте другое имя.'
      }
    }
    return null
  }

  async function handleSubmit() {
    if (!api) return
    const client = api
    if (!canAdd || saving) return
    const cleanName = name.trim().toLowerCase()
    const duplicate = findDuplicate(cleanName, hexColor, editingIndex)
    if (duplicate) {
      setError({ title: 'Невозможно создать метку', message: duplicate })
      return
    }
    const descriptionToSend = encodeDescription(
      description.trim().toLowerCase(),
      icon,
    )
    setSaving(true)
    try {
      if (editingIndex !== null) {
        const current = labels[editingIndex]
        if (!current) return
        const dto = await client.edit(
          current.id,
          cleanName,
          descriptionToSend,
          hexColor,
        )
        setLabels((prev) =>
          prev.map((label, i) => (i === editingIndex ? dto : label)),
        )
        void refreshCardLabels(collectTableCardIds())
      } else {
        const dto = await client.create(cleanName, descriptionToSend, hexColor)
        setLabels((prev) => [dto, ...prev])
      }
      resetForm()
      setQuery('')
      setListOpen(true)
    } catch (err) {
      const message = hasCode(err, /Duplicate|AlreadyExists/i)
        ? 'Метка с таким именем или цветом уже существует.'
        : 'Не удалось сохранить метку. Попробуйте ещё раз.'
      setError({ title: 'Ошибка', message })
    } finally {
      setSaving(false)
    }
  }

  function handleEdit(index: number) {
    const label = labels[index]
    if (!label) return
    clearConfirm()
    setColor(label.color)
    setIcon(label.icon)
    setCustomIconInput('')
    setCustomIconError(null)
    setName(label.name)
    setDescription(label.description)
    setSelectedColor(null)
    setCardFeedback(null)
    setEditingIndex(index)
    setListOpen(false)
  }

  async function handleRemove(index: number) {
    const removed = labels[index]
    if (!removed) return
    if (!api) return
    const client = api
    try {
      await client.remove(removed.id)
    } catch {
      setError({
        title: 'Ошибка',
        message: 'Не удалось удалить метку. Попробуйте ещё раз.',
      })
      return
    }
    if (editingIndex === index) {
      resetForm()
    } else if (editingIndex !== null && editingIndex > index) {
      setEditingIndex(editingIndex - 1)
    }
    if (removed.color === selectedColor) {
      setSelectedColor(null)
    }
    setLabels((prev) => prev.filter((_, i) => i !== index))
    void refreshCardLabels(collectTableCardIds())
  }

  async function requestDelete(index: number) {
    if (confirmIndex === index) {
      clearConfirm()
      await handleRemove(index)
      return
    }
    clearConfirm()
    setConfirmIndex(index)
    confirmTimer.current = window.setTimeout(() => {
      setConfirmIndex(null)
      confirmTimer.current = null
    }, 3000)
  }

  function handleSelect(label: ColorLabel) {
    clearConfirm()
    setColor(label.color)
    setSelectedColor(label.color)
    setCardFeedback(null)
    setListOpen(false)
  }

  function handleCustomIconChange(value: string) {
    setCustomIconInput(value)
    const { icon: parsed, error } = parseIconInput(value)
    setCustomIconError(error)
    if (parsed) setIcon(parsed)
  }

  async function applyMark(
    label: ColorLabel,
    toAdd: string[],
    toRemove: string[],
  ) {
    if (!api) {
      setError({
        title: 'Ошибка',
        message: 'Сервис меток недоступен.',
      })
      return
    }
    const client = api
    setMarking(true)
    setCardFeedback(null)
    const added: string[] = []
    const removed: string[] = []
    let failed = 0
    for (const id of toAdd) {
      try {
        await client.addToCard(id, label.id)
        added.push(id)
      } catch (err) {
        if (!hasCode(err, /AlreadyExists/i)) {
          failed += 1
        }
      }
    }
    for (const id of toRemove) {
      try {
        await client.removeFromCard(id, label.id)
        removed.push(id)
      } catch {
        removed.push(id)
      }
    }
    if (added.length > 0) onMarked?.(label, added)
    if (removed.length > 0) onUnmarked?.(label, removed)
    if (added.length === 0 && removed.length === 0 && failed > 0) {
      setError({
        title: 'Отметить карточку',
        message: 'Не удалось изменить метки. Попробуйте ещё раз.',
      })
    } else {
      const parts: string[] = []
      if (added.length) parts.push(`добавлено: ${added.length}`)
      if (removed.length) parts.push(`снято: ${removed.length}`)
      if (failed) parts.push(`ошибок: ${failed}`)
      setCardFeedback(`Готово (${parts.join(', ')})`)
    }
    void refreshCardLabels(Array.from(new Set([...toAdd, ...toRemove])))
    setMarking(false)
  }

  async function handleMarkCard() {
    if (!selectedLabel || marking) return
    if (missingElement) {
      setError({
        title: 'Элемент не найден',
        message: 'Не найден обязательный элемент на странице. Дождитесь его появления.',
      })
      return
    }
    const targets = collectTargets()
    if (targets.length === 0) {
      setError({
        title: 'Отметить карточку',
        message: 'Выберите хотя бы одну строку таблицы.',
      })
      return
    }
    const existing: Record<string, string[]> = {}
    for (const id of targets) {
      if (cardLabelIds && cardLabelIds[id]) {
        existing[id] = cardLabelIds[id]
        continue
      }
      const cached = cardCacheRef.current.get(id)
      if (cached) {
        existing[id] = cached.map((label) => label.id)
        continue
      }
      if (api) {
        try {
          const cardLabels = await api.getCardLabels(id)
          cardCacheRef.current.set(id, cardLabels)
          existing[id] = cardLabels.map((label) => label.id)
        } catch {
          existing[id] = []
        }
      } else {
        existing[id] = []
      }
    }
    const toRemove = targets.filter((id) =>
      (existing[id] ?? []).includes(selectedLabel.id),
    )
    const toAdd = targets.filter((id) => !toRemove.includes(id))
    if (toRemove.length > 0) {
      setPendingMark({ label: selectedLabel, toAdd, toRemove })
      return
    }
    await applyMark(selectedLabel, toAdd, [])
  }

  async function handleConfirmMark() {
    const pending = pendingMark
    if (!pending) return
    setPendingMark(null)
    await applyMark(pending.label, pending.toAdd, pending.toRemove)
  }

  const triggerStyle: CSSProperties = {
    top: toCssValue(position.top),
    right: toCssValue(position.right),
    bottom: toCssValue(position.bottom),
    left: toCssValue(position.left),
    visibility: panelOpen ? 'hidden' : 'visible',
    pointerEvents: panelOpen ? 'none' : undefined,
  }

  const triggerNode = (
    <button
      ref={triggerRef}
      type="button"
      onClick={() => setPanelOpen((value) => !value)}
      aria-expanded={panelOpen}
      aria-hidden={panelOpen}
      aria-label={panelOpen ? 'Свернуть отметчик' : 'Открыть отметчик'}
      tabIndex={panelOpen ? -1 : undefined}
      title="Отметчик"
      className={`marker-extension-trigger marker-extension-theme-${theme}`}
      style={triggerStyle}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.59 13.41 12 22l-9-9V4a1 1 0 0 1 1-1h9l8.59 8.59a2 2 0 0 1 0 2.82Z" />
        <circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
      </svg>
      {labels.length > 0 && (
        <span className="marker-extension-trigger-badge">{labels.length}</span>
      )}
    </button>
  )

  const headerNode = (
    <div className="marker-extension-header">
      <div>
        <h2 className="marker-extension-title">Отметчик</h2>
        <p className="marker-extension-subtitle">
          Цветовые метки карточек
        </p>
      </div>
      <div className="marker-extension-header-right">
        <button
          type="button"
          className="marker-extension-icon-circle"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={
            theme === 'dark'
              ? 'Включить светлую тему'
              : 'Включить тёмную тему'
          }
          title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
        >
          {theme === 'dark' ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          )}
        </button>
        <span className="marker-extension-info">
          <button
            type="button"
            className="marker-extension-icon-circle"
            aria-label="Подсказка по работе с отметчиком"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" />
            </svg>
          </button>
          <div className="marker-extension-tooltip" role="tooltip">
            <p> Использование</p>
            <p>1. (Создайте и выберите / выберите) метку</p>
            <p>2. Выделите карточку нажатием на "галочку"</p>
            <p>3. Нажмите отметить карточку для отметки / вернуться к созданию для закрытия меню</p>
            <p> Доп. Функции</p>
            <p>1. Поиск меток по wildcards (как поиск файлов в проводнике windows)</p>
            <p>2. Поддержка своих иконок: при создании скопируйте "эмодзи" или введите юникод-последовательность для создания произвольной иконки</p>
            <p> Ограничения</p>
            <p>1. Нельзя создавать две метки с одинаковым цветом.</p>
            <p>2. Нельзя создавать метки с одинаковым именем.</p>
            <p>3. Длина описания метки ограничена 250 символами.</p>
            <p>4. Создавать несколько меток с одной и той же иконкой не запрещается.</p>
          </div>
        </span>
        <button
          type="button"
          className="marker-extension-close"
          onClick={() => setPanelOpen(false)}
          aria-label="Свернуть отметчик"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )

  const colorNode = (
    <>
      <div className="marker-extension-color-row">
        <label className="marker-extension-swatch">
          <span
            className="marker-extension-swatch-fill"
            style={{ backgroundColor: colorIsValid ? hexColor : '#0a0a0a' }}
          />
          <span className="marker-extension-swatch-icon">{icon}</span>
          <input
            type="color"
            className="marker-extension-swatch-input"
            value={colorIsValid ? hexColor : '#000000'}
            onChange={(event) => setColor(event.target.value)}
            aria-label="Выбрать цвет"
          />
        </label>
        <div className="marker-extension-color-field">
          <span className="marker-extension-label">Цвет</span>
          <div className="marker-extension-presets">
            {PRESET_COLORS.map((preset, index) => (
              <button
                key={preset}
                type="button"
                className={`marker-extension-preset${
                  hexColor === preset ? ' is-active' : ''
                }`}
                style={{ backgroundColor: preset }}
                onClick={() => setColor(preset)}
                aria-label={`Пресет цвета ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )

  const iconsNode = (
    <div className="marker-extension-field">
      <span className="marker-extension-label">Иконка</span>
      <div className="marker-extension-icon-grid">
        {ICON_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setIcon(option)}
            aria-pressed={icon === option}
            aria-label={`Иконка ${option}`}
            className={`marker-extension-icon-btn${
              icon === option ? ' is-active' : ''
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="marker-extension-custom-icon">
        {isCustomIcon && (
          <span
            className="marker-extension-custom-icon-preview"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <input
          type="text"
          className="marker-extension-input marker-extension-custom-icon-input"
          value={customIconInput}
          onChange={(event) => handleCustomIconChange(event.target.value)}
          placeholder="Своя иконка: emoji или U+1F680"
          aria-label="Своя иконка (emoji или Unicode)"
          spellCheck={false}
        />
      </div>
      {customIconError && (
        <p className="marker-extension-error-text">{customIconError}</p>
      )}
    </div>
  )

  const inputsNode = (
    <>
      <div className="marker-extension-fields">
        <div>
          <label htmlFor="marker-ext-name" className="marker-extension-label">
            Имя метки
          </label>
          <input
            id="marker-ext-name"
            type="text"
            className="marker-extension-input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="например, срочно"
          />
        </div>
        <div>
          <label
            htmlFor="marker-ext-desc"
            className="marker-extension-label-row"
          >
            <span>Описание</span>
            <span className="marker-extension-label-count">
              {description.length}/{MAX_DESCRIPTION}
            </span>
          </label>
          <input
            id="marker-ext-desc"
            type="text"
            className="marker-extension-input"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={MAX_DESCRIPTION}
            placeholder="например, сдать Ивану до пятницы"
          />
        </div>
      </div>
      {editingIndex !== null && (
        <div className="marker-extension-editing">
          <span>Редактирование: {name || 'метка'}</span>
          <button
            type="button"
            className="marker-extension-editing-cancel"
            onClick={resetForm}
          >
            Отмена
          </button>
        </div>
      )}
    </>
  )

  const submitNode = (
    <button
      type="button"
      onClick={handleSubmit}
      disabled={!canAdd || saving}
      className={`marker-extension-submit ${
        canAdd && !saving ? 'is-enabled' : 'is-disabled'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          d={editingIndex !== null ? 'M5 12l5 5L20 7' : 'M12 5v14M5 12h14'}
        />
      </svg>
      {saving
        ? 'Сохранение…'
        : editingIndex !== null
          ? 'Сохранить изменения'
          : 'Добавить метку'}
    </button>
  )

  const selectedNode = selectedLabel ? (
    <div className="marker-extension-selected">
      <span className="marker-extension-label">Выбранная метка</span>
      <div className="marker-extension-selected-preview">
        <div
          className="marker-extension-selected-swatch"
          style={{ backgroundColor: selectedLabel.color }}
        >
          <span aria-hidden="true">{selectedLabel.icon}</span>
        </div>
        <div className="marker-extension-selected-meta">
          <p
            className="marker-extension-selected-name"
            title={selectedLabel.name}
          >
            {selectedLabel.name}
          </p>
          <p className="marker-extension-selected-color">
            {selectedLabel.color}
          </p>
        </div>
      </div>
      <p
        className={`marker-extension-selected-desc${
          selectedLabel.description
            ? ''
            : ' marker-extension-selected-desc-empty'
        }`}
      >
        {selectedLabel.description || 'Без описания'}
      </p>
      <div className="marker-extension-selected-actions">
        {onApply && (
          <button
            type="button"
            className="marker-extension-selected-apply"
            onClick={() => onApply(selectedLabel)}
          >
            Использовать метку
          </button>
        )}
        <button
          type="button"
          className="marker-extension-selected-back"
          onClick={() => setSelectedColor(null)}
        >
          Назад к созданию
        </button>
        <button
          type="button"
          className="marker-extension-selected-mark"
          onClick={handleMarkCard}
          disabled={marking}
        >
          {marking ? 'Отмечаем…' : 'Отметить карточку'}
        </button>
        {cardFeedback && (
          <p className="marker-extension-selected-feedback">{cardFeedback}</p>
        )}
      </div>
    </div>
  ) : null

  const dropdownNode = (
    <div className="marker-extension-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="marker-extension-dropdown-btn"
        onClick={() => setListOpen((value) => !value)}
        aria-expanded={listOpen}
        aria-haspopup="listbox"
      >
        <span className="marker-extension-dropdown-label">
          Мои метки
          <span className="marker-extension-dropdown-count">
            {labels.length}
          </span>
        </span>
        <svg
          className={`marker-extension-chevron${listOpen ? ' is-open' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {listOpen && (
        <div className="marker-extension-dropdown-panel" role="listbox">
          {labels.length > 0 && (
            <div className="marker-extension-search">
              <input
                type="text"
                className="marker-extension-search-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Поиск: срочно, ?дать, *#a855"
              />
            </div>
          )}
          <div className="marker-extension-list-scroll">
            {loading ? (
              <p className="marker-extension-empty">Загрузка меток…</p>
            ) : loadError ? (
              <p className="marker-extension-empty">
                Не удалось загрузить метки
              </p>
            ) : labels.length === 0 ? (
              <p className="marker-extension-empty">
                Пока нет сохранённых меток
              </p>
            ) : filteredLabels.length === 0 ? (
              <p className="marker-extension-empty">Ничего не найдено</p>
            ) : (
              <ul className="marker-extension-list">
                {filteredLabels.map(({ label, index }) => (
                  <li
                    key={`${label.color}-${label.name}-${index}`}
                    className="marker-extension-list-item"
                  >
                    <button
                      type="button"
                      className="marker-extension-list-select"
                      onClick={() => handleSelect(label)}
                    >
                      <span
                        className="marker-extension-list-swatch"
                        style={{ backgroundColor: label.color }}
                      >
                        {label.icon}
                      </span>
                      <span className="marker-extension-list-text">
                        <span className="marker-extension-list-name">
                          {label.name}
                        </span>
                        <span
                          className="marker-extension-list-desc"
                          title={label.description || undefined}
                        >
                          {label.description || '—'}
                        </span>
                      </span>
                      <span className="marker-extension-list-color">
                        {label.color}
                      </span>
                    </button>
                    {confirmIndex !== index && (
                      <button
                        type="button"
                        className="marker-extension-smallbtn is-edit"
                        onClick={() => handleEdit(index)}
                        aria-label={`Редактировать ${label.name}`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
                        </svg>
                      </button>
                    )}
                    {confirmIndex === index ? (
                      <button
                        type="button"
                        className="marker-extension-confirm"
                        onClick={() => requestDelete(index)}
                      >
                        вы уверены?
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="marker-extension-smallbtn is-delete"
                        onClick={() => requestDelete(index)}
                        aria-label={`Удалить метку ${label.name}`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M10 11v6M14 11v6" />
                        </svg>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )

  const alertNode = error ? (
    <div className="marker-extension-alert-overlay">
      <div className="marker-extension-alert">
        <p className="marker-extension-alert-title">{error.title}</p>
        <p className="marker-extension-alert-text">{error.message}</p>
        <button
          type="button"
          className="marker-extension-alert-btn"
          onClick={() => setError(null)}
        >
          Понятно
        </button>
      </div>
    </div>
  ) : null

  const confirmNode = pendingMark ? (
    <div className="marker-extension-alert-overlay">
      <div className="marker-extension-alert">
        <p className="marker-extension-alert-title">Снять метку?</p>
        <p className="marker-extension-alert-text">
          {pendingMark.toAdd.length === 0
            ? `У ${pendingMark.toRemove.length} выбранных карточек уже есть метка «${pendingMark.label.name}». Снять её?`
            : `У ${pendingMark.toRemove.length} карточек метка «${pendingMark.label.name}» уже есть — будет снята, у ${pendingMark.toAdd.length} — добавлена. Продолжить?`}
        </p>
        <div className="marker-extension-alert-actions">
          <button
            type="button"
            className="marker-extension-alert-btn marker-extension-alert-btn--secondary"
            onClick={() => setPendingMark(null)}
          >
            Отмена
          </button>
          <button
            type="button"
            className="marker-extension-alert-btn"
            onClick={handleConfirmMark}
          >
            {pendingMark.toAdd.length === 0 ? 'Снять метку' : 'Продолжить'}
          </button>
        </div>
      </div>
    </div>
  ) : null

  const missingNode = missingElement ? (
    <div className="marker-extension-alert-overlay">
      <div className="marker-extension-alert">
        <p className="marker-extension-alert-title">Элемент не найден</p>
        <p className="marker-extension-alert-text">
          Не найден обязательный элемент на странице. Дождитесь его появления.
        </p>
        <button
          type="button"
          className="marker-extension-alert-btn"
          onClick={() => setPanelOpen(false)}
        >
          Понятно
        </button>
      </div>
    </div>
  ) : null

  return (
    <>
      <style>{MARKER_STYLES}</style>
      {triggerNode}
      {panelOpen && (
        <section
          ref={panelRef}
          className={`marker-extension-panel marker-extension-theme-${theme}`}
          style={{
            left: coords ? coords.left : 0,
            top: coords ? coords.top : 0,
            visibility: coords ? 'visible' : 'hidden',
          }}
        >
          {headerNode}
          {selectedLabel ? (
            selectedNode
          ) : (
            <>
              {colorNode}
              {iconsNode}
              {inputsNode}
              {submitNode}
            </>
          )}
          {dropdownNode}
          {confirmNode || missingNode || alertNode}
        </section>
      )}
    </>
  )
}
