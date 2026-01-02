export class TextEditor {
  // This will act as the invoker
  private id: number;
  private text: string;
  constructor(id: number, text: string) {
    this.id = id;
    this.text = text;
  }

  getId(): number {
    return this.id;
  }

  getText(): string {
    return this.text;
  }

  getLengthOfText(): number {
    return this.text.length;
  }

  setText(text: string) {
    this.text = text;
  }
}
