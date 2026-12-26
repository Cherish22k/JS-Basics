let compareFun = {
    Asc: (a, b) => a >= b,
    Dsc: (a, b) => a <= b
};

// TypeError
[1, 2, 3, 6, 5, 8].sort(
    compareFun[this.key] || 'Asc');
