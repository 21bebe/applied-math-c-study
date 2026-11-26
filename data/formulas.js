window.CONTENT_OVERVIEW = String.raw`
<section id="sec-exam-info" class="section-block">
  <div class="section-header">
    <h2>試験概要・学習の8大ポイント</h2>
    <span class="page-tag">p.133〜169</span>
  </div>

  <div class="card card-warn" data-kind="info" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">試験条件と出題の狙い</h3>
      <span class="badge badge-exam">★必読</span>
    </div>
    <p><strong>試験時間：</strong>90分 ／ <strong>持込：</strong>電卓不可（通常定められた物品のみ） ／ <strong>範囲：</strong>教科書 p.133〜169</p>
    <p style="margin-bottom:6px;">公式の暗記だけでなく、<strong>① どのような条件で使えるのか ② どのような問題で使うのか ③ なぜその定理を使うのか</strong> を説明・判断できることが重視されます。</p>
    <div class="decision-grid">
      <div class="decision-step"><span class="step-num">POINT 1</span><h4>微分可能性の判定</h4><p>定義 $\lim_{\Delta z\to 0}\frac{\Delta w}{\Delta z}$ で実軸・虚軸から近づけ、極限が一致しないことを示す。</p></div>
      <div class="decision-step"><span class="step-num">POINT 2</span><h4>正則性の判定（CR方程式）</h4><p>$u_x=v_y,\; u_y=-v_x$ と偏導関数の連続性を確認。導関数は $f'=u_x+v_x i$。</p></div>
      <div class="decision-step"><span class="step-num">POINT 3</span><h4>調和関数の判定</h4><p>ラプラス方程式 $u_{xx}+u_{yy}=0$ を満たすか計算する。</p></div>
      <div class="decision-step"><span class="step-num">POINT 4</span><h4>調和関数から正則関数を構成</h4><p>実部 $u$ から CR方程式 $v_y=u_x, v_x=-u_y$ を積分して虚部 $v$ を求める。</p></div>
      <div class="decision-step"><span class="step-num">POINT 5</span><h4>複素積分の直接計算</h4><p>積分路を $z=z(t)$ とパラメータ表示し $\int_a^b f(z(t))z'(t)\,dt$ を計算。</p></div>
      <div class="decision-step"><span class="step-num">POINT 6</span><h4>コーシーの定理</h4><p>閉曲線 $C$ の内部と周上で正則なら $\oint_C f(z)\,dz=0$。経路変形にも使う。</p></div>
      <div class="decision-step"><span class="step-num">POINT 7</span><h4>コーシー積分公式</h4><p>特異点 $a$ が $C$ の内部に1次（$(z-a)^1$）であるとき $2\pi i f(a)$。</p></div>
      <div class="decision-step"><span class="step-num">POINT 8</span><h4>積分公式の拡張（高階）</h4><p>特異点 $a$ が $C$ の内部に $(z-a)^{n+1}$ であるとき $\frac{2\pi i}{n!}f^{(n)}(a)$。</p></div>
    </div>
  </div>
</section>

<section id="sec-decision" class="section-block">
  <div class="section-header">
    <h2>複素積分：どの定理を使うか判断フロー</h2>
    <span class="page-tag">超重要</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">積分問題を見たらこの順にチェック！</h3>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <div class="decision-grid">
      <div class="decision-step">
        <span class="step-num">STEP 1</span>
        <h4>閉曲線 $C$ か？</h4>
        <p><strong>閉曲線でない</strong>なら：<br>① $f(z)$ が正則（不定積分 $F(z)$ あり）⇒ $F(\text{終点})-F(\text{始点})$<br>② 正則でない（$\bar{z}, \text{Re}(z)$ 等）⇒ パラメータ表示 $z(t)$ で直接計算</p>
      </div>
      <div class="decision-step">
        <span class="step-num">STEP 2</span>
        <h4>特異点は $C$ の中か外か？</h4>
        <p>分母 $=0$ となる点 $a$ と $C$（例 $|z-c|=r$）との距離 $|a-c|$ を計算。<br><strong>すべての特異点が $C$ の外部</strong> ⇒ <strong>コーシーの定理より答えは $0$！</strong></p>
      </div>
      <div class="decision-step">
        <span class="step-num">STEP 3</span>
        <h4>内部の特異点が 1個か複数か？</h4>
        <p><strong>複数ある</strong>なら：<br>部分分数分解して「特異点が1個ずつ」の和に分ける（または小さい円 $\Gamma_1, \Gamma_2$ に分解：定理3.4）。</p>
      </div>
      <div class="decision-step">
        <span class="step-num">STEP 4</span>
        <h4>分母の次数で公式を使い分け</h4>
        <p>内部の特異点 $a$ が：<br>・$(z-a)^1$ ⇒ <strong>コーシー積分公式</strong>：$2\pi i f(a)$<br>・$(z-a)^{n+1}$ ⇒ <strong>拡張公式</strong>：$\dfrac{2\pi i}{n!}f^{(n)}(a)$<br>※外部の特異点因子は分子 $f(z)$ 側にまとめる！</p>
      </div>
    </div>
  </div>
</section>

<section id="sec-formula-sheet" class="section-block">
  <div class="section-header">
    <h2>全範囲 重要公式チートシート</h2>
    <span class="page-tag">p.133〜169</span>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">1. 微分・コーシー・リーマン（CR）方程式・調和関数</h3>
      <span class="badge badge-formula">第2章 §1〜§2</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <div class="table-wrap">
      <table class="math-table">
        <thead><tr><th>項目</th><th>公式・条件</th><th>ポイント・理由</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>微分係数の定義</strong></td>
            <td>$$f'(z)=\lim_{\Delta z\to 0}\frac{f(z+\Delta z)-f(z)}{\Delta z}$$</td>
            <td>$\Delta z\to 0$ の<strong>近づき方によらず</strong>一定の極限が存在するとき微分可能。実軸方向($\Delta y=0$)と虚軸方向($\Delta x=0$)で値が違えば微分不可。</td>
          </tr>
          <tr>
            <td><strong>正則関数</strong></td>
            <td>点 $z_0$ とその近傍で微分可能 ⇒ $z_0$ で正則</td>
            <td>1点だけでなく「ある近傍（領域）」で微分可能であることが重要。</td>
          </tr>
          <tr>
            <td><strong>CR方程式</strong></td>
            <td>$$u_x = v_y, \qquad u_y = -v_x$$</td>
            <td>$f(z)=u(x,y)+iv(x,y)$ が正則 ⇔ $u_x,u_y,v_x,v_y$ が連続かつ CR方程式を満たす。<br><strong>有効な理由：</strong>無限の方向からの極限を直接調べなくても、$x,y$ の偏微分だけで正則性を判定できるため。</td>
          </tr>
          <tr>
            <td><strong>正則関数の導関数</strong></td>
            <td>$$f'(z) = u_x + i v_x = v_y - i u_y$$</td>
            <td>CR方程式が成り立つときにそのまま導関数を計算できる。</td>
          </tr>
          <tr>
            <td><strong>調和関数</strong></td>
            <td>$$\frac{\partial^2 F}{\partial x^2}+\frac{\partial^2 F}{\partial y^2}=0 \quad (F_{xx}+F_{yy}=0)$$</td>
            <td><strong>定理2.2：</strong>$f=u+iv$ が正則なら、実部 $u$・虚部 $v$ はともに調和関数（CR方程式をもう1回偏微分して $v_{xy}=v_{yx}$ を使えば即証明できる）。</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">2. 基本的な正則関数（指数・三角・双曲線・対数・逆三角）</h3>
      <span class="badge badge-formula">第2章 §3</span>
    </div>
    <div class="table-wrap">
      <table class="math-table">
        <thead><tr><th>関数</th><th>定義・基本公式</th><th>周期・微分・注意点</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>指数関数</strong></td>
            <td>$$e^z = e^x(\cos y + i\sin y)$$$$|e^z|=e^x, \quad \arg e^z = y + 2n\pi$$</td>
            <td>全平面で正則、$e^z \neq 0$。$(e^z)'=e^z$。周期 $2\pi i$。$e^{z+w}=e^z e^w$。</td>
          </tr>
          <tr>
            <td><strong>三角関数</strong></td>
            <td>$$\cos z = \frac{e^{iz}+e^{-iz}}{2},\quad \sin z = \frac{e^{iz}-e^{-iz}}{2i}$$$$\sin^2 z+\cos^2 z=1,\quad e^{iz}=\cos z+i\sin z$$</td>
            <td>全平面で正則。周期 $2\pi$。$(\sin z)'=\cos z,\; (\cos z)'=-\sin z$。<br>実部・虚部展開：<br>$\sin(x+iy)=\sin x\cosh y + i\cos x\sinh y$<br>$\cos(x+iy)=\cos x\cosh y - i\sin x\sinh y$<br>※複素数では $|\sin z|\le 1$ は<strong>成り立たない</strong>！</td>
          </tr>
          <tr>
            <td><strong>双曲線関数</strong></td>
            <td>$$\cosh z = \frac{e^z+e^{-z}}{2},\quad \sinh z = \frac{e^z-e^{-z}}{2}$$$$\cosh^2 z-\sinh^2 z=1,\quad e^z=\cosh z+\sinh z$$</td>
            <td>全平面で正則。周期 $2\pi i$。$(\sinh z)'=\cosh z,\; (\cosh z)'=\sinh z$。<br>三角関数との関係：<br>$\sin(iz)=i\sinh z,\quad \cos(iz)=\cosh z$<br>$\sinh(iz)=i\sin z,\quad \cosh(iz)=\cos z$</td>
          </tr>
          <tr>
            <td><strong>対数関数</strong></td>
            <td>$$z=re^{i\theta}\;(z\neq 0) \text{ のとき}$$$$\log z = \text{Log}\, r + i(\theta + 2n\pi)\quad (n\in\mathbb{Z})$$$$\text{主値：}\text{Log}\, z = \text{Log}\, r + i\varphi \quad (-\pi < \varphi \le \pi)$$</td>
            <td><strong>多価性：</strong>偏角 $\theta$ が $2\pi$ の整数倍の不定性をもつため、1つの $z\neq 0$ に対し無限個の値をとる。<br>微分：$(\log z)' = \dfrac{1}{z}$。$e^{\log z}=z$ だが $\log e^z = z + 2n\pi i$。</td>
          </tr>
          <tr>
            <td><strong>逆三角関数</strong></td>
            <td>$$\sin^{-1} z = \frac{1}{i}\log\bigl\{iz + (1-z^2)^{1/2}\bigr\}$$$$\tan^{-1} z = \frac{i}{2}\log\frac{i+z}{i-z}$$</td>
            <td>$$(\sin^{-1} z)' = \frac{1}{(1-z^2)^{1/2}},\qquad (\tan^{-1} z)' = \frac{1}{1+z^2}$$</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">3. 複素積分・コーシーの定理・コーシーの積分公式と拡張</h3>
      <span class="badge badge-formula">第3章 §1〜§3</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <div class="table-wrap">
      <table class="math-table">
        <thead><tr><th>定理・公式</th><th>数式</th><th>適用条件・使い分け</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>複素積分の定義</strong></td>
            <td>$$\int_C f(z)\,dz = \int_a^b f(z(t))\frac{dz(t)}{dt}\,dt$$</td>
            <td>積分路 $C: z=z(t)\;(a\le t\le b)$ をパラメータ表示して実変数 $t$ の定積分に帰着。</td>
          </tr>
          <tr>
            <td><strong>基本積分（円周）</strong></td>
            <td>$C: |z-a|=r$（反時計回り）のとき$$\int_C \frac{dz}{z-a} = 2\pi i, \qquad \int_C \frac{dz}{(z-a)^n} = 0\;(n\neq 1)$$</td>
            <td>$z=a+re^{i\theta}\;(0\le\theta\le 2\pi)$ とおくと即導出できる最重要積分。</td>
          </tr>
          <tr>
            <td><strong>コーシーの定理</strong></td>
            <td>$$\int_C f(z)\,dz = 0$$</td>
            <td><strong>条件：</strong>$f(z)$ が単一閉曲線 $C$ の<strong>内部および周上</strong>で正則（単連結領域 $D$ 内で正則）。<br>※特異点が $C$ の外部にあれば適用OK！</td>
          </tr>
          <tr>
            <td><strong>積分路の変形（定理3.4）</strong></td>
            <td>$$\int_{C_1} f(z)\,dz = \int_{C_2} f(z)\,dz$$</td>
            <td>$C_1$ と $C_2$ の間の領域（穴を含まない部分）で $f(z)$ が正則なら、閉曲線を自由に変形・分割できる。</td>
          </tr>
          <tr>
            <td><strong>コーシーの積分公式（表示）</strong></td>
            <td>$$f(a) = \frac{1}{2\pi i}\int_C \frac{f(z)}{z-a}\,dz \iff \int_C \frac{f(z)}{z-a}\,dz = 2\pi i f(a)$$</td>
            <td><strong>条件：</strong>$f(z)$ が $C$ の内部と周上で正則、点 $a$ が $C$ の<strong>内部</strong>にある（$C$ は正の向き＝反時計回り）。分母が <strong>1次 $(z-a)$</strong> のとき。</td>
          </tr>
          <tr>
            <td><strong>コーシー積分公式の拡張（高階導関数）</strong></td>
            <td>$$f^{(n)}(a) = \frac{n!}{2\pi i}\int_C \frac{f(z)}{(z-a)^{n+1}}\,dz \iff \int_C \frac{f(z)}{(z-a)^{n+1}}\,dz = \frac{2\pi i}{n!}f^{(n)}(a)$$</td>
            <td><strong>条件：</strong>上と同じ。分母が <strong>2次以上 $(z-a)^{n+1}$</strong> のとき。$n=1$ で $2\pi i f'(a)$、$n=2$ で $\pi i f''(a)$。</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section id="sec-checklist" class="section-block">
  <div class="section-header">
    <h2>到達目標セルフチェックリスト</h2>
    <span class="page-tag">自動保存</span>
  </div>

  <div class="card" data-kind="info">
    <p style="margin-top:0;font-size:0.88rem;color:var(--text-muted);">チェックした状態はこのブラウザに保存されます。試験前にすべてチェックできる状態を目指しましょう。</p>

    <div class="checklist-group">
      <h4>複素関数の微分と正則性</h4>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g1"><span>複素関数の微分係数の定義を説明できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g2"><span>微分係数の定義を用いて微分可能性を判定できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g3"><span>正則関数の意味を説明できる。</span></label>
    </div>

    <div class="checklist-group">
      <h4>コーシー・リーマン方程式 &amp; 調和関数</h4>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g4"><span>コーシー・リーマン方程式を用いて正則性を判定できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g5"><span>コーシー・リーマン方程式が正則性判定に有効な理由を説明できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g6"><span>調和関数を判定できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g7"><span>正則関数と調和関数の関係を説明でき、調和関数を実部にもつ正則関数を構成できる。</span></label>
    </div>

    <div class="checklist-group">
      <h4>基本的な正則関数</h4>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g8"><span>指数関数・三角関数・双曲線関数・対数関数の基本的な性質を理解している。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g9"><span>複素対数関数の多価性を説明できる。</span></label>
    </div>

    <div class="checklist-group">
      <h4>複素積分・コーシーの定理・積分公式</h4>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g10"><span>複素積分の定義を説明でき、積分路をパラメータ表示して計算できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g11"><span>コーシーの定理の適用条件を説明でき、積分を計算できる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g12"><span>コーシー積分公式を適用できる問題を判断し、関数値を求められる。</span></label>
      <label class="check-item"><input type="checkbox" class="goal-checkbox" data-goal-id="g13"><span>コーシー積分公式の拡張（高階導関数公式）を適用でき、通常の積分公式と使い分けられる。</span></label>
    </div>
  </div>
</section>
`;
