const Euler      = require('./algo/euler');
const Taylor     = require('./algo/taylor');
const RungeKutta = require('./algo/rungeKutta');

function afficher(approx) {
    for (const [t, w] of approx) {
        console.log(`\tt: ${t.toFixed(2)}\t\tw: ${w.toFixed(6)}`);
    }
}

const hs = [0.2, 0.1, 0.05];
const y = Math.exp(-5) + 5;

console.log('\n--------------------------------------------------------------------------------------');
console.log('SUJET 1');
console.log("a) - Approximation de y(5) en utilisant l'algorithme d'EULER:");
for (const h of hs) {
    console.log(`h=${h}:`);
    const euler = new Euler(0, 5, h, 1);
    const approx = euler.execute();
    afficher(approx);
}

console.log("b) - La valeur optimale de h en utilisant l'approximation y(5) assumer à 10^-6");
console.log(`\tValeur actuelle de y(5) = ${y}`);

let euler = new Euler(0, 5, 0.2, 1);
let approx = euler.execute();
let w = approx.at(-1)[1];
let h = 0.2;

while ((y - w) > 10 ** -6) {
    h /= 2;
    euler = new Euler(0, 5, h, 1);
    approx = euler.execute();
    w = approx.at(-1)[1];
    console.log(`\tpour h: ${h.toFixed(6)}\t\tw: ${w.toFixed(6)}`);
}
console.log(`La valeur optimale de h est: ${h.toFixed(6)}`);

console.log('\n--------------------------------------------------------------------------------------');
console.log('SUJET 2');
console.log("a) - Approximation de y en utilisant l'algorithme de TAYLOR d'ordre 2 avec h=0.1:");
const taylor = new Taylor(0, 2, 0.1, 0);
approx = taylor.execute();
afficher(approx);

console.log("b) - Comparaison de celle-ci avec la valeur actuelle de y:");
let t = 0;
for (let i = 0; i <= 20; i++) {
    console.log(`\tt: ${t.toFixed(1)}\t\tw: ${approx[i][1].toFixed(6)}`);
    t += 0.1;
}

console.log('\n--------------------------------------------------------------------------------------');
console.log('SUJET 3');
console.log("a) - Approximation de y en utilisant l'algorithme de RUNGE-KUTTA d'ordre 4 avec h=0.1:");
const rungekutta = new RungeKutta(1, 2, 0.1, -1);
approx = rungekutta.execute();
afficher(approx);

console.log("b) - Comparaison de celle-ci avec la valeur actuelle de y:");
t = 1;
for (let i = 0; i <= 10; i++) {
    console.log(`\tt: ${t.toFixed(1)}\t\tw: ${approx[i][1].toFixed(6)}\t\ty(${t.toFixed(1)}): ${(-1 / t).toFixed(6)}`);
    t += 0.1;
}
