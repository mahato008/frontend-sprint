
interface Animal {
    speak: void;
}

class Dog implements Animal {
    private name: string;
    private color: string;

    constructor(name: string, color: string) {
        this.name = name;
        this.color = color;
    }

    speak() {
        console.log(`I am ${this.name} and I am ${this.color}`);
    }

    test() {
        return 1;
    }
}
