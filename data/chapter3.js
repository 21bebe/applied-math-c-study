window.CONTENT_CHAPTER3 = String.raw`
<section id="ch3-s1" class="section-block">
  <div class="section-header">
    <h2>§1. 複素関数の積分（定義・パラメータ表示）</h2>
    <span class="page-tag">p.153〜158</span>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">複素積分の定義とパラメータ計算公式</h3>
      <span class="badge badge-formula">p.154</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>曲線 $C$（積分路）が $z = z(t) = x(t)+iy(t)\;\;(a\le t\le b)$ で表されるとき、</p>
    <div class="math-box">$$\int_C f(z)\,dz = \int_C (u\,dx - v\,dy) + i\int_C (v\,dx + u\,dy) = \int_a^b f(z(t))\frac{dz(t)}{dt}\,dt$$</div>
    <p><strong>代表的なパラメータ表示：</strong></p>
    <ul style="margin:6px 0 0;padding-left:20px;font-size:0.9rem;">
      <li>2点 $z_1$ から $z_2$ への線分：$z(t) = (1-t)z_1 + t z_2 \;\; (0\le t\le 1)$</li>
      <li>中心 $a$、半径 $r$ の円（正の向き＝反時計回り）：$z(\theta) = a + re^{i\theta} \;\; (0\le\theta\le 2\pi)$、$\dfrac{dz}{d\theta}=ire^{i\theta}$</li>
    </ul>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§1 例題1・2 &amp; 問1：パラメータ表示による複素積分</h3>
        <span class="badge badge-page">p.154</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li>例題1：$\displaystyle\int_C z^2\,dz,\;\; C: z=t+2ti\;(0\le t\le 1)$</li>
        <li>例題2 (1)：$\displaystyle\int_C \frac{dz}{z-a} = 2\pi i$（$C:|z-a|=r$）</li>
        <li>例題2 (2)：$\displaystyle\int_C \frac{dz}{(z-a)^n} = 0\;\;(n=2,3,\dots)$</li>
        <li>問1 (1)：$\displaystyle\int_C z\,dz,\;\; C: z=t+t^2i\;(0\le t\le 1)$</li>
        <li>問1 (2)：$\displaystyle\int_C (1+z)^2\,dz,\;\; C: z=ti\;(0\le t\le 1)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>例題1</strong> $z(t) = t+2ti = (1+2i)t$ より $\dfrac{dz}{dt} = 1+2i$。公式(2)に代入すると、
          $$\int_C z^2\,dz = \int_0^1 (1+2i)^2 t^2 \cdot (1+2i)\,dt = (1+2i)^3 \int_0^1 t^2\,dt = (1+2i)^3 \left[\frac{t^3}{3}\right]_0^1 = \frac{1}{3}(1+2i)^3$$
          <span class="sol-ans">$\dfrac{1}{3}(1+2i)^3$</span>（展開すると $-\frac{11}{3}-\frac{2}{3}i$）
        </div>
        <div class="sol-item">
          <strong>例題2 (1)(2)（最重要証明！）</strong><br>
          円 $C:|z-a|=r$（反時計回り）をパラメータ表示すると $z = a + re^{i\theta}\;(0\le\theta\le 2\pi)$。<br>
          よって $z-a = re^{i\theta}$、$\dfrac{dz}{d\theta} = ire^{i\theta}$。<br>
          (1) $\displaystyle\int_C \frac{dz}{z-a} = \int_0^{2\pi} \frac{1}{re^{i\theta}}\cdot ire^{i\theta}\,d\theta = i\int_0^{2\pi} 1\,d\theta = i\bigl[\theta\bigr]_0^{2\pi} = 2\pi i$<br>
          (2) $n\ge 2$ のとき $1-n \neq 0$ なので、
          $$\int_C \frac{dz}{(z-a)^n} = \int_0^{2\pi} \frac{ire^{i\theta}}{r^n e^{in\theta}}\,d\theta = \frac{i}{r^{n-1}}\int_0^{2\pi} e^{i(1-n)\theta}\,d\theta = \frac{i}{r^{n-1}}\left[\frac{e^{i(1-n)\theta}}{i(1-n)}\right]_0^{2\pi}$$
          ここで $e^{i(1-n)\cdot 2\pi} = \cos 2(1-n)\pi + i\sin 2(1-n)\pi = 1 = e^0$ より、分子は $1-1=0$。よって積分値は $0$。
        </div>
        <div class="sol-item">
          <strong>問1 (1)</strong> $z(t) = t+t^2 i \Rightarrow \dfrac{dz}{dt} = 1+2ti$。<br>
          被積分関数を展開して実部と虚部に分ける：
          $$(t+t^2i)(1+2ti) = t + 2t^2i + t^2i + 2t^3i^2 = (t-2t^3) + 3t^2i$$
          これを $0$ から $1$ まで積分すると、
          $$\int_0^1 \{(t-2t^3) + 3t^2i\}\,dt = \left[\frac{t^2}{2}-\frac{t^4}{2}+it^3\right]_0^1 = \left(\frac{1}{2}-\frac{1}{2}\right) + i\cdot 1 = i$$
          <span class="sol-ans">$i$</span>（検算：$z$ は正則なので不定積分 $\left[\frac{1}{2}z^2\right]_0^{1+i} = \frac{1}{2}(1+i)^2 = \frac{1}{2}(2i) = i$ と一致！）
        </div>
        <div class="sol-item">
          <strong>問1 (2)</strong> $z(t) = ti \Rightarrow \dfrac{dz}{dt} = i$。<br>
          $(1+ti)^2 = 1 + 2ti - t^2$ に $i$ を掛けると $(1-t^2)i - 2t$ となるので、
          $$\int_0^1 \{-2t + (1-t^2)i\}\,dt = \left[-t^2 + \left(t-\frac{t^3}{3}\right)i\right]_0^1 = -1 + \frac{2}{3}i$$
          <span class="sol-ans">$-1 + \dfrac{2}{3}i$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch3-s2" class="section-block">
  <div class="section-header">
    <h2>§2. コーシーの定理と積分路の変形</h2>
    <span class="page-tag">p.159〜163</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">コーシーの定理（定理3.3）&amp; 積分路の変形（定理3.4）</h3>
      <span class="badge badge-theorem">定理3.3 / 3.4</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p><strong>コーシーの定理：</strong>単連結領域 $D$ で $f(z)$ が正則ならば、$D$ 内の任意の単一閉曲線 $C$ に対して</p>
    <div class="math-box">$$\int_C f(z)\,dz = 0$$</div>
    <p><strong>適用条件の言い換え：</strong>「単一閉曲線 $C$ の<strong>周上および内部のすべての点</strong>で $f(z)$ が正則であること」。特異点があっても、それが $C$ の<strong>外部</strong>にあれば適用できる！</p>
    <p style="margin-bottom:0;"><strong>定理3.4（領域の変形）：</strong>2つの閉曲線 $C_1, C_2$（$C_2$ は $C_1$ の内部）で囲まれた領域で $f(z)$ が正則なら $\displaystyle\int_{C_1} f(z)\,dz = \int_{C_2} f(z)\,dz$。内部に複数の特異点がある場合は、各特異点を囲む小円 $\Gamma_1, \Gamma_2, \dots$ の積分の和に分解できる。</p>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§2 問1 &amp; 問題1：コーシーの定理・部分分数分解による積分</h3>
        <span class="badge badge-page">p.161, 163</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>問1：</strong>任意の単一閉曲線 $C$ に対し (1) $\int_C e^{iz}\,dz=0$　(2) $\int_C \sin z\,dz=0$ を確かめよ。</p>
      <p class="problem-statement"><strong>問題1：</strong>次の積分を求めよ（向きは正の向き）。</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{z}{z^2-1}\,dz \;\; (C:|z|=2)$</li>
        <li>(2) $\displaystyle\int_C \frac{z}{(z-2i)(z+i)}\,dz \;\; (C:|z|=3)$</li>
        <li>(3) $\displaystyle\int_C \frac{dz}{z^2-2z} \;\; (C:|z|=1)$</li>
        <li>(4) $\displaystyle\int_C \frac{dz}{(z-i)(z+1)} \;\; (C:|z-i|=1)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>問1</strong> $e^{iz}$ も $\sin z$ も複素平面全体で正則であるため、任意の単一閉曲線 $C$ の周上および内部で正則である。よってコーシーの定理より、どちらの積分も $0$ となる。
        </div>
        <div class="sol-item">
          <strong>問題1 (1) $\displaystyle\int_{|z|=2} \frac{z}{z^2-1}\,dz$</strong><br>
          ① <strong>特異点の内外判定：</strong>分母 $z^2-1=(z-1)(z+1)=0 \Rightarrow z=1, -1$。$|1|=1<2,\; |-1|=1<2$ より<strong>両方とも $C$ の内部</strong>。<br>
          ② <strong>部分分数分解：</strong>$\dfrac{z}{(z-1)(z+1)} = \dfrac{A}{z-1} + \dfrac{B}{z+1}$ とおくと、
          $$A = \left.\frac{z}{z+1}\right|_{z=1} = \frac{1}{2}, \qquad B = \left.\frac{z}{z-1}\right|_{z=-1} = \frac{-1}{-2} = \frac{1}{2}$$
          ③ <strong>積分計算：</strong>各特異点を囲む小円に分解し（定理3.4）、例題2(1) $\int \frac{dz}{z-a}=2\pi i$ を使う：
          $$\int_C \frac{z}{z^2-1}\,dz = \frac{1}{2}\int_C \frac{dz}{z-1} + \frac{1}{2}\int_C \frac{dz}{z+1} = \frac{1}{2}(2\pi i) + \frac{1}{2}(2\pi i) = 2\pi i$$
          <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (2) $\displaystyle\int_{|z|=3} \frac{z}{(z-2i)(z+i)}\,dz$</strong><br>
          ① <strong>内外判定：</strong>特異点 $z=2i$（$|2i|=2<3$：内部）、$z=-i$（$|-i|=1<3$：内部）。<strong>両方とも内部</strong>。<br>
          ② <strong>部分分数分解：</strong>$\dfrac{z}{(z-2i)(z+i)} = \dfrac{A}{z-2i} + \dfrac{B}{z+i}$ とおくと、
          $$A = \left.\frac{z}{z+i}\right|_{z=2i} = \frac{2i}{3i} = \frac{2}{3}, \qquad B = \left.\frac{z}{z-2i}\right|_{z=-i} = \frac{-i}{-3i} = \frac{1}{3}$$
          ③ <strong>積分計算：</strong>$\dfrac{2}{3}(2\pi i) + \dfrac{1}{3}(2\pi i) = \left(\dfrac{2}{3}+\dfrac{1}{3}\right)2\pi i =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (3) $\displaystyle\int_{|z|=1} \frac{dz}{z^2-2z}$</strong><br>
          ① <strong>内外判定：</strong>分母 $z(z-2)=0 \Rightarrow z=0$（$|0|=0<1$：<strong>内部</strong>）、$z=2$（$|2|=2>1$：<strong>外部！</strong>）。<br>
          ② <strong>部分分数分解：</strong>$\dfrac{1}{z(z-2)} = \dfrac{1}{2}\left(\dfrac{1}{z-2}-\dfrac{1}{z}\right)$。<br>
          ③ <strong>積分計算：</strong>第1項 $\frac{1}{z-2}$ は $C$ の内部と周上で正則なので、<strong>コーシーの定理より積分は $0$</strong>！<br>
          よって $\dfrac{1}{2}\left(0 - 2\pi i\right) =$ <span class="sol-ans">$-\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (4) $\displaystyle\int_{|z-i|=1} \frac{dz}{(z-i)(z+1)}$</strong><br>
          ① <strong>内外判定：</strong>円 $C$ は中心 $i$、半径 $1$。<br>
          ・$z=i$：中心からの距離 $|i-i| = 0 < 1$（<strong>内部</strong>）<br>
          ・$z=-1$：中心からの距離 $|-1-i| = \sqrt{(-1)^2+(-1)^2} = \sqrt{2} \approx 1.41 > 1$（<strong>外部！</strong>）<br>
          ② <strong>積分計算：</strong>外部の因子を $f(z)=\dfrac{1}{z+1}$ とまとめると、$f(z)$ は $C$ の内部と周上で正則。コーシー積分公式（または部分分数分解）より、
          $$\int_C \frac{\frac{1}{z+1}}{z-i}\,dz = 2\pi i \cdot f(i) = \frac{2\pi i}{i+1} = \frac{2\pi i(1-i)}{(1+i)(1-i)} = \frac{2\pi i(1-i)}{2} = \pi i - \pi i^2 = (1+i)\pi$$
          <span class="sol-ans">$(1+i)\pi$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch3-s3" class="section-block">
  <div class="section-header">
    <h2>§3. コーシーの積分公式と拡張（高階導関数）</h2>
    <span class="page-tag">p.164〜167</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">コーシーの積分公式（表示）と高階導関数公式</h3>
      <span class="badge badge-theorem">定理3.5 / 公式(4)</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>$f(z)$ が単一閉曲線 $C$ の周上および内部で正則で、点 $a$ が $C$ の<strong>内部</strong>にあるとき（$C$ は正の向き）：</p>
    <div class="math-box">
      $$\text{【基本公式】}\quad \int_C \frac{f(z)}{z-a}\,dz = 2\pi i\, f(a)$$
      $$\text{【拡張公式】}\quad \int_C \frac{f(z)}{(z-a)^{n+1}}\,dz = \frac{2\pi i}{n!}\, f^{(n)}(a) \quad (n=1,2,3,\dots)$$
    </div>
    <p style="margin-bottom:0;"><strong>使い分けの鉄則：</strong>まず分母の $(z-a)$ の次数を見る。1乗なら基本公式、2乗以上（$(z-a)^2 \to n=1$、$(z-a)^3 \to n=2$）なら拡張公式！さらに、分母に $(kz-b)$ の形があれば <strong>$k$ をくくり出して $(z - b/k)$ にする</strong>のを絶対に忘れないこと！</p>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§3 例題2 &amp; 問題1：積分公式と拡張公式の演習</h3>
        <span class="badge badge-page">p.167</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>例題2（$C:|z|=2$）：</strong>(1) $\displaystyle\int_C \frac{3z^2+z+2}{(z-i)^3}\,dz$　(2) $\displaystyle\int_C \frac{z+2}{(z-3)(z-1)^2}\,dz$</p>
      <p class="problem-statement"><strong>問題1（$C:|z-1|=3$：中心 $1$、半径 $3$）：</strong>次の積分を求めよ。</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{z^2}{z+i}\,dz$</li>
        <li>(2) $\displaystyle\int_C \frac{\cos\pi z}{z+1}\,dz$</li>
        <li>(3) $\displaystyle\int_C \frac{z}{(z-1)(z-3i)}\,dz$</li>
        <li>(4) $\displaystyle\int_C \frac{e^{iz}}{(z-\pi)^2}\,dz$</li>
        <li>(5) $\displaystyle\int_C \frac{z^2+4}{z^3}\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>例題2 (1)</strong> 特異点 $a=i$（$|i|=1<2$ で内部）。分母が3乗 $(z-i)^{2+1}$ なので<strong>拡張公式（$n=2$）</strong>。<br>
          $f(z)=3z^2+z+2 \Rightarrow f'(z)=6z+1 \Rightarrow f''(z)=6 \Rightarrow f''(i)=6$。<br>
          $$\int_C \frac{f(z)}{(z-i)^3}\,dz = \frac{2\pi i}{2!}f''(i) = \pi i \cdot 6 = 6\pi i$$
          <span class="sol-ans">$6\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>例題2 (2)</strong> 特異点：$z=1$（$|1|=1<2$：内部）、$z=3$（$|3|=3>2$：<strong>外部！</strong>）。<br>
          外部の因子を分子側にまとめた $f(z)=\dfrac{z+2}{z-3}$ は $C$ の内部と周上で正則！分母は $(z-1)^2$ なので<strong>拡張公式（$n=1$）</strong>。<br>
          $f'(z) = \dfrac{1\cdot(z-3)-(z+2)\cdot 1}{(z-3)^2} = -\dfrac{5}{(z-3)^2} \Rightarrow f'(1) = -\dfrac{5}{(-2)^2} = -\dfrac{5}{4}$。<br>
          $$\int_C \frac{f(z)}{(z-1)^2}\,dz = 2\pi i\, f'(1) = 2\pi i\left(-\frac{5}{4}\right) = -\frac{5\pi}{2}i$$
          <span class="sol-ans">$-\dfrac{5\pi}{2}i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (1)</strong> 特異点 $a=-i$。中心 $1$ からの距離 $|-i-1|=\sqrt{(-1)^2+(-1)^2}=\sqrt{2}<3$（内部）。<br>
          分母が1乗なので<strong>基本公式</strong>を $f(z)=z^2$ に適用：$2\pi i\, f(-i) = 2\pi i\cdot (-i)^2 = 2\pi i(-1) =$ <span class="sol-ans">$-2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (2)</strong> 特異点 $a=-1$。中心 $1$ からの距離 $|-1-1|=2<3$（内部）。<br>
          分母が1乗なので<strong>基本公式</strong>を $f(z)=\cos\pi z$ に適用：$2\pi i\cos(-\pi) = 2\pi i(-1) =$ <span class="sol-ans">$-2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (3)</strong> 特異点の距離をチェック：<br>
          ・$z=1$：$|1-1|=0<3$（<strong>内部</strong>）<br>
          ・$z=3i$：$|3i-1|=\sqrt{(-1)^2+3^2}=\sqrt{10}\approx 3.16>3$（<strong>外部！</strong>）<br>
          よって $f(z)=\dfrac{z}{z-3i}$ は $C$ の内部と周上で正則。基本公式より：
          $$2\pi i\cdot f(1) = 2\pi i\cdot\frac{1}{1-3i} = 2\pi i\cdot\frac{1+3i}{1^2+3^2} = \frac{\pi i(1+3i)}{5} = \frac{-3+i}{5}\pi$$
          <span class="sol-ans">$\dfrac{-3+i}{5}\pi$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (4)</strong> 特異点 $a=\pi$。中心 $1$ からの距離 $|\pi-1|\approx 2.14<3$（内部）。<br>
          分母が2乗なので<strong>拡張公式（$n=1$）</strong>！$f(z)=e^{iz} \Rightarrow f'(z)=ie^{iz}$。<br>
          $f'(\pi) = ie^{i\pi} = i(-1) = -i$。よって $2\pi i\cdot(-i) = -2\pi i^2 =$ <span class="sol-ans">$2\pi$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (5)</strong> 特異点 $a=0$。中心 $1$ からの距離 $|0-1|=1<3$（内部）。<br>
          分母が3乗 $z^3=(z-0)^{2+1}$ なので<strong>拡張公式（$n=2$）</strong>！<br>
          $f(z)=z^2+4 \Rightarrow f'(z)=2z \Rightarrow f''(z)=2 \Rightarrow f''(0)=2$。<br>
          よって $\dfrac{2\pi i}{2!}\cdot 2 = \pi i\cdot 2 =$ <span class="sol-ans">$2\pi i$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch3-ex" class="section-block">
  <div class="section-header">
    <h2>演習問題 III-3 全問解答・解法</h2>
    <span class="page-tag">p.168〜169</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 1〜2：パラメータ積分・不定積分による計算</h3>
        <span class="badge badge-page">p.168</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>1.(1)</strong> $\int_C (z+1)\,dz,\;\; C:z=t+t^2i\;(0\le t\le 1)$</li>
        <li><strong>1.(2)</strong> $\int_C (z+\bar{z})\,dz,\;\; C:z=t^2+ti\;(0\le t\le 1)$</li>
        <li><strong>2.</strong> $z=0 \to 2+\frac{i}{2}$：(1)$\int_C(6z+1)\,dz$ (2)$\int_C e^{\pi z}\,dz$ (3)$\int_C \cos\pi z\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>1.(1)</strong> $z(t)=t+t^2i$ より $z'(t)=1+2ti$。<br>
          $(z(t)+1)z'(t) = (t+1+t^2i)(1+2ti) = (t+1) + 2t(t+1)i + t^2i + 2t^3i^2 = (t+1-2t^3) + (3t^2+2t)i$。<br>
          $0$ から $1$ まで積分すると：
          $$\left[\frac{t^2}{2}+t-\frac{t^4}{2} + i(t^3+t^2)\right]_0^1 = \left(\frac{1}{2}+1-\frac{1}{2}\right) + i(1+1) = 1+2i$$
          <span class="sol-ans">$1+2i$</span>（検算：正則なので $\left[\frac{z^2}{2}+z\right]_0^{1+i} = \frac{2i}{2}+(1+i) = 1+2i$）
        </div>
        <div class="sol-item">
          <strong>1.(2)</strong> $z+\bar{z} = 2\text{Re}(z) = 2x$（<strong>正則ではないので不定積分は使えない！必ずパラメータ計算</strong>）。<br>
          $z(t)=t^2+ti$ より $x(t)=t^2 \Rightarrow z+\bar{z}=2t^2$、また $z'(t)=2t+i$。<br>
          $$\int_0^1 2t^2(2t+i)\,dt = \int_0^1 (4t^3 + 2it^2)\,dt = \left[t^4 + \frac{2}{3}it^3\right]_0^1 = 1 + \frac{2}{3}i$$
          <span class="sol-ans">$1+\dfrac{2}{3}i$</span>
        </div>
        <div class="sol-item">
          <strong>2.</strong> いずれの被積分関数も複素平面全体で正則であるため、全域で不定積分をもち、積分値は経路によらず「$F(\text{終点}) - F(\text{始点})$」で求まる。<br>
          <strong>(1)</strong> 不定積分 $F(z)=3z^2+z$。$\left(2+\frac{i}{2}\right)^2 = 4 + 2i - \frac{1}{4} = \frac{15}{4}+2i$ なので、
          $$F\!\left(2+\frac{i}{2}\right) - F(0) = 3\left(\frac{15}{4}+2i\right) + \left(2+\frac{i}{2}\right) = \left(\frac{45}{4}+2\right) + \left(6+\frac{1}{2}\right)i = \frac{53}{4}+\frac{13}{2}i$$
          <span class="sol-ans">$\dfrac{53}{4}+\dfrac{13}{2}i$</span><br>
          <strong>(2)</strong> 不定積分 $F(z)=\dfrac{1}{\pi}e^{\pi z}$。$e^{\pi(2+i/2)} = e^{2\pi}\cdot e^{i\pi/2} = e^{2\pi}\cdot i$ より、
          $$F\!\left(2+\frac{i}{2}\right) - F(0) = \frac{1}{\pi}(e^{2\pi}i - e^0) = \frac{e^{2\pi}i - 1}{\pi}$$
          <span class="sol-ans">$\dfrac{e^{2\pi}i - 1}{\pi}$</span><br>
          <strong>(3)</strong> 不定積分 $F(z)=\dfrac{1}{\pi}\sin\pi z$。$\sin$ の周期 $2\pi$ と $\sin(iy)=i\sinh y$ を用いると、
          $$\sin\left(2\pi + \frac{\pi}{2}i\right) = \sin\left(\frac{\pi}{2}i\right) = i\sinh\frac{\pi}{2}$$
          また $\sin 0 = 0$ なので、<span class="sol-ans">$\dfrac{i}{\pi}\sinh\dfrac{\pi}{2}$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 3〜4：コーシーの定理・積分公式・拡張公式の使い分け</h3>
        <span class="badge badge-page">p.168</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>3.</strong> $C:|z|=1$：</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{e^z}{2z-3}\,dz$</li>
        <li>(2) $\displaystyle\int_C \frac{e^{iz}}{4z-\pi}\,dz$</li>
        <li>(3) $\displaystyle\int_C \frac{dz}{e^z(2z-1)}$</li>
      </ul>
      <p class="problem-statement"><strong>4.</strong> $C:|z|=2$：</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{z^2+2z}{(z-1)^2}\,dz$</li>
        <li>(2) $\displaystyle\int_C \frac{\cosh z}{z^3}\,dz$</li>
        <li>(3) $\displaystyle\int_C \frac{e^{-iz}}{(3z-\pi)^2}\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>3.(1)</strong> 分母 $2z-3=0 \Rightarrow z=\frac{3}{2}$。$\left|\frac{3}{2}\right|=1.5 > 1$ なので特異点は $C$ の<strong>外部</strong>。<br>
          被積分関数は $C$ の周上および内部で正則なので、<strong>コーシーの定理</strong>より <span class="sol-ans">$0$</span>
        </div>
        <div class="sol-item">
          <strong>3.(2)</strong> まず分母から $4$ をくくり出す：$\dfrac{1}{4}\displaystyle\int_C \frac{e^{iz}}{z-\pi/4}\,dz$。<br>
          特異点 $a=\frac{\pi}{4}\approx 0.785 < 1$（<strong>内部</strong>）。分母1乗なので<strong>基本公式</strong>（$f(z)=e^{iz}$）：
          $$\frac{1}{4}\cdot 2\pi i\, e^{i\pi/4} = \frac{\pi i}{2}\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right) = \frac{\pi i}{2}\cdot\frac{1+i}{\sqrt{2}} = \frac{\pi(i-1)}{2\sqrt{2}}$$
          <span class="sol-ans">$\dfrac{\pi}{2\sqrt{2}}(-1+i)$</span>
        </div>
        <div class="sol-item">
          <strong>3.(3)</strong> $e^z$ は常に $0$ でないので分子に $e^{-z}$ として上げ、分母から $2$ をくくり出す：
          $$\frac{1}{2}\int_C \frac{e^{-z}}{z-\frac{1}{2}}\,dz$$
          特異点 $a=\frac{1}{2}$ は $|a|=0.5<1$（内部）。基本公式（$f(z)=e^{-z}$）より：
          $$\frac{1}{2}\cdot 2\pi i\, e^{-1/2} = \pi i\, e^{-1/2} = \frac{\pi i}{\sqrt{e}}$$
          <span class="sol-ans">$\dfrac{\pi i}{\sqrt{e}}$</span>
        </div>
        <div class="sol-item">
          <strong>4.(1)</strong> 特異点 $a=1$ は $|1|=1<2$（内部）。分母が2乗 $(z-1)^2$ なので<strong>拡張公式（$n=1$）</strong>。<br>
          $f(z)=z^2+2z \Rightarrow f'(z)=2z+2 \Rightarrow f'(1)=2(1)+2=4$。<br>
          よって $2\pi i\, f'(1) = 2\pi i\cdot 4 =$ <span class="sol-ans">$8\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>4.(2)</strong> 特異点 $a=0$ は $|0|=0<2$（内部）。分母が3乗 $z^3=(z-0)^{2+1}$ なので<strong>拡張公式（$n=2$）</strong>。<br>
          $f(z)=\cosh z \Rightarrow f'(z)=\sinh z \Rightarrow f''(z)=\cosh z \Rightarrow f''(0)=\cosh 0=1$。<br>
          よって $\dfrac{2\pi i}{2!}f''(0) = \pi i\cdot 1 =$ <span class="sol-ans">$\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>4.(3)</strong> <strong>要注意！</strong>$(3z-\pi)^2 = 3^2(z-\pi/3)^2 = 9(z-\pi/3)^2$ なので、<strong>$\dfrac{1}{9}$ を前に出す！</strong><br>
          $$\frac{1}{9}\int_C \frac{e^{-iz}}{\left(z-\frac{\pi}{3}\right)^2}\,dz$$
          特異点 $a=\frac{\pi}{3}\approx 1.05 < 2$（内部）。分母2乗なので<strong>拡張公式（$n=1$）</strong>。<br>
          $f(z)=e^{-iz} \Rightarrow f'(z)=-ie^{-iz} \Rightarrow f'\!\left(\frac{\pi}{3}\right) = -ie^{-i\pi/3} = -i\left(\cos\frac{\pi}{3}-i\sin\frac{\pi}{3}\right) = -i\left(\frac{1}{2}-\frac{\sqrt{3}}{2}i\right)$。<br>
          よって、
          $$\frac{1}{9}\cdot 2\pi i\cdot (-i)\left(\frac{1}{2}-\frac{\sqrt{3}}{2}i\right) = \frac{2\pi}{9}\left(\frac{1}{2}-\frac{\sqrt{3}}{2}i\right) = \frac{\pi}{9}(1-\sqrt{3}i)$$
          <span class="sol-ans">$\dfrac{\pi}{9}(1-\sqrt{3}i)$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 5〜7：複数特異点の分解・証明問題</h3>
        <span class="badge badge-page">p.168</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>5.(1)</strong> $\displaystyle\int_{|z|=3} \frac{z}{z^2+3iz-2}\,dz$</li>
        <li><strong>5.(2)</strong> $\displaystyle\int_{|z-i|=3} \frac{z^2}{z^2+z-2}\,dz$</li>
        <li><strong>6.(1)</strong> $\displaystyle\int_{|z-i|=3} \frac{1}{e^z(z-\pi i)^2}\,dz$</li>
        <li><strong>6.(2)</strong> $\displaystyle\int_{|z-i|=3} \frac{e^{\pi z}}{z^2-3iz}\,dz$</li>
        <li><strong>7.</strong> $\displaystyle\int_C \frac{f(z)}{(z-a)^2}\,dz = \int_C \frac{f'(z)}{z-a}\,dz$ を証明せよ</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>5.(1)</strong> 分母を因数分解：$-2 = 2i^2 = (i)(2i)$ かつ $i+2i=3i$ より $z^2+3iz-2=(z+i)(z+2i)$。<br>
          特異点 $z=-i$（$|-i|=1<3$）、$z=-2i$（$|-2i|=2<3$）は<strong>両方とも内部</strong>。<br>
          部分分数分解：$\dfrac{z}{(z+i)(z+2i)} = \dfrac{A}{z+i} + \dfrac{B}{z+2i}$ とおくと、
          $$A = \left.\frac{z}{z+2i}\right|_{z=-i} = \frac{-i}{i} = -1, \qquad B = \left.\frac{z}{z+i}\right|_{z=-2i} = \frac{-2i}{-i} = 2$$
          よって $(-1)\cdot 2\pi i + 2\cdot 2\pi i =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>5.(2)</strong> 分母を因数分解：$z^2+z-2=(z-1)(z+2)$。円は中心 $i$、半径 $3$。<br>
          中心 $i$ からの距離を確認：<br>
          ・$z=1$：$|1-i|=\sqrt{1^2+(-1)^2}=\sqrt{2}\approx 1.41 < 3$（<strong>内部</strong>）<br>
          ・$z=-2$：$|-2-i|=\sqrt{(-2)^2+(-1)^2}=\sqrt{5}\approx 2.24 < 3$（<strong>内部</strong>）<br>
          定理3.4により $z=1$ を囲む小円 $\Gamma_1$ と $z=-2$ を囲む小円 $\Gamma_2$ に分け、それぞれにコーシー積分公式を適用：<br>
          ・$\Gamma_1$ 上：$f_1(z)=\dfrac{z^2}{z+2}$ は $\Gamma_1$ 内部で正則 $\Rightarrow 2\pi i\, f_1(1) = 2\pi i\cdot\dfrac{1}{3} = \dfrac{2}{3}\pi i$<br>
          ・$\Gamma_2$ 上：$f_2(z)=\dfrac{z^2}{z-1}$ は $\Gamma_2$ 内部で正則 $\Rightarrow 2\pi i\, f_2(-2) = 2\pi i\cdot\dfrac{4}{-3} = -\dfrac{8}{3}\pi i$<br>
          合計：$\dfrac{2}{3}\pi i - \dfrac{8}{3}\pi i = -\dfrac{6}{3}\pi i =$ <span class="sol-ans">$-2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>6.(1)</strong> $e^z$ は $0$ にならないので分子に上げて $\displaystyle\int_C \frac{e^{-z}}{(z-\pi i)^2}\,dz$。<br>
          特異点 $a=\pi i$ の中心 $i$ からの距離：$|\pi i - i| = (\pi - 1)|i| = \pi - 1 \approx 2.14 < 3$（<strong>内部</strong>）。<br>
          分母が2乗なので<strong>拡張公式（$n=1$）</strong>：$f(z)=e^{-z} \Rightarrow f'(z)=-e^{-z}$。<br>
          $f'(\pi i) = -e^{-\pi i} = -(\cos\pi - i\sin\pi) = -(-1) = 1$。<br>
          よって $2\pi i\, f'(\pi i) = 2\pi i\cdot 1 =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>6.(2)</strong> 分母 $z^2-3iz = z(z-3i)$。中心 $i$ からの距離：<br>
          ・$z=0$：$|0-i|=1 < 3$（内部）　・$z=3i$：$|3i-i|=|2i|=2 < 3$（内部）。<strong>両方とも内部</strong>。<br>
          部分分数分解：$\dfrac{1}{z(z-3i)} = \dfrac{1}{3i}\left(\dfrac{1}{z-3i} - \dfrac{1}{z}\right)$。<br>
          それぞれにコーシー積分公式を適用すると、
          $$\frac{1}{3i}\left(\int_C \frac{e^{\pi z}}{z-3i}\,dz - \int_C \frac{e^{\pi z}}{z}\,dz\right) = \frac{1}{3i}\cdot 2\pi i\bigl(e^{3\pi i} - e^0\bigr) = \frac{2\pi}{3}(-1 - 1) = -\frac{4\pi}{3}$$
          <span class="sol-ans">$-\dfrac{4\pi}{3}$</span>
        </div>
        <div class="sol-item">
          <strong>7.</strong> 【証明】<br>
          ・<strong>左辺：</strong>$f(z)$ は $C$ の周上と内部で正則、$a$ は内部にあるので、コーシー積分公式の拡張（$n=1$）より
          $$\int_C \frac{f(z)}{(z-a)^2}\,dz = 2\pi i\, f'(a)$$
          ・<strong>右辺：</strong>正則関数 $f(z)$ の導関数 $f'(z)$ も同じ領域 $D$ で正則であるから、$f'(z)$ に対してコーシー積分公式を適用すると
          $$\int_C \frac{f'(z)}{z-a}\,dz = 2\pi i\, f'(a)$$
          よって左辺と右辺は等しい。
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[B] 8〜15*：発展問題（平均値の定理・コーシー評価・リュービル・代数学の基本定理）</h3>
        <span class="badge badge-page">p.168〜169</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>8.</strong> $f(z)=\int_{|\zeta|=2}\frac{d\zeta}{\zeta(\zeta-z)}$ の場合分け</li>
        <li><strong>9.</strong> $\int_{|z-a|=1}\frac{zf(z)-af(a)}{z-a}\,dz$</li>
        <li><strong>10.</strong> ガウスの平均値定理 $f(a)=\frac{1}{2\pi}\int_0^{2\pi}f(a+Re^{i\theta})\,d\theta$</li>
        <li><strong>11*〜15*：</strong>最大値の原理・コーシーの不等式・リュービルの定理・代数学の基本定理</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>8.</strong> 積分変数は $\zeta$、$z$ は定数とみる。<br>
          ① $z=0$ のとき：$f(0) = \int_{|\zeta|=2}\frac{d\zeta}{\zeta^2} = 0$（例題2(2)より）。<br>
          ② $z\neq 0$ のとき：部分分数分解すると $\dfrac{1}{\zeta(\zeta-z)} = \dfrac{1}{z}\left(\dfrac{1}{\zeta-z}-\dfrac{1}{\zeta}\right)$。<br>
          ・<strong>$0 < |z| < 2$ のとき：</strong>$\zeta=z$ も $\zeta=0$ も円 $|\zeta|=2$ の内部にあるので、
          $$f(z) = \frac{1}{z}(2\pi i - 2\pi i) = 0$$
          （①と合わせて $|z|<2$ のとき $f(z)=0$）<br>
          ・<strong>$|z| > 2$ のとき：</strong>$\zeta=0$ は内部だが $\zeta=z$ は外部なので、$\int \frac{d\zeta}{\zeta-z}=0$（コーシーの定理）。よって、
          $$f(z) = \frac{1}{z}(0 - 2\pi i) = -\frac{2\pi i}{z}$$
        </div>
        <div class="sol-item">
          <strong>9.</strong> 分子を $g(z)=zf(z)-af(a)$ とおくと、$f(z)$ が $|z-a|<2$ で正則なので $g(z)$ も円 $C:|z-a|=1$ の周上および内部で正則である。<br>
          点 $a$ は $C$ の内部にあるので、コーシー積分公式より
          $$\int_C \frac{g(z)}{z-a}\,dz = 2\pi i\, g(a) = 2\pi i\{a f(a) - a f(a)\} = 0$$
          <span class="sol-ans">$0$</span>
        </div>
        <div class="sol-item">
          <strong>10.</strong> コーシーの積分表示 $f(a) = \dfrac{1}{2\pi i}\displaystyle\int_{|z-a|=R}\frac{f(z)}{z-a}\,dz$ において、円周を $z = a + Re^{i\theta}\;(0\le\theta\le 2\pi)$ とパラメータ表示する。<br>
          $z-a = Re^{i\theta},\; dz = iRe^{i\theta}\,d\theta$ より $\dfrac{dz}{z-a} = i\,d\theta$ となるから、
          $$f(a) = \frac{1}{2\pi i}\int_0^{2\pi} f(a+Re^{i\theta})\,i\,d\theta = \frac{1}{2\pi}\int_0^{2\pi} f(a+Re^{i\theta})\,d\theta$$
        </div>
        <div class="sol-item">
          <strong>11*（最大値の原理）</strong> もし $C$ の内部の点 $a$ で $|f(z)|$ が最大値 $M$ をとると仮定する。$a$ を中心とする $C$ 内の任意の円 $|z-a|=r$ 上で $|f(z)|\le M$ であるから、10より
          $$M = |f(a)| = \left|\frac{1}{2\pi}\int_0^{2\pi} f(a+re^{i\theta})\,d\theta\right| \le \frac{1}{2\pi}\int_0^{2\pi} |f(a+re^{i\theta})|\,d\theta \le \frac{1}{2\pi}\int_0^{2\pi} M\,d\theta = M$$
          したがって等号が成り立ち、円周上すべての点で $|f(z)|=M$。$r$ を連続的に動かすと $a$ の近傍で $|f(z)|\equiv M$（定数）。演習III-2の16*より $f(z)$ は定数となり仮定に矛盾。よって最大値は境界 $C$ 上でとる。
        </div>
        <div class="sol-item">
          <strong>12*（コーシーの不等式）</strong> 拡張公式 $f^{(n)}(a)=\dfrac{n!}{2\pi i}\displaystyle\int_C \frac{f(z)}{(z-a)^{n+1}}\,dz$ の両辺の絶対値をとる。円 $C:|z-a|=R$ 上で $|f(z)|\le M$、$|z-a|=R$、円周の長さは $L=2\pi R$ なので、積分の三角不等式 $\left|\int_C g(z)\,dz\right|\le (\max|g|)\cdot L$ より、
          $$|f^{(n)}(a)| \le \frac{n!}{2\pi}\cdot \frac{M}{R^{n+1}}\cdot 2\pi R = \frac{M\, n!}{R^n}$$
        </div>
        <div class="sol-item">
          <strong>13*（リュービルの定理）</strong> 任意の点 $a$ と任意の半径 $R>0$ に対し、$f(z)$ は $|z-a|\le R$ で正則かつ $|f(z)|\le M$ なので、12*（$n=1$）より $|f'(a)|\le \dfrac{M}{R}$。<br>
          ここで $R\to\infty$ とすれば $|f'(a)|=0 \Rightarrow f'(a)=0$。$a$ は任意なので全平面で $f'(z)\equiv 0$。よって $f(z)$ は定数である。
        </div>
        <div class="sol-item">
          <strong>14*・15*（代数学の基本定理）</strong><br>
          14*：(1) $\lim_{z\to\infty}g(z)=0$ の定義そのもの。(2) 円板 $|z|\le R$ は有界閉集合なので、連続関数 $|g(z)|$ は最大値 $M_1$ をもつ。$|z|>R$ では $|g(z)|<\varepsilon$ なので $M=\max(M_1,\varepsilon)$ とおけば全平面で $|g(z)|\le M$。(3) 全平面で正則かつ有界なので、13*（リュービルの定理）より $g(z)$ は定数（さらに $\lim_{z\to\infty}g(z)=0$ より $g(z)\equiv 0$）。<br>
          15*：$n\ge 1$ 次の多項式 $f(z)=a_n z^n+\dots+a_0\;(a_n\neq 0)$ に対し、$f(z)=0$ が複素数解を1つももたないと仮定する。すると $g(z)=\dfrac{1}{f(z)}$ は複素数平面全体で正則であり、$\lim_{z\to\infty}g(z)=0$ を満たす。14*より $g(z)$ は定数となり、したがって $f(z)$ も定数となって $n\ge 1$ 次多項式であることに矛盾。よって $f(z)=0$ は少なくとも1つの解をもつ。
        </div>
      </div>
    </details>
  </div>
</section>
`;
