import { useState, type ReactNode } from "react";
import {
  Badge,
  Button,
  Checkbox,
  ContentModal,
  Desktop,
  Field,
  Group,
  Input,
  Menu,
  MenuBar,
  MenuBarItem,
  MenuItem,
  MenuSeparator,
  Modal,
  Overlay,
  OverflowMenu,
  Progress,
  Radio,
  Select,
  Split,
  StatusBar,
  StatusBarPane,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Taskbar,
  TextArea,
  TitleBar,
  Toast,
  ToastContainer,
  Window,
  Workspace,
  type ToastPosition,
} from "@miquelt9/pc-ui";

function PreviewFrame({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className="gallery-preview">
      <h2>{title}</h2>
      <p className="gallery-hint">{hint}</p>
      {children}
    </div>
  );
}

function SettingsPreview() {
  const [sound, setSound] = useState(true);
  const [mode, setMode] = useState("auto");

  return (
    <PreviewFrame title="Settings" hint="Composed Control Panel form">
      <Field label="Computer name">
        <Input defaultValue="PC-UI" />
      </Field>
      <Field label="Role">
        <Select defaultValue="admin">
          <option value="admin">Administrator</option>
          <option value="user">Standard user</option>
        </Select>
      </Field>
      <Group legend="Options">
        <div className="gallery-stack">
          <Checkbox checked={sound} onChange={(event) => setSound(event.target.checked)} label="Enable sound FX" />
          <Checkbox label="Start minimized" />
          <Checkbox disabled label="Hardware acceleration" />
        </div>
      </Group>
      <Group legend="Mode">
        <div className="gallery-row">
          <Radio name="settings-mode" checked={mode === "auto"} onChange={() => setMode("auto")} label="Auto" />
          <Radio name="settings-mode" checked={mode === "manual"} onChange={() => setMode("manual")} label="Manual" />
        </div>
      </Group>
      <div className="gallery-row">
        <Button variant="primary">OK</Button>
        <Button>Cancel</Button>
        <Button disabled>Apply</Button>
      </div>
    </PreviewFrame>
  );
}

function DialogsPreview() {
  const [confirm, setConfirm] = useState<"default" | "warning" | "danger" | null>(null);
  const [contentOpen, setContentOpen] = useState(false);

  return (
    <PreviewFrame title="Dialogs" hint="Modal confirmations and a free-form content dialog">
      <div className="gallery-row">
        <Button onClick={() => setConfirm("default")}>Confirm</Button>
        <Button onClick={() => setConfirm("warning")}>Warning</Button>
        <Button onClick={() => setConfirm("danger")}>Danger</Button>
        <Button variant="primary" onClick={() => setContentOpen(true)}>
          Content modal
        </Button>
      </div>
      <Modal
        open={confirm !== null}
        variant={confirm ?? "default"}
        title={confirm === "danger" ? "Delete file" : confirm === "warning" ? "Low disk space" : "Save changes"}
        confirmLabel={confirm === "danger" ? "Delete" : "OK"}
        onConfirm={() => setConfirm(null)}
        onCancel={() => setConfirm(null)}
      >
        {confirm === "danger"
          ? "This file will be removed from the desktop."
          : confirm === "warning"
            ? "The disk is almost full. Continue anyway?"
            : "Save the current document before closing?"}
      </Modal>
      <ContentModal open={contentOpen} title="Create a deck" onClose={() => setContentOpen(false)}>
        <div className="gallery-stack">
          <Field label="Name">
            <Input defaultValue="Untitled" />
          </Field>
          <Field label="Notes">
            <TextArea rows={3} defaultValue="Free-form dialog body." />
          </Field>
          <div className="gallery-row">
            <Button variant="primary" onClick={() => setContentOpen(false)}>
              Create
            </Button>
            <Button onClick={() => setContentOpen(false)}>Cancel</Button>
          </div>
        </div>
      </ContentModal>
    </PreviewFrame>
  );
}

