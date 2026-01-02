import { IStack } from "../interfaces/interface";

export class Stack<T> implements IStack<T> {
  private readonly internalArray: Array<T>;
  constructor() {
    this.internalArray = [];
  }

  push(value: T): void {
    this.internalArray.push(value);
  }

  pop(): T | null {
    if (this.isEmpty()) {
      return null;
    }

    const lastElement = this.internalArray.pop();
    if (lastElement) {
      return lastElement;
    }

    return null;
  }

  isEmpty(): boolean {
    if (this.internalArray.length == 0) {
      return true;
    }
    return false;
  }
}
