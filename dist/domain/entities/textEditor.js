"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextEditor = void 0;
class TextEditor {
    constructor(id, text) {
        this.id = id;
        this.text = text;
    }
    getId() {
        return this.id;
    }
    getText() {
        return this.text;
    }
    getLengthOfText() {
        return this.text.length;
    }
    setText(text) {
        this.text = text;
    }
}
exports.TextEditor = TextEditor;
