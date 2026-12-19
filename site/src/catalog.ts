export type CatalogItem = {
  id: string;
  title: string;
  group: string;
  hint: string;
};

export const catalog: CatalogItem[] = [
  { id: "settings", title: "Settings", group: "Scenes", hint: "Control Panel form" },
  { id: "dialogs", title: "Dialogs", group: "Scenes", hint: "Confirm and content dialogs" },
  { id: "terminal", title: "Terminal", group: "Scenes", hint: "Dark DOS pane" },
  { id: "desktop", title: "Desktop", group: "Chrome", hint: ".pc-desktop / Desktop" },
  { id: "window", title: "Window", group: "Chrome", hint: ".pc-window / Window" },
  { id: "titlebar", title: "Title bar", group: "Chrome", hint: ".pc-titlebar / TitleBar" },
  { id: "taskbar", title: "Taskbar", group: "Chrome", hint: ".pc-taskbar / Taskbar" },
  { id: "statusbar", title: "Status bar", group: "Chrome", hint: ".pc-statusbar / StatusBar" },
  { id: "split", title: "Split", group: "Chrome", hint: ".pc-split / Split" },
  { id: "button", title: "Button", group: "Forms", hint: ".pc-button / Button" },
  { id: "field", title: "Field", group: "Forms", hint: ".pc-field / Field" },
  { id: "input", title: "Input", group: "Forms", hint: ".pc-input / Input" },
  { id: "select", title: "Select", group: "Forms", hint: ".pc-select / Select" },
  { id: "textarea", title: "Text area", group: "Forms", hint: ".pc-textarea / TextArea" },
  { id: "checkbox", title: "Checkbox", group: "Forms", hint: ".pc-checkbox / Checkbox" },
  { id: "radio", title: "Radio", group: "Forms", hint: ".pc-radio / Radio" },
  { id: "group", title: "Group", group: "Forms", hint: ".pc-group / Group" },
  { id: "badge", title: "Badge", group: "Feedback", hint: ".pc-badge / Badge" },
  { id: "progress", title: "Progress", group: "Feedback", hint: ".pc-progress / Progress" },
  { id: "toast", title: "Toast", group: "Feedback", hint: ".pc-toast / Toast" },
  { id: "tabs", title: "Tabs", group: "Navigation", hint: ".pc-tabs / Tabs" },
  { id: "menu", title: "Menu", group: "Navigation", hint: ".pc-menu / Menu" },
  { id: "overflow-menu", title: "Overflow menu", group: "Navigation", hint: ".pc-overflow-menu / OverflowMenu" },
  { id: "overlay", title: "Overlay", group: "Dialogs", hint: ".pc-overlay / Overlay" },
  { id: "modal", title: "Modal", group: "Dialogs", hint: ".pc-window--modal / Modal" },
  { id: "content-modal", title: "Content modal", group: "Dialogs", hint: ".pc-window--freeform / ContentModal" },
  { id: "themes", title: "Themes", group: "Utilities", hint: "data-pc-theme" },
  { id: "bevel", title: "Bevel", group: "Utilities", hint: ".pc-bevel-outset / inset" },
  { id: "link", title: "Link", group: "Utilities", hint: ".pc-link" },
];

export const defaultCatalogId = "settings";

export function catalogById(id: string): CatalogItem {
  return catalog.find((item) => item.id === id) ?? catalog[0];
}

export function groupedCatalog(): Array<{ group: string; items: CatalogItem[] }> {
  const groups: Array<{ group: string; items: CatalogItem[] }> = [];
  for (const item of catalog) {
    const current = groups[groups.length - 1];
    if (!current || current.group !== item.group) {
      groups.push({ group: item.group, items: [item] });
    } else {
      current.items.push(item);
    }
  }
  return groups;
}
