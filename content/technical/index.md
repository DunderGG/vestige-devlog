---
title: "Under the hood"
description: "Explore the C++ systems behind Project Vestige, from the farm clock to the save file."
layout: technical
build:
  list: never
systems:
  Core: Shared services handle feedback, settings and the save registry.
  AbilitySystem: Gameplay abilities draw on stamina and share a vocabulary of gameplay tags.
  Interaction: Finds nearby objects and offers the actions a player can take.
  Content: Loads definitions for crops, tools, items and characters through the Asset Manager.
  Time: Advances the calendar and drives the sky and lighting.
  Inventory: Tracks item stacks and money, and checks whether a purchase can go through.
  Farming: Applies tool actions, grows crops and tracks water in the field.
  Characters: Runs conversations, relationships and help around the farm.
  Save: Collects registered records and reads and writes save files.
  Player: Connects player input and movement to the character and player state.
  Audio: Plays ambience, music and voices and applies volume settings.
  UI: Presents the hotbar, bag, dialogue and settings screens.
  Game: The game mode and controller bring the player and HUD together.
---

### Why does the farm need a clock?

A crop needs to know when a new day starts. The clock broadcasts that event. The field listens and updates its tiles. The clock can keep running without knowing what a crop is.

The map shows an arrow from **Farming to Time** because the farm includes the clock header. The new-day event travels the other way. That distinction lets the sky, the field and the save system react to the same morning independently.

### How does a field get into a save file?

Each system owns its own save data. It registers a record with a shared registry in Core. When the game saves, the save subsystem collects those records. Select **Save** above and look for Farming. The file writer can save the field without including a single farming header.

### What keeps the systems separate?

The game runs in one Unreal module, **Vestige**. Editor tools live in **VestigeEditor**. Inside the game module, the architecture test reads C++ includes. Each folder declares which other folders it can include directly. The test rejects undeclared includes and checks the declarations for cycles. Inventory and Time can both use Content. Neither can include the other, and a dependency of Content does not automatically become available to them.

Every folder can use its own headers and Core. Interaction can include Core, for example, but in this snapshot its only direct dependency is AbilitySystem. That explains the missing arrow from Interaction to Core.
