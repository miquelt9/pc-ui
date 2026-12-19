import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  Desktop,
  Menu,
  MenuItem,
  MenuSeparator,
  Split,
  Taskbar,
  Window,
  Workspace,
  type DesktopTheme,
} from "@miquelt9/pc-ui";
import { catalog, catalogById, defaultCatalogId, groupedCatalog } from "./catalog";
import { Preview } from "./previews";

function readHashId(): string {
  const raw = window.location.hash.replace(/^#\/?/, "");
  return catalog.some((item) => item.id === raw) ? raw : defaultCatalogId;
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function App() {
  const [theme, setTheme] = useState<DesktopTheme>("light");
  const [selectedId, setSelectedId] = useState(readHashId);
  const [catalogOpen, setCatalogOpen] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(true);
  const [startOpen, setStartOpen] = useState(false);
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 800px)").matches);
  const [now, setNow] = useState(() => new Date());

  const selected = catalogById(selectedId);
  const groups = useMemo(() => groupedCatalog(), []);
  const catalogRef = useRef<HTMLElement>(null);
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;

  useEffect(() => {
    document.documentElement.setAttribute("data-pc-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      setSelectedId(readHashId());
      setPreviewOpen(true);
    };
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) {
      window.location.hash = `#/${defaultCatalogId}`;
    }
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 800px)");
    const onChange = () => setNarrow(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!startOpen) return;
    const onPointer = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(".gallery-start-wrap")) return;
      setStartOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setStartOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [startOpen]);

  const openItem = (id: string) => {
    window.location.hash = `#/${id}`;
    setSelectedId(id);
    setPreviewOpen(true);
    setStartOpen(false);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (startOpen) return;

      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      const index = catalog.findIndex((item) => item.id === selectedIdRef.current);
      if (index < 0) return;

      const nextIndex =
        event.key === "ArrowDown"
          ? Math.min(catalog.length - 1, index + 1)
          : Math.max(0, index - 1);
      if (nextIndex === index) return;

      event.preventDefault();
      const nextId = catalog[nextIndex].id;
      openItem(nextId);
      requestAnimationFrame(() => {
        const item = catalogRef.current?.querySelector<HTMLButtonElement>(
          `[data-catalog-id="${nextId}"]`,
        );
        item?.focus();
        item?.scrollIntoView({ block: "nearest" });
      });
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [startOpen]);

  return (
    <Desktop tiled theme={theme}>
      <Workspace>
        {catalogOpen || previewOpen ? (
          <Split direction={narrow ? "col" : "row"}>
            {catalogOpen ? (
              <Window
                fill
                grow={1}
                title="Explorer"
                icon="📁"
                contentVariant="plain"
                onClose={() => setCatalogOpen(false)}
              >
                <nav ref={catalogRef} className="gallery-catalog" aria-label="Components">
                  {groups.map((group) => (
                    <div key={group.group}>
                      <div className="gallery-catalog-group">{group.group}</div>
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="gallery-catalog-item"
                          data-catalog-id={item.id}
                          aria-current={item.id === selected.id ? "page" : undefined}
                          onClick={() => openItem(item.id)}
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                  ))}
                </nav>
              </Window>
            ) : null}
            {previewOpen ? (
              <Window
                fill
                grow={2}
                title={selected.title}
                icon="🖥"
                onClose={() => setPreviewOpen(false)}
              >
                <Preview id={selected.id} />
              </Window>
            ) : null}
          </Split>
        ) : (
          <div className="gallery-empty">Open Explorer or a preview from the taskbar.</div>
        )}
      </Workspace>
      <Taskbar>
        <div className="gallery-start-wrap">
          <Button
            className="pc-start-btn"
            aria-expanded={startOpen}
            aria-haspopup="menu"
            onClick={() => setStartOpen((value) => !value)}
          >
            Start
          </Button>
          {startOpen ? (
            <Menu className="gallery-start-menu">
              <MenuItem
                onClick={() => {
                  setCatalogOpen(true);
                  setStartOpen(false);
                }}
              >
                Explorer
              </MenuItem>
              <MenuSeparator />
              {catalog.map((item) => (
                <MenuItem key={item.id} onClick={() => openItem(item.id)}>
                  {item.title}
                </MenuItem>
              ))}
            </Menu>
          ) : null}
        </div>
        <Button
          className="pc-taskbar-item"
          active={catalogOpen}
          onClick={() => setCatalogOpen((value) => !value)}
        >
          Explorer
        </Button>
        <Button
          className="pc-taskbar-item"
          active={previewOpen}
          onClick={() => setPreviewOpen((value) => !value)}
        >
          {selected.title}
        </Button>
        {(["light", "dark", "system"] as const).map((value) => (
          <Button
            key={value}
            className="gallery-theme-btn"
            active={theme === value}
            onClick={() => setTheme(value)}
          >
            {value}
          </Button>
        ))}
        <div className="pc-taskbar-clock">{formatClock(now)}</div>
      </Taskbar>
    </Desktop>
  );
}
