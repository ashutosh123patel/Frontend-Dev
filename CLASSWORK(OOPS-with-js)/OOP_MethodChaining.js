class abc {
    num = 10;

    constructor(str = "") {
        this.str = str;
    }

    concat() {
        this.str = this.str + " hi";
        return this;
    }

    addmore() {
        this.str = this.str + " and by";
        return this;
    }

    print() {
        console.log(this.str, this.num);
        return this;
    }

    static add(a, b) {
        return a + b;
    }
}

const abc1 = new abc("Hi");
abc1.print().addmore().addmore().concat().print();

const result = new abc("Ashutosh Patel").concat().addmore().print();