function TerminalPreview() {
  return (
    <PreviewFrame title="Terminal" hint="Window variant=dark stays a DOS pane in both themes">
      <Window
        variant="dark"
        title="MS-DOS Prompt"
        icon=">"
        onMinimize={() => undefined}
        onMaximize={() => undefined}
        onClose={() => undefined}
      >
        <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{`C:\\PC-UI> dir
 Volume in drive C is GALLERY
 Directory of C:\\PC-UI

PC-UI    CSS
README   MD
        2 file(s)

C:\\PC-UI> _`}</pre>
      </Window>
    </PreviewFrame>
  );
}

function DesktopPreview() {
  return (
    <PreviewFrame title="Desktop" hint="Desktop / .pc-desktop, including a tiled shell">
      <Desktop className="gallery-mini-desktop">
        <Window title="Floating window" onClose={() => undefined}>
          Desktop is the page chrome. Windows sit on top of it.
        </Window>
      </Desktop>
      <div className="gallery-mini-split">
        <Desktop tiled style={{ minHeight: "100%", height: "100%" }}>
          <Workspace>
            <Split direction="row">
              <Window fill title="Main" grow={2}>
                Tiled workspace
              </Window>
              <Window fill title="Side">
                Split pane
              </Window>
            </Split>
          </Workspace>
        </Desktop>
      </div>
    </PreviewFrame>
  );
}

function WindowPreview() {
  const [plain, setPlain] = useState(false);

  return (
    <PreviewFrame title="Window" hint="Window / .pc-window, dark, fill, and plain content">
      <div className="gallery-row">
        <Checkbox checked={plain} onChange={(event) => setPlain(event.target.checked)} label="Plain content" />
      </div>
      <Window
        title="My Computer — a caption long enough to ellipsize before it covers the close button"
        icon="💻"
        contentVariant={plain ? "plain" : "default"}
        onMinimize={() => undefined}
        onMaximize={() => undefined}
        onClose={() => undefined}
      >
        Inset window body. Caption buttons stay visible.
      </Window>
      <Window variant="dark" title="Terminal" onClose={() => undefined}>
        Dark window variant.
      </Window>
    </PreviewFrame>
  );
}

function TitleBarPreview() {
  return (
    <PreviewFrame title="Title bar" hint="TitleBar / .pc-titlebar">
      <div className="pc-window">
        <TitleBar title="Default caption" icon="📁" onMinimize={() => undefined} onMaximize={() => undefined} onClose={() => undefined} />
        <div className="pc-window-content">Standard title bar.</div>
      </div>
      <div className="pc-window pc-window--dark">
        <TitleBar variant="dark" title="Terminal caption" onClose={() => undefined} />
        <div className="pc-window-content">Dark title bar.</div>
      </div>
    </PreviewFrame>
  );
}

function TaskbarPreview() {
  const [active, setActive] = useState("Explorer");

  return (
    <PreviewFrame title="Taskbar" hint="Taskbar / .pc-taskbar, start button, items, clock">
      <Taskbar>
        <Button className="pc-start-btn">Start</Button>
        {["Explorer", "Preview", "Terminal"].map((name) => (
          <Button key={name} className="pc-taskbar-item" active={active === name} onClick={() => setActive(name)}>
            {name}
          </Button>
        ))}
        <div className="pc-taskbar-clock">12:00</div>
      </Taskbar>
    </PreviewFrame>
  );
}

function StatusBarPreview() {
  return (
    <PreviewFrame title="Status bar" hint="StatusBar / .pc-statusbar">
      <Window title="Document" contentVariant="plain">
        <div className="pc-window-content">Body text.</div>
        <StatusBar>
          <StatusBarPane>Ready</StatusBarPane>
          <StatusBarPane>Ln 1, Col 1</StatusBarPane>
        </StatusBar>
      </Window>
    </PreviewFrame>
  );
}

function SplitPreview() {
  return (
    <PreviewFrame title="Split" hint="Split / .pc-split--row and --col">
      <div className="gallery-mini-split gallery-scene-split">
        <Split direction="row" style={{ height: "100%" }}>
          <Window fill title="Left" grow={2}>
            grow 2
          </Window>
          <Split direction="col" grow={1}>
            <Window fill title="Top">
              stacked
            </Window>
            <Window fill title="Bottom" variant="dark">
              log
            </Window>
          </Split>
        </Split>
      </div>
    </PreviewFrame>
  );
}

