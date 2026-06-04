import { Plugin } from "obsidian";

export default class KnowledgeSeekingPlugin extends Plugin {
  async onload(): Promise<void> {
    console.log("obsidian-knowledge-seeking loaded");
  }

  onunload(): void {
    console.log("obsidian-knowledge-seeking unloaded");
  }
}
