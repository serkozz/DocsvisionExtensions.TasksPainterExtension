define(['@docsvision/web/core/services', '@docsvision/webclient/System/ExtensionManager', 'tslib', '@docsvision/webclient/System/IRequestInfo', '@docsvision/webclient/System/UrlStore', '@docsvision/webclient/System/ServiceUtils', '@docsvision/webclient/System/BaseControl', '@docsvision/webclient/System/ControlImpl', 'react'], (function (services, ExtensionManager, tslib, IRequestInfo, UrlStore, ServiceUtils, BaseControl, ControlImpl, React) { 'use strict';

    function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

    function _interopNamespace(e) {
        if (e && e.__esModule) return e;
        var n = Object.create(null);
        if (e) {
            Object.keys(e).forEach(function (k) {
                if (k !== 'default') {
                    var d = Object.getOwnPropertyDescriptor(e, k);
                    Object.defineProperty(n, k, d.get ? d : {
                        enumerable: true,
                        get: function () { return e[k]; }
                    });
                }
            });
        }
        n["default"] = e;
        return Object.freeze(n);
    }

    var React__namespace = /*#__PURE__*/_interopNamespace(React);
    var React__default = /*#__PURE__*/_interopDefaultLegacy(React);

    var TasksPainterService = /** @class */ (function () {
        function TasksPainterService(requestManager) {
            this._rm = requestManager.requestManager;
        }
        TasksPainterService.prototype.getLabels = function () {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("GetLabels", "Labels");
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, "", IRequestInfo.RequestMethods.Get)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.addLabel = function (data) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, json, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("AddLabel", "Labels");
                            json = JSON.stringify(data);
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, json, IRequestInfo.RequestMethods.Post)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.createLabel = function (data) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, json, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("CreateLabel", "Labels");
                            json = JSON.stringify(data);
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, json, IRequestInfo.RequestMethods.Post)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.deleteAll = function () {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("DeleteAll", "Labels");
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, "", IRequestInfo.RequestMethods.Post)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.deleteLabel = function (data) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, json, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("DeleteLabel", "Labels");
                            json = JSON.stringify(data);
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, json, IRequestInfo.RequestMethods.Post)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.deleteProfileLabel = function (data) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, json, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("Delete", "Labels");
                            json = JSON.stringify(data);
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, json, IRequestInfo.RequestMethods.Post)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.editLabel = function (data) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, json, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("EditLabel", "Labels");
                            json = JSON.stringify(data);
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, json, IRequestInfo.RequestMethods.Post)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.getCardLabels = function (cardId) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("GetCardLabels", "Labels");
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url + "?cardId=" + cardId, "", IRequestInfo.RequestMethods.Get)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.getCardsLabels = function (cardsIds) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url, _a, _b;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("GetCardsLabels", "Labels");
                            _b = (_a = JSON).parse;
                            return [4 /*yield*/, this._rm.rawRequest(url, cardsIds, IRequestInfo.RequestMethods.Get)];
                        case 1: return [2 /*return*/, _b.apply(_a, [(_c.sent()).responseText])];
                    }
                });
            });
        };
        TasksPainterService.prototype.test = function () {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var url;
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            url = UrlStore.urlStore.urlResolver.resolveUrl("Test", "Labels");
                            return [4 /*yield*/, this._rm.rawRequest(url, "", IRequestInfo.RequestMethods.Get)];
                        case 1: return [2 /*return*/, (_a.sent()).responseText];
                    }
                });
            });
        };
        return TasksPainterService;
    }());
    var $TasksPainterService = ServiceUtils.serviceName(function (s) { return s.tasksPainterService; });

    function unwrap(response) {
        if (!response || !response.success) {
            var code = response && response.code ? response.code : 'Unknown';
            var error = new Error(code);
            error.code = code;
            throw error;
        }
        return response.data;
    }
    var MAX_DESCRIPTION = 250;
    var DEFAULT_COLOR = '#2563eb';
    var DEFAULT_ICON = '💼';
    var VIEWPORT_PADDING = 12;
    var TRIGGER_GAP = 8;
    var ICON_DELIMITER_START = '<![ICON[';
    var ICON_DELIMITER_END = ']]>';
    var PRESET_COLORS = [
        '#2563eb', '#0891b2', '#14b8a6', '#16a34a', '#84cc16', '#f59e0b',
        '#f97316', '#ef4444', '#e11d48', '#ec4899', '#a855f7', '#6366f1',
    ];
    var THEME_STORAGE_KEY = 'color-marker-theme';
    function loadTheme() {
        try {
            return localStorage.getItem(THEME_STORAGE_KEY) === 'light'
                ? 'light'
                : 'dark';
        }
        catch (_a) {
            return 'dark';
        }
    }
    function parseIconInput(raw) {
        var _a, _b;
        var value = raw.trim();
        if (!value)
            return { icon: null, error: null };
        var candidate = value;
        var uPlus = value.match(/^U\+([0-9A-Fa-f]{1,6})$/i);
        var uBrace = value.match(/^\\u\{([0-9A-Fa-f]{1,6})\}$/i);
        var uShort = value.match(/^\\u([0-9A-Fa-f]{4})$/i);
        var hex = (_b = (_a = uPlus === null || uPlus === void 0 ? void 0 : uPlus[1]) !== null && _a !== void 0 ? _a : uBrace === null || uBrace === void 0 ? void 0 : uBrace[1]) !== null && _b !== void 0 ? _b : uShort === null || uShort === void 0 ? void 0 : uShort[1];
        if (hex) {
            var codePoint = Number.parseInt(hex, 16);
            var isSurrogate = codePoint >= 0xd800 && codePoint <= 0xdfff;
            if (codePoint > 0x10ffff || isSurrogate) {
                return { icon: null, error: 'Недопустимый код символа' };
            }
            candidate = String.fromCodePoint(codePoint);
        }
        if (!hex && /^[A-Za-z0-9]+$/.test(candidate)) {
            return { icon: null, error: 'Введите emoji или код вида U+1F680' };
        }
        var hasControlChar = Array.from(candidate).some(function (ch) {
            var _a;
            var code = (_a = ch.codePointAt(0)) !== null && _a !== void 0 ? _a : 0;
            return code <= 0x1f || code === 0x7f;
        });
        if (hasControlChar) {
            return { icon: null, error: 'Недопустимый символ' };
        }
        if (/\s/.test(candidate)) {
            return { icon: null, error: 'Введите одну иконку без пробелов' };
        }
        if (Array.from(candidate).length > 12) {
            return { icon: null, error: 'Слишком длинная последовательность' };
        }
        return { icon: candidate, error: null };
    }
    var ICON_OPTIONS = [
        '💼', '📞', '📧', '📅', '💰', '📦',
        '❓', '🎯', '⏰', '⚠️', '✅', '❗',
        '📌', '🔥', '⭐', '🚀', '💡', '🔔',
    ];
    function toCssValue(value) {
        if (value === undefined)
            return undefined;
        return typeof value === 'number' ? value + "px" : value;
    }
    function isValidHex(value) {
        return /^#[0-9a-f]{6}$/i.test(value);
    }
    function encodeDescription(description, icon) {
        return "" + ICON_DELIMITER_START + encodeURIComponent(icon) + ICON_DELIMITER_END + description;
    }
    function decodeDescription(raw) {
        var text = raw !== null && raw !== void 0 ? raw : '';
        if (text.startsWith(ICON_DELIMITER_START)) {
            var end = text.indexOf(ICON_DELIMITER_END, ICON_DELIMITER_START.length);
            if (end !== -1) {
                var encoded = text.slice(ICON_DELIMITER_START.length, end);
                var icon = DEFAULT_ICON;
                try {
                    var decoded = decodeURIComponent(encoded);
                    if (decoded)
                        icon = decoded;
                }
                catch (_a) {
                    icon = DEFAULT_ICON;
                }
                return {
                    icon: icon,
                    description: text.slice(end + ICON_DELIMITER_END.length),
                };
            }
        }
        return { icon: DEFAULT_ICON, description: text };
    }
    function dtoToLabel(dto) {
        var _a = decodeDescription(dto.description), icon = _a.icon, description = _a.description;
        return {
            id: dto.id,
            name: dto.name.trim().toLowerCase(),
            description: description.trim().toLowerCase().slice(0, MAX_DESCRIPTION),
            color: dto.hexColor.trim().toLowerCase(),
            icon: icon,
        };
    }
    function wildcardToRegExp(pattern) {
        var escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&');
        var source = escaped.replace(/\*/g, '.*').replace(/\?/g, '.');
        return new RegExp(source, 'i');
    }
    function matchesQuery(label, query) {
        var trimmed = query.trim();
        if (!trimmed)
            return true;
        var regex = wildcardToRegExp(trimmed);
        return (regex.test(label.name) ||
            regex.test(label.description) ||
            regex.test(label.color));
    }
    function hasCode(error, pattern) {
        if (typeof error !== 'object' || error === null)
            return false;
        var code = error.code;
        return typeof code === 'string' && pattern.test(code);
    }
    var MARKER_CSS_BASE = "\n.marker-extension-trigger,\n.marker-extension-trigger *,\n.marker-extension-panel,\n.marker-extension-panel * {\n  box-sizing: border-box;\n}\n\n.marker-extension-trigger {\n  position: fixed !important;\n  z-index: 2147483001 !important;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width:48px;\n  height: 48px;\n  padding: 0;\n  border: 1px solid #404040;\n  border-radius: 12px;\n  background: #171717;\n  color: #60a5fa;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n  cursor: pointer;\n  line-height: 1;\n  transition: color 0.15s, border-color 0.15s;\n}\n.marker-extension-trigger:hover {\n  border-color: #3b82f6;\n  color: #93c5fd;\n}\n.marker-extension-trigger svg {\n  width: 24px;\n  height: 24px;\n  display: block;\n}\n.marker-extension-trigger-badge {\n  position: absolute;\n  top: -6px;\n  right: -6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 20px;\n  height: 20px;\n  padding: 0 4px;\n  border-radius: 9999px;\n  background: #3b82f6;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 700;\n}\n\n.marker-extension-panel {\n  position: fixed !important;\n  z-index: 2147483000 !important;\n  width: min(448px, calc(100vw - 24px));\n  max-height: calc(100vh - 24px);\n  overflow-y: auto;\n  padding: 20px;\n  border: 1px solid #262626;\n  border-radius: 16px;\n  background: #171717;\n  color: #e5e5e5;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);\n  font-family: ui-sans-serif, system-ui, 'Segoe UI', Roboto, sans-serif;\n  font-size: 14px;\n  line-height: 1.4;\n}\n.marker-extension-panel button,\n.marker-extension-panel input {\n  font: inherit;\n}\n\n.marker-extension-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 20px;\n}\n.marker-extension-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: #ffffff;\n}\n.marker-extension-subtitle {\n  margin: 4px 0 0;\n  font-size: 14px;\n  color: #737373;\n}\n.marker-extension-header-right {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.marker-extension-info {\n  position: relative;\n  display: inline-flex;\n}\n.marker-extension-icon-circle {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 1px solid #525252;\n  border-radius: 9999px;\n  background: transparent;\n  color: #a3a3a3;\n  cursor: pointer;\n  transition: color 0.15s, border-color 0.15s;\n}\n.marker-extension-icon-circle:hover,\n.marker-extension-icon-circle:focus {\n  border-color: #3b82f6;\n  color: #60a5fa;\n  outline: none;\n}\n.marker-extension-icon-circle svg {\n  width: 16px;\n  height: 16px;\n  display: block;\n}\n.marker-extension-tooltip {\n  position: absolute;\n  right: 0;\n  top: 100%;\n  z-index: 40;\n  width: 256px;\n  margin-top: 8px;\n  padding: 10px;\n  border: 1px solid #404040;\n  border-radius: 8px;\n  background: #262626;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n  font-size: 12px;\n  line-height: 1.5;\n  color: #d4d4d4;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.15s;\n}\n.marker-extension-tooltip p {\n  margin: 0;\n}\n.marker-extension-tooltip p + p {\n  margin-top: 4px;\n}\n.marker-extension-info:hover .marker-extension-tooltip,\n.marker-extension-info:focus-within .marker-extension-tooltip {\n  opacity: 1;\n}\n.marker-extension-close {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: none;\n  border-radius: 9999px;\n  background: transparent;\n  color: #a3a3a3;\n  cursor: pointer;\n  transition: background 0.15s, color 0.15s;\n}\n.marker-extension-close:hover {\n  background: #262626;\n  color: #e5e5e5;\n}\n.marker-extension-close svg {\n  width: 16px;\n  height: 16px;\n  display: block;\n}\n";
    var MARKER_CSS_FORM = "\n.marker-extension-color-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.marker-extension-swatch {\n  position: relative;\n  flex-shrink: 0;\n  width: 56px;\n  height: 56px;\n  border: 1px solid #404040;\n  border-radius: 12px;\n  overflow: hidden;\n  cursor: pointer;\n}\n.marker-extension-swatch-fill {\n  position: absolute;\n  inset: 0;\n}\n.marker-extension-swatch-icon {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  line-height: 1;\n  pointer-events: none;\n  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));\n}\n.marker-extension-swatch-input {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  padding: 0;\n  border: none;\n  opacity: 0;\n  cursor: pointer;\n}\n.marker-extension-color-field {\n  flex: 1;\n  min-width: 0;\n}\n.marker-extension-label {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 12px;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #737373;\n}\n.marker-extension-label-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 4px;\n  font-size: 12px;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #737373;\n}\n.marker-extension-label-count {\n  letter-spacing: normal;\n  text-transform: none;\n}\n.marker-extension-input {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid #404040;\n  border-radius: 8px;\n  background: #262626;\n  color: #f5f5f5;\n  font-size: 14px;\n  outline: none;\n  transition: border-color 0.15s;\n}\n.marker-extension-input:focus {\n  border-color: #3b82f6;\n}\n.marker-extension-input::placeholder {\n  color: #525252;\n}\n\n.marker-extension-error-text {\n  margin: 8px 0 0;\n  font-size: 12px;\n  color: #fb7185;\n}\n.marker-extension-field {\n  margin-top: 16px;\n}\n.marker-extension-icon-grid {\n  display: grid;\n  grid-template-columns: repeat(9, 1fr);\n  gap: 6px;\n}\n.marker-extension-icon-btn {\n  aspect-ratio: 1 / 1;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: none;\n  border-radius: 8px;\n  background: #262626;\n  font-size: 18px;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-icon-btn:hover {\n  background: #404040;\n}\n.marker-extension-icon-btn.is-active {\n  background: rgba(37, 99, 235, 0.2);\n  box-shadow: 0 0 0 2px #3b82f6;\n}\n.marker-extension-fields {\n  margin-top: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.marker-extension-editing {\n  margin-top: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 8px 12px;\n  border: 1px solid rgba(37, 99, 235, 0.3);\n  border-radius: 8px;\n  background: rgba(37, 99, 235, 0.1);\n  font-size: 12px;\n  color: #93c5fd;\n}\n.marker-extension-editing span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.marker-extension-editing-cancel {\n  flex-shrink: 0;\n  padding: 0;\n  border: none;\n  background: none;\n  color: #bfdbfe;\n  font-weight: 500;\n  cursor: pointer;\n}\n.marker-extension-editing-cancel:hover {\n  text-decoration: underline;\n}\n.marker-extension-submit {\n  margin-top: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-submit.is-enabled {\n  background: #2563eb;\n  color: #ffffff;\n}\n.marker-extension-submit.is-enabled:hover {\n  background: #3b82f6;\n}\n.marker-extension-submit.is-disabled {\n  background: #262626;\n  color: #737373;\n  cursor: not-allowed;\n}\n.marker-extension-submit svg {\n  width: 16px;\n  height: 16px;\n  display: block;\n}\n";
    var MARKER_CSS_LIST = "\n.marker-extension-dropdown {\n  position: relative;\n  margin-top: 16px;\n}\n.marker-extension-dropdown-btn {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #404040;\n  border-radius: 8px;\n  background: #262626;\n  color: #e5e5e5;\n  font-size: 14px;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-dropdown-btn:hover {\n  background: #404040;\n}\n.marker-extension-dropdown-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.marker-extension-dropdown-count {\n  padding: 2px 8px;\n  border-radius: 9999px;\n  background: #404040;\n  font-size: 12px;\n  color: #d4d4d4;\n}\n.marker-extension-chevron {\n  width: 16px;\n  height: 16px;\n  display: block;\n  transition: transform 0.15s;\n}\n.marker-extension-chevron.is-open {\n  transform: rotate(180deg);\n}\n.marker-extension-dropdown-panel {\n  margin-top: 8px;\n  padding: 6px;\n  border: 1px solid #262626;\n  border-radius: 8px;\n  background: #171717;\n}\n.marker-extension-search {\n  padding: 4px;\n}\n.marker-extension-search-input {\n  width: 100%;\n  padding: 6px 10px;\n  border: 1px solid #404040;\n  border-radius: 6px;\n  background: #262626;\n  color: #f5f5f5;\n  font-size: 12px;\n  outline: none;\n  transition: border-color 0.15s;\n}\n.marker-extension-search-input:focus {\n  border-color: #3b82f6;\n}\n.marker-extension-search-input::placeholder {\n  color: #525252;\n}\n.marker-extension-list-scroll {\n  max-height: 224px;\n  overflow-y: auto;\n}\n.marker-extension-empty {\n  margin: 0;\n  padding: 24px 12px;\n  text-align: center;\n  font-size: 14px;\n  color: #737373;\n}\n.marker-extension-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.marker-extension-list-item {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.marker-extension-list-select {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px;\n  border: none;\n  border-radius: 8px;\n  background: transparent;\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-list-select:hover {\n  background: #262626;\n}\n.marker-extension-list-swatch {\n  flex-shrink: 0;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid #404040;\n  border-radius: 6px;\n  font-size: 14px;\n  line-height: 1;\n}\n.marker-extension-list-text {\n  min-width: 0;\n  flex: 1;\n}\n.marker-extension-list-name {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 14px;\n  font-weight: 500;\n  color: #f5f5f5;\n}\n.marker-extension-list-desc {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 12px;\n  color: #737373;\n}\n.marker-extension-list-color {\n  flex-shrink: 0;\n  font-family: ui-monospace, Consolas, monospace;\n  font-size: 12px;\n  color: #737373;\n}\n.marker-extension-smallbtn {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 8px;\n  border: none;\n  border-radius: 8px;\n  background: transparent;\n  color: #737373;\n  cursor: pointer;\n  transition: background 0.15s, color 0.15s;\n}\n.marker-extension-smallbtn svg {\n  width: 16px;\n  height: 16px;\n  display: block;\n}\n.marker-extension-smallbtn.is-edit:hover {\n  background: rgba(37, 99, 235, 0.1);\n  color: #60a5fa;\n}\n.marker-extension-smallbtn.is-delete:hover {\n  background: rgba(244, 63, 94, 0.1);\n  color: #fb7185;\n}\n.marker-extension-confirm {\n  flex-shrink: 0;\n  white-space: nowrap;\n  padding: 6px 8px;\n  border: none;\n  border-radius: 8px;\n  background: rgba(244, 63, 94, 0.15);\n  color: #fb7185;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-confirm:hover {\n  background: rgba(244, 63, 94, 0.25);\n}\n.marker-extension-alert-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 50;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  border-radius: 16px;\n  background: rgba(0, 0, 0, 0.6);\n}\n.marker-extension-alert {\n  width: 100%;\n  max-width: 320px;\n  padding: 16px;\n  border: 1px solid rgba(244, 63, 94, 0.4);\n  border-radius: 12px;\n  background: #171717;\n  text-align: center;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n}\n.marker-extension-alert-title {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: #fb7185;\n}\n.marker-extension-alert-text {\n  margin: 8px 0 0;\n  font-size: 14px;\n  color: #d4d4d4;\n}\n.marker-extension-alert-btn {\n  margin-top: 16px;\n  width: 100%;\n  padding: 8px 16px;\n  border: none;\n  border-radius: 8px;\n  background: rgba(244, 63, 94, 0.15);\n  color: #fda4af;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-alert-btn:hover {\n  background: rgba(244, 63, 94, 0.25);\n}\n";
    var MARKER_CSS_SELECTED = "\n.marker-extension-selected {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.marker-extension-selected-preview {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.marker-extension-selected-swatch {\n  flex-shrink: 0;\n  width: 56px;\n  height: 56px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid #404040;\n  border-radius: 12px;\n  font-size: 24px;\n  line-height: 1;\n}\n.marker-extension-selected-meta {\n  min-width: 0;\n  flex: 1;\n}\n.marker-extension-selected-name {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: #ffffff;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.marker-extension-selected-color {\n  margin: 2px 0 0;\n  font-family: ui-monospace, Consolas, monospace;\n  font-size: 12px;\n  color: #a3a3a3;\n}\n.marker-extension-selected-desc {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #d4d4d4;\n  word-break: break-word;\n}\n.marker-extension-selected-desc-empty {\n  color: #525252;\n  font-style: italic;\n}\n.marker-extension-selected-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.marker-extension-selected-apply {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #2563eb;\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-selected-apply:hover {\n  background: #3b82f6;\n}\n.marker-extension-selected-back {\n  width: 100%;\n  padding: 8px 16px;\n  border: 1px solid #404040;\n  border-radius: 8px;\n  background: transparent;\n  color: #d4d4d4;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.15s, border-color 0.15s;\n}\n.marker-extension-selected-back:hover {\n  background: #262626;\n  border-color: #525252;\n}\n";
    var MARKER_CSS_THEME = "\n.marker-extension-presets {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 6px;\n}\n.marker-extension-preset {\n  aspect-ratio: 1 / 1;\n  width: 100%;\n  padding: 0;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 6px;\n  cursor: pointer;\n  transition: transform 0.1s, box-shadow 0.15s;\n}\n.marker-extension-preset:hover {\n  transform: scale(1.08);\n}\n.marker-extension-preset.is-active {\n  box-shadow: 0 0 0 2px #2563eb;\n}\n\n\n.marker-extension-trigger.marker-extension-theme-light {\n  background: #ffffff;\n  border-color: #d4d4d8;\n  color: #2563eb;\n  box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.25);\n}\n.marker-extension-trigger.marker-extension-theme-light:hover {\n  border-color: #2563eb;\n  color: #1d4ed8;\n}\n.marker-extension-panel.marker-extension-theme-light {\n  background: #ffffff;\n  border-color: #e4e4e7;\n  color: #18181b;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);\n}\n.marker-extension-theme-light .marker-extension-title { color: #09090b; }\n.marker-extension-theme-light .marker-extension-subtitle { color: #71717a; }\n.marker-extension-theme-light .marker-extension-dropdown-count {\n  background: #e4e4e7;\n  color: #52525b;\n}\n.marker-extension-theme-light .marker-extension-icon-circle {\n  border-color: #d4d4d8;\n  color: #71717a;\n}\n.marker-extension-theme-light .marker-extension-close { color: #71717a; }\n.marker-extension-theme-light .marker-extension-close:hover {\n  background: #f4f4f5;\n  color: #18181b;\n}\n.marker-extension-theme-light .marker-extension-tooltip {\n  background: #ffffff;\n  border-color: #e4e4e7;\n  color: #3f3f46;\n  box-shadow: 0 15px 40px -12px rgba(0, 0, 0, 0.25);\n}\n.marker-extension-theme-light .marker-extension-label,\n.marker-extension-theme-light .marker-extension-label-row { color: #71717a; }\n.marker-extension-theme-light .marker-extension-input,\n.marker-extension-theme-light .marker-extension-search-input {\n  background: #f4f4f5;\n  border-color: #d4d4d8;\n  color: #18181b;\n}\n.marker-extension-theme-light .marker-extension-input::placeholder,\n.marker-extension-theme-light .marker-extension-search-input::placeholder {\n  color: #a1a1aa;\n}\n.marker-extension-theme-light .marker-extension-swatch,\n.marker-extension-theme-light .marker-extension-list-swatch,\n.marker-extension-theme-light .marker-extension-selected-swatch {\n  border-color: #d4d4d8;\n}\n.marker-extension-theme-light .marker-extension-preset { border-color: #d4d4d8; }\n.marker-extension-theme-light .marker-extension-icon-btn { background: #f4f4f5; }\n.marker-extension-theme-light .marker-extension-icon-btn:hover { background: #e4e4e7; }\n.marker-extension-theme-light .marker-extension-editing {\n  background: rgba(37, 99, 235, 0.08);\n  border-color: rgba(37, 99, 235, 0.3);\n  color: #1d4ed8;\n}\n.marker-extension-theme-light .marker-extension-editing-cancel { color: #1d4ed8; }\n.marker-extension-theme-light .marker-extension-dropdown-btn {\n  background: #f4f4f5;\n  border-color: #d4d4d8;\n  color: #18181b;\n}\n.marker-extension-theme-light .marker-extension-dropdown-btn:hover { background: #e4e4e7; }\n.marker-extension-theme-light .marker-extension-dropdown-panel {\n  background: #ffffff;\n  border-color: #e4e4e7;\n}\n.marker-extension-theme-light .marker-extension-list-select:hover { background: #f4f4f5; }\n.marker-extension-theme-light .marker-extension-list-name { color: #09090b; }\n.marker-extension-theme-light .marker-extension-list-desc,\n.marker-extension-theme-light .marker-extension-list-color,\n.marker-extension-theme-light .marker-extension-empty { color: #71717a; }\n.marker-extension-theme-light .marker-extension-smallbtn { color: #71717a; }\n.marker-extension-theme-light .marker-extension-smallbtn.is-edit:hover {\n  background: rgba(37, 99, 235, 0.1);\n  color: #2563eb;\n}\n.marker-extension-theme-light .marker-extension-selected-name { color: #09090b; }\n.marker-extension-theme-light .marker-extension-selected-color,\n.marker-extension-theme-light .marker-extension-selected-desc { color: #3f3f46; }\n.marker-extension-theme-light .marker-extension-selected-desc-empty { color: #a1a1aa; }\n.marker-extension-theme-light .marker-extension-selected-back {\n  border-color: #d4d4d8;\n  color: #3f3f46;\n}\n.marker-extension-theme-light .marker-extension-selected-back:hover {\n  background: #f4f4f5;\n  border-color: #a1a1aa;\n}\n.marker-extension-theme-light .marker-extension-alert-overlay {\n  background: rgba(0, 0, 0, 0.4);\n}\n.marker-extension-theme-light .marker-extension-alert { background: #ffffff; }\n.marker-extension-theme-light .marker-extension-alert-text { color: #3f3f46; }\n\n\n.marker-extension-theme-light .marker-extension-input:focus,\n.marker-extension-theme-light .marker-extension-search-input:focus {\n  border-color: #2563eb;\n}\n.marker-extension-theme-light .marker-extension-icon-circle:hover,\n.marker-extension-theme-light .marker-extension-icon-circle:focus {\n  border-color: #2563eb;\n  color: #2563eb;\n}\n.marker-extension-theme-light .marker-extension-icon-btn.is-active {\n  background: rgba(37, 99, 235, 0.15);\n  box-shadow: 0 0 0 2px #2563eb;\n}\n.marker-extension-theme-light .marker-extension-submit.is-disabled {\n  background: #e4e4e7;\n  color: #71717a;\n}\n.marker-extension-theme-light .marker-extension-alert-btn {\n  color: #e11d48;\n}\n\n\n.marker-extension-custom-icon {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 8px;\n}\n.marker-extension-custom-icon-preview {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 38px;\n  border: 1px solid #2563eb;\n  border-radius: 8px;\n  background: rgba(37, 99, 235, 0.15);\n  font-size: 20px;\n  line-height: 1;\n}\n.marker-extension-custom-icon-input {\n  flex: 1 1 auto;\n  width: auto;\n  min-width: 0;\n}\n\n\n.marker-extension-selected-mark {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #2563eb;\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.marker-extension-selected-mark:hover {\n  background: #1d4ed8;\n}\n.marker-extension-selected-mark:disabled {\n  background: #262626;\n  color: #737373;\n  cursor: not-allowed;\n}\n.marker-extension-selected-feedback {\n  margin: 0;\n  font-size: 12px;\n  color: #22c55e;\n}\n.marker-extension-theme-light .marker-extension-selected-mark:disabled {\n  background: #e4e4e7;\n  color: #71717a;\n}\n.marker-extension-theme-light .marker-extension-selected-feedback {\n  color: #15803d;\n}\n\n\n.marker-extension-alert-actions {\n  display: flex;\n  gap: 8px;\n  margin-top: 16px;\n}\n.marker-extension-alert-actions .marker-extension-alert-btn {\n  flex: 1;\n  width: auto;\n  margin-top: 0;\n}\n.marker-extension-alert-btn--secondary {\n  background: transparent;\n  border: 1px solid #525252;\n  color: #d4d4d4;\n}\n.marker-extension-alert-btn--secondary:hover {\n  background: #262626;\n}\n.marker-extension-theme-light .marker-extension-alert-btn--secondary {\n  border-color: #d4d4d8;\n  color: #3f3f46;\n}\n.marker-extension-theme-light .marker-extension-alert-btn--secondary:hover {\n  background: #f4f4f5;\n}\n\n\n.marker-extension-col-head {\n  padding: 6px 8px;\n  font-size: 12px;\n  font-weight: 600;\n  text-align: left;\n  white-space: nowrap;\n}\n.marker-extension-col-cell {\n  padding: 4px 8px;\n  vertical-align: middle;\n}\n.marker-extension-chip-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 3px;\n}\n.marker-extension-table-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 1px 6px;\n  border: 1px solid transparent;\n  border-radius: 9999px;\n  font-size: 11px;\n  line-height: 1.5;\n  white-space: nowrap;\n}\n";
    var MARKER_STYLES = MARKER_CSS_BASE +
        MARKER_CSS_FORM +
        MARKER_CSS_LIST +
        MARKER_CSS_SELECTED +
        MARKER_CSS_THEME;
    function TasksPainter(_a) {
        var _this = this;
        var _b;
        var _c = _a.position, position = _c === void 0 ? { top: 120, right: 24 } : _c, onApply = _a.onApply, requiredSelector = _a.requiredSelector, _d = _a.tableSelector, tableSelector = _d === void 0 ? 'table.dv-table.dv-table-layout-fixed' : _d, service = _a.service, getCardId = _a.getCardId, getSelectedCardIds = _a.getSelectedCardIds, cardId = _a.cardId, selectedCardIds = _a.selectedCardIds, onMarked = _a.onMarked, cardLabelIds = _a.cardLabelIds, onUnmarked = _a.onUnmarked, onLabelsChange = _a.onLabelsChange;
        var resolvedService = React.useMemo(function () {
            var _a, _b;
            if (service)
                return service;
            if (typeof window === 'undefined')
                return null;
            return ((_b = (_a = window.ServicesCollection) === null || _a === void 0 ? void 0 : _a.tasksPainterService) !== null && _b !== void 0 ? _b : null);
        }, [service]);
        var api = React.useMemo(function () {
            if (!resolvedService)
                return null;
            return {
                list: function () {
                    return resolvedService
                        .getLabels()
                        .then(function (response) { return unwrap(response).map(dtoToLabel); });
                },
                create: function (name, description, hexColor) {
                    return resolvedService
                        .createLabel({ name: name, description: description, hexColor: hexColor })
                        .then(function (response) { return dtoToLabel(unwrap(response)); });
                },
                edit: function (labelId, name, description, hexColor) {
                    return resolvedService
                        .editLabel({ labelId: labelId, name: name, description: description, hexColor: hexColor })
                        .then(function (response) { return dtoToLabel(unwrap(response)); });
                },
                remove: function (labelId) {
                    return resolvedService.deleteProfileLabel({ labelId: labelId }).then(function () { return undefined; });
                },
                addToCard: function (cardId, labelId) {
                    return resolvedService.addLabel({ cardId: cardId, labelId: labelId }).then(function () { return undefined; });
                },
                removeFromCard: function (cardId, labelId) {
                    return resolvedService.deleteLabel({ cardId: cardId, labelId: labelId }).then(function () { return undefined; });
                },
                getCardLabels: function (cardId) {
                    return resolvedService
                        .getCardLabels(cardId)
                        .then(function (response) { return (unwrap(response) || []).map(dtoToLabel); });
                },
            };
        }, [resolvedService]);
        var _e = React.useState(DEFAULT_COLOR), color = _e[0], setColor = _e[1];
        var _f = React.useState(DEFAULT_ICON), icon = _f[0], setIcon = _f[1];
        var _g = React.useState(''), name = _g[0], setName = _g[1];
        var _h = React.useState(''), description = _h[0], setDescription = _h[1];
        var _j = React.useState([]), labels = _j[0], setLabels = _j[1];
        var _k = React.useState(false), panelOpen = _k[0], setPanelOpen = _k[1];
        var _l = React.useState(false), listOpen = _l[0], setListOpen = _l[1];
        var _m = React.useState(''), query = _m[0], setQuery = _m[1];
        var _o = React.useState(null), error = _o[0], setError = _o[1];
        var _p = React.useState(api !== null), loading = _p[0], setLoading = _p[1];
        var _q = React.useState(api === null), loadError = _q[0], setLoadError = _q[1];
        var _r = React.useState(false), saving = _r[0], setSaving = _r[1];
        var _s = React.useState(loadTheme), theme = _s[0], setTheme = _s[1];
        var _t = React.useState(''), customIconInput = _t[0], setCustomIconInput = _t[1];
        var _u = React.useState(null), customIconError = _u[0], setCustomIconError = _u[1];
        var _v = React.useState(function () {
            return requiredSelector
                ? typeof document !== 'undefined' &&
                    Boolean(document.querySelector(requiredSelector))
                : true;
        }), elementPresent = _v[0], setElementPresent = _v[1];
        var _w = React.useState(false), marking = _w[0], setMarking = _w[1];
        var _x = React.useState(null), cardFeedback = _x[0], setCardFeedback = _x[1];
        var _y = React.useState(null), pendingMark = _y[0], setPendingMark = _y[1];
        var _z = React.useState(null), editingIndex = _z[0], setEditingIndex = _z[1];
        var _0 = React.useState(null), confirmIndex = _0[0], setConfirmIndex = _0[1];
        var _1 = React.useState(null), coords = _1[0], setCoords = _1[1];
        var _2 = React.useState(null), selectedColor = _2[0], setSelectedColor = _2[1];
        var triggerRef = React.useRef(null);
        var panelRef = React.useRef(null);
        var dropdownRef = React.useRef(null);
        var confirmTimer = React.useRef(null);
        var cardCacheRef = React.useRef(new Map());
        var pendingCardsRef = React.useRef(new Set());
        var syncTableRef = React.useRef(null);
        React.useEffect(function () {
            if (!api)
                return;
            var client = api;
            var cancelled = false;
            var load = function () { return tslib.__awaiter(_this, void 0, void 0, function () {
                var loaded;
                return tslib.__generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _b.trys.push([0, 2, 3, 4]);
                            return [4 /*yield*/, client.list()];
                        case 1:
                            loaded = _b.sent();
                            if (!cancelled) {
                                setLabels(loaded);
                                setLoadError(false);
                            }
                            return [3 /*break*/, 4];
                        case 2:
                            _b.sent();
                            if (!cancelled)
                                setLoadError(true);
                            return [3 /*break*/, 4];
                        case 3:
                            if (!cancelled)
                                setLoading(false);
                            return [7 /*endfinally*/];
                        case 4: return [2 /*return*/];
                    }
                });
            }); };
            load();
            return function () {
                cancelled = true;
            };
        }, [api]);
        React.useEffect(function () {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, theme);
            }
            catch (_a) {
            }
        }, [theme]);
        React.useEffect(function () {
            if (!requiredSelector)
                return;
            var check = function () {
                setElementPresent(Boolean(document.querySelector(requiredSelector)));
            };
            var observer = new MutationObserver(check);
            observer.observe(document.body, {
                childList: true,
                subtree: true,
                attributes: true,
            });
            return function () { return observer.disconnect(); };
        }, [requiredSelector]);
        React.useEffect(function () {
            onLabelsChange === null || onLabelsChange === void 0 ? void 0 : onLabelsChange(labels);
        }, [labels, onLabelsChange]);
        React.useEffect(function () {
            function handleClickOutside(event) {
                if (dropdownRef.current &&
                    !dropdownRef.current.contains(event.target)) {
                    setListOpen(false);
                }
            }
            document.addEventListener('mousedown', handleClickOutside);
            return function () { return document.removeEventListener('mousedown', handleClickOutside); };
        }, []);
        React.useEffect(function () {
            return function () {
                if (confirmTimer.current !== null) {
                    window.clearTimeout(confirmTimer.current);
                }
            };
        }, []);
        React.useLayoutEffect(function () {
            if (!panelOpen)
                return;
            var panel = panelRef.current;
            var trigger = triggerRef.current;
            if (!panel || !trigger)
                return;
            var update = function () {
                var rect = trigger.getBoundingClientRect();
                var panelWidth = panel.offsetWidth;
                var panelHeight = panel.offsetHeight;
                var maxLeft = window.innerWidth - panelWidth - VIEWPORT_PADDING;
                var maxTop = window.innerHeight - panelHeight - VIEWPORT_PADDING;
                var left = Math.min(Math.max(VIEWPORT_PADDING, rect.left), Math.max(VIEWPORT_PADDING, maxLeft));
                var top = Math.min(Math.max(VIEWPORT_PADDING, rect.bottom + TRIGGER_GAP), Math.max(VIEWPORT_PADDING, maxTop));
                setCoords({ left: left, top: top });
            };
            update();
            var ObserverCtor = window.ResizeObserver;
            var observer = null;
            if (ObserverCtor) {
                observer = new ObserverCtor(update);
                observer.observe(panel);
            }
            window.addEventListener('resize', update);
            window.addEventListener('scroll', update, true);
            return function () {
                if (observer)
                    observer.disconnect();
                window.removeEventListener('resize', update);
                window.removeEventListener('scroll', update, true);
            };
        }, [panelOpen]);
        React.useEffect(function () {
            if (!resolvedService)
                return;
            var serviceClient = resolvedService;
            var table = null;
            var tableObserver = null;
            var scheduled = false;
            var disposed = false;
            function readCardId(row) {
                if (getCardId)
                    return getCardId(row);
                var link = row.querySelector('a');
                var href = link ? link.href : null;
                if (href) {
                    var segments = href.split('/').filter(Boolean);
                    var last = segments[segments.length - 1];
                    if (last)
                        return last.split('?')[0].split('#')[0];
                }
                return row.getAttribute('data-card-id');
            }
            function renderChips(row) {
                var _a;
                var cell = row.querySelector('.marker-extension-col-cell');
                if (!cell) {
                    cell = document.createElement('td');
                    cell.className = 'marker-extension-col-cell';
                    var list_1 = document.createElement('div');
                    list_1.className = 'marker-extension-chip-list';
                    cell.appendChild(list_1);
                    row.appendChild(cell);
                }
                var list = cell.firstElementChild;
                if (!list)
                    return;
                var cardId = readCardId(row);
                var labels = cardId ? (_a = cardCacheRef.current.get(cardId)) !== null && _a !== void 0 ? _a : [] : [];
                var signature = labels
                    .map(function (label) { return label.id + ":" + label.name + ":" + label.color + ":" + label.icon; })
                    .join('|');
                if (cell.getAttribute('data-marker-signature') === signature)
                    return;
                cell.setAttribute('data-marker-signature', signature);
                list.textContent = '';
                for (var _i = 0, labels_1 = labels; _i < labels_1.length; _i++) {
                    var label = labels_1[_i];
                    var chip = document.createElement('span');
                    chip.className = 'marker-extension-table-chip';
                    chip.style.color = label.color;
                    chip.style.borderColor = label.color + "66";
                    chip.style.backgroundColor = label.color + "22";
                    chip.textContent = (label.icon ? label.icon + " " : '') + label.name;
                    chip.title = label.description || label.name;
                    list.appendChild(chip);
                }
            }
            function ensureHeader() {
                if (!table)
                    return;
                var headRow = table.tHead
                    ? table.tHead.rows[0]
                    : table.querySelector('thead tr');
                if (!headRow)
                    return;
                if (!headRow.querySelector('.marker-extension-col-head')) {
                    var th = document.createElement('th');
                    th.className = 'marker-extension-col-head';
                    th.textContent = 'Метки';
                    headRow.appendChild(th);
                }
            }
            function syncAll() {
                if (!table || !document.contains(table)) {
                    var found = document.querySelector(tableSelector);
                    if (found !== table) {
                        table = found;
                        if (tableObserver) {
                            tableObserver.disconnect();
                            tableObserver = null;
                        }
                        if (table) {
                            tableObserver = new MutationObserver(scheduleSync);
                            tableObserver.observe(table, { childList: true, subtree: true });
                        }
                    }
                }
                if (!table)
                    return;
                ensureHeader();
                var rows = table.tBodies.length
                    ? Array.from(table.tBodies).reduce(function (all, body) { return all.concat(Array.from(body.rows)); }, [])
                    : Array.from(table.querySelectorAll('tbody tr'));
                var _loop_1 = function (row) {
                    var cardId_1 = readCardId(row);
                    if (cardId_1 &&
                        !cardCacheRef.current.has(cardId_1) &&
                        !pendingCardsRef.current.has(cardId_1)) {
                        pendingCardsRef.current.add(cardId_1);
                        serviceClient
                            .getCardLabels(cardId_1)
                            .then(function (response) {
                            if (disposed)
                                return;
                            try {
                                cardCacheRef.current.set(cardId_1, unwrap(response).map(dtoToLabel));
                            }
                            catch (_a) {
                                // ignore
                            }
                            pendingCardsRef.current.delete(cardId_1);
                            scheduleSync();
                        })
                            .catch(function () {
                            pendingCardsRef.current.delete(cardId_1);
                        });
                    }
                    renderChips(row);
                };
                for (var _i = 0, rows_1 = rows; _i < rows_1.length; _i++) {
                    var row = rows_1[_i];
                    _loop_1(row);
                }
            }
            function scheduleSync() {
                if (scheduled || disposed)
                    return;
                scheduled = true;
                var run = function () {
                    scheduled = false;
                    if (!disposed)
                        syncAll();
                };
                if (typeof requestAnimationFrame === 'function') {
                    requestAnimationFrame(run);
                }
                else {
                    window.setTimeout(run, 0);
                }
            }
            syncTableRef.current = scheduleSync;
            var bodyObserver = new MutationObserver(scheduleSync);
            bodyObserver.observe(document.body, { childList: true, subtree: true });
            scheduleSync();
            return function () {
                disposed = true;
                bodyObserver.disconnect();
                if (tableObserver)
                    tableObserver.disconnect();
                syncTableRef.current = null;
            };
        }, [resolvedService, tableSelector, getCardId]);
        var colorIsValid = isValidHex(color);
        var hexColor = color.toLowerCase();
        var canAdd = name.trim().length > 0 && colorIsValid;
        var isCustomIcon = !ICON_OPTIONS.includes(icon);
        var missingElement = Boolean(requiredSelector) && !elementPresent;
        function cardIdForRow(row) {
            if (getCardId)
                return getCardId(row);
            var link = row.querySelector('a');
            var href = link ? link.href : null;
            if (href) {
                var segments = href.split('/').filter(Boolean);
                var last = segments[segments.length - 1];
                if (last)
                    return last.split('?')[0].split('#')[0];
            }
            return row.getAttribute('data-card-id');
        }
        function collectTargets() {
            if (getSelectedCardIds) {
                var custom = getSelectedCardIds();
                if (custom.length > 0)
                    return Array.from(new Set(custom));
            }
            if (selectedCardIds && selectedCardIds.length > 0) {
                return Array.from(new Set(selectedCardIds));
            }
            if (cardId)
                return [cardId];
            var table = document.querySelector(tableSelector);
            if (!table)
                return [];
            var checks = Array.from(table.querySelectorAll('input.dv-checkbox__input'));
            if (checks.length === 0) {
                checks = Array.from(table.querySelectorAll('input[type="checkbox"]'));
            }
            var ids = [];
            for (var _i = 0, checks_1 = checks; _i < checks_1.length; _i++) {
                var check = checks_1[_i];
                if (!check.checked)
                    continue;
                var row = check.closest('tr');
                if (!row)
                    continue;
                var id = cardIdForRow(row);
                if (id)
                    ids.push(id);
            }
            return Array.from(new Set(ids));
        }
        function collectTableCardIds() {
            var table = document.querySelector(tableSelector);
            if (!table)
                return [];
            var rows = Array.from(table.querySelectorAll('tbody tr'));
            var ids = [];
            for (var _i = 0, rows_2 = rows; _i < rows_2.length; _i++) {
                var row = rows_2[_i];
                var id = cardIdForRow(row);
                if (id)
                    ids.push(id);
            }
            return Array.from(new Set(ids));
        }
        function refreshCardLabels(ids) {
            var _a;
            return tslib.__awaiter(this, void 0, void 0, function () {
                var client;
                var _this = this;
                return tslib.__generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (!api || ids.length === 0)
                                return [2 /*return*/];
                            client = api;
                            return [4 /*yield*/, Promise.all(ids.map(function (id) { return tslib.__awaiter(_this, void 0, void 0, function () {
                                    var cardLabels;
                                    return tslib.__generator(this, function (_b) {
                                        switch (_b.label) {
                                            case 0:
                                                _b.trys.push([0, 2, , 3]);
                                                return [4 /*yield*/, client.getCardLabels(id)];
                                            case 1:
                                                cardLabels = _b.sent();
                                                cardCacheRef.current.set(id, cardLabels);
                                                return [3 /*break*/, 3];
                                            case 2:
                                                _b.sent();
                                                return [3 /*break*/, 3];
                                            case 3: return [2 /*return*/];
                                        }
                                    });
                                }); }))];
                        case 1:
                            _b.sent();
                            (_a = syncTableRef.current) === null || _a === void 0 ? void 0 : _a.call(syncTableRef);
                            return [2 /*return*/];
                    }
                });
            });
        }
        var filteredLabels = labels
            .map(function (label, index) { return ({ label: label, index: index }); })
            .filter(function (_a) {
            var label = _a.label;
            return matchesQuery(label, query);
        });
        var selectedLabel = selectedColor !== null
            ? (_b = labels.find(function (label) { return label.color === selectedColor; })) !== null && _b !== void 0 ? _b : null : null;
        function resetForm() {
            setColor(DEFAULT_COLOR);
            setIcon(DEFAULT_ICON);
            setCustomIconInput('');
            setCustomIconError(null);
            setName('');
            setDescription('');
            setSelectedColor(null);
            setCardFeedback(null);
            setEditingIndex(null);
        }
        function clearConfirm() {
            if (confirmTimer.current !== null) {
                window.clearTimeout(confirmTimer.current);
                confirmTimer.current = null;
            }
            setConfirmIndex(null);
        }
        function findDuplicate(labelName, labelColor, excludeIndex) {
            for (var i = 0; i < labels.length; i++) {
                if (excludeIndex !== null && i === excludeIndex)
                    continue;
                var existing = labels[i];
                if (existing.color.toLowerCase() === labelColor.toLowerCase()) {
                    return 'Метка с таким цветом уже существует. Выберите другой цвет.';
                }
                if (existing.name.toLowerCase() === labelName.toLowerCase()) {
                    return 'Метка с таким именем уже существует. Придумайте другое имя.';
                }
            }
            return null;
        }
        function handleSubmit() {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var client, cleanName, duplicate, descriptionToSend, current, dto_1, dto_2, err_1, message;
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!api)
                                return [2 /*return*/];
                            client = api;
                            if (!canAdd || saving)
                                return [2 /*return*/];
                            cleanName = name.trim().toLowerCase();
                            duplicate = findDuplicate(cleanName, hexColor, editingIndex);
                            if (duplicate) {
                                setError({ title: 'Невозможно создать метку', message: duplicate });
                                return [2 /*return*/];
                            }
                            descriptionToSend = encodeDescription(description.trim().toLowerCase(), icon);
                            setSaving(true);
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 6, 7, 8]);
                            if (!(editingIndex !== null)) return [3 /*break*/, 3];
                            current = labels[editingIndex];
                            if (!current)
                                return [2 /*return*/];
                            return [4 /*yield*/, client.edit(current.id, cleanName, descriptionToSend, hexColor)];
                        case 2:
                            dto_1 = _a.sent();
                            setLabels(function (prev) {
                                return prev.map(function (label, i) { return (i === editingIndex ? dto_1 : label); });
                            });
                            void refreshCardLabels(collectTableCardIds());
                            return [3 /*break*/, 5];
                        case 3: return [4 /*yield*/, client.create(cleanName, descriptionToSend, hexColor)];
                        case 4:
                            dto_2 = _a.sent();
                            setLabels(function (prev) { return tslib.__spreadArrays([dto_2], prev); });
                            _a.label = 5;
                        case 5:
                            resetForm();
                            setQuery('');
                            setListOpen(true);
                            return [3 /*break*/, 8];
                        case 6:
                            err_1 = _a.sent();
                            message = hasCode(err_1, /Duplicate|AlreadyExists/i)
                                ? 'Метка с таким именем или цветом уже существует.'
                                : 'Не удалось сохранить метку. Попробуйте ещё раз.';
                            setError({ title: 'Ошибка', message: message });
                            return [3 /*break*/, 8];
                        case 7:
                            setSaving(false);
                            return [7 /*endfinally*/];
                        case 8: return [2 /*return*/];
                    }
                });
            });
        }
        function handleEdit(index) {
            var label = labels[index];
            if (!label)
                return;
            clearConfirm();
            setColor(label.color);
            setIcon(label.icon);
            setCustomIconInput('');
            setCustomIconError(null);
            setName(label.name);
            setDescription(label.description);
            setSelectedColor(null);
            setCardFeedback(null);
            setEditingIndex(index);
            setListOpen(false);
        }
        function handleRemove(index) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var removed, client;
                return tslib.__generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            removed = labels[index];
                            if (!removed)
                                return [2 /*return*/];
                            if (!api)
                                return [2 /*return*/];
                            client = api;
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, client.remove(removed.id)];
                        case 2:
                            _b.sent();
                            return [3 /*break*/, 4];
                        case 3:
                            _b.sent();
                            setError({
                                title: 'Ошибка',
                                message: 'Не удалось удалить метку. Попробуйте ещё раз.',
                            });
                            return [2 /*return*/];
                        case 4:
                            if (editingIndex === index) {
                                resetForm();
                            }
                            else if (editingIndex !== null && editingIndex > index) {
                                setEditingIndex(editingIndex - 1);
                            }
                            if (removed.color === selectedColor) {
                                setSelectedColor(null);
                            }
                            setLabels(function (prev) { return prev.filter(function (_, i) { return i !== index; }); });
                            void refreshCardLabels(collectTableCardIds());
                            return [2 /*return*/];
                    }
                });
            });
        }
        function requestDelete(index) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!(confirmIndex === index)) return [3 /*break*/, 2];
                            clearConfirm();
                            return [4 /*yield*/, handleRemove(index)];
                        case 1:
                            _a.sent();
                            return [2 /*return*/];
                        case 2:
                            clearConfirm();
                            setConfirmIndex(index);
                            confirmTimer.current = window.setTimeout(function () {
                                setConfirmIndex(null);
                                confirmTimer.current = null;
                            }, 3000);
                            return [2 /*return*/];
                    }
                });
            });
        }
        function handleSelect(label) {
            clearConfirm();
            setColor(label.color);
            setSelectedColor(label.color);
            setCardFeedback(null);
            setListOpen(false);
        }
        function handleCustomIconChange(value) {
            setCustomIconInput(value);
            var _a = parseIconInput(value), parsed = _a.icon, error = _a.error;
            setCustomIconError(error);
            if (parsed)
                setIcon(parsed);
        }
        function applyMark(label, toAdd, toRemove) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var client, added, removed, failed, _i, toAdd_1, id, err_2, _a, toRemove_1, id, parts;
                return tslib.__generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (!api) {
                                setError({
                                    title: 'Ошибка',
                                    message: 'Сервис меток недоступен.',
                                });
                                return [2 /*return*/];
                            }
                            client = api;
                            setMarking(true);
                            setCardFeedback(null);
                            added = [];
                            removed = [];
                            failed = 0;
                            _i = 0, toAdd_1 = toAdd;
                            _c.label = 1;
                        case 1:
                            if (!(_i < toAdd_1.length)) return [3 /*break*/, 6];
                            id = toAdd_1[_i];
                            _c.label = 2;
                        case 2:
                            _c.trys.push([2, 4, , 5]);
                            return [4 /*yield*/, client.addToCard(id, label.id)];
                        case 3:
                            _c.sent();
                            added.push(id);
                            return [3 /*break*/, 5];
                        case 4:
                            err_2 = _c.sent();
                            if (!hasCode(err_2, /AlreadyExists/i)) {
                                failed += 1;
                            }
                            return [3 /*break*/, 5];
                        case 5:
                            _i++;
                            return [3 /*break*/, 1];
                        case 6:
                            _a = 0, toRemove_1 = toRemove;
                            _c.label = 7;
                        case 7:
                            if (!(_a < toRemove_1.length)) return [3 /*break*/, 12];
                            id = toRemove_1[_a];
                            _c.label = 8;
                        case 8:
                            _c.trys.push([8, 10, , 11]);
                            return [4 /*yield*/, client.removeFromCard(id, label.id)];
                        case 9:
                            _c.sent();
                            removed.push(id);
                            return [3 /*break*/, 11];
                        case 10:
                            _c.sent();
                            removed.push(id);
                            return [3 /*break*/, 11];
                        case 11:
                            _a++;
                            return [3 /*break*/, 7];
                        case 12:
                            if (added.length > 0)
                                onMarked === null || onMarked === void 0 ? void 0 : onMarked(label, added);
                            if (removed.length > 0)
                                onUnmarked === null || onUnmarked === void 0 ? void 0 : onUnmarked(label, removed);
                            if (added.length === 0 && removed.length === 0 && failed > 0) {
                                setError({
                                    title: 'Отметить карточку',
                                    message: 'Не удалось изменить метки. Попробуйте ещё раз.',
                                });
                            }
                            else {
                                parts = [];
                                if (added.length)
                                    parts.push("\u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E: " + added.length);
                                if (removed.length)
                                    parts.push("\u0441\u043D\u044F\u0442\u043E: " + removed.length);
                                if (failed)
                                    parts.push("\u043E\u0448\u0438\u0431\u043E\u043A: " + failed);
                                setCardFeedback("\u0413\u043E\u0442\u043E\u0432\u043E (" + parts.join(', ') + ")");
                            }
                            void refreshCardLabels(Array.from(new Set(tslib.__spreadArrays(toAdd, toRemove))));
                            setMarking(false);
                            return [2 /*return*/];
                    }
                });
            });
        }
        function handleMarkCard() {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var targets, existing, _i, targets_1, id, cached, cardLabels, toRemove, toAdd;
                return tslib.__generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (!selectedLabel || marking)
                                return [2 /*return*/];
                            if (missingElement) {
                                setError({
                                    title: 'Элемент не найден',
                                    message: 'Не найден обязательный элемент на странице. Дождитесь его появления.',
                                });
                                return [2 /*return*/];
                            }
                            targets = collectTargets();
                            if (targets.length === 0) {
                                setError({
                                    title: 'Отметить карточку',
                                    message: 'Выберите хотя бы одну строку таблицы.',
                                });
                                return [2 /*return*/];
                            }
                            existing = {};
                            _i = 0, targets_1 = targets;
                            _b.label = 1;
                        case 1:
                            if (!(_i < targets_1.length)) return [3 /*break*/, 8];
                            id = targets_1[_i];
                            if (cardLabelIds && cardLabelIds[id]) {
                                existing[id] = cardLabelIds[id];
                                return [3 /*break*/, 7];
                            }
                            cached = cardCacheRef.current.get(id);
                            if (cached) {
                                existing[id] = cached.map(function (label) { return label.id; });
                                return [3 /*break*/, 7];
                            }
                            if (!api) return [3 /*break*/, 6];
                            _b.label = 2;
                        case 2:
                            _b.trys.push([2, 4, , 5]);
                            return [4 /*yield*/, api.getCardLabels(id)];
                        case 3:
                            cardLabels = _b.sent();
                            cardCacheRef.current.set(id, cardLabels);
                            existing[id] = cardLabels.map(function (label) { return label.id; });
                            return [3 /*break*/, 5];
                        case 4:
                            _b.sent();
                            existing[id] = [];
                            return [3 /*break*/, 5];
                        case 5: return [3 /*break*/, 7];
                        case 6:
                            existing[id] = [];
                            _b.label = 7;
                        case 7:
                            _i++;
                            return [3 /*break*/, 1];
                        case 8:
                            toRemove = targets.filter(function (id) { var _a; return ((_a = existing[id]) !== null && _a !== void 0 ? _a : []).includes(selectedLabel.id); });
                            toAdd = targets.filter(function (id) { return !toRemove.includes(id); });
                            if (toRemove.length > 0) {
                                setPendingMark({ label: selectedLabel, toAdd: toAdd, toRemove: toRemove });
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, applyMark(selectedLabel, toAdd, [])];
                        case 9:
                            _b.sent();
                            return [2 /*return*/];
                    }
                });
            });
        }
        function handleConfirmMark() {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var pending;
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            pending = pendingMark;
                            if (!pending)
                                return [2 /*return*/];
                            setPendingMark(null);
                            return [4 /*yield*/, applyMark(pending.label, pending.toAdd, pending.toRemove)];
                        case 1:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        }
        var triggerStyle = {
            top: toCssValue(position.top),
            right: toCssValue(position.right),
            bottom: toCssValue(position.bottom),
            left: toCssValue(position.left),
            visibility: panelOpen ? 'hidden' : 'visible',
            pointerEvents: panelOpen ? 'none' : undefined,
        };
        var triggerNode = (React__namespace.createElement("button", { ref: triggerRef, type: "button", onClick: function () { return setPanelOpen(function (value) { return !value; }); }, "aria-expanded": panelOpen, "aria-hidden": panelOpen, "aria-label": panelOpen ? 'Свернуть отметчик' : 'Открыть отметчик', tabIndex: panelOpen ? -1 : undefined, title: "\u041E\u0442\u043C\u0435\u0442\u0447\u0438\u043A", className: "marker-extension-trigger marker-extension-theme-" + theme, style: triggerStyle },
            React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                React__namespace.createElement("path", { d: "M20.59 13.41 12 22l-9-9V4a1 1 0 0 1 1-1h9l8.59 8.59a2 2 0 0 1 0 2.82Z" }),
                React__namespace.createElement("circle", { cx: "7.5", cy: "7.5", r: "1", fill: "currentColor", stroke: "none" })),
            labels.length > 0 && (React__namespace.createElement("span", { className: "marker-extension-trigger-badge" }, labels.length))));
        var headerNode = (React__namespace.createElement("div", { className: "marker-extension-header" },
            React__namespace.createElement("div", null,
                React__namespace.createElement("h2", { className: "marker-extension-title" }, "\u041E\u0442\u043C\u0435\u0442\u0447\u0438\u043A"),
                React__namespace.createElement("p", { className: "marker-extension-subtitle" }, "\u0426\u0432\u0435\u0442\u043E\u0432\u044B\u0435 \u043C\u0435\u0442\u043A\u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A")),
            React__namespace.createElement("div", { className: "marker-extension-header-right" },
                React__namespace.createElement("button", { type: "button", className: "marker-extension-icon-circle", onClick: function () { return setTheme(theme === 'dark' ? 'light' : 'dark'); }, "aria-label": theme === 'dark'
                        ? 'Включить светлую тему'
                        : 'Включить тёмную тему', title: theme === 'dark' ? 'Светлая тема' : 'Тёмная тема' }, theme === 'dark' ? (React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    React__namespace.createElement("circle", { cx: "12", cy: "12", r: "4" }),
                    React__namespace.createElement("path", { d: "M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" }))) : (React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    React__namespace.createElement("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" })))),
                React__namespace.createElement("span", { className: "marker-extension-info" },
                    React__namespace.createElement("button", { type: "button", className: "marker-extension-icon-circle", "aria-label": "\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430 \u043F\u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u043E\u0442\u043C\u0435\u0442\u0447\u0438\u043A\u043E\u043C" },
                        React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", "aria-hidden": "true" },
                            React__namespace.createElement("circle", { cx: "12", cy: "12", r: "9" }),
                            React__namespace.createElement("path", { d: "M12 11v5M12 8h.01" }))),
                    React__namespace.createElement("div", { className: "marker-extension-tooltip", role: "tooltip" },
                        React__namespace.createElement("p", null, " \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435"),
                        React__namespace.createElement("p", null, "1. (\u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 / \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435) \u043C\u0435\u0442\u043A\u0443"),
                        React__namespace.createElement("p", null, "2. \u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u043D\u0430\u0436\u0430\u0442\u0438\u0435\u043C \u043D\u0430 \"\u0433\u0430\u043B\u043E\u0447\u043A\u0443\""),
                        React__namespace.createElement("p", null, "3. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0434\u043B\u044F \u043E\u0442\u043C\u0435\u0442\u043A\u0438 / \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044E \u0434\u043B\u044F \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u043C\u0435\u043D\u044E"),
                        React__namespace.createElement("p", null, " \u0414\u043E\u043F. \u0424\u0443\u043D\u043A\u0446\u0438\u0438"),
                        React__namespace.createElement("p", null, "1. \u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0442\u043E\u043A \u043F\u043E wildcards (\u043A\u0430\u043A \u043F\u043E\u0438\u0441\u043A \u0444\u0430\u0439\u043B\u043E\u0432 \u0432 \u043F\u0440\u043E\u0432\u043E\u0434\u043D\u0438\u043A\u0435 windows)"),
                        React__namespace.createElement("p", null, "2. \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0441\u0432\u043E\u0438\u0445 \u0438\u043A\u043E\u043D\u043E\u043A: \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \"\u044D\u043C\u043E\u0434\u0437\u0438\" \u0438\u043B\u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u044E\u043D\u0438\u043A\u043E\u0434-\u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0434\u043B\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438"),
                        React__namespace.createElement("p", null, " \u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F"),
                        React__namespace.createElement("p", null, "1. \u041D\u0435\u043B\u044C\u0437\u044F \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u0434\u0432\u0435 \u043C\u0435\u0442\u043A\u0438 \u0441 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u043C \u0446\u0432\u0435\u0442\u043E\u043C."),
                        React__namespace.createElement("p", null, "2. \u041D\u0435\u043B\u044C\u0437\u044F \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u043C\u0435\u0442\u043A\u0438 \u0441 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u043C \u0438\u043C\u0435\u043D\u0435\u043C."),
                        React__namespace.createElement("p", null, "3. \u0414\u043B\u0438\u043D\u0430 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F \u043C\u0435\u0442\u043A\u0438 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430 250 \u0441\u0438\u043C\u0432\u043E\u043B\u0430\u043C\u0438."),
                        React__namespace.createElement("p", null, "4. \u0421\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0435\u0442\u043E\u043A \u0441 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0442\u043E\u0439 \u0436\u0435 \u0438\u043A\u043E\u043D\u043A\u043E\u0439 \u043D\u0435 \u0437\u0430\u043F\u0440\u0435\u0449\u0430\u0435\u0442\u0441\u044F."))),
                React__namespace.createElement("button", { type: "button", className: "marker-extension-close", onClick: function () { return setPanelOpen(false); }, "aria-label": "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043E\u0442\u043C\u0435\u0442\u0447\u0438\u043A" },
                    React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": "true" },
                        React__namespace.createElement("path", { d: "M18 6 6 18M6 6l12 12" }))))));
        var colorNode = (React__namespace.createElement(React__namespace.Fragment, null,
            React__namespace.createElement("div", { className: "marker-extension-color-row" },
                React__namespace.createElement("label", { className: "marker-extension-swatch" },
                    React__namespace.createElement("span", { className: "marker-extension-swatch-fill", style: { backgroundColor: colorIsValid ? hexColor : '#0a0a0a' } }),
                    React__namespace.createElement("span", { className: "marker-extension-swatch-icon" }, icon),
                    React__namespace.createElement("input", { type: "color", className: "marker-extension-swatch-input", value: colorIsValid ? hexColor : '#000000', onChange: function (event) { return setColor(event.target.value); }, "aria-label": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0446\u0432\u0435\u0442" })),
                React__namespace.createElement("div", { className: "marker-extension-color-field" },
                    React__namespace.createElement("span", { className: "marker-extension-label" }, "\u0426\u0432\u0435\u0442"),
                    React__namespace.createElement("div", { className: "marker-extension-presets" }, PRESET_COLORS.map(function (preset, index) { return (React__namespace.createElement("button", { key: preset, type: "button", className: "marker-extension-preset" + (hexColor === preset ? ' is-active' : ''), style: { backgroundColor: preset }, onClick: function () { return setColor(preset); }, "aria-label": "\u041F\u0440\u0435\u0441\u0435\u0442 \u0446\u0432\u0435\u0442\u0430 " + (index + 1) })); }))))));
        var iconsNode = (React__namespace.createElement("div", { className: "marker-extension-field" },
            React__namespace.createElement("span", { className: "marker-extension-label" }, "\u0418\u043A\u043E\u043D\u043A\u0430"),
            React__namespace.createElement("div", { className: "marker-extension-icon-grid" }, ICON_OPTIONS.map(function (option) { return (React__namespace.createElement("button", { key: option, type: "button", onClick: function () { return setIcon(option); }, "aria-pressed": icon === option, "aria-label": "\u0418\u043A\u043E\u043D\u043A\u0430 " + option, className: "marker-extension-icon-btn" + (icon === option ? ' is-active' : '') }, option)); })),
            React__namespace.createElement("div", { className: "marker-extension-custom-icon" },
                isCustomIcon && (React__namespace.createElement("span", { className: "marker-extension-custom-icon-preview", "aria-hidden": "true" }, icon)),
                React__namespace.createElement("input", { type: "text", className: "marker-extension-input marker-extension-custom-icon-input", value: customIconInput, onChange: function (event) { return handleCustomIconChange(event.target.value); }, placeholder: "\u0421\u0432\u043E\u044F \u0438\u043A\u043E\u043D\u043A\u0430: emoji \u0438\u043B\u0438 U+1F680", "aria-label": "\u0421\u0432\u043E\u044F \u0438\u043A\u043E\u043D\u043A\u0430 (emoji \u0438\u043B\u0438 Unicode)", spellCheck: false })),
            customIconError && (React__namespace.createElement("p", { className: "marker-extension-error-text" }, customIconError))));
        var inputsNode = (React__namespace.createElement(React__namespace.Fragment, null,
            React__namespace.createElement("div", { className: "marker-extension-fields" },
                React__namespace.createElement("div", null,
                    React__namespace.createElement("label", { htmlFor: "marker-ext-name", className: "marker-extension-label" }, "\u0418\u043C\u044F \u043C\u0435\u0442\u043A\u0438"),
                    React__namespace.createElement("input", { id: "marker-ext-name", type: "text", className: "marker-extension-input", value: name, onChange: function (event) { return setName(event.target.value); }, placeholder: "\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0441\u0440\u043E\u0447\u043D\u043E" })),
                React__namespace.createElement("div", null,
                    React__namespace.createElement("label", { htmlFor: "marker-ext-desc", className: "marker-extension-label-row" },
                        React__namespace.createElement("span", null, "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435"),
                        React__namespace.createElement("span", { className: "marker-extension-label-count" },
                            description.length,
                            "/",
                            MAX_DESCRIPTION)),
                    React__namespace.createElement("input", { id: "marker-ext-desc", type: "text", className: "marker-extension-input", value: description, onChange: function (event) { return setDescription(event.target.value); }, maxLength: MAX_DESCRIPTION, placeholder: "\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0441\u0434\u0430\u0442\u044C \u0418\u0432\u0430\u043D\u0443 \u0434\u043E \u043F\u044F\u0442\u043D\u0438\u0446\u044B" }))),
            editingIndex !== null && (React__namespace.createElement("div", { className: "marker-extension-editing" },
                React__namespace.createElement("span", null,
                    "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435: ",
                    name || 'метка'),
                React__namespace.createElement("button", { type: "button", className: "marker-extension-editing-cancel", onClick: resetForm }, "\u041E\u0442\u043C\u0435\u043D\u0430")))));
        var submitNode = (React__namespace.createElement("button", { type: "button", onClick: handleSubmit, disabled: !canAdd || saving, className: "marker-extension-submit " + (canAdd && !saving ? 'is-enabled' : 'is-disabled') },
            React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                React__namespace.createElement("path", { d: editingIndex !== null ? 'M5 12l5 5L20 7' : 'M12 5v14M5 12h14' })),
            saving
                ? 'Сохранение…'
                : editingIndex !== null
                    ? 'Сохранить изменения'
                    : 'Добавить метку'));
        var selectedNode = selectedLabel ? (React__namespace.createElement("div", { className: "marker-extension-selected" },
            React__namespace.createElement("span", { className: "marker-extension-label" }, "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u0430\u044F \u043C\u0435\u0442\u043A\u0430"),
            React__namespace.createElement("div", { className: "marker-extension-selected-preview" },
                React__namespace.createElement("div", { className: "marker-extension-selected-swatch", style: { backgroundColor: selectedLabel.color } },
                    React__namespace.createElement("span", { "aria-hidden": "true" }, selectedLabel.icon)),
                React__namespace.createElement("div", { className: "marker-extension-selected-meta" },
                    React__namespace.createElement("p", { className: "marker-extension-selected-name", title: selectedLabel.name }, selectedLabel.name),
                    React__namespace.createElement("p", { className: "marker-extension-selected-color" }, selectedLabel.color))),
            React__namespace.createElement("p", { className: "marker-extension-selected-desc" + (selectedLabel.description
                    ? ''
                    : ' marker-extension-selected-desc-empty') }, selectedLabel.description || 'Без описания'),
            React__namespace.createElement("div", { className: "marker-extension-selected-actions" },
                onApply && (React__namespace.createElement("button", { type: "button", className: "marker-extension-selected-apply", onClick: function () { return onApply(selectedLabel); } }, "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043C\u0435\u0442\u043A\u0443")),
                React__namespace.createElement("button", { type: "button", className: "marker-extension-selected-back", onClick: function () { return setSelectedColor(null); } }, "\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044E"),
                React__namespace.createElement("button", { type: "button", className: "marker-extension-selected-mark", onClick: handleMarkCard, disabled: marking }, marking ? 'Отмечаем…' : 'Отметить карточку'),
                cardFeedback && (React__namespace.createElement("p", { className: "marker-extension-selected-feedback" }, cardFeedback))))) : null;
        var dropdownNode = (React__namespace.createElement("div", { className: "marker-extension-dropdown", ref: dropdownRef },
            React__namespace.createElement("button", { type: "button", className: "marker-extension-dropdown-btn", onClick: function () { return setListOpen(function (value) { return !value; }); }, "aria-expanded": listOpen, "aria-haspopup": "listbox" },
                React__namespace.createElement("span", { className: "marker-extension-dropdown-label" },
                    "\u041C\u043E\u0438 \u043C\u0435\u0442\u043A\u0438",
                    React__namespace.createElement("span", { className: "marker-extension-dropdown-count" }, labels.length)),
                React__namespace.createElement("svg", { className: "marker-extension-chevron" + (listOpen ? ' is-open' : ''), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    React__namespace.createElement("path", { d: "M6 9l6 6 6-6" }))),
            listOpen && (React__namespace.createElement("div", { className: "marker-extension-dropdown-panel", role: "listbox" },
                labels.length > 0 && (React__namespace.createElement("div", { className: "marker-extension-search" },
                    React__namespace.createElement("input", { type: "text", className: "marker-extension-search-input", value: query, onChange: function (event) { return setQuery(event.target.value); }, placeholder: "\u041F\u043E\u0438\u0441\u043A: \u0441\u0440\u043E\u0447\u043D\u043E, ?\u0434\u0430\u0442\u044C, *#a855" }))),
                React__namespace.createElement("div", { className: "marker-extension-list-scroll" }, loading ? (React__namespace.createElement("p", { className: "marker-extension-empty" }, "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0435\u0442\u043E\u043A\u2026")) : loadError ? (React__namespace.createElement("p", { className: "marker-extension-empty" }, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0435\u0442\u043A\u0438")) : labels.length === 0 ? (React__namespace.createElement("p", { className: "marker-extension-empty" }, "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043C\u0435\u0442\u043E\u043A")) : filteredLabels.length === 0 ? (React__namespace.createElement("p", { className: "marker-extension-empty" }, "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E")) : (React__namespace.createElement("ul", { className: "marker-extension-list" }, filteredLabels.map(function (_a) {
                    var label = _a.label, index = _a.index;
                    return (React__namespace.createElement("li", { key: label.color + "-" + label.name + "-" + index, className: "marker-extension-list-item" },
                        React__namespace.createElement("button", { type: "button", className: "marker-extension-list-select", onClick: function () { return handleSelect(label); } },
                            React__namespace.createElement("span", { className: "marker-extension-list-swatch", style: { backgroundColor: label.color } }, label.icon),
                            React__namespace.createElement("span", { className: "marker-extension-list-text" },
                                React__namespace.createElement("span", { className: "marker-extension-list-name" }, label.name),
                                React__namespace.createElement("span", { className: "marker-extension-list-desc", title: label.description || undefined }, label.description || '—')),
                            React__namespace.createElement("span", { className: "marker-extension-list-color" }, label.color)),
                        confirmIndex !== index && (React__namespace.createElement("button", { type: "button", className: "marker-extension-smallbtn is-edit", onClick: function () { return handleEdit(index); }, "aria-label": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C " + label.name },
                            React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                                React__namespace.createElement("path", { d: "M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" })))),
                        confirmIndex === index ? (React__namespace.createElement("button", { type: "button", className: "marker-extension-confirm", onClick: function () { return requestDelete(index); } }, "\u0432\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B?")) : (React__namespace.createElement("button", { type: "button", className: "marker-extension-smallbtn is-delete", onClick: function () { return requestDelete(index); }, "aria-label": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043C\u0435\u0442\u043A\u0443 " + label.name },
                            React__namespace.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                                React__namespace.createElement("path", { d: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M10 11v6M14 11v6" }))))));
                }))))))));
        var alertNode = error ? (React__namespace.createElement("div", { className: "marker-extension-alert-overlay" },
            React__namespace.createElement("div", { className: "marker-extension-alert" },
                React__namespace.createElement("p", { className: "marker-extension-alert-title" }, error.title),
                React__namespace.createElement("p", { className: "marker-extension-alert-text" }, error.message),
                React__namespace.createElement("button", { type: "button", className: "marker-extension-alert-btn", onClick: function () { return setError(null); } }, "\u041F\u043E\u043D\u044F\u0442\u043D\u043E")))) : null;
        var confirmNode = pendingMark ? (React__namespace.createElement("div", { className: "marker-extension-alert-overlay" },
            React__namespace.createElement("div", { className: "marker-extension-alert" },
                React__namespace.createElement("p", { className: "marker-extension-alert-title" }, "\u0421\u043D\u044F\u0442\u044C \u043C\u0435\u0442\u043A\u0443?"),
                React__namespace.createElement("p", { className: "marker-extension-alert-text" }, pendingMark.toAdd.length === 0
                    ? "\u0423 " + pendingMark.toRemove.length + " \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u043C\u0435\u0442\u043A\u0430 \u00AB" + pendingMark.label.name + "\u00BB. \u0421\u043D\u044F\u0442\u044C \u0435\u0451?"
                    : "\u0423 " + pendingMark.toRemove.length + " \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u043C\u0435\u0442\u043A\u0430 \u00AB" + pendingMark.label.name + "\u00BB \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u2014 \u0431\u0443\u0434\u0435\u0442 \u0441\u043D\u044F\u0442\u0430, \u0443 " + pendingMark.toAdd.length + " \u2014 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430. \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C?"),
                React__namespace.createElement("div", { className: "marker-extension-alert-actions" },
                    React__namespace.createElement("button", { type: "button", className: "marker-extension-alert-btn marker-extension-alert-btn--secondary", onClick: function () { return setPendingMark(null); } }, "\u041E\u0442\u043C\u0435\u043D\u0430"),
                    React__namespace.createElement("button", { type: "button", className: "marker-extension-alert-btn", onClick: handleConfirmMark }, pendingMark.toAdd.length === 0 ? 'Снять метку' : 'Продолжить'))))) : null;
        var missingNode = missingElement ? (React__namespace.createElement("div", { className: "marker-extension-alert-overlay" },
            React__namespace.createElement("div", { className: "marker-extension-alert" },
                React__namespace.createElement("p", { className: "marker-extension-alert-title" }, "\u042D\u043B\u0435\u043C\u0435\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"),
                React__namespace.createElement("p", { className: "marker-extension-alert-text" }, "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435. \u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0435\u0433\u043E \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F."),
                React__namespace.createElement("button", { type: "button", className: "marker-extension-alert-btn", onClick: function () { return setPanelOpen(false); } }, "\u041F\u043E\u043D\u044F\u0442\u043D\u043E")))) : null;
        return (React__namespace.createElement(React__namespace.Fragment, null,
            React__namespace.createElement("style", null, MARKER_STYLES),
            triggerNode,
            panelOpen && (React__namespace.createElement("section", { ref: panelRef, className: "marker-extension-panel marker-extension-theme-" + theme, style: {
                    left: coords ? coords.left : 0,
                    top: coords ? coords.top : 0,
                    visibility: coords ? 'visible' : 'hidden',
                } },
                headerNode,
                selectedLabel ? (selectedNode) : (React__namespace.createElement(React__namespace.Fragment, null,
                    colorNode,
                    iconsNode,
                    inputsNode,
                    submitNode)),
                dropdownNode,
                confirmNode || missingNode || alertNode))));
    }

    var TasksPainterControlParams = /** @class */ (function (_super) {
        tslib.__extends(TasksPainterControlParams, _super);
        function TasksPainterControlParams() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return TasksPainterControlParams;
    }(BaseControl.BaseControlParams));
    var TasksPainterControl = /** @class */ (function (_super) {
        tslib.__extends(TasksPainterControl, _super);
        function TasksPainterControl() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        TasksPainterControl.prototype.createParams = function () {
            return new TasksPainterControlParams();
        };
        TasksPainterControl.prototype.createImpl = function () {
            return new ControlImpl.ControlImpl(this.props, this.state, this.renderControl.bind(this));
        };
        TasksPainterControl.prototype.renderControl = function () {
            return (React__default["default"].createElement(TasksPainter, { position: { top: 100, right: 50 }, requiredSelector: "table.dv-table.dv-table-layout-fixed", selectedCardIds: ["a335d1fd-0de1-414d-a7f1-597f87716094", "a335d1fd-0de1-414d-a7f1-597f87716095", "a335d1fd-0de1-414d-a7f1-597f87716096"] }));
        };
        return TasksPainterControl;
    }(BaseControl.BaseControl));

    // Главная входная точка всего расширения
    // Данный файл должен импортировать прямо или косвенно все остальные файлы, 
    // чтобы rollup смог собрать их все в один бандл.
    // Регистрация расширения позволяет корректно установить все
    // обработчики событий, сервисы и прочие сущности web-приложения.
    ExtensionManager.extensionManager.registerExtension({
        name: "TasksPainterExtension",
        version: "2.0",
        controls: [
            { controlTypeName: "TasksPainterControl", constructor: TasksPainterControl }
        ],
        globalServices: [
            services.Service.fromFactory($TasksPainterService, function (services) { return new TasksPainterService(services); })
        ],
    });

}));
//# sourceMappingURL=extension.js.map
