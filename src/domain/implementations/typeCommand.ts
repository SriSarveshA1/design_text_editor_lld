import { ITextEditorService } from "../../service/interfaces/interfaces";
import { TextEditor } from "../entities/textEditor";
import { ICommand } from "../interfaces/interface";

export class TypeCommand implements ICommand {
  textEditor: TextEditor;
  text: string;
  textEditorService: ITextEditorService;

  constructor(
    textEditor: TextEditor,
    text: string,
    textEditorService: ITextEditorService
  ) {
    this.textEditor = textEditor;
    this.text = text;
    this.textEditorService = textEditorService;
  }

  execute(): void {
    // We call the textEditors append method
    this.textEditorService.append(this.textEditor, this.text);
  }

  undo(): void {
    if (this.textEditor.getText().length >= 1) {
      // We remove the number of characters we typed the command
      this.textEditorService.removeTextFromLast(
        this.textEditor,
        this.text.length
      );
    }
  }
}
