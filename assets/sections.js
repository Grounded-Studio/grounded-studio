/* Homepage: every app section has its own animation around the phone.
   Drawn on a canvas behind the phone, only while the section is on screen.
   With "reduce motion" on it shows one still picture. No sound. */
(function () {
    'use strict';
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var TAU = Math.PI * 2, EXT_X = 24, EXT_Y = 56;
    var nl = function () { return /^nl/.test(document.documentElement.lang); };
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var part = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
    var ease = function (p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
    var pop = function (p) { return p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2); };
    var rnd = function (n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
    var num = function (v, d) { return v.toLocaleString(nl() ? 'nl-NL' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };
    var FONT = "'Space Grotesk','Inter',sans-serif";

    function box(c, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        c.beginPath(); c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    }
    /* first `len` pixels of a polyline; returns the tip */
    function trace(c, p, len) {
        var x = p[0][0], y = p[0][1];
        c.beginPath(); c.moveTo(x, y);
        for (var i = 1; i < p.length && len > 0; i++) {
            var dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], d = Math.hypot(dx, dy), k = d ? Math.min(1, len / d) : 1;
            x = p[i - 1][0] + dx * k; y = p[i - 1][1] + dy * k; c.lineTo(x, y); len -= d;
        }
        return [x, y];
    }
    function length(p) { for (var s = 0, i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }
    /* clockwise loop around the phone: at(distance) -> x, y, angle */
    function loop(X, Y, r) {
        var a = 2 * (X - r), b = 2 * (Y - r), q = r * Math.PI / 2, L = 2 * (a + b) + 4 * q;
        var seg = [[a, -X + r, -Y, 0], [q, X - r, -Y + r, 0], [b, X, -Y + r, 1], [q, X - r, Y - r, 1], [a, X - r, Y, 2], [q, -X + r, Y - r, 2], [b, -X, Y - r, 3], [q, -X + r, -Y + r, 3]];
        return { L: L, at: function (d) {
            d = ((d % L) + L) % L;
            for (var i = 0; i < 8; i++) {
                var s = seg[i], g = s[3] * Math.PI / 2;
                if (d <= s[0] || i === 7) {
                    if (i % 2 === 0) return [s[1] + Math.cos(g) * d, s[2] + Math.sin(g) * d, g];
                    var u = g - Math.PI / 2 + d / r; return [s[1] + Math.cos(u) * r, s[2] + Math.sin(u) * r, u + Math.PI / 2];
                }
                d -= s[0];
            }
        } };
    }

    /* ── Circuit Trace: neon wires connect their dots ── */
    function circuit(c, g, t) {
        var T = 10, n = Math.floor(t / T); t -= n * T;
        var cell = g.hw - g.pw > 110 ? 38 : 27, x0 = g.pw + cell * .75, k = Math.max(1, Math.floor((g.hw - x0 - 12) / cell));
        var rows = Math.floor((g.hh - 18) / cell), out = 1 - part(t, 9, 10);
        c.fillStyle = 'rgba(167,139,250,.2)';
        for (var r = -rows; r <= rows; r++) for (var i = 0; i <= k; i++) for (var s = -1; s < 2; s += 2) { c.beginPath(); c.arc(s * (x0 + i * cell), r * cell, 1.5, 0, TAU); c.fill(); }
        var col = ['#22d3ee', '#f472b6', '#facc15', '#4ade80', '#a78bfa', '#fb923c', '#60a5fa'];
        var N = Math.floor((rows - 1) * 2 / 3) + 1, start = -Math.floor((N - 1) * 3 / 2), all = part(t, 1 + N * .5 + 1.4, 1 + N * .5 + 2.2), flash = Math.sin(all * Math.PI);
        c.lineCap = c.lineJoin = 'round';
        for (i = 0; i < N; i++) {
            var id = n * 31 + i, a = start + i * 3, b1 = Math.floor(rnd(id) * k), b2 = Math.floor(rnd(id + 7) * k);
            var up = function (q) { return Math.floor(rnd(q) * 2.99) - 1; };
            var m = a + (up(n + 3) || 1), e = m + (up(n + 9) || -1); /* every wire turns the same way: they never cross */
            if (Math.abs(e) > rows) e = m;
            var p = [[-(x0 + k * cell), a * cell], [-(x0 + b1 * cell), a * cell], [-(x0 + b1 * cell), m * cell], [x0 + b2 * cell, m * cell], [x0 + b2 * cell, e * cell], [x0 + k * cell, e * cell]];
            if (rnd(id + 2) > .5) p.reverse();
            var L = length(p), go = ease(part(t, .5 + i * .5, 1.9 + i * .5)), hit = part(t, 1.9 + i * .5, 2.5 + i * .5), color = col[(i + n) % col.length], tip = p[0];
            c.strokeStyle = c.fillStyle = color;
            if (go > 0) {
                var w = [[16, .1 + flash * .14], [9, .22 + flash * .2], [4, .95]];
                for (var j = 0; j < 3; j++) { c.lineWidth = w[j][0]; c.globalAlpha = w[j][1] * out; tip = trace(c, p, L * go); c.stroke(); }
                c.globalAlpha = out;
                if (go < 1) { c.fillStyle = '#fff'; c.beginPath(); c.arc(tip[0], tip[1], 4.5, 0, TAU); c.fill(); c.fillStyle = color; }
                else { /* current running through the wire */
                    c.save(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.globalAlpha = .75 * out * hit; c.setLineDash([14, 110]); c.lineDashOffset = -t * 170; trace(c, p, L); c.stroke(); c.restore();
                }
            }
            [p[0], p[5]].forEach(function (d, q) {
                var show = pop(part(t, i * .07, .5 + i * .07)), on = q ? hit > 0 : go > 0;
                c.globalAlpha = out * (on ? .3 : .12); c.beginPath(); c.arc(d[0], d[1], 13 * show, 0, TAU); c.fill();
                c.globalAlpha = out; c.beginPath(); c.arc(d[0], d[1], 7.5 * show, 0, TAU); c.fill();
                if (hit > 0 && hit < 1) { c.globalAlpha = out * (1 - hit); c.lineWidth = 2.5; c.beginPath(); c.arc(d[0], d[1], 9 + hit * 18, 0, TAU); c.stroke(); }
            });
            c.globalAlpha = 1;
        }
    }

    /* ── Tumblepawns: a race around the phone, with cards and hits ── */
    var RACE = [['#ff4b5c', '#8f1526'], ['#2f8dff', '#0d3f87'], ['#ffc531', '#8d5b00'], ['#33cc6b', '#0c6a31']];
    function pawn(c, x, y, s, col, rot, sq) {
        c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(1 / Math.sqrt(sq || 1), sq || 1);
        c.lineWidth = s * .09; c.strokeStyle = col[1]; c.fillStyle = col[0]; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(-s * .42, 0); c.bezierCurveTo(-s * .4, -s * .55, -s * .22, -s * .72, 0, -s * .72); c.bezierCurveTo(s * .22, -s * .72, s * .4, -s * .55, s * .42, 0); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.arc(0, -s * .9, s * .31, 0, TAU); c.fill(); c.stroke();
        c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-s * .1, -s * 1.02, s * .1, s * .065, -.4, 0, TAU); c.fill();
        c.restore();
    }
    function tumble(c, g, t, dt, S) {
        var s = Math.min(34, (g.hw - g.pw) * .42), W = loop(g.pw + 14 + s / 2, g.ph + 22 + s / 2, 80), N = Math.max(24, Math.round(W.L / (s + 6) / 4) * 4), D = W.L / N;
        if (S.N !== N) { S.N = N; S.turn = 0; S.fly = null; S.dust = []; S.p = [0, 1, 2, 3].map(function (i) { return i * N / 4 + 1; }); S.step = 'card'; S.at = 0; S.n = 0; }
        function next() {
            S.turn = (S.turn + 1) % 4; S.step = 'card'; S.at = 0; S.n = 0;
        }
        if (!S.n) {
            S.n = 2 + Math.floor(Math.random() * 4);
            if (Math.random() < .65) S.p.forEach(function (q, i) { var d = (q - S.p[S.turn] + N) % N; if (i !== S.turn && d > 0 && d < 8) S.n = d; });
        }
        S.at += dt;
        var me = S.p[S.turn], lift = 0, pos = me, sq = 1, HOP = .27;
        if (S.step === 'card' && S.at > 1.15) { S.step = 'hop'; S.at = 0; }
        if (S.step === 'hop') {
            var h = Math.min(S.n, S.at / HOP), f = h % 1;
            pos = me + Math.floor(h) + ease(f); lift = Math.sin(f * Math.PI) * s * .48; sq = 1 + Math.sin(f * Math.PI) * .12;
            if (h >= S.n) {
                pos = me + S.n; lift = 0; S.p[S.turn] = pos % N; S.step = 'rest'; S.at = 0;
                S.p.forEach(function (q, i) { if (i !== S.turn && q % N === pos % N) { S.fly = { i: i, from: q, t: 0 }; S.step = 'fly'; } });
                me = pos;
            }
        } else if (S.step === 'rest' && S.at > .35) { next(); me = pos = S.p[S.turn]; }
        /* track */
        for (var i = 0; i < N; i++) {
            var q = W.at(i * D), home = i % (N / 4) === 1 ? RACE[(i - 1) / (N / 4)] : null;
            c.save(); c.translate(q[0], q[1]); c.rotate(q[2]);
            c.fillStyle = home ? home[1] : '#0f3d66'; box(c, -s / 2, -s / 2 + 3, s, s, s * .26); c.fill();
            c.fillStyle = home ? home[0] : i % 2 ? '#2d7fb8' : '#3a93cf'; box(c, -s / 2, -s / 2, s, s, s * .26); c.fill();
            c.fillStyle = 'rgba(255,255,255,.14)'; box(c, -s / 2 + 3, -s / 2 + 3, s - 6, s * .36, s * .16); c.fill();
            c.restore();
        }
        /* pawns, the lowest in front */
        var list = S.p.map(function (q, i) { var a = W.at((i === S.turn ? pos : q) * D); return { i: i, x: a[0], y: a[1] + s * .22, up: i === S.turn ? lift : 0, sq: i === S.turn ? sq : 1, r: 0 }; });
        if (S.fly) {
            var F = S.fly; F.t += dt; var k = clamp(F.t / 1, 0, 1), A = W.at(F.from * D), homeAt = F.i * N / 4 + 1, B = W.at(homeAt * D), o = list[F.i];
            o.x = A[0] + (B[0] - A[0]) * ease(k); o.y = A[1] + s * .22 + (B[1] - A[1]) * ease(k); o.up = Math.sin(k * Math.PI) * s * 1.6; o.r = k * TAU * 2 * (F.i % 2 ? 1 : -1);
            if (F.t < .5) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round'; c.globalAlpha = 1 - F.t * 2; for (i = 0; i < 8; i++) { var u = i * TAU / 8, r1 = s * (.5 + F.t * 1.6); c.beginPath(); c.moveTo(A[0] + Math.cos(u) * r1, A[1] + Math.sin(u) * r1); c.lineTo(A[0] + Math.cos(u) * (r1 + s * .28), A[1] + Math.sin(u) * (r1 + s * .28)); c.stroke(); } c.globalAlpha = 1; }
            if (k >= 1) { S.p[F.i] = homeAt; S.fly = null; S.step = 'rest'; S.at = 0; }
        }
        list.sort(function (a, b) { return a.y - b.y; }).forEach(function (o) {
            c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(o.x, o.y, s * .42, s * .15, 0, 0, TAU); c.fill();
            pawn(c, o.x, o.y - o.up, s, RACE[o.i], o.r, o.sq);
        });
        /* the drawn card */
        if (S.step === 'card' || S.step === 'hop') {
            var a = W.at((S.step === 'hop' ? pos : me) * D), up = Math.abs(a[1]) > g.ph, ct = S.step === 'card' ? S.at : 2, v = pop(part(ct, 0, .35));
            if (S.step === 'hop') v = 1 - part(S.at, S.n * HOP - .25, S.n * HOP);
            var cx = a[0] + (up ? (a[0] > 0 ? 1 : -1) * s * 1.35 : 0), cy = up ? a[1] - s * .2 : a[1] - s * 2.15, cw = s * .92, ch = s * 1.3, flip = Math.cos(part(ct, .45, .8) * Math.PI);
            c.save(); c.translate(cx, cy); c.scale(v * Math.max(.04, Math.abs(flip)), v); c.rotate(-.06);
            c.fillStyle = flip > 0 ? '#e8384f' : '#fff'; c.strokeStyle = flip > 0 ? '#fff' : RACE[S.turn][0]; c.lineWidth = 2.5; box(c, -cw / 2, -ch / 2, cw, ch, 6); c.fill(); c.stroke();
            if (flip > 0) { c.fillStyle = 'rgba(255,255,255,.85)'; c.save(); c.rotate(Math.PI / 4); box(c, -s * .16, -s * .16, s * .32, s * .32, 3); c.fill(); c.restore(); }
            else { c.fillStyle = '#17395c'; c.font = '800 ' + s * .78 + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(S.n, 0, s * .05); }
            c.restore();
        }
    }

    /* ── BuildExact: the drawing draws itself, then the wall goes up ── */
    function build(c, g, t) {
        var T = 13; t %= T;
        var out = Math.min(part(t, 0, .5), 1 - part(t, 12, 13)), wide = g.hw - g.pw > 110;
        var A = wide ? g.pw + 84 : g.hw - 38, eave = -g.ph * .52, foot = g.ph + 16, top = -g.hh + 14, over = wide ? 24 : 12, blue = '#6ea8ff';
        c.globalAlpha = out;
        c.lineWidth = 1; c.strokeStyle = 'rgba(96,150,255,.1)'; c.beginPath();
        for (var x = 0; x <= g.hw; x += 24) { c.moveTo(x, -g.hh); c.lineTo(x, g.hh); c.moveTo(-x, -g.hh); c.lineTo(-x, g.hh); }
        for (var y = 0; y <= g.hh; y += 24) { c.moveTo(-g.hw, y); c.lineTo(g.hw, y); c.moveTo(-g.hw, -y); c.lineTo(g.hw, -y); }
        c.stroke();
        /* bricks */
        var bh = 13, bw = 30, rows = Math.floor((foot - eave) / bh), laid = part(t, 3.2, 9) * rows, gap = g.pw - 4;
        for (var r = 0; r < Math.ceil(laid); r++) {
            var drop = pop(clamp(laid - r, 0, 1)), by = foot - (r + 1) * bh - (1 - drop) * 14;
            c.globalAlpha = out * clamp((laid - r) * 2, 0, 1);
            for (var s = -1; s < 2; s += 2) for (var bx = gap - (r % 2 ? bw / 2 : 0), q = 0; bx < A - 1; bx += bw, q++) {
                var x1 = Math.max(bx, gap), x2 = Math.min(bx + bw, A); if (x2 - x1 < 4) continue;
                c.fillStyle = ['#b4532f', '#c4623a', '#a84a2a'][Math.floor(rnd(r * 9 + q + s) * 3)];
                box(c, s > 0 ? x1 + 1 : -x2 + 1, by + 1, x2 - x1 - 2, bh - 2, 2); c.fill();
            }
        }
        c.globalAlpha = out; c.lineCap = c.lineJoin = 'round';
        /* outline */
        [[[[-A, eave], [-A, foot], [A, foot], [A, eave]], .4, 2.2], [[[-A - over, eave + over * .62], [0, top], [A + over, eave + over * .62]], 1.2, 2.8]].forEach(function (l) {
            var go = ease(part(t, l[1], l[2])); if (!go) return;
            var L = length(l[0]) * go; c.strokeStyle = 'rgba(37,99,235,.35)'; c.lineWidth = 9; trace(c, l[0], L); c.stroke();
            c.strokeStyle = blue; c.lineWidth = 2.5; var tip = trace(c, l[0], L); c.stroke();
            if (go < 1) { c.fillStyle = '#fff'; c.beginPath(); c.arc(tip[0], tip[1], 4, 0, TAU); c.fill(); }
        });
        /* measurements that count up */
        function dim(ax, ay, bx, by, a, val, side) {
            var go = ease(part(t, a, a + 1.2)); if (!go) return;
            var mx = (ax + bx) / 2, my = (ay + by) / 2, dx = (bx - ax) / 2 * go, dy = (by - ay) / 2 * go, v = side ? 1 : 0;
            c.strokeStyle = '#fbbf24'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(mx - dx, my - dy); c.lineTo(mx + dx, my + dy);
            [-1, 1].forEach(function (e) { c.moveTo(mx + e * dx - 6 * v, my + e * dy - 6 * (1 - v)); c.lineTo(mx + e * dx + 6 * v, my + e * dy + 6 * (1 - v)); }); c.stroke();
            c.save(); c.translate(mx, my); if (side) c.rotate(-Math.PI / 2); tag(0, 0, num(val * go, 2) + ' m', '#fbbf24'); c.restore();
        }
        function tag(x, y, text, color) {
            c.font = '700 13px ' + FONT; var w = c.measureText(text).width + 16; c.fillStyle = '#0a1226'; box(c, x - w / 2, y - 11, w, 22, 7); c.fill();
            c.strokeStyle = color; c.lineWidth = 1; c.stroke(); c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 1);
        }
        dim(-A, foot + 22, A, foot + 22, 2, 8.4, false);
        dim(A + (wide ? 34 : 20), eave + (wide ? 22 : 14), A + (wide ? 34 : 20), foot, 2.5, 5.6, true);
        var corner = Math.min(g.hw - 50, A + 6), cy = -g.ph - (wide ? 6 : 18), sh = part(t, 3, 3.4);
        if (sh) { c.globalAlpha = out * sh; tag(-corner, cy, num(Math.round(part(t, 3.2, 9) * 1248), 0) + (nl() ? ' stenen' : ' bricks'), '#ffb08a'); }
        var ok = part(t, 9.2, 9.7);
        if (ok) {
            c.globalAlpha = out * Math.min(1, ok * 2); c.save(); c.translate(corner, cy); c.scale(pop(ok), pop(ok)); c.fillStyle = '#22c55e'; c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fill();
            c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(-7, 0); c.lineTo(-2, 5.5); c.lineTo(7.5, -5); c.stroke(); c.restore();
        }
        c.globalAlpha = 1;
    }

    /* ── FreshGarant: food counts down and is saved in time ── */
    var FOOD = ['🥛', '🍓', '🧀', '🥦', '🍞', '🥕', '🥑', '🍎', '🥚', '🍅', '🐟', '🍇'];
    function fresh(c, g, t) {
        var side = g.hw - g.pw, r = Math.min(33, side * .32), each = 4, T = 11;
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'round';
        for (var i = 0; i < each * 2; i++) {
            var s = i % 2 ? 1 : -1, row = Math.floor(i / 2), shift = t + T * 3 + i * 4.3 % T, n = Math.floor(shift / T), u = shift - n * T;
            var x = s * (g.pw + side * (side > 110 ? (row % 2 ? .66 : .42) : .5)), y = (row - (each - 1) / 2) * g.ph * .5 + (s > 0 ? g.ph * .1 : -g.ph * .06) + Math.sin(t * .9 + i * 2) * 5;
            var left = 1 - part(u, .7, 6.4), warn = u > 5 && u < 7, saved = part(u, 7, 7.5), out = 1 - part(u, 10, 10.6), z = pop(part(u, 0, .6)) * (.6 + .4 * out);
            if (!z || !out) continue;
            var hue = saved ? 142 : 8 + left * 134, col = 'hsl(' + hue + ',78%,56%)';
            c.save(); c.globalAlpha = Math.min(1, part(u, 0, .3)) * out; c.translate(x + (warn ? Math.sin(u * 42) * 2.2 : 0), y); c.scale(z, z);
            c.fillStyle = 'hsla(' + hue + ',70%,50%,.13)'; c.beginPath(); c.arc(0, 0, r * 1.22, 0, TAU); c.fill();
            c.fillStyle = '#0d1a14'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
            c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
            c.strokeStyle = col; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(.02, saved || left)); c.stroke();
            c.fillStyle = '#fff'; c.font = r * .95 + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.fillText(FOOD[(i * 5 + n) % FOOD.length], 0, r * .06);
            var d = Math.ceil(left * 7), text = saved ? (u < 9 ? '+ € ' + num(1.2 + Math.floor(rnd(i + n * 8) * 30) / 10, 2) : nl() ? 'gered' : 'saved') : d < 1 ? (nl() ? 'vandaag' : 'today') : d + (nl() ? (d > 1 ? ' dagen' : ' dag') : (d > 1 ? ' days' : ' day'));
            c.font = '700 12px ' + FONT; var w = c.measureText(text).width + 14; c.fillStyle = '#0d1a14'; box(c, -w / 2, r + 6, w, 20, 10); c.fill(); c.strokeStyle = col; c.lineWidth = 1; c.stroke(); c.fillStyle = col; c.fillText(text, 0, r + 17);
            if (saved) {
                c.save(); c.translate(r * .74, -r * .74); c.scale(pop(saved), pop(saved)); c.fillStyle = '#22c55e'; c.beginPath(); c.arc(0, 0, r * .36, 0, TAU); c.fill();
                c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-r * .16, 0); c.lineTo(-r * .04, r * .12); c.lineTo(r * .17, -r * .12); c.stroke(); c.restore();
            } else if (warn) { c.font = r * .6 + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.fillText('🔔', r * .74, -r * .74); }
            c.restore();
        }
    }

    /* ── Kwispelboek: paws walk by and every reminder gets done ── */
    function paw(c, s) {
        c.beginPath(); c.ellipse(0, s * .22, s * .42, s * .34, 0, 0, TAU); c.fill();
        [[-.48, -.12, -.5], [-.18, -.44, -.15], [.18, -.44, .15], [.48, -.12, .5]].forEach(function (p) { c.beginPath(); c.ellipse(p[0] * s, p[1] * s, s * .15, s * .21, p[2], 0, TAU); c.fill(); });
    }
    function paws(c, g, t) {
        var side = g.hw - g.pw, size = Math.min(17, side * .2), W = loop(g.pw + side * .46, g.ph + 38, 90), step = size * 1.75, V = step * 2.7, r = Math.min(27, side * .3), LIFE = 7;
        t += 12;
        var spots = [.2, .37, .69, .86].map(function (f, i) { return { d: f * W.L, icon: ['💉', '💊', '🔔', '🩺'][i], k: 0 }; }), who = [{ from: 0, s: size, c: '#f0956f' }, { from: W.L / 2, s: size * .74, c: '#ffd0a8' }];
        who.forEach(function (w) {
            var now = Math.floor(t * V / step);
            for (var i = Math.max(0, now - Math.ceil(LIFE * V / step)); i <= now; i++) {
                var age = t - i * step / V, d = i * step + w.from, q = W.at(d), a = part(age, 0, .15) * (1 - part(age, 1.5, LIFE)), foot = i % 2 ? 1 : -1;
                if (spots.some(function (s) { var e = Math.abs(((d - s.d) % W.L + W.L) % W.L); return Math.min(e, W.L - e) < r + size * 1.1; })) continue;
                c.save(); c.globalAlpha = a * .9; c.translate(q[0] - Math.sin(q[2]) * foot * w.s * .62, q[1] + Math.cos(q[2]) * foot * w.s * .62); c.rotate(q[2] + Math.PI / 2 + foot * .12); var z = 1.35 - .35 * part(age, 0, .2); c.scale(z, z); c.fillStyle = w.c; paw(c, w.s); c.restore();
            }
        });
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = c.lineJoin = 'round';
        var half = W.L / 2 / V;
        spots.forEach(function (s) {
            /* seconds since the last walker passed; the next one comes after `half` */
            var u = ((t - s.d / V) % half + half) % half, q = W.at(s.d), done = u < 3.4, come = part(u, 4.4, 4.9), z = done ? 1 - part(u, 2.9, 3.4) : pop(come);
            if (z <= 0) return;
            var ring = !done && half - u < 3 ? Math.sin(t * 22) * .16 : 0;
            c.save(); c.translate(q[0], q[1] + Math.sin(t * 1.3 + s.d) * 3); c.scale(z, z); c.rotate(ring);
            c.fillStyle = done ? 'rgba(74,222,128,.18)' : 'rgba(226,119,79,.18)'; c.beginPath(); c.arc(0, 0, r * 1.22, 0, TAU); c.fill();
            c.fillStyle = done ? '#1f9d55' : '#2a1710'; c.strokeStyle = done ? '#86efac' : '#E2774F'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke();
            if (done) { var m = pop(part(u, 0, .35)) * r; c.strokeStyle = '#fff'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(-m * .4, 0); c.lineTo(-m * .1, m * .32); c.lineTo(m * .44, -m * .3); c.stroke(); }
            else { c.fillStyle = '#fff'; c.font = r * .95 + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.fillText(s.icon, 0, r * .06); }
            c.restore();
            if (done) for (var i = 0; i < 4; i++) {
                var p = part(u, .1 + i * .16, 1.7 + i * .16); if (p <= 0 || p >= 1) continue;
                c.save(); c.globalAlpha = 1 - p; c.translate(q[0] + (i - 1.5) * r * .5 + Math.sin(p * 5 + i) * 4, q[1] - r - p * 46); var h = 6 + i % 2 * 2; c.fillStyle = '#ff7a8a';
                c.beginPath(); c.moveTo(0, h * .9); c.bezierCurveTo(-h * 1.5, -h * .2, -h * .7, -h * 1.2, 0, -h * .4); c.bezierCurveTo(h * .7, -h * 1.2, h * 1.5, -h * .2, 0, h * .9); c.fill(); c.restore();
            }
        });
    }

    /* ── Running it ── */
    [['games', circuit, 7.6], ['tumblepawns', tumble, 0], ['buildexact', build, 10.5], ['freshgarant', fresh, 4], ['kwispelboek', paws, 6]].forEach(function (d) {
        var wrap = document.querySelector('#' + d[0] + ' .phone-wrap'), phone = wrap && wrap.querySelector('.tilt-wrap');
        if (!phone) return;
        var cv = document.createElement('canvas'), c = cv.getContext('2d'), g = null, S = {}, t = still ? d[2] : 0, last = 0, seen = false, raf = 0;
        if (!c) return;
        cv.setAttribute('aria-hidden', 'true');
        cv.style.cssText = 'position:absolute;left:-' + EXT_X + 'px;top:-' + EXT_Y + 'px;z-index:0;pointer-events:none';
        wrap.insertBefore(cv, phone);
        function size() {
            var w = wrap.clientWidth + EXT_X * 2, h = wrap.clientHeight + EXT_Y * 2, k = Math.min(2, devicePixelRatio || 1);
            if (!phone.offsetHeight || g && g.w === w && g.h === h) return;
            cv.width = Math.round(w * k); cv.height = Math.round(h * k); cv.style.width = w + 'px'; cv.style.height = h + 'px';
            g = { w: w, h: h, k: k, hw: w / 2, hh: h / 2, pw: phone.offsetWidth / 2, ph: phone.offsetHeight / 2 };
            draw(0);
        }
        function draw(dt) {
            if (!g || g.ph < 150) return;
            c.setTransform(g.k, 0, 0, g.k, 0, 0); c.clearRect(0, 0, g.w, g.h); c.translate(g.hw, g.hh); c.globalAlpha = 1;
            d[1](c, g, t, dt, S);
        }
        function frame(now) {
            raf = 0; if (!seen || document.hidden) return;
            var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; t += dt; draw(dt); raf = requestAnimationFrame(frame);
        }
        function wake() { if (!still && seen && !document.hidden && !raf) { last = 0; raf = requestAnimationFrame(frame); } }
        new ResizeObserver(size).observe(wrap);
        new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }).observe(wrap);
        document.addEventListener('visibilitychange', wake);
        size();
    });
})();
