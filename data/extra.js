window.CONTENT_EXTRA = String.raw`
<section id="extra-intro" class="section-block">
  <div class="section-header">
    <h2>課題＋過去問の「穴」を埋める直前対策</h2>
    <span class="page-tag">これだけ追加でOK</span>
  </div>

  <div class="card card-warn" data-kind="info" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">なぜこのページだけ追加でやればいいのか？</h3>
      <span class="badge badge-exam">★最短ルート</span>
    </div>
    <p style="margin-bottom:8px;">課題（第1〜7回）と R7過去問だけで試験範囲の約8割はカバーできますが、<strong>到達目標・学習ポイントに明記されているのに課題と過去問に1度も出ていない穴</strong>が以下の3つあります。ここだけ押さえれば死角がなくなります。</p>
    <ol style="margin:0;padding-left:20px;font-size:0.9rem;">
      <li><strong>記述・説明問題（6問）</strong>：「なぜCR方程式が有効か」「対数関数の多価性」「正則関数と調和関数の関係」「コーシーの定理の適用条件」など</li>
      <li><strong>抜けていた計算パターン（厳選7問）</strong>：分母の $(kz-b)$ くくり出し、円周の基本積分証明、自分でパラメータ表示する線分積分など</li>
      <li><strong>本番うっかりミス防止リスト（5大トラップ）</strong>：電卓不可・90分でやりがちな減点ポイント</li>
    </ol>
  </div>
</section>

<section id="extra-desc" class="section-block">
  <div class="section-header">
    <h2>1. 記述・説明問題の模範解答（6パターン）</h2>
    <span class="page-tag">到達目標直結</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">記述対策：そのまま書ける模範解答集</h3>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">「〜を説明せよ」「〜の理由を述べよ」「適用条件を述べよ」と聞かれたら、下の赤字キーワードを入れて書けば満点になります。</p>
      <ul class="problem-sublist">
        <li>Q1. 微分係数の定義と「正則関数」の意味は？</li>
        <li>Q2. コーシー・リーマン方程式が正則性判定に有効な理由は？</li>
        <li>Q3. 正則関数と調和関数の関係（定理2.2）とその証明は？</li>
        <li>Q4. 複素対数関数 $\log z$ の多価性とは？</li>
        <li>Q5. コーシーの定理の適用条件は？</li>
        <li>Q6. コーシー積分公式と拡張公式をどう使い分ける？</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>模範解答を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>Q1. 微分係数の定義と「正則関数」の意味</strong><br>
          ・<strong>微分係数：</strong>$\Delta z$ が複素平面上で<strong>どのような経路で $0$ に近づいても</strong>、極限 $f'(z)=\displaystyle\lim_{\Delta z\to 0}\frac{f(z+\Delta z)-f(z)}{\Delta z}$ がただ1つに定まるとき、点 $z$ で微分可能という。<br>
          ・<strong>正則関数：</strong>点 $z_0$ だけでなく、<strong>$z_0$ を含むある近傍（領域）のすべての点で微分可能</strong>であるとき、$z_0$ で正則という。領域 $D$ の各点で正則な関数を $D$ 上の正則関数という。
        </div>
        <div class="sol-item">
          <strong>Q2. コーシー・リーマン（CR）方程式が正則性判定に有効な理由</strong><br>
          微分の定義から直接判定しようとすると、$\Delta z\to 0$ の<strong>あらゆる方向（無限通りの経路）</strong>からの極限一致を調べる必要がある。しかし CR方程式 $u_x=v_y,\; u_y=-v_x$（および偏導関数の連続性）を使えば、実2変数関数 $u,v$ の <strong>$x,y$ 方向の偏微分を計算して2本の等式を確かめるだけで、必要十分に正則性を判定できる</strong>ため有効である。
        </div>
        <div class="sol-item">
          <strong>Q3. 正則関数と調和関数の関係（定理2.2）と3行証明</strong><br>
          ・<strong>関係：</strong>$f(z)=u(x,y)+iv(x,y)$ が正則関数ならば、実部 $u$・虚部 $v$ はともにラプラス方程式 $F_{xx}+F_{yy}=0$ を満たす<strong>調和関数</strong>である。<br>
          ・<strong>証明：</strong>CR方程式 $u_x=v_y,\; u_y=-v_x$ の第1式を $x$、第2式を $y$ で偏微分すると $u_{xx}=v_{yx},\; u_{yy}=-v_{xy}$。偏微分の順序交換（$v_{yx}=v_{xy}$）より $u_{xx}+u_{yy}=v_{yx}-v_{xy}=0$。同様に $v_{xx}+v_{yy}=-u_{yx}+u_{xy}=0$。
        </div>
        <div class="sol-item">
          <strong>Q4. 複素対数関数 $\log z$ の多価性</strong><br>
          $z=re^{i\theta}\;(z\neq 0)$ に対し $e^w=z$ を満たす $w=\log z$ は、$e^{2n\pi i}=1\;(n\in\mathbb{Z})$ より偏角に <strong>$2n\pi$ の不定性</strong>をもつため、$\log z = \text{Log}\,r + i(\theta+2n\pi)$ となり、<strong>1つの $z\neq 0$ に対して無限個の値をとる</strong>（多価性）。偏角を $-\pi < \varphi \le \pi$ に制限したただ1つの値を主値 $\text{Log}\,z$ という。
        </div>
        <div class="sol-item">
          <strong>Q5. コーシーの定理の適用条件</strong><br>
          「被積分関数 $f(z)$ が、単一閉曲線 $C$ の<strong>周上および内部のすべての点で正則</strong>であること（単連結領域 $D$ 内で正則であること）」。このとき $\displaystyle\int_C f(z)\,dz=0$ となる。（特異点があっても、すべて $C$ の<strong>外部</strong>にあれば適用できる！）
        </div>
        <div class="sol-item">
          <strong>Q6. コーシー積分公式と拡張公式の使い分け</strong><br>
          $C$ の内部にある特異点 $a$ に対し、分母の次数で使い分ける：<br>
          ・分母が <strong>1乗 $(z-a)$</strong> ⇒ コーシー積分公式：$\displaystyle\int_C \frac{f(z)}{z-a}\,dz = 2\pi i\,f(a)$<br>
          ・分母が <strong>2乗以上 $(z-a)^{n+1}$</strong> ⇒ 拡張公式（高階導関数公式）：$\displaystyle\int_C \frac{f(z)}{(z-a)^{n+1}}\,dz = \frac{2\pi i}{n!}f^{(n)}(a)$<br>
          ※$C$ の外部にある特異点の因子は分子 $f(z)$ 側にまとめて正則関数とする。
        </div>
      </div>
    </details>
  </div>
</section>

<section id="extra-calc" class="section-block">
  <div class="section-header">
    <h2>2. 課題・過去問に抜けていた重要計算（厳選7問）</h2>
    <span class="page-tag">これだけ解けば完璧</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">穴埋めA：分母に $(kz-b)$ や $(kz-b)^2$ がある積分（超頻出！）</h3>
        <span class="badge badge-page">p.168 演習3・4</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">課題5〜7・過去問に1問も出ていませんが、係数 $k$ のくくり出し忘れで一番差がつく問題です。</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_{|z|=1}\frac{e^z}{2z-3}\,dz$</li>
        <li>(2) $\displaystyle\int_{|z|=1}\frac{e^{iz}}{4z-\pi}\,dz$</li>
        <li>(3) $\displaystyle\int_{|z|=2}\frac{e^{-iz}}{(3z-\pi)^2}\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1)</strong> 特異点 $z=\frac{3}{2}$ は $|z|=1$ の<strong>外部</strong>。よってコーシーの定理より <span class="sol-ans">$0$</span>
        </div>
        <div class="sol-item">
          <strong>(2)</strong> 分母から $4$ をくくり出す：$\dfrac{1}{4}\displaystyle\int_{|z|=1}\frac{e^{iz}}{z-\pi/4}\,dz$。<br>
          $\frac{\pi}{4}\approx 0.785 < 1$（内部）。基本公式より $\dfrac{1}{4}\cdot 2\pi i\, e^{i\pi/4} = \dfrac{\pi i}{2}\cdot\dfrac{1+i}{\sqrt{2}} =$ <span class="sol-ans">$\dfrac{\pi}{2\sqrt{2}}(-1+i)$</span>
        </div>
        <div class="sol-item">
          <strong>(3)</strong> <strong>$3^2 = 9$ をくくり出す！</strong> $\dfrac{1}{9}\displaystyle\int_{|z|=2}\frac{e^{-iz}}{(z-\pi/3)^2}\,dz$。<br>
          $\frac{\pi}{3}\approx 1.05 < 2$（内部）。拡張公式（$n=1$、$f(z)=e^{-iz}\Rightarrow f'(z)=-ie^{-iz}$）より：<br>
          $\dfrac{1}{9}\cdot 2\pi i(-ie^{-i\pi/3}) = \dfrac{2\pi}{9}\left(\dfrac{1}{2}-\dfrac{\sqrt{3}}{2}i\right) =$ <span class="sol-ans">$\dfrac{\pi}{9}(1-\sqrt{3}i)$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">穴埋めB：円周の基本積分と、自分でパラメータ表示する線分積分</h3>
        <span class="badge badge-page">p.154 例題2 他</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li>(1) 円 $C:|z-a|=r$（反時計回り）で $\displaystyle\int_C \frac{dz}{z-a}=2\pi i$、$\displaystyle\int_C \frac{dz}{(z-a)^n}=0\;(n\ge 2)$ を証明せよ</li>
        <li>(2) 点 $z=0$ から点 $z=1+i$ へ結ぶ線分 $C$ に沿って $\displaystyle\int_C \bar{z}\,dz$ を計算せよ（自分でパラメータ表示する練習！）</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1)</strong> $z = a + re^{i\theta}\;(0\le\theta\le 2\pi)$ とおくと $z-a=re^{i\theta},\; dz=ire^{i\theta}\,d\theta$。<br>
          ・$n=1$：$\displaystyle\int_0^{2\pi}\frac{ire^{i\theta}}{re^{i\theta}}\,d\theta = i\int_0^{2\pi}d\theta = 2\pi i$。<br>
          ・$n\ge 2$：$\displaystyle\frac{i}{r^{n-1}}\int_0^{2\pi}e^{i(1-n)\theta}\,d\theta = \frac{i}{r^{n-1}}\left[\frac{e^{i(1-n)\theta}}{i(1-n)}\right]_0^{2\pi} = 0$（$e^{2\pi i(1-n)}=1=e^0$ より）。
        </div>
        <div class="sol-item">
          <strong>(2)</strong> 2点 $z_1$ から $z_2$ への線分の公式 $z(t)=(1-t)z_1+tz_2\;(0\le t\le 1)$ を使う！<br>
          $z_1=0,\; z_2=1+i$ より $z(t)=(1+i)t\;(0\le t\le 1)$。よって $\bar{z}=(1-i)t$、$z'(t)=1+i$。<br>
          $$\int_C \bar{z}\,dz = \int_0^1 (1-i)t\cdot(1+i)\,dt = (1^2+1^2)\int_0^1 t\,dt = 2\left[\frac{t^2}{2}\right]_0^1 = 1$$
          <span class="sol-ans">$1$</span>（※R7過去問の放物線 $y=x^2$ では $1+\frac{1}{3}i$ だった。$\bar{z}$ は正則でないから経路で値が変わる！）
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">穴埋めC：正則でない判定（CR）・合成微分・調和関数(応用)・三角ゼロ点</h3>
        <span class="badge badge-page">p.135, 145, 151〜152</span>
      </div>
      <ul class="problem-sublist">
        <li>(1) 微分：$w = \left(\dfrac{iz-2}{iz+2}\right)^3$（p.135 問題2(2)）</li>
        <li>(2) 正則か判定：$w = \sin x\cosh y - i\cos x\sinh y$（p.151 演習2(3)）</li>
        <li>(3) 調和関数 $u=e^x(x\cos y - y\sin y)$ を実部にもつ正則関数 $f(z)$（p.152 演習10(3)）</li>
        <li>(4) 証明：$\cos z = 0 \Rightarrow z = \dfrac{\pi}{2}+n\pi$（p.145 問3）</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1)</strong> $u=\frac{iz-2}{iz+2}$ とおくと $u'=\frac{i(iz+2)-(iz-2)i}{(iz+2)^2}=\frac{4i}{(iz+2)^2}$。<br>
          $w' = 3u^2 u' = 3\frac{(iz-2)^2}{(iz+2)^2}\cdot\frac{4i}{(iz+2)^2} =$ <span class="sol-ans">$\dfrac{12i(iz-2)^2}{(iz+2)^4}$</span>
        </div>
        <div class="sol-item">
          <strong>(2)</strong> $u=\sin x\cosh y,\; v=-\cos x\sinh y$。$u_x=\cos x\cosh y,\; v_y=-\cos x\cosh y$ より符号が逆で $u_x\neq v_y$。よって<strong>正則でない</strong>（$\sin z$ の虚部の符号を変えたひっかけ問題！）。
        </div>
        <div class="sol-item">
          <strong>(3)</strong> $u_x=e^x\{(x+1)\cos y-y\sin y\},\; u_{xx}=e^x\{(x+2)\cos y-y\sin y\}$。<br>
          $u_y=e^x\{-(x+1)\sin y-y\cos y\},\; u_{yy}=e^x\{-(x+2)\cos y+y\sin y\}$ ⇒ $u_{xx}+u_{yy}=0$（調和）。<br>
          $v_y=u_x$ を $y$ で積分（部分積分 $\int y\sin y\,dy=-y\cos y+\sin y$）：$v=e^x(x\sin y+y\cos y)+\varphi(x)$。<br>
          $v_x = -u_y \Rightarrow \varphi'(x)=0 \Rightarrow \varphi(x)=c$。<br>
          <span class="sol-ans">$f(z) = e^x(x\cos y-y\sin y) + i\{e^x(x\sin y+y\cos y)+c\} = ze^z + ci$</span>
        </div>
        <div class="sol-item">
          <strong>(4)</strong> $\cos z = \frac{e^{iz}+e^{-iz}}{2}=0 \iff e^{2iz}=-1=e^{i(\pi+2n\pi)} \iff 2iz=i(\pi+2n\pi) \iff z=\frac{\pi}{2}+n\pi$（$n\in\mathbb{Z}$）。
        </div>
      </div>
    </details>
  </div>
</section>

<section id="extra-traps" class="section-block">
  <div class="section-header">
    <h2>3. 本番90分・電卓不可の5大うっかり防止リスト</h2>
    <span class="page-tag">試験直前1分チェック</span>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">これだけは試験中に毎回指差し確認！</h3>
      <span class="badge badge-exam">★減点回避</span>
    </div>
    <ol style="margin:0;padding-left:20px;line-height:1.85;font-size:0.92rem;">
      <li><strong>円の中心ズレに注意：</strong>$|z-1|=3$ は中心 $1$、$|z-i|=3$ は中心 $i$！特異点 $a$ が内部かどうかは必ず <strong>$|a - \text{中心}| < r$</strong> で判定する。</li>
      <li><strong>$(kz-b)^m$ のくくり出し：</strong>$(3z-\pi)^2 = 3^2(z-\pi/3)^2 = 9(z-\pi/3)^2$。<strong>$m$ 乗を忘れない！</strong></li>
      <li><strong>$\log z$ の $+2n\pi i$ と主値：</strong>「すべて求めよ」では必ず $+2n\pi i$（$n=0,\pm 1,\pm 2,\dots$）を付ける。実部は $\text{Log}\,|z|$。</li>
      <li><strong>調和関数から $v$ を求めるとき：</strong>$y$ で積分した定数は $c$ ではなく<strong>「$x$ の関数 $\varphi(x)$」</strong>！最後に $f(z)=u+iv$ に任意定数 $+ci$ を忘れない。</li>
      <li><strong>図示・用語ミス（R7過去問の実例）：</strong>$y=x^2$ は<strong>放物線</strong>（双曲線ではない！）。微分不可能性の証明では<strong>経路（$\Delta y=0$ など）を必ず明記</strong>する。</li>
    </ol>
  </div>
</section>
`;
