import { ICommand, ICommandManger, IStack } from "../interfaces/interface";

export class CommandManager implements ICommandManger {
  commandStack: IStack<ICommand>;

  constructor(commandStack: IStack<ICommand>) {
    this.commandStack = commandStack;
  }

  execute(command: ICommand): void {
    // We add the command to the commandStack and then execute it
    this.commandStack.push(command);
    command.execute();
  }

  undo(): void {
    // We pop the last inserted command and undo it
    const command = this.commandStack.pop();
    if (command) {
      command.undo();
    }
  }
}
