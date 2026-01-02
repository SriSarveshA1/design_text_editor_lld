"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stack = void 0;
class Stack {
    constructor() {
        this.internalArray = [];
    }
    push(value) {
        this.internalArray.push(value);
    }
    pop() {
        if (this.isEmpty()) {
            return null;
        }
        const lastElement = this.internalArray.pop();
        if (lastElement) {
            return lastElement;
        }
        return null;
    }
    isEmpty() {
        if (this.internalArray.length == 0) {
            return true;
        }
        return false;
    }
}
exports.Stack = Stack;
