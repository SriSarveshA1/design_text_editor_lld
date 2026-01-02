"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeCommand = void 0;
class TypeCommand {
    constructor(textEditor, text, textEditorService) {
        this.textEditor = textEditor;
        this.text = text;
        this.textEditorService = textEditorService;
    }
    execute() {
        // We call the textEditors append method
        this.textEditorService.append(this.textEditor, this.text);
    }
    undo() {
        if (this.textEditor.getText().length >= 1) {
            // We remove the number of characters we typed the command
            this.textEditorService.removeTextFromLast(this.textEditor, this.text.length);
        }
    }
}
exports.TypeCommand = TypeCommand;
