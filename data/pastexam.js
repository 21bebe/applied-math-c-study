window.CONTENT_PASTEXAM = String.raw`
<section id="past-r7-info" class="section-block">
  <div class="section-header">
    <h2>令和7年度（R7）応用数学C 中間試験</h2>
    <span class="page-tag">7.12.8 実施・全6問・100点</span>
  </div>

  <div class="card card-warn" data-kind="info" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">過去問の出題傾向と攻略ポイント</h3>
      <span class="badge badge-exam">★超重要</span>
    </div>
    <p style="margin-bottom:8px;">大問6題構成（計100点）。<strong>穴埋め＋図示＋記述</strong>がバランスよく出題されており、教科書 §1〜第3章 §3 の典型問題がそのままベースになっています。</p>
    <div class="table-wrap">
      <table class="math-table">
        <thead><tr><th>大問</th><th>配点</th><th>テーマ</th><th>対応単元・注意点</th></tr></thead>
        <tbody>
          <tr><td><strong>問題1</strong></td><td>16点 (4×4)</td><td>$w=\text{Im}(z)$ の微分不可能性の証明</td><td>第2章 §1（経路の図示＋経路を明記して極限比較）</td></tr>
          <tr><td><strong>問題2</strong></td><td>20点 (2×10)</td><td>$f(z)=\bar{z}$ の CR方程式による正則性判定</td><td>第2章 §2（空欄10個・符号ミス厳禁）</td></tr>
          <tr><td><strong>問題3</strong></td><td>8点 (4×2)</td><td>指数・三角関数の微分</td><td>第2章 §3（合成関数の微分で $i$ を掛け忘れない）</td></tr>
          <tr><td><strong>問題4</strong></td><td>12点 (4×3)</td><td>$\log(-\sqrt{3}-i)$ の図示・極形式・全値</td><td>第2章 §3（第3象限の偏角 $\frac{7}{6}\pi$ と $+2n\pi$）</td></tr>
          <tr><td><strong>問題5</strong></td><td>22点 (2×11)</td><td>$\int_C \bar{z}\,dz$ のパラメータ積分と図示</td><td>第3章 §1（$y=x^2$ は<strong>放物線</strong>！$\bar{z}=t-it^2$ に注意）</td></tr>
          <tr><td><strong>問題6</strong></td><td>22点 (2×11)</td><td>$\int_{|z|=2}\frac{z-3}{z^2-1}\,dz$ のコーシー積分公式</td><td>第3章 §2〜3（2極を小円 $C_1, C_2$ に分解して積分公式）</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section id="past-r7-q12" class="section-block">
  <div class="section-header">
    <h2>問題1・問題2：微分可能性とコーシー・リーマン方程式</h2>
    <span class="page-tag">計36点</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">問題1（各4点、計16点）：$w=\text{Im}(z)$ が微分可能でないことの証明</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">複素関数 $w = \text{Im}(z)$ が微分可能でないことを示すことを考える。以下の設問に答えなさい。</p>
      <ul class="problem-sublist">
        <li>(1) $z = x+iy$ とおいたときの $\Delta w$ を答えなさい。</li>
        <li>(2) $\dfrac{\Delta w}{\Delta z}$ を書きなさい。</li>
        <li>(3) $\Delta z$ の平面上に、$w$ が微分可能でないことを示すための極限の経路を図示しなさい。</li>
        <li>(4) (3)の経路で極限を計算して、$w$ が微分可能でないことを示しなさい。なお、極限を示すときは経路を明記すること。</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1) $\Delta w$ を求める</strong><br>
          $z = x+iy$、増分を $\Delta z = \Delta x + i\Delta y$ とおくと、$z+\Delta z = (x+\Delta x) + i(y+\Delta y)$ である。<br>
          $w = \text{Im}(z)$ は複素数の虚部を取り出す関数なので、
          $$\Delta w = \text{Im}(z+\Delta z) - \text{Im}(z) = (y+\Delta y) - y = \Delta y$$
          <span class="sol-ans">$\Delta w = \Delta y$</span>
        </div>
        <div class="sol-item">
          <strong>(2) $\dfrac{\Delta w}{\Delta z}$ を書く</strong><br>
          (1) と $\Delta z = \Delta x + i\Delta y$ より、
          <span class="sol-ans">$\dfrac{\Delta w}{\Delta z} = \dfrac{\Delta y}{\Delta x + i\Delta y}$</span>
        </div>
        <div class="sol-item">
          <strong>(3) 極限の経路の図示（$\Delta z$ 平面）</strong><br>
          実軸（$\Delta x$ 軸）に沿って原点 $0$ に近づく経路と、虚軸（$\Delta y$ 軸）に沿って原点 $0$ に近づく経路の2本を矢印で描く。
          <div style="margin:10px 0;text-align:center;">
            <svg viewBox="0 0 240 200" width="240" height="200" style="max-width:100%;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
              <defs>
                <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker>
                <marker id="arr-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker>
              </defs>
              <line x1="20" y1="110" x2="215" y2="110" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr-k)"/>
              <line x1="115" y1="185" x2="115" y2="20" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr-k)"/>
              <text x="205" y="128" font-size="13" fill="currentColor">Δx</text>
              <text x="92" y="28" font-size="13" fill="currentColor">Δy</text>
              <text x="100" y="126" font-size="12" fill="currentColor">0</text>
              <rect x="195" y="12" width="32" height="22" fill="none" stroke="currentColor" stroke-width="1"/>
              <text x="202" y="27" font-size="12" fill="currentColor">Δz</text>
              <!-- 実軸経路 -->
              <line x1="190" y1="110" x2="124" y2="110" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr-b)"/>
              <text x="136" y="100" font-size="11" fill="#1d4ed8" font-weight="bold">① Δy=0</text>
              <!-- 虚軸経路 -->
              <line x1="115" y1="42" x2="115" y2="101" stroke="#be123c" stroke-width="3" marker-end="url(#arr-b)"/>
              <text x="122" y="65" font-size="11" fill="#be123c" font-weight="bold">② Δx=0</text>
            </svg>
          </div>
        </div>
        <div class="sol-item">
          <strong>(4) 経路ごとの極限計算と結論</strong><br>
          ① <strong>実軸に平行に近づける経路</strong>（$\Delta y = 0,\; \Delta x \to 0$）：
          $$\lim_{\Delta x \to 0} \frac{0}{\Delta x + i\cdot 0} = \lim_{\Delta x \to 0} \frac{0}{\Delta x} = 0$$
          ② <strong>虚軸に平行に近づける経路</strong>（$\Delta x = 0,\; \Delta y \to 0$）：
          $$\lim_{\Delta y \to 0} \frac{\Delta y}{0 + i\Delta y} = \lim_{\Delta y \to 0} \frac{1}{i} = -i \qquad \left(\because \frac{1}{i}=\frac{i}{i^2}=-i\right)$$
          ①と②より、$\Delta z \to 0$ の近づき方（経路）によって極限値が異なる（$0 \neq -i$）ため、$\lim_{\Delta z \to 0}\dfrac{\Delta w}{\Delta z}$ は定まらない。よって、$w = \text{Im}(z)$ は微分可能でない。
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">問題2（各2点、計20点）：$f(z)=\bar{z}$ の CR方程式による正則性判定</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">次式 $f(z) = \bar{z}$ が正則かどうかコーシー・リーマンの方程式により調べる。空欄 (a)〜(j) を埋めなさい。</p>
      <div class="math-box" style="font-size:0.9rem;line-height:1.9;">
        $f(z) = \bar{z} = \overline{x+iy} = \text{(a)} - i\text{(b)}$ である。実部を $u(x,y)$、虚部を $v(x,y)$ とおくと、$u(x,y) = \text{(c)},\; v(x,y) = \text{(d)}$。<br>
        $\dfrac{\partial u}{\partial x} = \text{(e)},\; \dfrac{\partial u}{\partial y} = \text{(f)},\; \dfrac{\partial v}{\partial x} = \text{(g)},\; \dfrac{\partial v}{\partial y} = \text{(h)}$ より、複素数平面全体で $u(x,y), v(x,y)$ ともに連続な偏導関数をもつ。コーシー・リーマン方程式はどこにおいても成立 $\text{(i)}$。よって、複素数平面全体で正則 $\text{(j)}$。
      </div>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>途中計算：</strong><br>
          ・共役複素数は虚部の符号を反転するので、$\bar{z} = \overline{x+iy} = x - iy$。<br>
          ・実部 $u(x,y) = x$、虚部 $v(x,y) = -y$（<strong>マイナスを忘れないこと！</strong>）。<br>
          ・偏微分を計算：
          $$\frac{\partial u}{\partial x} = 1,\qquad \frac{\partial u}{\partial y} = 0,\qquad \frac{\partial v}{\partial x} = 0,\qquad \frac{\partial v}{\partial y} = -1$$
          ・CR方程式の確認：$u_y = 0 = -v_x$ は成り立つが、$u_x = 1$ と $v_y = -1$ はすべての $(x,y)$ で $u_x \neq v_y$ となる。<br>
          よって、コーシー・リーマン方程式はどこにおいても成立<strong>しない</strong>ので、複素数平面全体で正則<strong>でない</strong>。
        </div>
        <div class="sol-item">
          <strong>空欄の解答一覧：</strong><br>
          <span class="sol-ans">(a) $x$　(b) $y$　(c) $x$　(d) $-y$　(e) $1$　(f) $0$　(g) $0$　(h) $-1$　(i) しない　(j) でない</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="past-r7-q34" class="section-block">
  <div class="section-header">
    <h2>問題3・問題4：初等正則関数の微分と複素対数関数</h2>
    <span class="page-tag">計20点</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">問題3（各4点、計8点）：複素関数の微分</h3>
      </div>
      <p class="problem-statement">次の関数を微分しなさい。</p>
      <ul class="problem-sublist">
        <li>(1) $e^{i2z} - e^{-z}$</li>
        <li>(2) $\sin^2 iz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1) $(e^{i2z} - e^{-z})'$</strong><br>
          合成関数の微分公式 $(e^{az})' = ae^{az}$ を各項に適用する：
          $$\frac{d}{dz}(e^{i2z} - e^{-z}) = e^{i2z}\cdot(i2z)' - e^{-z}\cdot(-z)' = 2i e^{i2z} - (-1)e^{-z} = 2i e^{i2z} + e^{-z}$$
          <span class="sol-ans">$2i e^{i2z} + e^{-z}$</span>
        </div>
        <div class="sol-item">
          <strong>(2) $(\sin^2 iz)'$</strong><br>
          3重の合成関数として外側から順に微分する（$(u^2)'=2u\cdot u'$、$(\sin w)'=\cos w$、$(iz)'=i$）：
          $$\frac{d}{dz}(\sin^2 iz) = 2\sin iz \cdot (\sin iz)' = 2\sin iz \cdot (\cos iz)\cdot (iz)' = 2i\sin iz\cos iz$$
          <span class="sol-ans">$2i\sin iz\cos iz$</span>（倍角公式で $i\sin 2iz$ としても正解）
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">問題4（各4点、計12点）：$\log(-\sqrt{3}-i)$ のすべての値</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">$\log(-\sqrt{3}-i)$ のすべての点を求めることを考える。</p>
      <ul class="problem-sublist">
        <li>(1) $-\sqrt{3}-i$ を複素平面上に図示しなさい。</li>
        <li>(2) 極形式で $-\sqrt{3}-i$ を表しなさい。</li>
        <li>(3) $\log(-\sqrt{3}-i)$ を $u+iv$ の形で表しなさい。</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1) $-\sqrt{3}-i$ の図示</strong><br>
          実部が $-\sqrt{3}\;(\approx -1.73)$、虚部が $-1$ なので<strong>第3象限</strong>の点 $(-\sqrt{3}, -1)$ にプロットする。
          <div style="margin:10px 0;text-align:center;">
            <svg viewBox="0 0 240 200" width="240" height="200" style="max-width:100%;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
              <line x1="20" y1="90" x2="215" y2="90" stroke="currentColor" stroke-width="1.5"/>
              <line x1="130" y1="185" x2="130" y2="15" stroke="currentColor" stroke-width="1.5"/>
              <text x="208" y="106" font-size="13" fill="currentColor">x</text>
              <text x="114" y="25" font-size="13" fill="currentColor">y</text>
              <text x="135" y="105" font-size="12" fill="currentColor">0</text>
              <rect x="198" y="12" width="26" height="22" fill="none" stroke="currentColor" stroke-width="1"/>
              <text x="207" y="27" font-size="12" fill="currentColor">z</text>
              <!-- 点 (-sqrt(3), -1) -> x=130-69=61, y=90+40=130 -->
              <line x1="61" y1="90" x2="61" y2="130" stroke="#94a3b8" stroke-dasharray="4 3"/>
              <line x1="61" y1="130" x2="130" y2="130" stroke="#94a3b8" stroke-dasharray="4 3"/>
              <line x1="130" y1="90" x2="61" y2="130" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="61" cy="130" r="4.5" fill="#be123c"/>
              <text x="44" y="82" font-size="12" fill="currentColor">-√3</text>
              <text x="136" y="134" font-size="12" fill="currentColor">-1</text>
              <text x="24" y="150" font-size="12" fill="#be123c" font-weight="bold">-√3 - i</text>
              <text x="86" y="108" font-size="11" fill="#1d4ed8">r=2</text>
            </svg>
          </div>
        </div>
        <div class="sol-item">
          <strong>(2) 極形式で表す</strong><br>
          ① <strong>絶対値 $r$：</strong>$r = |-\sqrt{3}-i| = \sqrt{(-\sqrt{3})^2 + (-1)^2} = \sqrt{3+1} = 2$。<br>
          ② <strong>偏角 $\theta$：</strong>$r=2$ でくくり出すと $-\sqrt{3}-i = 2\left(-\dfrac{\sqrt{3}}{2} - \dfrac{1}{2}i\right)$。<br>
          $\cos\theta = -\dfrac{\sqrt{3}}{2},\; \sin\theta = -\dfrac{1}{2}$ を満たす第3象限の角は $\theta = \pi + \dfrac{\pi}{6} = \dfrac{7}{6}\pi$（主値 $-\pi < \varphi \le \pi$ で書くなら $-\dfrac{5}{6}\pi$）。<br>
          よって、
          <span class="sol-ans">$2e^{i\frac{7}{6}\pi}$</span>（または $2\left(\cos\frac{7}{6}\pi+i\sin\frac{7}{6}\pi\right)$、主値で $2e^{-i\frac{5}{6}\pi}$ も同値）
        </div>
        <div class="sol-item">
          <strong>(3) $\log(-\sqrt{3}-i)$ を $u+iv$ の形で表す</strong><br>
          公式 $\log z = \text{Log}\,r + i(\theta + 2n\pi)$（$n=0,\pm 1,\pm 2,\dots$）に $r=2,\; \theta=\frac{7}{6}\pi$ を代入する：
          <span class="sol-ans">$\text{Log}\,2 + i\left(\dfrac{7}{6}\pi + 2n\pi\right) \quad (n=0,\pm 1,\pm 2,\dots)$</span>
          <div class="sol-tip">💡 「すべての点を求めよ」なので、<strong>$+2n\pi$（$n$ は整数）を絶対に忘れないこと！</strong></div>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="past-r7-q56" class="section-block">
  <div class="section-header">
    <h2>問題5・問題6：複素積分の直接計算とコーシー積分公式</h2>
    <span class="page-tag">計44点</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">問題5（各2点、計22点）：$\int_C \bar{z}\,dz$ のパラメータ積分</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">次の積分 $\displaystyle\int_C \bar{z}\,dz \quad (C: z = t+it^2,\; 0\le t\le 1)$ を、空欄 (a)〜(k) を埋めて求めなさい。</p>
      <div class="math-box" style="font-size:0.9rem;line-height:1.9;">
        積分路 $C$ を $z=x+iy$ とおき、$x, y$ を $t$ を用いて表すと、$x=\text{(a)},\; y=\text{(b)}\;(0\le t\le 1)$。これより $t$ を消去して $x$ と $y$ の関係式を求めると $y=\text{(c)}\;(\text{(d)}\le x\le \text{(e)})$ となるので、$C$ は図(f)のような $\text{(g)}$ 線の一部である。<br>
        $z=t+it^2$ を $t$ で微分すると $\dfrac{d(t+it^2)}{dt} = \text{(h)}$ である。よって $\displaystyle\int_C \bar{z}\,dz = \int_{\text{(i)}}^{\text{(j)}} \overline{t+it^2}\frac{d(t+it^2)}{dt}\,dt$ である。積分すると $\displaystyle\int_C \bar{z}\,dz = \text{(k)}$ となる。
      </div>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>① パラメータ表示と図形（(a)〜(g)）</strong><br>
          ・$z = t + it^2$ の実部・虚部より $x = t,\; y = t^2$（$0\le t\le 1$）。<br>
          ・$t=x$ を代入して $t$ を消去すると $y = x^2$、範囲は $0 \le x \le 1$。<br>
          ・$y=x^2$ は <strong>放物線</strong> の一部！（※「双曲線」と書き間違えやすいので要注意！）<br>
          ・<strong>図(f)</strong>：原点 $(0,0)$ から点 $(1,1)$（すなわち $z=1+i$）まで下に凸に曲がる放物線 $y=x^2$ を描き、$t$ が増える向き（矢印）を付ける。
          <div style="margin:10px 0;text-align:center;">
            <svg viewBox="0 0 240 200" width="240" height="200" style="max-width:100%;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
              <defs>
                <marker id="arr-p5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker>
              </defs>
              <line x1="25" y1="155" x2="215" y2="155" stroke="currentColor" stroke-width="1.5"/>
              <line x1="65" y1="185" x2="65" y2="18" stroke="currentColor" stroke-width="1.5"/>
              <text x="208" y="172" font-size="13" fill="currentColor">x</text>
              <text x="50" y="28" font-size="13" fill="currentColor">y</text>
              <text x="50" y="170" font-size="12" fill="currentColor">0</text>
              <rect x="198" y="12" width="26" height="22" fill="none" stroke="currentColor" stroke-width="1"/>
              <text x="207" y="27" font-size="12" fill="currentColor">z</text>
              <!-- (0,0) -> (65,155), (1,1) -> (165,55), control point for y=x^2: (115, 155) -->
              <line x1="165" y1="155" x2="165" y2="55" stroke="#94a3b8" stroke-dasharray="4 3"/>
              <line x1="65" y1="55" x2="165" y2="55" stroke="#94a3b8" stroke-dasharray="4 3"/>
              <path d="M 65 155 Q 115 155 165 55" fill="none" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr-p5)"/>
              <circle cx="65" cy="155" r="3.5" fill="#1d4ed8"/>
              <circle cx="165" cy="55" r="4" fill="#be123c"/>
              <text x="161" y="172" font-size="12" fill="currentColor">1</text>
              <text x="48" y="59" font-size="12" fill="currentColor">1</text>
              <text x="132" y="118" font-size="12" fill="#1d4ed8" font-weight="bold">C (y=x²)</text>
              <text x="170" y="52" font-size="12" fill="#be123c">1+i</text>
            </svg>
          </div>
        </div>
        <div class="sol-item">
          <strong>② 微分と積分計算（(h)〜(k)）</strong><br>
          ・$\dfrac{d(t+it^2)}{dt} = 1 + 2it$。<br>
          ・<strong>重要：</strong>被積分関数は $\bar{z} = \overline{t+it^2} = t - it^2$（虚部の符号がマイナスになる！）。<br>
          ・展開して実部と虚部に分ける：
          $$(t - it^2)(1 + 2it) = t + 2it^2 - it^2 - 2i^2 t^3 = (t + 2t^3) + it^2 \qquad (\because i^2 = -1)$$
          ・$0$ から $1$ まで積分する：
          $$\int_0^1 (t + 2t^3 + it^2)\,dt = \left[\frac{1}{2}t^2 + \frac{1}{2}t^4 + i\frac{1}{3}t^3\right]_0^1 = \frac{1}{2} + \frac{1}{2} + \frac{1}{3}i = 1 + \frac{1}{3}i$$
        </div>
        <div class="sol-item">
          <strong>空欄の解答一覧：</strong><br>
          <span class="sol-ans">(a) $t$　(b) $t^2$　(c) $x^2$　(d) $0$　(e) $1$　(g) 放物　(h) $1+2it$　(i) $0$　(j) $1$　(k) $1+\dfrac{1}{3}i$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">問題6（各2点、計22点）：$\int_{|z|=2}\frac{z-3}{z^2-1}\,dz$ のコーシー積分公式</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">$C: |z|=2$（反時計回り）とするとき、$\displaystyle\int_C \frac{z-3}{z^2-1}\,dz$ を空欄 (a)〜(k) を埋めて求めなさい。</p>
      <div class="math-box" style="font-size:0.9rem;line-height:1.9;">
        被積分関数の分母を因数分解すると $f(z) = \dfrac{z-3}{z^2-1} = \dfrac{z-3}{\text{(a)}\,\text{(b)}}$。したがって、正則でない点は $z=\text{(c)}$ と $z=\text{(d)}$ であり、この2点と積分路 $C$ を図示すると図(e)となる。この2点は両方とも $C$ の $\text{(f)}$ 部にある。そこでこの2点をそれぞれ囲む閉曲線 $C_1, C_2$ を考えると、$\displaystyle\int_C f(z)\,dz = \int_{\text{(g)}} f(z)\,dz + \int_{\text{(h)}} f(z)\,dz$ と書ける。$C_1, C_2$ の内部で正則でない点に注意すると、$\displaystyle\int_C f(z)\,dz = \int_{\text{(g)}} \frac{\text{(i)}}{\text{(a)}}\,dz + \int_{\text{(h)}} \frac{\text{(j)}}{\text{(b)}}\,dz$ と書ける。コーシーの積分公式を用いて解くと $\displaystyle\int_C f(z)\,dz = \text{(k)}$ となる。
      </div>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>① 因数分解と特異点の図示（(a)〜(f)）</strong><br>
          ・分母：$z^2 - 1 = (z+1)(z-1)$。よって正則でない点（特異点）は $z = -1$ と $z = 1$。<br>
          ・$C: |z|=2$（原点中心、半径 $2$ の円）に対し $|-1|=1<2,\; |1|=1<2$ なので、2点は両方とも $C$ の<strong>内</strong>部にある。<br>
          ・<strong>図(e)</strong>：半径 $2$ の円 $C$（反時計回りの矢印、切片 $2, -2, 2i, -2i$）と、その内部の2点 $z=-1, z=1$（および各点を囲む小円 $C_1, C_2$）を描く。
          <div style="margin:10px 0;text-align:center;">
            <svg viewBox="0 0 240 210" width="240" height="210" style="max-width:100%;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
              <line x1="20" y1="105" x2="220" y2="105" stroke="currentColor" stroke-width="1.3"/>
              <line x1="120" y1="195" x2="120" y2="15" stroke="currentColor" stroke-width="1.3"/>
              <text x="212" y="120" font-size="12" fill="currentColor">x</text>
              <text x="106" y="25" font-size="12" fill="currentColor">y</text>
              <text x="124" y="118" font-size="11" fill="currentColor">0</text>
              <rect x="200" y="12" width="26" height="22" fill="none" stroke="currentColor" stroke-width="1"/>
              <text x="209" y="27" font-size="12" fill="currentColor">z</text>
              <!-- 外円 |z|=2 (r=72) -->
              <circle cx="120" cy="105" r="72" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
              <text x="176" y="54" font-size="12" fill="#1d4ed8" font-weight="bold">C (|z|=2)</text>
              <text x="195" y="101" font-size="11" fill="currentColor">2</text>
              <text x="32" y="101" font-size="11" fill="currentColor">-2</text>
              <text x="125" y="32" font-size="11" fill="currentColor">2i</text>
              <text x="125" y="188" font-size="11" fill="currentColor">-2i</text>
              <!-- 特異点 z=-1 (84,105), z=1 (156,105) と小円 C1, C2 -->
              <circle cx="84" cy="105" r="22" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 3"/>
              <circle cx="156" cy="105" r="22" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 3"/>
              <circle cx="84" cy="105" r="3.5" fill="#be123c"/>
              <circle cx="156" cy="105" r="3.5" fill="#be123c"/>
              <text x="72" y="96" font-size="11" fill="#be123c" font-weight="bold">-1</text>
              <text x="152" y="96" font-size="11" fill="#be123c" font-weight="bold">1</text>
              <text x="75" y="140" font-size="11" fill="#0f766e" font-weight="bold">C₁</text>
              <text x="149" y="140" font-size="11" fill="#0f766e" font-weight="bold">C₂</text>
            </svg>
          </div>
        </div>
        <div class="sol-item">
          <strong>② 小円 $C_1, C_2$ への分解とコーシー積分公式（(g)〜(k)）</strong><br>
          $z=-1$ を囲む小円を $C_1$、$z=1$ を囲む小円を $C_2$ とする（定理3.4より $\int_C = \int_{C_1} + \int_{C_2}$）。<br>
          ・$C_1$ の内部では $z=1$ は外部にあるので、$g_1(z)=\dfrac{z-3}{z-1}$ は $C_1$ の周上と内部で正則！<br>
          ・$C_2$ の内部では $z=-1$ は外部にあるので、$g_2(z)=\dfrac{z-3}{z+1}$ は $C_2$ の周上と内部で正則！<br>
          よって、それぞれの積分に<strong>コーシーの積分公式</strong> $\int \frac{g(z)}{z-a}\,dz = 2\pi i\,g(a)$ を適用する：
          $$\begin{aligned}
          \int_C \frac{z-3}{z^2-1}\,dz &= \int_{C_1} \frac{\frac{z-3}{z-1}}{z+1}\,dz + \int_{C_2} \frac{\frac{z-3}{z+1}}{z-1}\,dz \\
          &= 2\pi i\left.\left(\frac{z-3}{z-1}\right)\right|_{z=-1} + 2\pi i\left.\left(\frac{z-3}{z+1}\right)\right|_{z=1} \\
          &= 2\pi i\cdot\frac{-1-3}{-1-1} + 2\pi i\cdot\frac{1-3}{1+1} \\
          &= 2\pi i\cdot 2 + 2\pi i\cdot (-1) = 4\pi i - 2\pi i = 2\pi i
          \end{aligned}$$
        </div>
        <div class="sol-item">
          <strong>空欄の解答一覧：</strong><br>
          <span class="sol-ans">(a) $z+1$　(b) $z-1$　(c) $-1$　(d) $1$　(f) 内　(g) $C_1$　(h) $C_2$　(i) $\dfrac{z-3}{z-1}$　(j) $\dfrac{z-3}{z+1}$　(k) $2\pi i$</span>
          <div class="sol-tip">💡 (a) を $z-1$、(b) を $z+1$ と逆順にした場合は、(c)(d) と (i)(j) も対応させて入れ替えれば同じ答え $2\pi i$ になります！</div>
        </div>
      </div>
    </details>
  </div>
</section>
`;
