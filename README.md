<p align="center">
  <img src="https://raw.githubusercontent.com/hoopsmc/hoi4-agent-tools/main/docs/images/logo.png" width="96" height="96" alt="HOI4 Agent Tools">
</p>

<h1 align="center">HOI4 Agent Tools</h1>

<p align="center">
  An <a href="https://modelcontextprotocol.io/">MCP</a> server that helps coding agents build and edit <em>Hearts of Iron IV</em> mods.
</p>

<p align="center">
  <a href="https://hoi4factory.app"><img src="https://hoi4factory.app/img/workshop/cards/website.gif" width="100%" alt="HOI4 Factory website"></a>
  <a href="https://docs.hoi4factory.app/hoi4-agent-tools/"><img src="https://hoi4factory.app/img/workshop/cards/docs.gif" width="100%" alt="Documentation"></a>
  <a href="https://discord.gg/rAXesGcT2t"><img src="https://hoi4factory.app/img/workshop/cards/discord.gif" width="100%" alt="HOI4 Factory Discord"></a>
  <a href="https://www.youtube.com/@ChaosRedux"><img src="https://hoi4factory.app/img/workshop/cards/youtube.gif" width="100%" alt="Chaos Redux on YouTube"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/hoi4-agent-tools"><img alt="npm" src="https://img.shields.io/npm/v/hoi4-agent-tools"></a>
  <a href="https://nodejs.org/"><img alt="Node.js" src="https://img.shields.io/node/v/hoi4-agent-tools"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/npm/l/hoi4-agent-tools"></a>
  <a href="https://github.com/hoopsmc/hoi4-agent-tools/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/hoopsmc/hoi4-agent-tools?label=Release&logo=github&color=2ea44f"></a>
  <a href="https://ko-fi.com/hoopsmccann"><img alt="Ko-fi" src="https://img.shields.io/badge/Ko--fi-Support%20the%20Project-ff5e5b?logo=kofi&logoColor=white"></a>
  <a href="https://github.com/hoopsmc/hoi4-agent-tools/issues"><img alt="Issues" src="https://img.shields.io/badge/Bugs%20%26%20Ideas-Issues-24292f?logo=github&logoColor=white"></a>
</p>

