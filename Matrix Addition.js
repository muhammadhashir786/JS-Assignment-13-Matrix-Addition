// Matrix Addition:

const matrix1 = [
    [12, 5, 8],
    [4, 15, 3],
    [9, 2, 7],
];

const matrix2 = [
    [8, 15, 2],
    [6, 5, 7],
    [1, 8, 3],
];

let result = []

for (let i = 0; i < matrix1.length; i++) {
    for (let j = 0; j < matrix1[i].length; j++) {

        let sum = matrix1[i][j] + matrix2[i][j]

        if (result[i] === undefined) {
            result[i] = []
        }

        result[i].push(sum)
    }
}

console.log("result: ", result);
