window.CONTENT_ASSIGNMENTS = String.raw`
<section id="asgn-overview" class="section-block">
  <div class="section-header">
    <h2>授業課題（第1回〜第7回）総まとめ</h2>
    <span class="page-tag">全7回・重要問題厳選</span>
  </div>

  <div class="card card-warn" data-kind="info" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">課題一覧（試験対策の優先復習リスト）</h3>
      <span class="badge badge-exam">★最優先</span>
    </div>
    <p style="margin-bottom:8px;">授業で出題された全7回の課題を回ごとに整理しました。<strong>課題に出た問題＝試験でそのまま、または類題として出題されやすい最重要問題</strong>です。</p>
    <div class="table-wrap">
      <table class="math-table">
        <thead><tr><th>回</th><th>単元テーマ</th><th>出題された教科書問題</th></tr></thead>
        <tbody>
          <tr><td><strong>第1回</strong></td><td>複素関数の微分・微分可能性</td><td>p.134 問1(1)〜(3) ／ p.135 問2(1)(2) ／ p.135 問題1(2)(4)</td></tr>
          <tr><td><strong>第2回</strong></td><td>コーシー・リーマンの方程式</td><td>p.139 問題1(1)〜(3) ／ p.139 問題2(1)〜(3)</td></tr>
          <tr><td><strong>第3回</strong></td><td>調和関数と正則関数の構成・指数関数</td><td>p.152 演習10(1)(2) ／ p.150 問題1(1)(2)(4) ／ p.150 問題2(1)(2)</td></tr>
          <tr><td><strong>第4回</strong></td><td>三角・双曲線・対数・逆三角関数</td><td>p.145 問2(1)(2) ／ p.146 問4(1)(2) ／ p.149 問6(1)〜(3) ／ p.150 問題1(3)(5)(6) ／ 問題2(3)〜(6) ／ p.151 問題3(1)(2) ／ 演習9(1)〜(3)</td></tr>
          <tr><td><strong>第5回</strong></td><td>複素積分・コーシーの定理・不定積分</td><td>p.154 問1(1)(2) ／ p.161 問1(1)(2) ／ p.168 演習1(1)(2) ／ p.168 演習2(1)〜(3)</td></tr>
          <tr><td><strong>第6回</strong></td><td>コーシーの定理・コーシー積分公式</td><td>p.163 問題1(1)〜(4) ／ p.167 問題1(1)〜(3) ／ p.168 演習5(1)(2) ／ 演習6(2) ／ 演習8 ／ p.169 演習9・10</td></tr>
          <tr><td><strong>第7回</strong></td><td>コーシー積分公式の拡張（高階導関数）</td><td>p.167 問題1(4)(5) ／ p.168 演習6(1) ／ 演習7 ／ <strong>p.189 演習4(3)(4)</strong></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section id="asgn-1" class="section-block">
  <div class="section-header">
    <h2>課題 第1回：複素関数の微分・微分可能性</h2>
    <span class="page-tag">p.134〜135</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第1回 全問（問1・問2・問題1）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>p.134 問1</strong> (1) $w=2z^3+z^2-4$　(2) $w=\dfrac{z}{z-i}$　(3) $w=(z^2+iz)(z^3-2i)$</li>
        <li><strong>p.135 問2</strong> 微分可能でないことを示せ：(1) $w=\bar{z}$　(2) $w=\text{Re}(z)$</li>
        <li><strong>p.135 問題1</strong> 導関数と微分係数：(2) $w=z^5-3z^4\;(z=-i)$　(4) $w=\dfrac{z^2+3}{z-i}\;(z=1+i)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>p.134 問1</strong><br>
          (1) $w' = 2\cdot 3z^2 + 2z = $ <span class="sol-ans">$6z^2+2z$</span><br>
          (2) 商の微分：$w' = \dfrac{1\cdot(z-i)-z\cdot 1}{(z-i)^2} = $ <span class="sol-ans">$-\dfrac{i}{(z-i)^2}$</span><br>
          (3) 積の微分：$w' = (2z+i)(z^3-2i) + (z^2+iz)(3z^2) = (2z^4-4iz+iz^3+2)+(3z^4+3iz^3) = $ <span class="sol-ans">$5z^4+4iz^3-4iz+2$</span>
        </div>
        <div class="sol-item">
          <strong>p.135 問2</strong>（$z=x+iy,\; \Delta z=\Delta x+i\Delta y$ とおく）<br>
          (1) $w=\bar{z}=x-iy \Rightarrow \Delta w = \Delta x - i\Delta y \Rightarrow \dfrac{\Delta w}{\Delta z} = \dfrac{\Delta x - i\Delta y}{\Delta x + i\Delta y}$。<br>
          ・実軸方向（$\Delta y=0,\;\Delta x\to 0$）：$\lim_{\Delta x\to 0}\dfrac{\Delta x}{\Delta x}=1$<br>
          ・虚軸方向（$\Delta x=0,\;\Delta y\to 0$）：$\lim_{\Delta y\to 0}\dfrac{-i\Delta y}{i\Delta y}=-1$<br>
          経路により極限が異なる（$1\neq -1$）ので微分可能でない。<br>
          (2) $w=\text{Re}(z)=x \Rightarrow \Delta w = \Delta x \Rightarrow \dfrac{\Delta w}{\Delta z} = \dfrac{\Delta x}{\Delta x + i\Delta y}$。<br>
          ・実軸方向（$\Delta y=0,\;\Delta x\to 0$）：$\lim_{\Delta x\to 0}\dfrac{\Delta x}{\Delta x}=1$<br>
          ・虚軸方向（$\Delta x=0,\;\Delta y\to 0$）：$\lim_{\Delta y\to 0}\dfrac{0}{i\Delta y}=0$<br>
          経路により極限が異なる（$1\neq 0$）ので微分可能でない。
        </div>
        <div class="sol-item">
          <strong>p.135 問題1</strong><br>
          (2) $w' = 5z^4 - 12z^3$。$z=-i$ を代入すると $(-i)^4=1,\; (-i)^3=i$ より $w'(-i) = 5(1)-12(i) = 5-12i$。<br>
          <span class="sol-ans">$w'=5z^4-12z^3,\quad w'(-i)=5-12i$</span><br>
          (4) $w' = \dfrac{2z(z-i)-(z^2+3)\cdot 1}{(z-i)^2} = \dfrac{z^2-2iz-3}{(z-i)^2}$。<br>
          $z=1+i$ を代入：$z-i=1,\; (1+i)^2=2i,\; -2i(1+i)=-2i+2$ より $w'(1+i)=\dfrac{2i+(-2i+2)-3}{1^2}=-1$。<br>
          <span class="sol-ans">$w'=\dfrac{z^2-2iz-3}{(z-i)^2},\quad w'(1+i)=-1$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="asgn-2" class="section-block">
  <div class="section-header">
    <h2>課題 第2回：コーシー・リーマンの方程式</h2>
    <span class="page-tag">p.139</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第2回 全問（p.139 問題1・問題2）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>問題1：</strong>正則関数であることを示し、導関数を求めよ。</p>
      <ul class="problem-sublist">
        <li>(1) $w = x^2-y^2+y+(2xy-x)i$</li>
        <li>(2) $w = x^3-3xy^2+(3x^2y-y^3)i$</li>
        <li>(3) $w = x^2-y^2+2xy+(y^2-x^2+2xy)i$</li>
      </ul>
      <p class="problem-statement"><strong>問題2：</strong>正則関数になるように係数 $a,b,c,d$ を定めよ。</p>
      <ul class="problem-sublist">
        <li>(1) $w = 5x+ay+(by-3x)i$</li>
        <li>(2) $w = ax^3+bxy^2+(3x^2y+cy^3)i$</li>
        <li>(3) $w = x^2+axy+by^2+(cx^2+dxy+y^2)i$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>問題1</strong>（CR方程式：$u_x=v_y,\; u_y=-v_x$、導関数：$w'=u_x+iv_x$）<br>
          (1) $u_x=2x=v_y,\; u_y=-2y+1=-v_x$ より正則。<span class="sol-ans">$w' = 2x+(2y-1)i = 2z-i$</span><br>
          (2) $u_x=3x^2-3y^2=v_y,\; u_y=-6xy=-v_x$ より正則。<span class="sol-ans">$w' = 3(x^2-y^2)+6xy\,i = 3z^2$</span><br>
          (3) $u_x=2x+2y=v_y,\; u_y=2x-2y=-(-2x+2y)=-v_x$ より正則。<br>
          $w' = u_x+iv_x = (2x+2y) + i(-2x+2y) =$ <span class="sol-ans">$2(x+y) - 2(x-y)i = 2(1-i)z$</span>
        </div>
        <div class="sol-item">
          <strong>問題2</strong>（恒等式として係数を比較）<br>
          (1) $u_x=5,\; v_y=b \Rightarrow b=5$。$u_y=a,\; -v_x=3 \Rightarrow a=3$。<span class="sol-ans">$a=3,\; b=5$</span><br>
          (2) $u_x=3ax^2+by^2,\; v_y=3x^2+3cy^2 \Rightarrow a=1,\; b=3c$。$u_y=2bxy,\; -v_x=-6xy \Rightarrow b=-3 \Rightarrow c=-1$。<span class="sol-ans">$a=1,\; b=-3,\; c=-1$</span><br>
          (3) $u_x=2x+ay,\; v_y=dx+2y \Rightarrow a=2,\; d=2$。$u_y=ax+2by,\; -v_x=-2cx-dy \Rightarrow a=-2c,\; 2b=-d \Rightarrow c=-1,\; b=-1$。<span class="sol-ans">$a=2,\; b=-1,\; c=-1,\; d=2$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="asgn-3" class="section-block">
  <div class="section-header">
    <h2>課題 第3回：調和関数からの正則関数構成・指数関数</h2>
    <span class="page-tag">p.150, 152</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第3回 全問（p.152 演習10・p.150 問題1・問題2）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>p.152 演習10</strong> 調和関数を確認し、実部にもつ正則関数 $f(z)$：<br>(1) $u=x^3-3xy^2$　(2) $u=2xy-y$</li>
        <li><strong>p.150 問題1</strong> $u+vi$ 表示：(1) $e^{2+\frac{\pi}{4}i}$　(2) $e^{i(\frac{\pi}{3}+3i)}$　(4) $e^{z+4i}$</li>
        <li><strong>p.150 問題2</strong> 微分：(1) $e^{4z}$　(2) $e^{iz}-e^{-i2z}$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>p.152 演習10 (1) $u = x^3-3xy^2$</strong><br>
          ① $u_x=3x^2-3y^2 \Rightarrow u_{xx}=6x$。$u_y=-6xy \Rightarrow u_{yy}=-6x$。よって $u_{xx}+u_{yy}=0$（調和関数）。<br>
          ② $v_y=u_x=3x^2-3y^2$ を $y$ で積分：$v = 3x^2y - y^3 + \varphi(x)$。<br>
          ③ $v_x = 6xy + \varphi'(x) = -u_y = 6xy \Rightarrow \varphi'(x)=0 \Rightarrow \varphi(x)=c$（任意実定数）。<br>
          ④ $f(z) = (x^3-3xy^2) + i(3x^2y-y^3+c) = (x+iy)^3 + ic =$ <span class="sol-ans">$z^3 + ci$</span>
        </div>
        <div class="sol-item">
          <strong>p.152 演習10 (2) $u = 2xy-y$</strong><br>
          ① $u_x=2y \Rightarrow u_{xx}=0$。$u_y=2x-1 \Rightarrow u_{yy}=0$。よって $u_{xx}+u_{yy}=0$（調和関数）。<br>
          ② $v_y=u_x=2y$ を $y$ で積分：$v = y^2 + \varphi(x)$。<br>
          ③ $v_x = \varphi'(x) = -u_y = -2x+1 \Rightarrow \varphi(x) = -x^2+x+c$。<br>
          ④ $f(z) = (2xy-y) + i(y^2-x^2+x+c) = -i(x^2-y^2+2xyi) + i(x+yi) + ci =$ <span class="sol-ans">$-iz^2 + iz + ci$</span>
        </div>
        <div class="sol-item">
          <strong>p.150 問題1</strong><br>
          (1) $e^2(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}) =$ <span class="sol-ans">$\dfrac{e^2}{\sqrt{2}}+\dfrac{e^2}{\sqrt{2}}i$</span><br>
          (2) $e^{-3+\frac{\pi}{3}i} = e^{-3}(\frac{1}{2}+\frac{\sqrt{3}}{2}i) =$ <span class="sol-ans">$\dfrac{1}{2e^3}+\dfrac{\sqrt{3}}{2e^3}i$</span><br>
          (4) $e^{x+(y+4)i} =$ <span class="sol-ans">$e^x\cos(y+4)+ie^x\sin(y+4)$</span>
        </div>
        <div class="sol-item">
          <strong>p.150 問題2</strong><br>
          (1) <span class="sol-ans">$4e^{4z}$</span>　(2) <span class="sol-ans">$ie^{iz}+2ie^{-i2z}$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="asgn-4" class="section-block">
  <div class="section-header">
    <h2>課題 第4回：三角・双曲線・対数・逆三角関数</h2>
    <span class="page-tag">p.145〜151</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第4回 全問（問2・問4・問6・問題1〜3・演習9）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>p.145 問2</strong> $\sin(z+\pi)=-\sin z,\; \sin(-z)=-\sin z$ 等</li>
        <li><strong>p.146 問4</strong> $\sinh(z+\pi i)=-\sinh z,\; \sinh(-z)=-\sinh z$ 等</li>
        <li><strong>p.149 問6</strong> (1) $\log(1+i)$　(2) $\log 3$　(3) $\log i$</li>
        <li><strong>p.150 問題1</strong> (3) $\sin(\frac{\pi}{6}+3i)$　(5) $\sin(z+1)$　(6) $\cos(iz+\pi)$</li>
        <li><strong>p.150 問題2</strong> 微分：(3) $\sin(z-2i)$　(4) $\cos^2 iz$　(5) $\log(2z+i)$　(6) $\log(z^2+2)$</li>
        <li><strong>p.151 問題3</strong> (1) $\log e^{3+7i}$　(2) $\sin^{-1} 1$</li>
        <li><strong>p.151 演習9</strong> (1) $\sin z=\sqrt{2}$　(2) $\sin z=-i$　(3) $\cos z=2$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>p.145 問2・p.146 問4</strong><br>
          定義式に $e^{\pm i\pi}=-1$ を代入して変形すれば直ちに証明できる（第2章 §3 問2・問4 参照）。
        </div>
        <div class="sol-item">
          <strong>p.149 問6</strong>（$n$ は整数）<br>
          (1) $1+i=\sqrt{2}e^{i\frac{\pi}{4}} \Rightarrow$ <span class="sol-ans">$\dfrac{1}{2}\text{Log}\,2 + i\left(\dfrac{\pi}{4}+2n\pi\right)$</span><br>
          (2) $3=3e^{i\cdot 0} \Rightarrow$ <span class="sol-ans">$\text{Log}\,3 + 2n\pi i$</span><br>
          (3) $i=1\cdot e^{i\frac{\pi}{2}} \Rightarrow$ <span class="sol-ans">$i\left(\dfrac{\pi}{2}+2n\pi\right)$</span>
        </div>
        <div class="sol-item">
          <strong>p.150 問題1</strong>（$\cos iy=\cosh y,\; \sin iy=i\sinh y$ を活用）<br>
          (3) $\sin\frac{\pi}{6}\cos 3i + \cos\frac{\pi}{6}\sin 3i =$ <span class="sol-ans">$\dfrac{\cosh 3}{2} + i\dfrac{\sqrt{3}\sinh 3}{2}$</span><br>
          (5) $\sin(x+1)\cos iy + \cos(x+1)\sin iy =$ <span class="sol-ans">$\sin(x+1)\cosh y + i\cos(x+1)\sinh y$</span><br>
          (6) $\cos(iz+\pi) = -\cos(iz) = -\cosh z =$ <span class="sol-ans">$-\cos y\cosh x - i\sin y\sinh x$</span>
        </div>
        <div class="sol-item">
          <strong>p.150 問題2</strong><br>
          (3) $\cos(z-2i)$　(4) $-2i\sin iz\cos iz = -i\sin 2iz\;(=\sinh 2z)$　(5) $\dfrac{2}{2z+i}$　(6) $\dfrac{2z}{z^2+2}$
        </div>
        <div class="sol-item">
          <strong>p.151 問題3</strong>（$n$ は整数）<br>
          (1) $\log e^{3+7i} =$ <span class="sol-ans">$3+(7+2n\pi)i$</span><br>
          (2) $\sin^{-1} 1 = -i\log i = -i\cdot i(\frac{\pi}{2}+2n\pi) =$ <span class="sol-ans">$\dfrac{\pi}{2}+2n\pi$</span>
        </div>
        <div class="sol-item">
          <strong>p.151 演習9</strong>（逆三角公式 $\sin^{-1}w=-i\log\{iw+(1-w^2)^{1/2}\}$ または $t=e^{iz}$ の2次方程式で解く）<br>
          (1) $z = -i\log\{i(\sqrt{2}\pm 1)\} =$ <span class="sol-ans">$\dfrac{\pi}{2}+2n\pi - i\,\text{Log}(\sqrt{2}\pm 1)$</span>（$=\frac{\pi}{2}+2n\pi \pm i\,\text{Log}(\sqrt{2}+1)$）<br>
          (2) $z = -i\log(1\pm\sqrt{2})$。$1+\sqrt{2}>0$（偏角 $2n\pi$）と $1-\sqrt{2}<0$（偏角 $(2n+1)\pi$）より：<br>
          <span class="sol-ans">$z = 2n\pi - i\,\text{Log}(\sqrt{2}+1),\quad (2n+1)\pi - i\,\text{Log}(\sqrt{2}-1)$</span><br>
          (3) $t=e^{iz}$ で $t^2-4t+1=0 \Rightarrow t=2\pm\sqrt{3}>0 \Rightarrow$ <span class="sol-ans">$z = 2n\pi - i\,\text{Log}(2\pm\sqrt{3})$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="asgn-5" class="section-block">
  <div class="section-header">
    <h2>課題 第5回：複素積分・コーシーの定理・不定積分</h2>
    <span class="page-tag">p.154, 161, 168</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第5回 全問（p.154 問1・p.161 問1・p.168 演習1・2）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>p.154 問1</strong> (1) $\int_C z\,dz\;(z=t+t^2i)$　(2) $\int_C (1+z)^2\,dz\;(z=ti)$（$0\le t\le 1$）</li>
        <li><strong>p.161 問1</strong> 任意の単一閉曲線 $C$：(1) $\int_C e^{iz}\,dz=0$　(2) $\int_C \sin z\,dz=0$</li>
        <li><strong>p.168 演習1</strong> (1) $\int_C (z+1)\,dz\;(z=t+t^2i)$　(2) $\int_C (z+\bar{z})\,dz\;(z=t^2+ti)$</li>
        <li><strong>p.168 演習2</strong> $0\to 2+\frac{i}{2}$：(1) $\int_C(6z+1)\,dz$　(2) $\int_C e^{\pi z}\,dz$　(3) $\int_C \cos\pi z\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>p.154 問1</strong><br>
          (1) $z'=1+2ti$。$\int_0^1 (t+t^2i)(1+2ti)\,dt = \int_0^1\{(t-2t^3)+3t^2i\}\,dt = \left[\frac{t^2}{2}-\frac{t^4}{2}+it^3\right]_0^1 =$ <span class="sol-ans">$i$</span><br>
          (2) $z'=i$。$i\int_0^1 (1-t^2+2ti)\,dt = i(1-\frac{1}{3}+i) =$ <span class="sol-ans">$-1+\dfrac{2}{3}i$</span>
        </div>
        <div class="sol-item">
          <strong>p.161 問1</strong><br>
          $e^{iz}$ も $\sin z$ も複素平面全体で正則 ⇒ 任意の単一閉曲線 $C$ の内部と周上で正則 ⇒ <strong>コーシーの定理</strong>より $0$。
        </div>
        <div class="sol-item">
          <strong>p.168 演習1</strong><br>
          (1) $z'=1+2ti$。$\int_0^1 \{(t+1-2t^3)+(3t^2+2t)i\}\,dt = \left[\frac{t^2}{2}+t-\frac{t^4}{2}+i(t^3+t^2)\right]_0^1 =$ <span class="sol-ans">$1+2i$</span><br>
          (2) $z+\bar{z}=2t^2,\; z'=2t+i$。$\int_0^1 (4t^3+2t^2i)\,dt = \left[t^4+\frac{2}{3}t^3i\right]_0^1 =$ <span class="sol-ans">$1+\dfrac{2}{3}i$</span>
        </div>
        <div class="sol-item">
          <strong>p.168 演習2</strong>（$\alpha=2+\frac{i}{2}$。いずれも全域で正則な不定積分 $F(z)$ をもつので $F(\alpha)-F(0)$）<br>
          (1) $F(z)=3z^2+z$。$\alpha^2=\frac{15}{4}+2i$ より $3\alpha^2+\alpha =$ <span class="sol-ans">$\dfrac{53}{4}+\dfrac{13}{2}i$</span><br>
          (2) $F(z)=\frac{1}{\pi}e^{\pi z}$。$e^{\pi\alpha}=e^{2\pi}e^{i\pi/2}=ie^{2\pi}$ より $\frac{1}{\pi}(ie^{2\pi}-1) =$ <span class="sol-ans">$-\dfrac{1}{\pi}+\dfrac{e^{2\pi}}{\pi}i$</span><br>
          (3) $F(z)=\frac{1}{\pi}\sin\pi z$。$\sin(2\pi+\frac{\pi}{2}i)=\sin(\frac{\pi}{2}i)=i\sinh\frac{\pi}{2}$ より <span class="sol-ans">$\dfrac{i}{\pi}\sinh\dfrac{\pi}{2}$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="asgn-6" class="section-block">
  <div class="section-header">
    <h2>課題 第6回：コーシーの定理・コーシー積分公式</h2>
    <span class="page-tag">p.163, 167〜169</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第6回 全問（p.163 問題1・p.167 問題1(1)〜(3)・演習5, 6(2), 8, 9, 10）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>p.163 問題1</strong> (1) $\int_{|z|=2}\frac{z}{z^2-1}dz$　(2) $\int_{|z|=3}\frac{z}{(z-2i)(z+i)}dz$　(3) $\int_{|z|=1}\frac{dz}{z^2-2z}$　(4) $\int_{|z-i|=1}\frac{dz}{(z-i)(z+1)}$</li>
        <li><strong>p.167 問題1（$C:|z-1|=3$）</strong> (1) $\int_C\frac{z^2}{z+i}dz$　(2) $\int_C\frac{\cos\pi z}{z+1}dz$　(3) $\int_C\frac{z}{(z-1)(z-3i)}dz$</li>
        <li><strong>p.168 演習5・6(2)</strong> 5(1) $\int_{|z|=3}\frac{z}{z^2+3iz-2}dz$　5(2) $\int_{|z-i|=3}\frac{z^2}{z^2+z-2}dz$　6(2) $\int_{|z-i|=3}\frac{e^{\pi z}}{z^2-3iz}dz$</li>
        <li><strong>p.168〜169 演習8・9・10</strong> 8: $\int_{|\zeta|=2}\frac{d\zeta}{\zeta(\zeta-z)}$　9: $\int_{|z-a|=1}\frac{zf(z)-af(a)}{z-a}dz$　10: 平均値定理の証明</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>p.163 問題1</strong>（特異点の内外判定＋小円分解・積分公式）<br>
          (1) $z=\pm 1$（両方内部）。$2\pi i\cdot\frac{1}{1+1} + 2\pi i\cdot\frac{-1}{-1-1} = \pi i+\pi i =$ <span class="sol-ans">$2\pi i$</span><br>
          (2) $z=2i,-i$（両方内部）。$2\pi i\cdot\frac{2i}{2i+i} + 2\pi i\cdot\frac{-i}{-i-2i} = 2\pi i(\frac{2}{3}+\frac{1}{3}) =$ <span class="sol-ans">$2\pi i$</span><br>
          (3) $z=0$（内部）, $z=2$（<strong>外部</strong>）。$2\pi i\cdot\frac{1}{0-2} =$ <span class="sol-ans">$-\pi i$</span><br>
          (4) $z=i$（内部）, $z=-1$（$|-1-i|=\sqrt{2}>1$ で<strong>外部</strong>）。$2\pi i\cdot\frac{1}{i+1} = \frac{2\pi i(1-i)}{2} =$ <span class="sol-ans">$(1+i)\pi$</span>
        </div>
        <div class="sol-item">
          <strong>p.167 問題1 (1)〜(3)（$C:|z-1|=3$：中心 $1$、半径 $3$）</strong><br>
          (1) $a=-i$（距離 $\sqrt{2}<3$：内部）。$2\pi i(-i)^2 =$ <span class="sol-ans">$-2\pi i$</span><br>
          (2) $a=-1$（距離 $2<3$：内部）。$2\pi i\cos(-\pi) =$ <span class="sol-ans">$-2\pi i$</span><br>
          (3) $z=1$（内部）, $z=3i$（距離 $\sqrt{10}>3$：<strong>外部</strong>）。$f(z)=\frac{z}{z-3i} \Rightarrow 2\pi i\cdot\frac{1}{1-3i} =$ <span class="sol-ans">$\dfrac{-3+i}{5}\pi$</span>
        </div>
        <div class="sol-item">
          <strong>p.168 演習5 &amp; 6(2)</strong>（複数極を小円 $C_1, C_2$ に分けてそれぞれ積分公式）<br>
          5.(1) 分母 $(z+i)(z+2i)$（$-i, -2i$ 両方内部）。$2\pi i\cdot\frac{-i}{-i+2i} + 2\pi i\cdot\frac{-2i}{-2i+i} = -2\pi i + 4\pi i =$ <span class="sol-ans">$2\pi i$</span><br>
          5.(2) 分母 $(z-1)(z+2)$（中心 $i$ からの距離 $\sqrt{2}, \sqrt{5}<3$ で両方内部）。$2\pi i\cdot\frac{1^2}{1+2} + 2\pi i\cdot\frac{(-2)^2}{-2-1} = 2\pi i(\frac{1}{3}-\frac{4}{3}) =$ <span class="sol-ans">$-2\pi i$</span><br>
          6.(2) 分母 $z(z-3i)$（中心 $i$ からの距離 $1, 2<3$ で両方内部）。$2\pi i\cdot\frac{e^0}{-3i} + 2\pi i\cdot\frac{e^{3\pi i}}{3i} = -\frac{2}{3}\pi - \frac{2}{3}\pi =$ <span class="sol-ans">$-\dfrac{4}{3}\pi$</span>（$\because e^{3\pi i}=-1$）
        </div>
        <div class="sol-item">
          <strong>p.168〜169 演習8・9・10</strong><br>
          ・<strong>演習8：</strong>$|z|<2$ のとき $\zeta=0, z$ 両方内部 $\Rightarrow 2\pi i\frac{1}{0-z}+2\pi i\frac{1}{z} =$ <span class="sol-ans">$0$</span>（$z=0$ も $0$）。$|z|>2$ のとき $\zeta=0$ のみ内部 $\Rightarrow 2\pi i\frac{1}{0-z} =$ <span class="sol-ans">$-\dfrac{2\pi i}{z}$</span><br>
          ・<strong>演習9：</strong>$g(z)=zf(z)-af(a)$ は $|z-a|<2$ で正則。積分公式より $2\pi i(af(a)-af(a)) =$ <span class="sol-ans">$0$</span><br>
          ・<strong>演習10：</strong>$f(a)=\frac{1}{2\pi i}\int_{|z-a|=R}\frac{f(z)}{z-a}dz$ に $z=a+Re^{i\theta},\; dz=iRe^{i\theta}d\theta$ を代入すると $f(a)=\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}f(a+Re^{i\theta})\,d\theta$。
        </div>
      </div>
    </details>
  </div>
</section>

<section id="asgn-7" class="section-block">
  <div class="section-header">
    <h2>課題 第7回：コーシー積分公式の拡張（高階導関数公式）</h2>
    <span class="page-tag">p.167, 168, 189</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">第7回 全問（p.167 問題1(4)(5)・p.168 演習6(1), 7・p.189 演習4(3)(4)）</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>p.167 問題1（$C:|z-1|=3$）</strong><br>(4) $\displaystyle\int_C \frac{e^{iz}}{(z-\pi)^2}\,dz$　(5) $\displaystyle\int_C \frac{z^2+4}{z^3}\,dz$</li>
        <li><strong>p.168 演習6(1)（$C:|z-i|=3$）</strong><br>$\displaystyle\int_C \frac{1}{e^z(z-\pi i)^2}\,dz$</li>
        <li><strong>p.168 演習7</strong><br>$\displaystyle\int_C \frac{f(z)}{(z-a)^2}\,dz = \int_C \frac{f'(z)}{z-a}\,dz$ を証明せよ</li>
        <li><strong>p.189 演習4（$C:|z|=3$）</strong><br>(3) $\displaystyle\int_C \frac{z}{(z+1)^2(z-2)}\,dz$　(4) $\displaystyle\int_C \frac{z+2}{z^2(z-4)}\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る（図解・途中式つき）</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>p.167 問題1 (4)（$C:|z-1|=3$）</strong><br>
          特異点は $z=\pi$。中心 $1$ からの距離は $|\pi - 1| = \pi - 1 \approx 2.14 < 3$ より円 $C$ の<strong>内部</strong>。<br>
          分母が2乗なので<strong>拡張公式（$n=1$）</strong>を使う。$f(z)=e^{iz}$ は $C$ の内部・周上で正則、$f'(z)=ie^{iz}$ より、
          $$\int_C \frac{e^{iz}}{(z-\pi)^2}\,dz = 2\pi i\, f'(\pi) = 2\pi i\cdot ie^{i\pi} = -2\pi\cdot(-1) = 2\pi$$
          <span class="sol-ans">$2\pi$</span>
        </div>
        <div class="sol-item">
          <strong>p.167 問題1 (5)（$C:|z-1|=3$）</strong><br>
          特異点は $z=0$。$|0-1|=1<3$ より円 $C$ の<strong>内部</strong>。<br>
          分母が3乗 $z^3=(z-0)^{2+1}$ なので<strong>拡張公式（$n=2$）</strong>を使う。$f(z)=z^2+4 \Rightarrow f'(z)=2z \Rightarrow f''(z)=2$ より、
          $$\int_C \frac{z^2+4}{z^3}\,dz = \frac{2\pi i}{2!}f''(0) = \pi i \cdot 2 = 2\pi i$$
          <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>p.168 演習6 (1)（$C:|z-i|=3$）</strong><br>
          $e^z \neq 0$ より特異点は $z=\pi i$ のみ。中心 $i$ からの距離は $|\pi i - i| = \pi - 1 \approx 2.14 < 3$ より円 $C$ の<strong>内部</strong>。<br>
          $f(z)=e^{-z}$ とおくと $C$ の内部・周上で正則、$f'(z)=-e^{-z}$。拡張公式（$n=1$）より、
          $$\int_C \frac{1}{e^z(z-\pi i)^2}\,dz = \int_C \frac{e^{-z}}{(z-\pi i)^2}\,dz = 2\pi i\, f'(\pi i) = 2\pi i(-e^{-\pi i}) = 2\pi i\cdot(-(-1)) = 2\pi i$$
          <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>p.168 演習7（証明）</strong><br>
          ・左辺：$f(z)$ は $C$ とその内部で正則、$a$ は $C$ の内部にあるから、コーシー積分公式の拡張（$n=1$）より $\displaystyle\int_C \frac{f(z)}{(z-a)^2}\,dz = 2\pi i\, f'(a)$。<br>
          ・右辺：正則関数の導関数 $f'(z)$ も同じ領域 $D$ で正則（定理3.6）であるから、$f'(z)$ にコーシー積分公式を適用すると $\displaystyle\int_C \frac{f'(z)}{z-a}\,dz = 2\pi i\, f'(a)$。<br>
          よって両辺ともに $2\pi i\, f'(a)$ に等しいから等式が成り立つ。
        </div>
        <div class="sol-item">
          <strong>p.189 演習4 (3) $\displaystyle\int_{|z|=3}\frac{z}{(z+1)^2(z-2)}\,dz$（★重要：2重極＋1重極の混合！）</strong><br>
          ① <strong>内外判定：</strong>特異点は $z=-1$（$|-1|=1<3$：内部）と $z=2$（$|2|=2<3$：内部）。<strong>2点とも円 $C$ の内部</strong>。<br>
          ② <strong>小円 $C_1, C_2$ への分解：</strong>$z=-1$ のみを囲む小円 $C_1$ と $z=2$ のみを囲む小円 $C_2$ に分ける（定理3.4）：
          $$\int_C \frac{z}{(z+1)^2(z-2)}\,dz = \int_{C_1} \frac{\frac{z}{z-2}}{(z+1)^2}\,dz + \int_{C_2} \frac{\frac{z}{(z+1)^2}}{z-2}\,dz$$
          ③ <strong>それぞれ公式を適用（$C_1$ は拡張公式 $n=1$、$C_2$ は基本公式！）：</strong><br>
          ・$C_1$ 側：$f_1(z)=\dfrac{z}{z-2}$ は $C_1$ 内で正則。商の微分より
          $$f_1'(z) = \frac{1\cdot(z-2) - z\cdot 1}{(z-2)^2} = -\frac{2}{(z-2)^2} \implies f_1'(-1) = -\frac{2}{(-3)^2} = -\frac{2}{9}$$
          ・$C_2$ 側：$f_2(z)=\dfrac{z}{(z+1)^2}$ は $C_2$ 内で正則。$f_2(2) = \dfrac{2}{3^2} = \dfrac{2}{9}$。<br>
          ④ <strong>合計：</strong>
          $$2\pi i\, f_1'(-1) + 2\pi i\, f_2(2) = 2\pi i\left(-\frac{2}{9}\right) + 2\pi i\left(\frac{2}{9}\right) = -\frac{4}{9}\pi i + \frac{4}{9}\pi i = 0$$
          <span class="sol-ans">$0$</span>
        </div>
        <div class="sol-item">
          <strong>p.189 演習4 (4) $\displaystyle\int_{|z|=3}\frac{z+2}{z^2(z-4)}\,dz$</strong><br>
          ① <strong>内外判定：</strong>特異点は $z=0$（$|0|=0<3$：<strong>内部</strong>）と $z=4$（$|4|=4>3$：<strong>外部！</strong>）。<br>
          ② <strong>外部の因子を $f(z)$ にまとめる：</strong>$f(z)=\dfrac{z+2}{z-4}$ は円 $C:|z|=3$ の内部および周上で正則！<br>
          商の微分より、
          $$f'(z) = \frac{1\cdot(z-4) - (z+2)\cdot 1}{(z-4)^2} = -\frac{6}{(z-4)^2} \implies f'(0) = -\frac{6}{(-4)^2} = -\frac{6}{16} = -\frac{3}{8}$$
          ③ <strong>拡張公式（$n=1$）を適用：</strong>
          $$\int_C \frac{z+2}{z^2(z-4)}\,dz = \int_C \frac{f(z)}{z^2}\,dz = 2\pi i\, f'(0) = 2\pi i\left(-\frac{3}{8}\right) = -\frac{3}{4}\pi i$$
          <span class="sol-ans">$-\dfrac{3}{4}\pi i$</span>
        </div>
      </div>
    </details>
  </div>
</section>
`;
