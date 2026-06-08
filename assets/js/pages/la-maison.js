/* Page La Maison — icônes des valeurs + reveal */

const featMap = { pin: ICON.pin, leaf: ICON.leaf, shield: ICON.shield, refresh: ICON.refresh };
$$("[data-icon]").forEach(s => s.outerHTML = featMap[s.dataset.icon] || "");

observeReveal();
