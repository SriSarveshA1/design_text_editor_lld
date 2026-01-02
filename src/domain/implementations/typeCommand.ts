import { ITextEditorService } from "../../service/interfaces/interfaces";
import { TextEditor } from "../entities/textEditor";
import { ICommand } from "../interfaces/interface";

export class TypeCommand implements ICommand {
  textEditor: TextEditor;
  text: string;
  previousText: string | null;
  textEditorService: ITextEditorService;

  constructor(
    textEditor: TextEditor,
    text: string,
    textEditorService: ITextEditorService
  ) {
    this.textEditor = textEditor;
    this.previousText = null;
    this.text = text;
    this.textEditorService = textEditorService;
  }

  execute(): void {
    this.previousText = this.textEditor.getText();
    // We call the textEditors append method
    this.textEditorService.append(this.textEditor, this.text);
  }

  undo(): void {
    if (this.previousText) {
      // If the previousText is not null we do the undo operation.
      // The previousText will overWrite what ever text is there.
      this.textEditorService.overWrite(this.textEditor, this.previousText);
    }
  }
}
