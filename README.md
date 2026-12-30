<p align="center">
  <img src="https://raw.githubusercontent.com/matthiasnattke/robot-vacuum-scene-card/main/images/icon.png" alt="" width="96" height="96">
</p>

# Robot Vacuum Scene Card

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=matthiasnattke&repository=robot-vacuum-scene-card&category=plugin"><img src="https://img.shields.io/badge/Home%20Assistant-Marketplace-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant Marketplace"></a>
  <a href="https://github.com/matthiasnattke/robot-vacuum-scene-card/releases/latest"><img src="https://img.shields.io/github/v/release/matthiasnattke/robot-vacuum-scene-card?style=for-the-badge&label=Release" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/matthiasnattke/robot-vacuum-scene-card?style=for-the-badge" alt="License"></a>
  <a href="https://buymeacoffee.com/couch"><img src="https://img.shields.io/badge/Buy%20me%20a-coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>
</p>

Your **robot vacuum on the floor**: it drives out when it cleans, waits when it is paused and charges at its dock.

![Preview](images/preview.png)

- **A small scene** that shows at a glance what the robot is doing.
- **Wear parts as rings:** filter, brushes and more, in percent or hours, with a clear note when one is overdue.
- **Map** of the robot while it cleans, and on request afterwards.
- **Clean single rooms:** tap the rooms in the order you want and start.
- **Buttons for what your robot can do:** start, pause, dock, locate, suction level.
- **Finds everything by itself:** pick the robot, the sensors come from the same device.
- Texts in **all languages of Home Assistant**, following the user's language.

Works with every integration that offers a `vacuum` entity, such as Ecovacs, Roborock, iRobot Roomba or Dreame.

## Installation

### 1. Home Assistant Marketplace (recommended)

1. Click the button below, or open **Settings > Marketplace** and search for **Robot Vacuum Scene Card**.
2. Click **Download** and confirm.
3. Reload the browser (in the app: pull down to refresh).
4. Edit a dashboard → **Add card** → search for **Robot Vacuum Scene Card**. It starts with an example config.

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=matthiasnattke&repository=robot-vacuum-scene-card&category=plugin"><img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Open your Home Assistant instance and open this repository in the Marketplace."></a>

> [!TIP]
> Updates then appear under **Settings > Updates**, next to the Home Assistant updates.

If the search does not find the card yet, add it once as a custom repository: ⋮ → *Custom repositories* → `https://github.com/matthiasnattke/robot-vacuum-scene-card`, type *Dashboard*.

### 2. Manual installation

1. Download [`robot-vacuum-scene-card.js`](https://github.com/matthiasnattke/robot-vacuum-scene-card/raw/main/robot-vacuum-scene-card.js) and, for languages other than English and German, [`robot-vacuum-scene-card-lang.js`](https://github.com/matthiasnattke/robot-vacuum-scene-card/raw/main/robot-vacuum-scene-card-lang.js).
2. Copy both to the same folder, `<config>/www/`. Only the first one is added as a resource.
3. **Settings > Dashboards** → ⋮ → **Resources** → add `/local/robot-vacuum-scene-card.js` as *JavaScript module*.
4. Reload the browser.

## Options

All options can be set in the **visual editor**.

| Option | Description |
|---|---|
| `entity` | The robot vacuum (required) |
| `title` | Card title (`''` hides it) |
| `rooms` | Areas you can send the robot to (see below) |
| `battery`, `area`, `duration`, `total` | Sensors, only if the card does not find them by itself |
| `map` | Image or camera with the map, only if the card does not find it |
| `parts` | List of sensors with the wear parts, in the order you want |

```yaml
type: custom:robot-vacuum-scene-card
entity: vacuum.robot
rooms: [kitchen, living_room, hallway]
```

> [!NOTE]
> For `rooms`, the robot must support cleaning by area (`vacuum.clean_area`), and its map segments must be assigned to your areas in Home Assistant.

## Deutsch

Der Saugroboter als kleine Szene auf dem Fußboden: Er fährt los, wenn er saugt, und lädt an der Station. Dazu Verschleißteile als Ringe, die Karte, Tasten und auf Wunsch das Saugen einzelner Räume. Es genügt, den Roboter auszuwählen. Einrichten lässt sich alles im grafischen Editor, die Texte folgen der Sprache des Benutzers.

## Accessibility and languages

- Everything that can be tapped also works with the keyboard (Tab, Enter, Space) and shows a visible focus.
- Drawings and fields have names for screen readers.
- Animations stop when the system asks for reduced motion.
- Text contrast is checked in the light and dark default theme (WCAG AA).
- The scene has a text for screen readers with name, state and error.
- Texts are available in all 65 languages and variants Home Assistant offers. English and German are maintained by the author; the others were translated by an AI (Claude) and still need a native speaker's eye. **Something sounds odd? [Improving a translation](TRANSLATING.md) takes two minutes and no programming.**

![The card in Polish, Japanese, Hebrew and Greek](images/languages.png)

## ☕ Support this project

I build these cards in my free time. If one of them makes your dashboard nicer, you are welcome to buy me a coffee – completely voluntary, and thank you!

<a href="https://buymeacoffee.com/couch"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## License

MIT – see [LICENSE](LICENSE).
