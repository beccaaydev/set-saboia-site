/* @ds-bundle: {"format":4,"namespace":"SETSaboiaDesignSystem_82c6ab","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Icon","sourcePath":"components/display/Icon.jsx"},{"name":"IconBadge","sourcePath":"components/display/IconBadge.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"707c9ca6c38e","components/actions/IconButton.jsx":"6d4e2d943353","components/display/Badge.jsx":"a2020ff181b2","components/display/Card.jsx":"98364e28f3e7","components/display/Icon.jsx":"10ee6eab2e0d","components/display/IconBadge.jsx":"8b82aabcf8a2","components/display/Tag.jsx":"78d8b31422b2","components/feedback/Dialog.jsx":"5e0e92f1c7b7","components/feedback/Toast.jsx":"8f0ecc5eccd3","components/feedback/Tooltip.jsx":"321296f54e59","components/forms/Checkbox.jsx":"e8fe73704ff8","components/forms/Input.jsx":"aefc517fee52","components/forms/Radio.jsx":"bc3c465cd23b","components/forms/Select.jsx":"364fc3718369","components/forms/Switch.jsx":"56235f6511f5","components/navigation/Tabs.jsx":"7910cc822896","ui_kits/website/Chrome.jsx":"d0f932ede817","ui_kits/website/Contact.jsx":"4eac4f22fa13","ui_kits/website/Home.jsx":"a8a9190d830c","ui_kits/website/Projects.jsx":"81a6582983a0"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SETSaboiaDesignSystem_82c6ab = window.SETSaboiaDesignSystem_82c6ab || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    padding: '8px 16px',
    fontSize: 12,
    minHeight: 32
  },
  md: {
    padding: '12px 24px',
    fontSize: 13,
    minHeight: 44
  },
  lg: {
    padding: '16px 32px',
    fontSize: 14,
    minHeight: 52
  }
};
function palette(variant, hover, disabled) {
  if (disabled) {
    if (variant === 'primary' || variant === 'secondary') return {
      bg: 'var(--set-graphite-300)',
      fg: 'var(--set-white)',
      bd: 'var(--set-graphite-300)'
    };
    return {
      bg: 'transparent',
      fg: 'var(--text-disabled)',
      bd: 'var(--set-graphite-300)'
    };
  }
  switch (variant) {
    case 'secondary':
      return hover ? {
        bg: 'var(--bg-primary)',
        fg: 'var(--text-primary)',
        bd: 'var(--color-secondary)'
      } : {
        bg: 'var(--color-secondary)',
        fg: 'var(--text-on-inverse)',
        bd: 'var(--color-secondary)'
      };
    case 'outline':
      return hover ? {
        bg: 'var(--color-secondary)',
        fg: 'var(--text-on-inverse)',
        bd: 'var(--color-secondary)'
      } : {
        bg: 'transparent',
        fg: 'var(--text-primary)',
        bd: 'var(--color-secondary)'
      };
    case 'ghost':
      return hover ? {
        bg: 'var(--bg-surface-muted)',
        fg: 'var(--text-accent)',
        bd: 'transparent'
      } : {
        bg: 'transparent',
        fg: 'var(--text-primary)',
        bd: 'transparent'
      };
    case 'inverse':
      return hover ? {
        bg: 'var(--color-primary)',
        fg: 'var(--set-white)',
        bd: 'var(--color-primary)'
      } : {
        bg: 'transparent',
        fg: 'var(--set-white)',
        bd: 'var(--set-white)'
      };
    default:
      return hover ? {
        bg: 'var(--color-secondary)',
        fg: 'var(--text-on-inverse)',
        bd: 'var(--color-secondary)'
      } : {
        bg: 'var(--color-primary)',
        fg: 'var(--text-on-primary)',
        bd: 'var(--color-primary)'
      };
  }
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const c = palette(variant, hover && !disabled, disabled);
  const s = sizes[size] || sizes.md;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: s.padding,
      minHeight: s.minHeight,
      fontSize: s.fontSize,
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      lineHeight: 1,
      background: c.bg,
      color: c.fg,
      border: '1px solid ' + c.bd,
      borderRadius: 'var(--radius-sm)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxShadow: hover && !disabled && variant !== 'ghost' ? 'var(--shadow-sm)' : 'none',
      transform: press && !disabled ? 'translateY(1px)' : 'none',
      transition: 'background var(--duration-base) var(--ease-standard), color var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard), transform 120ms var(--ease-standard)',
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + icon,
    "aria-hidden": "true",
    style: {
      fontSize: '1.05em'
    }
  }) : null, children, iconRight ? /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + iconRight,
    "aria-hidden": "true",
    style: {
      fontSize: '1.05em'
    }
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const dim = size === 'sm' ? 32 : size === 'lg' ? 52 : 44;
  const h = hover && !disabled;
  const map = {
    ghost: {
      bg: h ? 'var(--bg-surface-muted)' : 'transparent',
      fg: h ? 'var(--text-accent)' : 'var(--icon-primary)',
      bd: 'transparent'
    },
    primary: {
      bg: h ? 'var(--color-secondary)' : 'var(--color-primary)',
      fg: 'var(--set-white)',
      bd: 'transparent'
    },
    secondary: {
      bg: h ? 'var(--color-secondary-hover)' : 'var(--color-secondary)',
      fg: 'var(--set-white)',
      bd: 'transparent'
    },
    outline: {
      bg: h ? 'var(--color-secondary)' : 'transparent',
      fg: h ? 'var(--set-white)' : 'var(--text-primary)',
      bd: 'var(--border-default)'
    }
  };
  const c = map[variant] || map.ghost;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      background: c.bg,
      color: disabled ? 'var(--text-disabled)' : c.fg,
      border: '1px solid ' + c.bd,
      borderRadius: variant === 'ghost' || variant === 'outline' ? 'var(--radius-sm)' : 'var(--radius-pill)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontSize: dim * 0.4,
      transition: 'background var(--duration-base) var(--ease-standard), color var(--duration-base) var(--ease-standard)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + icon,
    "aria-hidden": "true"
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function Badge({
  children,
  tone = 'neutral',
  dot = false,
  style
}) {
  const tones = {
    neutral: ['var(--bg-surface-muted)', 'var(--text-secondary)'],
    brand: ['var(--color-primary-tint)', 'var(--set-orange-700)'],
    solid: ['var(--color-accent)', 'var(--set-white)'],
    dark: ['var(--color-secondary)', 'var(--set-white)'],
    success: ['var(--status-success-bg)', 'var(--status-success)'],
    warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
    danger: ['var(--status-danger-bg)', 'var(--status-danger)'],
    info: ['var(--status-info-bg)', 'var(--status-info)']
  };
  const [bg, fg] = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 'var(--radius-pill)',
      background: bg,
      color: fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      lineHeight: 1.3,
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function Card({
  children,
  eyebrow,
  title,
  description,
  media,
  icon,
  footer,
  interactive = false,
  onClick,
  padding = 24,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const h = interactive && hover;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg-primary)',
      border: '1px solid ' + (h ? 'var(--border-strong)' : 'var(--border-default)'),
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      boxShadow: h ? 'var(--shadow-sm)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      transition: 'box-shadow var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, media ? /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16 / 10',
      background: 'var(--bg-surface-muted)',
      overflow: 'hidden'
    }
  }, media) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      padding,
      flex: 1
    }
  }, icon ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 4
    }
  }, icon) : null, eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)'
    }
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      lineHeight: 1.3,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-tight)',
      textTransform: 'uppercase',
      color: h ? 'var(--text-accent)' : 'var(--text-primary)',
      transition: 'color var(--duration-base) var(--ease-standard)'
    }
  }, title) : null, description ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small)',
      lineHeight: 1.55,
      color: 'var(--text-secondary)'
    }
  }, description) : null, children), footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px ' + padding + 'px',
      borderTop: '1px solid var(--border-default)'
    }
  }, footer) : null);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size = 16,
  color,
  style,
  label,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("i", _extends({
    className: 'fa-solid fa-' + name,
    role: label ? 'img' : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : 'true',
    style: {
      fontSize: size,
      lineHeight: 1,
      color: color || 'currentColor',
      width: '1.25em',
      textAlign: 'center',
      display: 'inline-block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Icon.jsx", error: String((e && e.message) || e) }); }

// components/display/IconBadge.jsx
try { (() => {
function IconBadge({
  icon,
  size = 'md',
  tone = 'accent',
  style
}) {
  const d = size === 'sm' ? 32 : size === 'lg' ? 64 : 44;
  const tones = {
    accent: {
      bg: 'var(--color-accent)',
      fg: 'var(--set-white)'
    },
    primary: {
      bg: 'var(--color-primary)',
      fg: 'var(--set-white)'
    },
    dark: {
      bg: 'var(--color-secondary)',
      fg: 'var(--set-white)'
    },
    tint: {
      bg: 'var(--color-primary-tint)',
      fg: 'var(--text-accent)'
    }
  };
  const t = tones[tone] || tones.accent;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: d,
      height: d,
      flex: 'none',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: d * 0.44,
      ...style
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + icon,
    "aria-hidden": "true"
  }));
}
Object.assign(__ds_scope, { IconBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/IconBadge.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
function Tag({
  children,
  icon,
  selected = false,
  onClick,
  onRemove,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const interactive = !!onClick;
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 12px',
      borderRadius: 'var(--radius-sm)',
      cursor: interactive ? 'pointer' : 'default',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      lineHeight: 1.3,
      fontWeight: selected ? 600 : 400,
      border: '1px solid ' + (selected ? 'var(--color-secondary)' : hover && interactive ? 'var(--border-strong)' : 'var(--border-default)'),
      background: selected ? 'var(--color-secondary)' : 'var(--bg-primary)',
      color: selected ? 'var(--set-white)' : 'var(--text-secondary)',
      transition: 'all var(--duration-fast) var(--ease-standard)',
      ...style
    }
  }, icon ? /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + icon,
    "aria-hidden": "true",
    style: {
      fontSize: 12,
      color: selected ? 'var(--set-orange-200)' : 'var(--icon-accent)'
    }
  }) : null, children, onRemove ? /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-xmark",
    role: "button",
    "aria-label": "Remover",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      fontSize: 11,
      cursor: 'pointer',
      opacity: 0.7
    }
  }) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  width = 480
}) {
  React.useEffect(() => {
    if (!open) return;
    const k = e => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'var(--overlay-scrim)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      animation: 'set-fade var(--duration-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes set-fade{from{opacity:0}to{opacity:1}}'), /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--bg-primary)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)',
      fontFamily: 'var(--font-sans)',
      animation: 'set-enter var(--duration-enter) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: '20px 24px',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: 'var(--tracking-tight)',
      textTransform: 'uppercase',
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Fechar",
    onClick: onClose,
    style: {
      width: 32,
      height: 32,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--icon-muted)',
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-xmark"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      color: 'var(--text-secondary)',
      lineHeight: 1.55
    }
  }, children), actions ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 12,
      padding: '16px 24px',
      background: 'var(--bg-surface-subtle)',
      borderTop: '1px solid var(--border-default)',
      borderRadius: '0 0 8px 8px'
    }
  }, actions) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  title,
  message,
  tone = 'neutral',
  onClose,
  style
}) {
  const icons = {
    neutral: 'circle-info',
    success: 'circle-check',
    warning: 'triangle-exclamation',
    danger: 'circle-exclamation'
  };
  const colors = {
    neutral: 'var(--color-accent)',
    success: 'var(--status-success)',
    warning: 'var(--status-warning)',
    danger: 'var(--status-danger)'
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      width: 360,
      maxWidth: '100%',
      padding: 16,
      background: 'var(--bg-inverse)',
      color: 'var(--text-on-inverse)',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-md)',
      fontFamily: 'var(--font-sans)',
      animation: 'set-enter var(--duration-enter) var(--ease-standard)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + (icons[tone] || icons.neutral),
    "aria-hidden": "true",
    style: {
      fontSize: 18,
      marginTop: 1,
      color: colors[tone] || colors.neutral
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      lineHeight: 1.4
    }
  }, title) : null, message ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.45,
      color: 'var(--set-graphite-300)',
      marginTop: title ? 2 : 0
    }
  }, message) : null), onClose ? /*#__PURE__*/React.createElement("button", {
    "aria-label": "Fechar",
    onClick: onClose,
    style: {
      border: 0,
      background: 'transparent',
      color: 'var(--set-graphite-300)',
      cursor: 'pointer',
      padding: 0,
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-xmark"
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  children,
  placement = 'top'
}) {
  const [open, setOpen] = React.useState(false);
  const pos = placement === 'bottom' ? {
    top: 'calc(100% + 8px)'
  } : {
    bottom: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      ...pos,
      transform: 'translateX(-50%) translateY(' + (open ? 0 : placement === 'bottom' ? -4 : 4) + 'px)',
      opacity: open ? 1 : 0,
      pointerEvents: 'none',
      background: 'var(--bg-inverse)',
      color: 'var(--text-on-inverse)',
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      lineHeight: 1.4,
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-md)',
      zIndex: 50,
      transition: 'opacity var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    if (disabled) return;
    const n = !on;
    setInner(n);
    onChange && onChange(n);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-body)',
      color: disabled ? 'var(--text-disabled)' : 'var(--text-secondary)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: on,
    onChange: toggle,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 18,
      height: 18,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-sm)',
      background: on ? disabled ? 'var(--set-graphite-300)' : 'var(--color-accent)' : 'var(--bg-primary)',
      border: '1px solid ' + (on ? disabled ? 'var(--set-graphite-300)' : 'var(--color-accent)' : 'var(--border-strong)'),
      color: 'var(--set-white)',
      fontSize: 11,
      transition: 'background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)'
    }
  }, on ? /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-check"
  }) : null), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  icon,
  id,
  multiline = false,
  rows = 4,
  disabled = false,
  required = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const Tag = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'block',
      fontSize: 'var(--text-small)',
      fontWeight: 600,
      color: 'var(--text-primary)',
      marginBottom: 8
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-accent)'
    }
  }, " *") : null) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, icon ? /*#__PURE__*/React.createElement("i", {
    className: 'fa-solid fa-' + icon,
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 12,
      top: 14,
      fontSize: 14,
      color: focus ? 'var(--icon-accent)' : 'var(--icon-muted)'
    }
  }) : null, /*#__PURE__*/React.createElement(Tag, _extends({
    id: fid,
    rows: multiline ? rows : undefined,
    disabled: disabled,
    required: required,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...{
        width: '100%',
        minHeight: 44,
        padding: '12px',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-body)',
        lineHeight: 1.25,
        color: disabled ? 'var(--text-disabled)' : 'var(--text-primary)',
        background: disabled ? 'var(--bg-surface-muted)' : 'var(--bg-primary)',
        border: '1px solid ' + (error ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-default)'),
        borderRadius: 'var(--radius-sm)',
        outline: 'none',
        boxShadow: focus ? 'var(--shadow-focus)' : 'none',
        transition: 'border-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard)'
      },
      paddingLeft: icon ? 36 : 12,
      resize: multiline ? 'vertical' : undefined,
      display: 'block'
    }
  }, rest))), error || hint ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      lineHeight: 1.4,
      marginTop: 4,
      color: error ? 'var(--status-danger)' : 'var(--text-muted)'
    }
  }, error || hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  direction = 'column',
  disabled = false,
  style
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const cur = value ?? inner;
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      display: 'flex',
      flexDirection: direction,
      gap: direction === 'row' ? 24 : 12,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, options.map(o => {
    const v = typeof o === 'string' ? o : o.value;
    const l = typeof o === 'string' ? o : o.label;
    const on = cur === v;
    return /*#__PURE__*/React.createElement("label", {
      key: v,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        color: disabled ? 'var(--text-disabled)' : 'var(--text-secondary)'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "radio",
      name: name,
      value: v,
      checked: on,
      disabled: disabled,
      onChange: () => {
        setInner(v);
        onChange && onChange(v);
      },
      style: {
        position: 'absolute',
        opacity: 0,
        width: 0,
        height: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        width: 18,
        height: 18,
        flex: 'none',
        borderRadius: '50%',
        border: '1px solid ' + (on ? 'var(--color-accent)' : 'var(--border-strong)'),
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        transition: 'border-color var(--duration-fast) var(--ease-standard)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: 'var(--color-accent)',
        transform: on ? 'scale(1)' : 'scale(0)',
        transition: 'transform var(--duration-fast) var(--ease-standard)'
      }
    })), l);
  }));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  id,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'block',
      fontSize: 'var(--text-small)',
      fontWeight: 600,
      color: 'var(--text-primary)',
      marginBottom: 8
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...{
        width: '100%',
        minHeight: 44,
        padding: '12px',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-body)',
        lineHeight: 1.25,
        color: disabled ? 'var(--text-disabled)' : 'var(--text-primary)',
        background: disabled ? 'var(--bg-surface-muted)' : 'var(--bg-primary)',
        border: '1px solid ' + (error ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-default)'),
        borderRadius: 'var(--radius-sm)',
        outline: 'none',
        boxShadow: focus ? 'var(--shadow-focus)' : 'none',
        transition: 'border-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard)'
      },
      appearance: 'none',
      WebkitAppearance: 'none',
      paddingRight: 40,
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder) : null, options.map(o => {
    const v = typeof o === 'string' ? o : o.value;
    const l = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })), /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-chevron-down",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: 12,
      color: focus ? 'var(--icon-accent)' : 'var(--icon-muted)',
      pointerEvents: 'none'
    }
  })), error || hint ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      lineHeight: 1.4,
      marginTop: 4,
      color: error ? 'var(--status-danger)' : 'var(--text-muted)'
    }
  }, error || hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: 'var(--font-sans)',
      color: disabled ? 'var(--text-disabled)' : 'var(--text-secondary)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": on,
    disabled: disabled,
    onClick: () => {
      const n = !on;
      setInner(n);
      onChange && onChange(n);
    },
    style: {
      width: 40,
      height: 22,
      padding: 2,
      border: 0,
      borderRadius: 'var(--radius-pill)',
      cursor: 'inherit',
      background: on ? disabled ? 'var(--set-orange-200)' : 'var(--color-accent)' : 'var(--set-graphite-300)',
      transition: 'background var(--duration-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: 'var(--set-white)',
      boxShadow: 'var(--shadow-sm)',
      transform: on ? 'translateX(18px)' : 'none',
      transition: 'transform var(--duration-base) var(--ease-standard)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'list',
  style
}) {
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].id));
  const cur = value ?? inner;
  const select = id => {
    setInner(id);
    onChange && onChange(id);
  };
  const [hover, setHover] = React.useState(null);
  const refs = React.useRef({});
  const [ind, setInd] = React.useState({
    x: 0,
    w: 0,
    y: 0,
    h: 0
  });
  React.useLayoutEffect(() => {
    const el = refs.current[cur];
    if (el) setInd({
      x: el.offsetLeft,
      w: el.offsetWidth,
      y: el.offsetTop,
      h: el.offsetHeight
    });
  }, [cur, items.length, variant]);
  const tr = 'var(--duration-slow) var(--ease-standard)';
  if (variant === 'horizontal') {
    return /*#__PURE__*/React.createElement("div", {
      role: "tablist",
      style: {
        position: 'relative',
        display: 'flex',
        gap: 32,
        borderBottom: '1px solid var(--border-default)',
        fontFamily: 'var(--font-sans)',
        ...style
      }
    }, items.map(t => /*#__PURE__*/React.createElement("button", {
      key: t.id,
      ref: el => refs.current[t.id] = el,
      role: "tab",
      "aria-selected": cur === t.id,
      onClick: () => select(t.id),
      onMouseEnter: () => setHover(t.id),
      onMouseLeave: () => setHover(null),
      style: {
        background: 'none',
        border: 0,
        padding: '12px 0',
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: 'var(--tracking-wide)',
        textTransform: 'uppercase',
        color: cur === t.id ? 'var(--text-primary)' : hover === t.id ? 'var(--text-secondary)' : 'var(--text-muted)',
        transition: 'color ' + tr
      }
    }, t.label)), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        bottom: -1,
        left: 0,
        height: 2,
        width: ind.w,
        transform: 'translateX(' + ind.x + 'px)',
        background: 'var(--color-accent)',
        transition: 'transform ' + tr + ', width ' + tr
      }
    }));
  }
  const underline = variant === 'underline';
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    "aria-orientation": "vertical",
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, underline ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      height: 2,
      transform: 'translateY(' + (ind.y + ind.h - 2) + 'px)',
      background: 'var(--color-accent)',
      transition: 'transform ' + tr,
      zIndex: 1
    }
  }) : null, items.map(t => {
    const on = cur === t.id;
    const h = hover === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      ref: el => refs.current[t.id] = el,
      role: "tab",
      "aria-selected": on,
      onClick: () => select(t.id),
      onMouseEnter: () => setHover(t.id),
      onMouseLeave: () => setHover(null),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        textAlign: 'left',
        padding: '16px 16px',
        minHeight: 52,
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: 'var(--text-small)',
        lineHeight: 1.3,
        fontWeight: on ? 600 : 400,
        color: on ? 'var(--text-primary)' : h ? 'var(--text-primary)' : 'var(--text-secondary)',
        background: on ? underline ? 'var(--bg-surface-muted)' : 'var(--bg-surface-muted)' : h ? 'var(--bg-surface-subtle)' : 'transparent',
        border: 0,
        borderBottom: '1px solid var(--border-default)',
        borderRadius: 0,
        transition: 'background ' + tr + ', color ' + tr
      }
    }, !underline ? /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        flex: 'none',
        background: 'var(--color-accent)'
      }
    }) : null, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, t.label), !underline ? /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-chevron-right",
      "aria-hidden": "true",
      style: {
        fontSize: 10,
        color: on || h ? 'var(--icon-accent)' : 'var(--icon-muted)',
        transform: on ? 'translateX(2px)' : 'none',
        transition: 'transform ' + tr + ', color ' + tr
      }
    }) : null);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Chrome.jsx