function ButtonPreview() {
  const [pressed, setPressed] = useState(false);

  return (
    <PreviewFrame title="Button" hint="Button / .pc-button, primary, active, busy, disabled">
      <div className="gallery-row">
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button active={pressed} aria-pressed={pressed} onClick={() => setPressed((value) => !value)}>
          {pressed ? "Pressed" : "Toggle"}
        </Button>
        <Button disabled>Disabled</Button>
        <Button aria-busy="true">Loading...</Button>
      </div>
    </PreviewFrame>
  );
}

function FieldPreview() {
  return (
    <PreviewFrame title="Field" hint="Field / .pc-field with label and error">
      <Field label="Username">
        <Input defaultValue="retro_user" />
      </Field>
      <Field label="Email" error="Please enter a valid email address.">
        <Input invalid defaultValue="invalid-email@" />
      </Field>
    </PreviewFrame>
  );
}

function InputPreview() {
  return (
    <PreviewFrame title="Input" hint="Input / .pc-input">
      <div className="gallery-stack">
        <Input placeholder="Default" defaultValue="retro_user" />
        <Input invalid defaultValue="invalid-email@" />
        <Input disabled defaultValue="Disabled" />
        <Input readOnly defaultValue="Read only" />
      </div>
    </PreviewFrame>
  );
}

function SelectPreview() {
  return (
    <PreviewFrame title="Select" hint="Select / .pc-select">
      <div className="gallery-stack">
        <Select defaultValue="win98">
          <option value="win95">Windows 95</option>
          <option value="win98">Windows 98</option>
        </Select>
        <Select invalid defaultValue="">
          <option value="">Choose one</option>
          <option value="a">Option A</option>
        </Select>
        <Select disabled defaultValue="locked">
          <option value="locked">Disabled</option>
        </Select>
      </div>
    </PreviewFrame>
  );
}

function TextAreaPreview() {
  return (
    <PreviewFrame title="Text area" hint="TextArea / .pc-textarea">
      <div className="gallery-stack">
        <TextArea rows={3} defaultValue="A short note." />
        <TextArea rows={3} invalid defaultValue="This value is not valid." />
        <TextArea rows={2} disabled defaultValue="Disabled" />
      </div>
    </PreviewFrame>
  );
}

function CheckboxPreview() {
  return (
    <PreviewFrame title="Checkbox" hint="Checkbox / .pc-checkbox">
      <div className="gallery-stack">
        <Checkbox defaultChecked label="Checked" />
        <Checkbox label="Unchecked" />
        <Checkbox disabled label="Disabled" />
        <Checkbox disabled defaultChecked label="Disabled checked" />
      </div>
    </PreviewFrame>
  );
}

function RadioPreview() {
  return (
    <PreviewFrame title="Radio" hint="Radio / .pc-radio">
      <div className="gallery-stack">
        <Radio name="gallery-radio" defaultChecked label="Auto" />
        <Radio name="gallery-radio" label="Manual" />
        <Radio name="gallery-radio" disabled label="Disabled" />
      </div>
    </PreviewFrame>
  );
}

function GroupPreview() {
  return (
    <PreviewFrame title="Group" hint="Group / .pc-group">
      <Group legend="Display">
        <div className="gallery-stack">
          <Checkbox defaultChecked label="Show desktop icons" />
          <Checkbox label="Show hidden files" />
        </div>
      </Group>
    </PreviewFrame>
  );
}

function BadgePreview() {
  return (
    <PreviewFrame title="Badge" hint="Badge / .pc-badge variants">
      <div className="gallery-row">
        <Badge>Default</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
      </div>
    </PreviewFrame>
  );
}

function ProgressPreview() {
  const [value, setValue] = useState(42);

  return (
    <PreviewFrame title="Progress" hint="Progress / .pc-progress and --blocks">
      <div className="gallery-stack">
        <span className="gallery-label">Solid {value}%</span>
        <Progress value={value} />
        <span className="gallery-label">Blocks</span>
        <Progress value={value} variant="blocks" />
        <div className="gallery-row">
          <Button onClick={() => setValue((current) => Math.max(0, current - 10))}>-10</Button>
          <Button onClick={() => setValue((current) => Math.min(100, current + 10))}>+10</Button>
        </div>
      </div>
    </PreviewFrame>
  );
}

