"use strict";
// we can write the driver code here.
// And also the client code for creating the commands and calling the invoker which uses the receiver to execute the commands.
Object.defineProperty(exports, "__esModule", { value: true });
const textEditor_1 = require("./domain/entities/textEditor");
const commandManager_1 = require("./domain/implementations/commandManager");
const stack_1 = require("./domain/implementations/stack");
const typeCommand_1 = require("./domain/implementations/typeCommand");
const textEditorService_1 = require("./service/implementations/textEditorService");
const commandStack = new stack_1.Stack();
// Create the text editor
const textEditor = new textEditor_1.TextEditor(1, "");
// Create the text service
const textService = new textEditorService_1.TextEditorService();
// Now create the individual commands
const command1 = new typeCommand_1.TypeCommand(textEditor, "First", textService);
const command2 = new typeCommand_1.TypeCommand(textEditor, "Second", textService);
// Then call the commandManager with the created text editor
const cmManager = new commandManager_1.CommandManager(textEditor, commandStack);
cmManager.execute(command1);
console.log("text after command1", textEditor.getText());
cmManager.execute(command2);
console.log("text after command2", textEditor.getText());
cmManager.undo();
console.log("After undoing the 2nd command", textEditor.getText());
