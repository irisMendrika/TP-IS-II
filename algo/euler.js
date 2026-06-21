class Euler {
    constructor(a, b, h, alpha) {
        this.a = a;
        this.b = b;
        this.h = h;
        this.alpha = alpha;
        this.approx = [];
    }

    f(t, w) {
        return -w + t + 1;
    }

    output(t, w) {
        this.approx.push([t, w]);
    }

    execute() {
        this.approx = [];
        const N = Math.round((this.b - this.a) / this.h);
        let t = this.a;
        let w = this.alpha;
        this.output(t, w);
        for (let i = 1; i <= N; i++) {
            w += this.h * this.f(t, w);
            t = this.a + i * this.h;
            this.output(t, w);
        }
        return this.approx;
    }
}

module.exports = Euler;
