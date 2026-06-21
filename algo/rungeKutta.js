class RungeKutta {
    constructor(a, b, h, alpha) {
        this.a = a;
        this.b = b;
        this.h = h;
        this.alpha = alpha;
        this.approx = [];
    }

    f(t, w) {
        return (1 / t ** 2) - (w / t) - w ** 2;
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
            const k1 = this.h * this.f(t, w);
            const k2 = this.h * this.f(t + this.h / 2, w + k1 / 2);
            const k3 = this.h * this.f(t + this.h / 2, w + k2 / 2);
            const k4 = this.h * this.f(t + this.h, w + k3);
            w += (k1 + 2 * k2 + 2 * k3 + k4) / 6;
            t = this.a + i * this.h;
            this.output(t, w);
        }
        return this.approx;
    }
}

module.exports = RungeKutta;