function ToastPreview() {
  const [position, setPosition] = useState<ToastPosition>("bottom-right");
  const [open, setOpen] = useState(false);

  return (
    <PreviewFrame title="Toast" hint="Toast / ToastContainer positions and actions">
      <div className="gallery-row">
        {(["bottom-right", "bottom-left", "top-right", "top-left"] as const).map((next) => (
          <Button key={next} active={position === next} onClick={() => setPosition(next)}>
            {next}
          </Button>
        ))}
        <Button variant="primary" onClick={() => setOpen(true)}>
          Show toast
        </Button>
      </div>
      {open ? (
        <ToastContainer position={position}>
          <Toast
            title="Download complete"
            icon="💾"
            onClose={() => setOpen(false)}
            actions={[
              { id: "open", label: "Open", variant: "primary", onClick: () => setOpen(false) },
              { id: "dismiss", label: "Dismiss", onClick: () => setOpen(false) },
            ]}
          >
            pc-ui.css is ready.
          </Toast>
        </ToastContainer>
      ) : null}
    </PreviewFrame>
  );
}

function TabsPreview() {
  const [tab, setTab] = useState("general");

  return (
    <PreviewFrame title="Tabs" hint="Tabs / TabList / Tab / TabPanel">
      <Tabs>
        <TabList>
          <Tab selected={tab === "general"} onClick={() => setTab("general")}>
            General
          </Tab>
          <Tab selected={tab === "advanced"} onClick={() => setTab("advanced")}>
            Advanced
          </Tab>
          <Tab disabled>Locked</Tab>
        </TabList>
        <TabPanel>
          {tab === "general" ? "General settings live here." : "Advanced options live here."}
        </TabPanel>
      </Tabs>
    </PreviewFrame>
  );
}

function MenuPreview() {
  const [open, setOpen] = useState(true);
  const [last, setLast] = useState("None");

  return (
    <PreviewFrame title="Menu" hint="MenuBar, Menu, MenuItem, MenuSeparator">
      <MenuBar>
        <MenuBarItem aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          File
        </MenuBarItem>
        <MenuBarItem>Edit</MenuBarItem>
        <MenuBarItem>View</MenuBarItem>
      </MenuBar>
      {open ? (
        <Menu>
          <MenuItem onClick={() => setLast("New")}>New</MenuItem>
          <MenuItem onClick={() => setLast("Open")}>Open</MenuItem>
          <MenuSeparator />
          <MenuItem disabled>Print</MenuItem>
          <MenuItem onClick={() => setLast("Exit")}>Exit</MenuItem>
        </Menu>
      ) : null}
      <p className="gallery-hint">Last command: {last}</p>
    </PreviewFrame>
  );
}

function OverflowMenuPreview() {
  const [last, setLast] = useState("None");

  return (
    <PreviewFrame title="Overflow menu" hint="OverflowMenu / .pc-overflow-menu">
      <div className="gallery-row">
        <OverflowMenu
          triggerLabel="More"
          items={[
            { label: "Share", icon: "↗", onClick: () => setLast("Share") },
            { label: "Remove", destructive: true, onClick: () => setLast("Remove") },
            { label: "Locked", disabled: true, title: "Unavailable", onClick: () => undefined },
          ]}
        />
        <OverflowMenu
          align="left"
          items={[
            { label: "Rename", onClick: () => setLast("Rename") },
            { label: "Properties", onClick: () => setLast("Properties") },
          ]}
        />
      </div>
      <p className="gallery-hint">Last action: {last}</p>
    </PreviewFrame>
  );
}

function OverlayPreview() {
  const [open, setOpen] = useState(false);

  return (
    <PreviewFrame title="Overlay" hint="Overlay / .pc-overlay with a Window on the backdrop">
      <Button onClick={() => setOpen(true)}>Show overlay</Button>
      {open ? (
        <Overlay onClick={() => setOpen(false)}>
          <Window title="Overlay window" onClose={() => setOpen(false)} onClick={(event) => event.stopPropagation()}>
            Click the backdrop or Close to dismiss.
          </Window>
        </Overlay>
      ) : null}
    </PreviewFrame>
  );
}