Use [HOI4 Agentic Setup](#quick-start) to connect Agent Tools to your coding client. Your agent can add a branch to a focus tree and check its prerequisites, or [draw a coastline from a reference image](docs/map.md). Both previews come from mod files. You can inspect the Harbor Republic’s new focuses and the island’s coastline before starting the game.

<p align="center">
  <a href="https://hoi4factory.app/blog/hoi4-agent-tools/loop-tree.mp4"><img width="38%" src="https://hoi4factory.app/img/workshop/focus-tree.gif" alt="The Harbor Republic focus tree grows a branch at a time"></a>
  <a href="https://hoi4factory.app/blog/hoi4-agent-tools/loop-map.mp4"><img width="60%" src="https://hoi4factory.app/img/workshop/map.gif" alt="A new island appears off the coast in a preview of the map files"></a>
</p>

Checked against HOI4 1.20.3.

> **What gets written where**
>
> - **Your mod:** a write tool changes its files when it applies an edit. A hand-written configuration without `workspaceStorageRoot` also keeps renders and rewrite journals in `.hoi4-agent/` inside the mod.
> - **Your user folder** (`%LOCALAPPDATA%\hoi4-agent-tools`, or `~/.local/share` and `~/.local/state`): renders, rewrite journals, job records and the documentation you fetch. The configuration file lies in `%APPDATA%\hoi4-agent-tools` or `~/.config/hoi4-agent-tools`.
> - **Client and game:** `hoi4-agent-tools-setup` writes the configuration and its storage folder (`--init`), the documentation you fetch (`--fetch-docs`), and with `--diagnose` the same state and storage folders the server creates. It never edits your coding client's settings, and nothing writes into the game folder.

## Quick start

### Recommended: HOI4 Agentic Setup

1. [Download desktop Setup](https://hoi4factory.app/downloads) for Windows, Apple silicon Macs or Linux x64. If you use the [browser edition](https://hoi4factory.app/setup/), export your project and follow the [manual installation steps](#manual-install).
2. Create a mod or import an existing one, and pick your coding client. Setup installs Agent Tools, registers it with the client and keeps it updated, together with the rest of the kit.
3. Open the mod in your coding client.

### Manual install

Agent Tools is an MCP server: a program your AI coding agent starts and calls for its HOI4 tools. The agent app that does this is the MCP client. Any client that supports MCP servers works, for example Claude Code, Claude Desktop, Cursor or Codex.

1. Install [Node.js](https://nodejs.org/) 22 (22.19 or later) or 24, and keep Hearts of Iron IV installed for vanilla files, artwork and fonts.
   The package ships its analysis engine for Windows x64, Linux x64 and arm64, and macOS on Apple silicon and Intel. On another platform, such as Windows on Arm, the tools that need the engine say so and how to build it; set `HOI4_ENGINE` to that build.
2. Install the server:

   ```bash
   npm install --global hoi4-agent-tools
   ```

3. Print the client configuration:

   ```bash
   hoi4-agent-tools-setup --print-client-config
   ```

   Paste the `globalInstall` block into a JSON client such as Claude Code, Claude Desktop or Cursor, or the `codexTomlGlobal` block into Codex's `config.toml`.

   As printed, the entry lists the 13 core tools (documentation, script checks, localisation and skills). Add only the profile your work needs, because every listed tool costs context on every turn. For the world map, add `"env": { "HOI4_AGENT_TOOLS_PROFILES": "core,map" }` to the JSON server entry, or `HOI4_AGENT_TOOLS_PROFILES = "core,map"` inside the Codex `env` table. For the focus, event, GUI, technology and decision editors, use `core,advanced`. Use `all` only in a client that loads tool definitions on demand, such as Claude Code with tool search, because `all` lists the definition of every tool ([tool profiles](docs/setup.md#choose-tool-profiles)).

4. Open your mod folder as the agent's workspace.

The `hoi4.mod_health` tool checks the whole mod in up to a minute and lists the most important problems with a fix for each. If the tool is missing, restart the client so it reads the new configuration.

The [setup guide](docs/setup.md) covers several mods, explicit game paths, local wiki snapshots and troubleshooting with `--discover` and `--diagnose`.

## Examples

<p align="center">
  <a href="https://www.youtube.com/watch?v=Dd36E_NK4rQ"><img src="https://raw.githubusercontent.com/hoopsmc/hoi4-agent-tools/main/docs/images/agent-tools-demo-thumbnail.png" alt="Watch the HOI4 Agent Tools demo"></a>
</p>

[![A large focus tree rendered from mod source](docs/images/comparisons/holy-realm-mcp.png)](docs/images/comparisons/holy-realm-mcp.png)

Each pair shows a capture from the game next to the server's preview of the same source. Focus trees are drawn in the game's own look: its sprites, textures, bitmap font and focus screen.

| In game                                                                                                                                | Server preview                                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [![Focus tree in game](docs/images/comparisons/fury-ingame.png)](docs/images/comparisons/fury-ingame.png)                              | [![Focus tree preview](docs/images/comparisons/fury-mcp.png)](docs/images/comparisons/fury-mcp.png)                              |
| [![Infantry technology folder in game](docs/images/comparisons/infantry-ingame.png)](docs/images/comparisons/infantry-ingame.png)      | [![Infantry technology folder preview](docs/images/comparisons/infantry-mcp.png)](docs/images/comparisons/infantry-mcp.png)      |
| [![Video options in game](docs/images/comparisons/gui/options-video-ingame.png)](docs/images/comparisons/gui/options-video-ingame.png) | [![Video options preview](docs/images/comparisons/gui/options-video-mcp.png)](docs/images/comparisons/gui/options-video-mcp.png) |

<p align="center">
  <img src="https://hoi4factory.app/img/workshop/zin-map.gif" width="58%" alt="Terrain and borders on the ZIN map">
  <img src="https://hoi4factory.app/img/workshop/zin-tree.gif" width="40%" alt="A focus tree in ZIN">
</p>

The [ZIN article](https://hoi4factory.app/blog/how-zin-is-built/) follows the map from its source files into the game. The two clips show the terrain and borders alongside a focus tree.

See more in the [examples gallery](docs/examples.md).

## MCP tool profiles

The server gives your agent previews, documentation, script analysis and editing tools.
The agent combines them with its file editor to build events and decisions, repair scripts and adjust AI weights.
The [tool reference](docs/tools.md) lists exact names, arguments and results for integrations.

A session lists the core tools by default: documentation search, source lookup, script validation, the error log, the mod health check and localisation. Their names, descriptions and input schemas, with the server instructions, are about 14.8 KB in version 4.25.0, roughly 3,700 tokens of the agent's context at four bytes per token. Set `HOI4_AGENT_TOOLS_PROFILES` to `core,map`, `core,advanced` or `all` in the client's server entry for the world map tools or the focus, GUI, event, technology and probability editors ([tool profiles](docs/setup.md#choose-tool-profiles)).

## FAQ

**Where do edits go?** Changes are written to your mod folder; use Git to review or undo them.

**Does it run the game?** No. Previews come from mod source; test gameplay in HOI4 to see live clicks, AI choices and timing.

## Configuration

Started inside a mod folder, the server needs no configuration file.
`hoi4-agent-tools-setup --init` writes one when you work on several mods or the game is not found automatically.
For remote or shared use, `hoi4-agent-tools-http` serves the same tools over HTTP with tokens or OAuth.
See the [configuration reference](docs/configuration.md) and the [HTTP guide](docs/http.md).

## HOI4 Factory tools

The wiki has a guide to [this tool](https://hoi4factory.app/wiki/tools/agent-tools) and to [all the others](https://hoi4factory.app/wiki/tools). To help with this one, read [how to contribute](CONTRIBUTING.md).

| Tool                                                                                | What it does                                                                                                                                         | How to get it                                                                                            |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [HOI4 Agentic Setup](https://github.com/hoopsmc/HOI4-Mod-Setup)                     | Prepares a new or existing mod for AI agents, installs the tools and keeps them updated.                                                             | [Desktop app](https://hoi4factory.app/downloads) or [browser ZIP export](https://hoi4factory.app/setup/) |
| [Agentic HOI4 Modding](https://github.com/hoopsmc/Agentic-HOI4-Modding)             | Teaches a coding agent to plan, build and test a whole mod, with skills, specialist agents, an offline wiki and checks.                              | [Desktop](https://hoi4factory.app/downloads) or [browser Setup](https://hoi4factory.app/setup/)          |
| [HOI4 Agent Tools](https://github.com/hoopsmc/hoi4-agent-tools)                     | Looks up script, finds errors, edits and draws maps, focus trees, technologies, windows and events, and tests mechanics.                             | [Desktop Setup](https://hoi4factory.app/downloads)                                                       |
| [HOI4 Imagegen](https://github.com/hoopsmc/hoi4-imagegen-mcp)                       | Makes all the art of a mod: icons, portraits, flags, event pictures, unit counters, buildings, interface skins and animated sprites.                 | [Desktop Setup](https://hoi4factory.app/downloads)                                                       |
| [HOI4 ComfyUI Portrait Workflow](https://github.com/hoopsmc/comfyui-hoi4-portraits) | Makes painted leader portraits from photos or descriptions, restores old photos and exports single pictures or whole folders.                        | [Desktop Setup](https://hoi4factory.app/downloads) with ComfyUI or RunPod                                |
| [HOI4 Blender Tools](https://github.com/hoopsmc/hoi4-blender-tools)                 | Opens, edits, checks, previews and exports the game’s 3D models and animations.                                                                      | [Desktop Setup](https://hoi4factory.app/downloads)’s 3D workflow or separate add-on                      |
| [HOI4 Live Tools](https://github.com/hoopsmc/HOI4-Live-Tools)                       | Lets an agent use the running game: test a mod, read the campaign, give orders like a player and play whole campaigns.                               | [Desktop Setup](https://hoi4factory.app/downloads) on Windows and macOS. Separate Linux reader           |
| [HOI4 Script Extender](https://github.com/hoopsmc/hoi4-script-extender)             | Gives mods abilities the game’s own script does not have: new moments to react to, map changes, light and weather, camera scenes, windows and rules. | [Downloads and supported platforms](https://github.com/hoopsmc/hoi4-script-extender/releases/latest)     |
| [HOI4 Engine Accelerator](https://github.com/hoopsmc/hoi4-engine-accelerator)       | Explores a faster game simulation for test campaigns with the same outcome.                                                                          | Experimental, no release yet                                                                             |
| [ChaosX Bot](https://github.com/hoopsmc/chaosx-discord-bot)                         | Answers questions about Chaos Redux and Factory tools in Discord.                                                                                    | Separate Discord bot                                                                                     |

## Documentation

- [Setup](docs/setup.md) and [configuration](docs/configuration.md)
- [Examples](docs/examples.md) and [tool reference](docs/tools.md)
- Guides: [local references](docs/reference.md), [focus trees](docs/focus.md), [scripted GUIs](docs/gui.md), [maps](docs/map.md), [events](docs/events.md), [technology](docs/technology.md), [AI weights and timing](docs/probability.md), [decisions and impact](docs/analysis.md), [mechanic and package tests](docs/mechanics.md)
- [Background jobs](docs/jobs.md) and [HTTP](docs/http.md)
- [Development](docs/development.md), [changelog](CHANGELOG.md) and [security policy](SECURITY.md)
- [Documentation index](docs/README.md)
- [docs.hoi4factory.app](https://docs.hoi4factory.app): docs for all [HOI4 Factory](https://hoi4factory.app) tools

## Development

```bash
npm ci
npm run check
```

See the [contributing guide](https://github.com/hoopsmc/hoi4-agent-tools/blob/main/CONTRIBUTING.md) and the [development guide](docs/development.md).

## License

Apache-2.0; see [LICENSE](LICENSE) and the [third-party notices](docs/third-party-notices.md).
Hearts of Iron IV artwork belongs to Paradox Interactive; this project is unaffiliated with Paradox Interactive.
The in-game captures were supplied for these comparisons.