try { (() => {
const {
  Button,
  IconButton,
  Icon
} = window.SETSaboiaDesignSystem_82c6ab;
function SiteHeader({
  page,
  go
}) {
  const links = [['home', 'Início'], ['projetos', 'Projetos'], ['contato', 'Contato']];
  const [hov, setHov] = React.useState(null);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg-inverse)',
      color: 'var(--set-graphite-300)',
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 24,
      padding: '8px 24px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 11
  }), " +55 (00) 0000-0000"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "envelope",
    size: 11
  }), " contato@setsaboia.com.br"))), /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 40,
      height: 76
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-set.png",
    alt: "SET Saboia",
    style: {
      height: 30,
      cursor: 'pointer'
    },
    onClick: () => go('home')
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 32,
      flex: 1
    }
  }, links.map(([id, l]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(id);
    },
    onMouseEnter: () => setHov(id),
    onMouseLeave: () => setHov(null),
    style: {
      position: 'relative',
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      padding: '28px 0',
      color: page === id || hov === id ? 'var(--text-primary)' : 'var(--text-muted)'
    }
  }, l, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: -1,
      height: 2,
      background: 'var(--color-accent)',
      transform: 'scaleX(' + (page === id ? 1 : 0) + ')',
      transformOrigin: 'left',
      transition: 'transform var(--duration-slow) var(--ease-standard)'
    }
  })))), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    iconRight: "arrow-right",
    onClick: () => go('contato')
  }, "Solicitar or\xE7amento")));
}
function SiteFooter({
  go
}) {
  const col = (t, items) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h6", {
    style: {
      color: 'var(--set-white)',
      fontSize: 13
    }
  }, t), items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      color: 'var(--set-graphite-300)',
      fontSize: 14
    }
  }, i)));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--bg-inverse)',
      color: 'var(--set-graphite-300)',
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 48,
      paddingBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-set.png",
    alt: "SET Saboia",
    style: {
      height: 28
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16,
      fontSize: 14,
      maxWidth: 300
    }
  }, "SET Saboia Engenharia e Tecnologia.")), col('Empresa', ['Quem somos', 'Certificações', 'Trabalhe conosco']), col('Serviços', ['Infraestrutura', 'Obras civis', 'Energia']), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h6", {
    style: {
      color: 'var(--set-white)',
      fontSize: 13
    }
  }, "Siga"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, ['linkedin-in', 'instagram', 'youtube'].map(n => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      border: '1px solid var(--set-graphite-700)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--set-white)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: 'fa-brands fa-' + n
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--set-graphite-700)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      padding: '20px 24px',
      fontSize: 12,
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 SET Saboia Engenharia e Tecnologia"), /*#__PURE__*/React.createElement("span", null, "Pol\xEDtica de privacidade"))));
}
function Reveal({
  children,
  i = 0,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "set-enter",
    style: {
      animationDelay: i * 60 + 'ms',
      ...style
    }
  }, children);
}
Object.assign(window, {
  SiteHeader,
  SiteFooter,
  Reveal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
const {
  Input: CInput,
  Select: CSelect,
  Checkbox: CCheckbox,
  Radio: CRadio,
  Button: CButton,
  Toast: CToast,
  Dialog: CDialog,
  IconBadge: CIconBadge
} = window.SETSaboiaDesignSystem_82c6ab;
function ContactPage() {
  const [sent, setSent] = React.useState(false);
  const [confirm, setConfirm] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [err, setErr] = React.useState('');
  const submit = e => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      setErr('Informe um e-mail válido');
      return;
    }
    setErr('');
    setConfirm(true);
  };
  const info = [['location-dot', 'Endereço', 'Endereço da sede'], ['phone', 'Telefone', '+55 (00) 0000-0000'], ['envelope', 'E-mail', 'contato@setsaboia.com.br']];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '64px 0 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.3fr',
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("small", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "In\xEDcio \u203A Contato"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 16
    }
  }, "Fale ", /*#__PURE__*/React.createElement("span", {
    className: "set-kw"
  }, "conosco")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16
    }
  }, "Envie os dados do seu projeto. Nossa equipe comercial retorna com os pr\xF3ximos passos."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      marginTop: 48
    }
  }, info.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(CIconBadge, {
    icon: ic
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h6", {
    style: {
      fontSize: 13
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15
    }
  }, d)))))), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      border: '1px solid var(--border-default)',
      borderRadius: 4,
      padding: 32,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      gridColumn: '1/-1'
    }
  }, "Solicitar or\xE7amento"), /*#__PURE__*/React.createElement(CInput, {
    label: "Nome",
    required: true,
    placeholder: "Seu nome"
  }), /*#__PURE__*/React.createElement(CInput, {
    label: "Empresa",
    placeholder: "Raz\xE3o social"
  }), /*#__PURE__*/React.createElement(CInput, {
    label: "E-mail",
    required: true,
    type: "text",
    placeholder: "nome@empresa.com.br",
    value: email,
    onChange: e => setEmail(e.target.value),
    error: err
  }), /*#__PURE__*/React.createElement(CInput, {
    label: "Telefone",
    placeholder: "(00) 00000-0000"
  }), /*#__PURE__*/React.createElement(CSelect, {
    label: "Segmento",
    placeholder: "Selecione",
    options: SERVICES.map(s => s.label),
    style: {
      gridColumn: '1/-1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1/-1'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)',
      marginBottom: 8
    }
  }, "Prefer\xEAncia de contato"), /*#__PURE__*/React.createElement(CRadio, {
    name: "pref",
    direction: "row",
    options: ['E-mail', 'Telefone', 'WhatsApp'],
    defaultValue: "E-mail"
  })), /*#__PURE__*/React.createElement(CInput, {
    label: "Mensagem",
    multiline: true,
    rows: 4,
    placeholder: "Descreva o escopo do projeto",
    style: {
      gridColumn: '1/-1'
    }
  }), /*#__PURE__*/React.createElement(CCheckbox, {
    label: "Concordo com a pol\xEDtica de privacidade",
    defaultChecked: true,
    style: {
      gridColumn: '1/-1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1/-1'
    }
  }, /*#__PURE__*/React.createElement(CButton, {
    type: "submit",
    iconRight: "paper-plane",
    size: "lg"
  }, "Enviar solicita\xE7\xE3o"))))), /*#__PURE__*/React.createElement(CDialog, {
    open: confirm,
    onClose: () => setConfirm(false),
    title: "Confirmar envio",
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CButton, {
      variant: "outline",
      onClick: () => setConfirm(false)
    }, "Cancelar"), /*#__PURE__*/React.createElement(CButton, {
      onClick: () => {
        setConfirm(false);
        setSent(true);
        setTimeout(() => setSent(false), 4000);
      }
    }, "Enviar"))
  }, "Sua solicita\xE7\xE3o ser\xE1 enviada \xE0 equipe comercial da SET Saboia."), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement(CToast, {
    tone: "success",
    title: "Mensagem enviada",
    message: "Retornaremos em breve.",
    onClose: () => setSent(false)
  })) : null);
}
Object.assign(window, {
  ContactPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
const {
  Button: HButton,
  Tabs: HTabs,
  IconBadge: HIconBadge,
  Card: HCard,
  Icon: HIcon
} = window.SETSaboiaDesignSystem_82c6ab;
const SERVICES = [{
  id: 'infra',
  label: 'Infraestrutura',
  icon: 'road',
  text: 'Projeto e execução de obras de infraestrutura urbana e industrial, do estudo de viabilidade à entrega.',
  items: ['Terraplenagem e pavimentação', 'Drenagem e contenções', 'Acessos industriais']
}, {
  id: 'civil',
  label: 'Obras civis',
  icon: 'building',
  text: 'Construção de edificações corporativas e industriais com controle rigoroso de prazo e qualidade.',
  items: ['Estruturas de concreto', 'Galpões e estruturas metálicas', 'Reformas e retrofit']
}, {
  id: 'energia',
  label: 'Energia',
  icon: 'bolt',
  text: 'Engenharia elétrica para geração, transmissão e distribuição, com entrega chave na mão.',
  items: ['Subestações', 'Redes de média tensão', 'Usinas solares']
}, {
  id: 'saneamento',
  label: 'Saneamento',
  icon: 'droplet',
  text: 'Sistemas de abastecimento e tratamento de água e esgoto.',
  items: ['Estações de tratamento', 'Adutoras', 'Redes coletoras']
}, {
  id: 'gestao',
  label: 'Gerenciamento de obras',
  icon: 'clipboard-list',
  text: 'Planejamento, fiscalização e gestão integral de contratos de engenharia.',
  items: ['Planejamento e controle', 'Fiscalização', 'Gestão de contratos']
}];
function Hero({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--bg-inverse)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ph",
    style: {
      position: 'absolute',
      inset: 0,
      left: '52%',
      background: 'repeating-linear-gradient(135deg,#33383a 0 12px,#2c3132 12px 24px)',
      color: 'var(--set-graphite-500)'
    }
  }, "foto de obra \u2014 full-bleed"), /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      position: 'relative',
      padding: '96px 24px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr'
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    className: "over",
    style: {
      color: 'var(--color-primary)'
    }
  }, "Engenharia e tecnologia"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: 'var(--set-white)',
      fontSize: 48,
      marginTop: 16
    }
  }, "Projetos ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-primary)'
    }
  }, "chave na m\xE3o"), " do in\xEDcio ao fim"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--set-graphite-300)',
      fontSize: 18,
      marginTop: 24,
      maxWidth: 480
    }
  }, "Planejamos, constru\xEDmos e operamos com rigor t\xE9cnico e entrega \xE1gil."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(HButton, {
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('contato')
  }, "Solicitar or\xE7amento"), /*#__PURE__*/React.createElement(HButton, {
    size: "lg",
    variant: "inverse",
    onClick: () => go('projetos')
  }, "Ver projetos")))));
}
function ServicesSection() {
  const [tab, setTab] = React.useState('infra');
  const s = SERVICES.find(x => x.id === tab);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "over"
  }, "O que fazemos"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8
    }
  }, "Nossos ", /*#__PURE__*/React.createElement("span", {
    className: "set-kw"
  }, "servi\xE7os")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '340px 1fr',
      gap: 48,
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement(HTabs, {
    variant: "list",
    items: SERVICES,
    value: tab,
    onChange: setTab,
    style: {
      borderTop: '1px solid var(--border-default)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    key: tab,
    className: "set-enter",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(HIconBadge, {
    icon: s.icon,
    size: "lg"
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 24
    }
  }, s.label), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16
    }
  }, s.text), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: '24px 0 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, s.items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement(HIcon, {
    name: "check",
    size: 13,
    color: "var(--icon-accent)"
  }), i)))), /*#__PURE__*/React.createElement("div", {
    className: "ph",
    style: {
      minHeight: 320,
      borderRadius: 4
    }
  }, "imagem do servi\xE7o")))));
}
function ValuesSection() {
  const vals = [['shield-halved', 'Integridade', 'Transparência em cada contrato e relação.'], ['helmet-safety', 'Segurança', 'Cultura de prevenção em todas as frentes.'], ['leaf', 'Sustentabilidade', 'Obras com responsabilidade socioambiental.'], ['handshake', 'Parceria', 'Proximidade com o cliente do início ao fim.']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--bg-surface-subtle)',
      padding: '96px 0',
      borderTop: '1px solid var(--border-default)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "over"
  }, "Quem somos"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      maxWidth: 640
    }
  }, "Agregamos ", /*#__PURE__*/React.createElement("span", {
    className: "set-kw"
  }, "valor"), " ao neg\xF3cio"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24,
      marginTop: 48
    }
  }, vals.map(([ic, t, d], i) => /*#__PURE__*/React.createElement(Reveal, {
    key: t,
    i: i
  }, /*#__PURE__*/React.createElement(HCard, {
    icon: /*#__PURE__*/React.createElement(HIconBadge, {
      icon: ic
    }),
    title: t,
    description: d,
    style: {
      height: '100%'
    }
  }))))));
}
function CtaBand({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-primary)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      padding: '48px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--set-graphite-900)'
    }
  }, "Tem um projeto em mente?"), /*#__PURE__*/React.createElement(HButton, {
    variant: "secondary",
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('contato')
  }, "Fale com a equipe")));
}
function HomePage({
  go
}) {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    go: go
  }), /*#__PURE__*/React.createElement(ServicesSection, null), /*#__PURE__*/React.createElement(ValuesSection, null), /*#__PURE__*/React.createElement(ProjectsStrip, {
    go: go
  }), /*#__PURE__*/React.createElement(CtaBand, {
    go: go
  }));
}
Object.assign(window, {
  HomePage,
  SERVICES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Projects.jsx
try { (() => {
const {
  Card: PCard,
  Badge: PBadge,
  Tag: PTag,
  Button: PButton,
  Tabs: PTabs
} = window.SETSaboiaDesignSystem_82c6ab;
const PROJECTS = [{
  t: 'Acesso viário industrial',
  seg: 'Infraestrutura',
  st: 'success',
  stl: 'Concluído',
  loc: 'Local do projeto'
}, {
  t: 'Subestação 69 kV',
  seg: 'Energia',
  st: 'brand',
  stl: 'Em execução',
  loc: 'Local do projeto'
}, {
  t: 'Centro de distribuição',
  seg: 'Obras civis',
  st: 'success',
  stl: 'Concluído',
  loc: 'Local do projeto'
}, {
  t: 'Estação de tratamento de água',
  seg: 'Saneamento',
  st: 'brand',
  stl: 'Em execução',
  loc: 'Local do projeto'
}, {
  t: 'Usina solar fotovoltaica',
  seg: 'Energia',
  st: 'success',
  stl: 'Concluído',
  loc: 'Local do projeto'
}, {
  t: 'Pavimentação urbana',
  seg: 'Infraestrutura',
  st: 'warning',
  stl: 'Em planejamento',
  loc: 'Local do projeto'
}];
function ProjectCard({
  p,
  i
}) {
  return /*#__PURE__*/React.createElement(Reveal, {
    i: i
  }, /*#__PURE__*/React.createElement(PCard, {
    interactive: true,
    media: /*#__PURE__*/React.createElement("div", {
      className: "ph",
      style: {
        width: '100%',
        height: '100%'
      }
    }, "foto do projeto"),
    eyebrow: p.seg,
    title: p.t,
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        display: 'flex',
        gap: 6,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-location-dot"
    }), p.loc), /*#__PURE__*/React.createElement(PBadge, {
      tone: p.st,
      dot: true
    }, p.stl))
  }));
}
function ProjectsStrip({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "over"
  }, "Portf\xF3lio"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8
    }
  }, "Contamos com o ", /*#__PURE__*/React.createElement("span", {
    className: "set-kw"
  }, "portf\xF3lio"))), /*#__PURE__*/React.createElement(PButton, {
    variant: "outline",
    iconRight: "arrow-right",
    onClick: () => go('projetos')
  }, "Todos os projetos")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      marginTop: 48
    }
  }, PROJECTS.slice(0, 3).map((p, i) => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.t,
    p: p,
    i: i
  })))));
}
function ProjectsPage() {
  const segs = ['Todos', 'Infraestrutura', 'Obras civis', 'Energia', 'Saneamento'];
  const [seg, setSeg] = React.useState('Todos');
  const [view, setView] = React.useState('all');
  let list = PROJECTS.filter(p => seg === 'Todos' || p.seg === seg);
  if (view === 'done') list = list.filter(p => p.st === 'success');
  if (view === 'run') list = list.filter(p => p.st !== 'success');
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--bg-surface-subtle)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      padding: '64px 24px 0'
    }
  }, /*#__PURE__*/React.createElement("small", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "In\xEDcio \u203A Projetos"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 16
    }
  }, "Projetos"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16,
      maxWidth: 560
    }
  }, "Obras entregues e em andamento nos segmentos em que atuamos."), /*#__PURE__*/React.createElement(PTabs, {
    variant: "horizontal",
    value: view,
    onChange: setView,
    items: [{
      id: 'all',
      label: 'Todos'
    }, {
      id: 'done',
      label: 'Concluídos'
    }, {
      id: 'run',
      label: 'Em andamento'
    }],
    style: {
      marginTop: 40,
      borderBottom: 0
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px 0 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, segs.map(s => /*#__PURE__*/React.createElement(PTag, {
    key: s,
    selected: seg === s,
    onClick: () => setSeg(s)
  }, s))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      marginTop: 32
    }
  }, list.map((p, i) => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.t + seg + view,
    p: p,
    i: i
  }))), list.length === 0 ? /*#__PURE__*/React.createElement("p", {
    style: {
      padding: '48px 0',
      color: 'var(--text-muted)'
    }
  }, "Nenhum projeto neste filtro.") : null)));
}
Object.assign(window, {
  ProjectsPage,
  ProjectsStrip
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Projects.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconBadge = __ds_scope.IconBadge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
