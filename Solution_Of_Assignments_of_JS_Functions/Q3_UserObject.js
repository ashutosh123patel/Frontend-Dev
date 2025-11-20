const user1 = {
    name: "Ashutosh",
    showName: () => {
        console.log(this.name);
    }
};

user1.showName();

const user2 = {
    name: "Ashutosh",
    showName() {
        console.log(this.name);
    }
};

user2.showName();
