"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextEditorService = void 0;
class TextEditorService {
    append(textEditor, text) {
        // Types the new text to the textEditors content
        textEditor.setText(textEditor.getText() + text);
    }
    overWrite(textEditor, text) {
        // What ever text value is send will be overwritten on top of current text.
        textEditor.setText(text);
    }
    removeTextFromLast(textEditor, len) {
        const newText = textEditor
            .getText()
            .slice(0, textEditor.getLengthOfText() - len);
        this.overWrite(textEditor, newText);
    }
}
exports.TextEditorService = TextEditorService;
