"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeCommand = void 0;
class TypeCommand {
    constructor(textEditor, text, textEditorService) {
        this.textEditor = textEditor;
        this.previousText = null;
        this.text = text;
        this.textEditorService = textEditorService;
    }
    execute() {
        this.previousText = this.textEditor.getText();
        // We call the textEditors append method
        this.textEditorService.append(this.textEditor, this.text);
    }
    undo() {
        if (this.previousText) {
            // If the previousText is not null we do the undo operation.
            // The previousText will overWrite what ever text is there.
            this.textEditorService.overWrite(this.textEditor, this.previousText);
        }
    }
}
exports.TypeCommand = TypeCommand;