function ModalPreview() {
  const [variant, setVariant] = useState<"default" | "warning" | "danger" | null>(null);

  return (
    <PreviewFrame title="Modal" hint="Modal / .pc-window--modal">
      <div className="gallery-row">
        <Button onClick={() => setVariant("default")}>Default</Button>
        <Button onClick={() => setVariant("warning")}>Warning</Button>
        <Button onClick={() => setVariant("danger")}>Danger</Button>
      </div>
      <Modal
        open={variant !== null}
        variant={variant ?? "default"}
        title={variant === "danger" ? "Delete" : variant === "warning" ? "Warning" : "Confirm"}
        onConfirm={() => setVariant(null)}
        onCancel={() => setVariant(null)}
      >
        Confirmation dialog with OK and Cancel.
      </Modal>
    </PreviewFrame>
  );
}

function ContentModalPreview() {
  const [open, setOpen] = useState(false);

  return (
    <PreviewFrame title="Content modal" hint="ContentModal / .pc-window--freeform">
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open content modal
      </Button>
      <ContentModal open={open} title="Properties" onClose={() => setOpen(false)}>
        <div className="gallery-stack">
          <p style={{ margin: 0 }}>Arbitrary body content inside window chrome.</p>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </div>
      </ContentModal>
    </PreviewFrame>
  );
}

function ThemesPreview() {
  return (
    <PreviewFrame title="Themes" hint="Light, dark, and system via data-pc-theme">
      <p style={{ margin: 0 }}>
        Use the tray buttons on the taskbar to switch Light, Dark, or System. Terminal windows stay dark in every theme.
      </p>
      <div className="gallery-row">
        <Badge variant="info">Desktop</Badge>
        <Badge>Chrome</Badge>
        <Badge variant="success">Title bar</Badge>
      </div>
      <Window variant="dark" title="Terminal pane">
        Unchanged by the app theme.
      </Window>
    </PreviewFrame>
  );
}

function BevelPreview() {
  return (
    <PreviewFrame title="Bevel" hint=".pc-bevel-outset and .pc-bevel-inset">
      <div className="gallery-row">
        <div className="pc-bevel-outset" style={{ padding: 16, background: "var(--pc-chrome-bg)" }}>
          Outset
        </div>
        <div className="pc-bevel-inset" style={{ padding: 16, background: "var(--pc-window-body-bg)" }}>
          Inset
        </div>
      </div>
    </PreviewFrame>
  );
}

function LinkPreview() {
  return (
    <PreviewFrame title="Link" hint=".pc-link">
      <div className="gallery-stack">
        <a className="pc-link" href="#/button">
          Open the Button preview
        </a>
        <a className="pc-link" href="#/themes">
          Open Themes
        </a>
      </div>
    </PreviewFrame>
  );
}

const previewMap: Record<string, () => ReactNode> = {
  settings: SettingsPreview,
  dialogs: DialogsPreview,
  terminal: TerminalPreview,
  desktop: DesktopPreview,
  window: WindowPreview,
  titlebar: TitleBarPreview,
  taskbar: TaskbarPreview,
  statusbar: StatusBarPreview,
  split: SplitPreview,
  button: ButtonPreview,
  field: FieldPreview,
  input: InputPreview,
  select: SelectPreview,
  textarea: TextAreaPreview,
  checkbox: CheckboxPreview,
  radio: RadioPreview,
  group: GroupPreview,
  badge: BadgePreview,
  progress: ProgressPreview,
  toast: ToastPreview,
  tabs: TabsPreview,
  menu: MenuPreview,
  "overflow-menu": OverflowMenuPreview,
  overlay: OverlayPreview,
  modal: ModalPreview,
  "content-modal": ContentModalPreview,
  themes: ThemesPreview,
  bevel: BevelPreview,
  link: LinkPreview,
};

export function Preview({ id }: { id: string }) {
  const View = previewMap[id] ?? SettingsPreview;
  return <View />;
}
