export interface ICommand {
  execute(): void;
  undo(): void;
}

export interface IStack<T> {
  push(value: T): void;
  pop(): T | null;
  isEmpty(): boolean;
}

export interface ICommandManger {
  execute(command: ICommand): void;
  undo(): void;
}
