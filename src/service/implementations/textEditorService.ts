import { TextEditor } from "../../domain/entities/textEditor";
import { ITextEditorService } from "../interfaces/interfaces";

export class TextEditorService implements ITextEditorService {
  append(textEditor: TextEditor, text: string): void {
    // Types the new text to the textEditors content
    textEditor.setText(textEditor.getText() + text);
  }
  overWrite(textEditor: TextEditor, text: string): void {
    // What ever text value is send will be overwritten on top of current text.
    textEditor.setText(text);
  }

  removeTextFromLast(textEditor: TextEditor, len: number) {
    const newText = textEditor
      .getText()
      .slice(0, textEditor.getLengthOfText() - len);
    this.overWrite(textEditor, newText);
  }
}
