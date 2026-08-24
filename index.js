function printTraingle(n) {
    for (let i = n; i>= 1; i--) {
        let spaces = "".repeat(n - i);
        let stars = "*".repeat(i);
        console.log(spaces + stars);

    }
}
printTraingle(5);
