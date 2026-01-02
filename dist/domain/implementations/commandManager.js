"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandManager = void 0;
class CommandManager {
    constructor(textEditor, commandStack) {
        this.textEditor = textEditor;
        this.commandStack = commandStack;
    }
    execute(command) {
        // We add the command to the commandStack and then execute it
        this.commandStack.push(command);
        command.execute();
    }
    undo() {
        // We pop the last inserted command and undo it
        const command = this.commandStack.pop();
        if (command) {
            command.undo();
        }
    }
}
exports.CommandManager = CommandManager;
