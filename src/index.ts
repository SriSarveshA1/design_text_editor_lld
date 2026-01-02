// we can write the driver code here.
// And also the client code for creating the commands and calling the invoker which uses the receiver to execute the commands.

import { TextEditor } from "./domain/entities/textEditor";
import { CommandManager } from "./domain/implementations/commandManager";
import { Stack } from "./domain/implementations/stack";
import { TypeCommand } from "./domain/implementations/typeCommand";
import { ICommand } from "./domain/interfaces/interface";
import { TextEditorService } from "./service/implementations/textEditorService";

const commandStack = new Stack<ICommand>();

// Create the text editor
const textEditor = new TextEditor(1, "");

// Create the text service
const textService = new TextEditorService();

// Now create the individual commands
const command1 = new TypeCommand(textEditor, "First", textService);
const command2 = new TypeCommand(textEditor, "Second", textService);

// Then call the commandManager with the created text editor
const cmManager = new CommandManager(commandStack);

cmManager.execute(command1);
console.log("text after command1", textEditor.getText());
cmManager.execute(command2);
console.log("text after command2", textEditor.getText());

cmManager.undo();
console.log("After undoing the 2nd command", textEditor.getText());
