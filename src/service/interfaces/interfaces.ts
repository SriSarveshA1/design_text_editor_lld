import { TextEditor } from "../../domain/entities/textEditor";

export interface ITextEditorService {
  append(textEditor: TextEditor, text: string): void; // Types the new text to the textEditors content
  overWrite(textEditor: TextEditor, text: string): void; // What ever text value is send will be overwritten on top of current text.
  removeTextFromLast(textEditor: TextEditor, len: number): void;
}
