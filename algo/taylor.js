class Taylor {
    constructor(a, b, h, alpha) {
        this.a = a;
        this.b = b;
        this.h = h;
        this.alpha = alpha;
        this.approx = [];
    }

    f(t, w) {
        return 1 + t * Math.sin(t * w);
    }

    fprime(t, w) {
        return Math.sin(t * w) + t * (w + t * this.f(t, w)) * Math.cos(t * w);
    }

    T(t, w) {
        return this.f(t, w) + (this.h / 2) * this.fprime(t, w);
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
            w += this.h * this.T(t, w);
            t = this.a + i * this.h;
            this.output(t, w);
        }
        return this.approx;
    }
}

module.exports = Taylor;
