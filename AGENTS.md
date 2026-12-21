<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Imported from a React Router + Express/MongoDB repo. Screens live in `src/features/<area>/` and are mounted by thin route files in `src/routes/`; the shared sidebar/header shell is in `src/routes/__root.tsx`. Why: keeps the ported screens intact and routes file-based.
- Design tokens from the source Tailwind config (Material-style colour names, `space-*` spacing, `headline-*`/`body-*`/`clinical-*` text sizes) are defined in `src/styles.css`. Why: the ported screens depend on those class names.
- Icons are Material Symbols loaded by a `<link>` in the root head; an icon is a `<span className="material-symbols-outlined">name</span>`. Why: matches the source screens.
- Screens still render built-in sample data; the Lovable Cloud tables mirror the source backend models and are staff-only. Migration status is tracked in `.lovable/migrate-external-project/ledger.json`.
- The neumorphic/clay look is applied in `src/styles.css` under `.md-ui` (on `<body>`) by matching the classes the ported screens already use; change the look there, not per element. Why: one place restyles all 13 screens.
- Colour themes are `html[data-theme]` blocks in `src/styles.css` that change the hue variables; the picker is `src/components/hms/ThemePicker.tsx` and the saved choice is applied by an inline head script in `__root.tsx`. Why: avoids a flash of the default theme.
