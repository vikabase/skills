# VikaBase Skills

Install the workspace and app creation skills from an account with read access to this private repository.

```sh
npx skills add vikabase/skills --skill vikabase vikabase-app-creator
```

To select from all seven skills, run `npx skills add vikabase/skills`. The separate template catalog and its cover renderer are pending publication.

Read the [connection guide](https://vikabase.com/SETUP_SKILL.md) before signing in. VikaBase CLI keeps local settings and credentials under `~/.vikabase-cli/`.

| Skill | Purpose |
| --- | --- |
| [vikabase](skills/vikabase/SKILL.md) | Connect to a workspace and work with its data. |
| [vikabase-ops](skills/vikabase-ops/SKILL.md) | Operate an existing workspace. |
| [vikabase-app-creator](skills/vikabase-app-creator/SKILL.md) | Build and maintain an app. |
| [vikabase-template-creator](skills/vikabase-template-creator/SKILL.md) | Check a template before submitting it to the catalog. |
| [vikabase-skill-creator](skills/vikabase-skill-creator/SKILL.md) | Write the instructions shipped with an app. |
| [vikabase-package-creator](skills/vikabase-package-creator/SKILL.md) | Prepare an installable package. |
| [vikabase-app-package-creator](skills/vikabase-app-package-creator/SKILL.md) | Package an app with its resources. |

See [LICENSE](LICENSE) for the MIT license and original copyright notice.
