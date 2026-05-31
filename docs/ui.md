# UI Components

All UI in this app is built with **shadcn/ui**. Do not create custom component primitives.

---

## Rules

- **shadcn/ui only.** Never hand-roll buttons, inputs, dialogs, cards, badges, or any other UI primitive. Always use the shadcn/ui equivalent.
- **Add, don't build.** If a needed component is not yet in `components/ui/`, scaffold it with `npx shadcn@latest add <name>`. Do not create it manually.
- **Never edit generated files.** Files inside `components/ui/` are owned by shadcn. Wrap or compose them instead of modifying them directly.
- **Compose, don't fork.** Build new UI by composing shadcn/ui and Radix primitives. Put compositions in `components/` (outside `ui/`).

---

## Adding a Component

```bash
npx shadcn@latest add <component-name>
# e.g. npx shadcn@latest add dialog
```

This scaffolds the component into `components/ui/`. Import from there:

```tsx
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
```

---

## Supporting Utilities

| Utility | Source | Purpose |
|---|---|---|
| `cn()` | `@/lib/utils` | Merge Tailwind classes conditionally |
| Radix UI | `radix-ui` barrel | Headless primitives (ARIA, keyboard nav, focus trap) |
| Lucide React | `lucide-react` | Icons — import by name: `import { Link2 } from 'lucide-react'` |

Always use `cn()` for conditional or merged class strings. Never use inline `style={{}}` props.
