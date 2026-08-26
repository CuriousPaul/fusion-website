import {
  DetailsCtaButton,
  DetailsProvider,
  FaqAccordion,
  ShareButton,
  StickyShareBar,
} from "./components";
import type { FaqItem } from "./components";

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "결혼한 지 얼마 안 됐는데 참여해도 되나요?",
    a: "네. 신혼부부부터 수십 년 차 부부까지 다양한 부부가 함께합니다. 결혼 연차는 중요하지 않습니다.",
  },
  {
    q: "결혼생활에 큰 문제가 없어도 괜찮나요?",
    a: "네. Fusion은 문제가 생긴 뒤에 찾는 프로그램이 아니라, 좋은 관계를 의도적으로 가꾸기 위한 시간입니다. 매우 좋은 관계의 부부부터 큰 어려움을 겪는 부부까지 참가합니다.",
  },
  {
    q: "약혼·연애 중인 커플도 참가할 수 있나요?",
    a: "아니요. Fusion은 기혼 부부를 위한 프로그램으로, 부부 두 분이 함께 참가합니다.",
  },
  {
    q: "영어로 진행되나요?",
    a: "워크숍은 영어로 진행되지만, 한국어 통역과 함께 들을 수 있도록 준비하고 있습니다.",
  },
  {
    q: "우리 이야기를 사람들 앞에서 공유해야 하나요?",
    a: "아니요. 나눔은 자발적입니다. 대부분의 중요한 대화는 사람들 앞이 아니라 배우자와 직접 나눕니다.",
  },
  {
    q: "부부 상담이나 치료 프로그램인가요?",
    a: "아니요. Fusion은 치료를 대신하는 임상 서비스가 아니라, 부부 두 분이 직접 경험하는 관계 워크숍입니다.",
  },
  {
    q: "한 명만 참가할 수 있나요?",
    a: "아니요. Fusion은 부부 두 분이 하나의 단위로 함께 참가하는 프로그램입니다.",
  },
  {
    q: "일정·장소·참가비는 어떻게 확인하나요?",
    a: "참가비는 부부 두 분 기준 정가 289만원이며, 9월 14일까지 얼리버드 219만원으로 안내드립니다. 구체적인 일정·장소와 신청 방법은 확정되는 대로 이 페이지를 통해 안내드리겠습니다.",
  },
];

function PairedMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 76"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="50"
        cy="38"
        r="27"
        fill="var(--dusk-wash)"
        stroke="var(--rosewood-500)"
        strokeWidth="1.25"
      />
      <circle
        cx="82"
        cy="38"
        r="27"
        fill="var(--clay-wash)"
        stroke="var(--clay-500)"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export default function Page() {
  return (
    <DetailsProvider>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <StickyShareBar />

      <header className="hero" id="top">
        <div className="hero__inner">
          <PairedMark className="hero__motif" />
          <p className="hero__wordmark">Fusion Korea</p>
          <p className="hero__eyebrow">부부를 위한 3일 관계 워크숍 · GAP Community</p>
          <h1 className="hero__title">
            우리의 결혼은
            <br />
            앞으로 어떤 모습일까요?
          </h1>
          <p className="hero__sub">
            서로를 다시 발견하고, 평소 하지 못했던 대화를 나누며,
            함께 살아갈 다음 시간을 설계하는 3일간의 부부 워크숍입니다.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#three-days">
              우리 둘을 위한 3일 알아보기
            </a>
            <ShareButton label="배우자에게 보내기" variant="ghost" />
          </div>
          <p className="hero__note">
            기혼 부부를 위한 프로그램입니다. 일정·장소와 신청 방법은 확정 후 안내드립니다.
          </p>
        </div>
      </header>

      <main id="main">
        <section className="section" id="recognition" aria-labelledby="recognition-title">
          <div className="section__inner">
            <p className="section__eyebrow">처음, 우리의 일상</p>
            <h2 className="section__title" id="recognition-title">
              언제부터 우리의 대화가 일정표가 되었을까요?
            </h2>
            <ul className="lines">
              <li className="lines__item">“오늘 몇 시에 들어와?”</li>
              <li className="lines__item lines__item--alt">“애 학원비 보냈어?”</li>
              <li className="lines__item">“주말에 어머니 댁 가는 거 맞지?”</li>
              <li className="lines__item lines__item--alt">“그 얘기는 나중에 하자.”</li>
            </ul>
            <p className="lines__turn">그리고 어느 순간, 이런 생각이 스칩니다.</p>
            <blockquote className="lines__quote">
              <p>“우리가 요즘 서로 무슨 생각을 하는지, 정말 알고 있나?”</p>
            </blockquote>
            <p className="section__lead">
              Fusion은 여기에서 시작합니다. 문제를 들춰내는 시간이 아니라,
              잊고 지낸 우리 둘을 다시 알아가는 시간입니다.
            </p>
          </div>
        </section>

        <section className="section section--tint" id="for-whom" aria-labelledby="for-whom-title">
          <div className="section__inner">
            <p className="section__eyebrow">이런 부부들께</p>
            <h2 className="section__title" id="for-whom-title">
              Fusion은 어떤 부부를 위한 프로그램인가요?
            </h2>
            <ul className="cards">
              <li className="card">
                <h3 className="card__title">
                  <svg className="card__mark" viewBox="0 0 36 20" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="10" r="7" fill="none" stroke="var(--clay-500)" strokeWidth="1.4" />
                    <circle cx="24" cy="10" r="7" fill="none" stroke="var(--dusk-400)" strokeWidth="1.4" />
                  </svg>
                  아직 많이 사랑하지만, 더 가까워지고 싶은 부부
                </h3>
                <p className="card__body">
                  좋은 결혼도 의도적으로 가꾸지 않으면 멈춥니다. Fusion은 문제가 생긴 뒤 찾는
                  시간이 아니라, 관계에 의도적으로 투자하는 시간입니다.
                </p>
              </li>
              <li className="card">
                <h3 className="card__title">
                  <svg className="card__mark" viewBox="0 0 36 20" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="10" r="7" fill="none" stroke="var(--clay-500)" strokeWidth="1.4" />
                    <circle cx="24" cy="10" r="7" fill="none" stroke="var(--dusk-400)" strokeWidth="1.4" />
                  </svg>
                  같은 문제로 반복해서 부딪히는 부부
                </h3>
                <p className="card__body">
                  누가 옳은지 정해 주는 곳이 아닙니다. 둘 사이에서 반복되는 패턴을 함께
                  바라보고, 새로운 대화의 방법을 만들어 봅니다.
                </p>
              </li>
              <li className="card">
                <h3 className="card__title">
                  <svg className="card__mark" viewBox="0 0 36 20" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="10" r="7" fill="none" stroke="var(--clay-500)" strokeWidth="1.4" />
                    <circle cx="24" cy="10" r="7" fill="none" stroke="var(--dusk-400)" strokeWidth="1.4" />
                  </svg>
                  부모이자 생활 파트너가 되어 버린 것 같은 부부
                </h3>
                <p className="card__body">
                  사랑이 없어진 것이 아니라, 살아가느라 삶이 둘 사이의 자리를 차지하고 있을 수
                  있습니다.
                </p>
              </li>
              <li className="card">
                <h3 className="card__title">
                  <svg className="card__mark" viewBox="0 0 36 20" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="10" r="7" fill="none" stroke="var(--clay-500)" strokeWidth="1.4" />
                    <circle cx="24" cy="10" r="7" fill="none" stroke="var(--dusk-400)" strokeWidth="1.4" />
                  </svg>
                  다음 10년의 결혼을 함께 그리고 싶은 부부
                </h3>
                <p className="card__body">
                  앞으로의 결혼을 우연에 맡기지 않고, 우리 둘이 함께 설계해 봅니다.
                </p>
              </li>
            </ul>
            <p className="section__note">
              결혼생활이 얼마나 좋거나 어려운지는 중요하지 않습니다. 신혼부부부터 수십 년 차
              부부까지, 다양한 부부가 Fusion에 함께합니다.
            </p>
          </div>
        </section>

        <section className="section" id="three-days" aria-labelledby="three-days-title">
          <div className="section__inner">
            <p className="section__eyebrow">3일의 여정</p>
            <h2 className="section__title" id="three-days-title">
              3일 동안 무엇을 하나요?
            </h2>
            <ol className="journey">
              <li className="journey__day">
                <span className="journey__marker" aria-hidden="true">1</span>
                <div className="journey__content">
                  <h3 className="journey__title">1일차 — 다시 듣기</h3>
                  <p className="journey__body">
                    내가 느끼는 것과 원하는 것을 발견하고, 배우자에게 새로운 방식으로 표현해 봅니다.
                  </p>
                </div>
              </li>
              <li className="journey__day">
                <span className="journey__marker" aria-hidden="true">2</span>
                <div className="journey__content">
                  <h3 className="journey__title">2일차 — 다시 보기</h3>
                  <p className="journey__body">
                    우리 관계에서 반복되는 패턴을 발견하고, 배우자를 새롭게 알아갑니다.
                  </p>
                </div>
              </li>
              <li className="journey__day">
                <span className="journey__marker" aria-hidden="true">3</span>
                <div className="journey__content">
                  <h3 className="journey__title">3일차 — 다시 함께 그리기</h3>
                  <p className="journey__body">
                    앞으로 우리가 어떤 결혼을 만들어 갈지, 함께 비전을 그려 봅니다.
                  </p>
                </div>
              </li>
            </ol>
            <p className="section__note">
              세부 프로그램은 트레이너의 진행에 따라 달라질 수 있으며, 일부 과정은 참가 경험을
              위해 미리 상세히 공개하지 않습니다.
            </p>
          </div>
        </section>

        <section className="section section--tint" id="experience" aria-labelledby="experience-title">
          <div className="section__inner">
            <p className="section__eyebrow">프로그램의 경험</p>
            <h2 className="section__title" id="experience-title">
              강의를 듣는 세미나가 아닙니다.
            </h2>
            <p className="section__lead">
              Fusion의 시간은 앉아서 듣는 강의보다, 둘이 직접 해 보는 경험으로 채워집니다.
            </p>
            <ul className="pills">
              <li>짧은 미니 강의</li>
              <li>둘이 함께하는 실습</li>
              <li>배우자와의 일대일 대화</li>
              <li>작은 그룹의 대화</li>
              <li>적어 보는 시간</li>
              <li>음악이 함께하는 시간</li>
              <li>트레이너와의 교류</li>
            </ul>
            <blockquote className="pull">
              <p>
                Fusion에서 가장 중요한 대화는 트레이너와 나누는 대화가 아니라, 바로 옆에 앉은
                배우자와 나누는 대화입니다.
              </p>
            </blockquote>
          </div>
        </section>

        <section className="section section--private" id="privacy" aria-labelledby="privacy-title">
          <div className="section__inner">
            <p className="section__eyebrow">사적인 시간</p>
            <h2 className="section__title" id="privacy-title">
              우리 이야기를 사람들 앞에서 공개해야 하나요?
            </h2>
            <p className="privacy__answer">아닙니다.</p>
            <p className="privacy__body">
              나눔은 자발적입니다. Fusion에서 대부분의 중요한 대화는 사람들 앞이 아니라, 배우자와
              직접 나눕니다.
            </p>
            <p className="privacy__body">
              부부 사이의 사적인 이야기를 앞세우는 프로그램이 아닙니다. 두 분이 서로에게
              솔직해질 수 있도록 프라이버시와 존중을 우선하며, 배우자가 밖에서 하고 싶지 않은
              이야기는 그룹에서 다루지 않는 것이 기본 원칙입니다.
            </p>
          </div>
        </section>

        <section className="section" id="outcomes" aria-labelledby="outcomes-title">
          <div className="section__inner">
            <p className="section__eyebrow">돌아갈 때의 우리</p>
            <h2 className="section__title" id="outcomes-title">
              Fusion이 끝나는 날, 가지고 돌아갈 것
            </h2>
            <ol className="outcomes">
              <li>
                <span className="outcomes__num" aria-hidden="true">01</span>
                <p>서로를 다시 이해하는 언어</p>
              </li>
              <li>
                <span className="outcomes__num" aria-hidden="true">02</span>
                <p>어려운 이야기를 피하지 않는 방법</p>
              </li>
              <li>
                <span className="outcomes__num" aria-hidden="true">03</span>
                <p>반복되는 갈등을 바라보는 새로운 시선</p>
              </li>
              <li>
                <span className="outcomes__num" aria-hidden="true">04</span>
                <p>서로의 꿈과 바람에 대한 새로운 이해</p>
              </li>
              <li>
                <span className="outcomes__num" aria-hidden="true">05</span>
                <p>다시 자라난 애정과 감사</p>
              </li>
              <li>
                <span className="outcomes__num" aria-hidden="true">06</span>
                <p>우리가 함께 만들어 갈 미래에 대한 비전</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section section--tint" id="stories" aria-labelledby="stories-title">
          <div className="section__inner">
            <p className="section__eyebrow">먼저 다녀간 부부들</p>
            <h2 className="section__title" id="stories-title">
              Fusion을 경험한 부부들의 이야기
            </h2>
            <p className="stories__label">
              아래는 해외 Fusion 참가자 후기(GAP Community가 공개한 자료)를 바탕으로 우리 말로
              옮긴 이야기입니다. 원문 인용이 아닌 의역이며, 한국 참가자 이야기는 첫 Fusion 이후에
              나눌 예정입니다.
            </p>
            <ul className="stories">
              <li className="story">
                <blockquote className="story__quote">
                  <p>
                    관계에서 가장 중요한 것이 무엇인지 다시 기억하고, 그것을 가꾸는 방법을
                    발견했습니다.
                  </p>
                </blockquote>
                <p className="story__who">
                  Seth &amp; Dionna <span>· 해외 Fusion 참가자</span>
                </p>
              </li>
              <li className="story">
                <blockquote className="story__quote">
                  <p>
                    오랜 결혼 생활 이후에도 미래에 대한 새로운 희망과, 예상보다 깊은 친밀함을
                    경험했습니다.
                  </p>
                </blockquote>
                <p className="story__who">
                  Andrea &amp; Jonathan <span>· 해외 Fusion 참가자</span>
                </p>
              </li>
              <li className="story">
                <blockquote className="story__quote">
                  <p>
                    결혼에서 우리를 힘들게 했던 것들을 솔직하게 표현하고, 그것을 사랑의 에너지로
                    바꾸는 경험을 했습니다.
                  </p>
                </blockquote>
                <p className="story__who">
                  Michael &amp; Rachelle <span>· 해외 Fusion 참가자</span>
                </p>
              </li>
              <li className="story">
                <blockquote className="story__quote">
                  <p>
                    관계가 흔들렸던 핵심을 안전하게 바라보고, 미래를 위한 분명한 비전을
                    얻었습니다.
                  </p>
                </blockquote>
                <p className="story__who">
                  Laurence &amp; Hallie <span>· 해외 Fusion 참가자</span>
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="schedule" aria-labelledby="schedule-title">
          <div className="section__inner">
            <p className="section__eyebrow">시간의 구성</p>
            <h2 className="section__title" id="schedule-title">
              3일 동안, 우리 둘에게 시간을 비워 주세요.
            </h2>
            <dl className="schedule">
              <div className="schedule__row">
                <dt>1일차</dt>
                <dd>09:00 – 19:00</dd>
              </div>
              <div className="schedule__row">
                <dt>2일차</dt>
                <dd>09:00 – 17:30 · 저녁에는 부부만의 시간이 이어집니다</dd>
              </div>
              <div className="schedule__row">
                <dt>3일차</dt>
                <dd>4시간의 마무리 세션</dd>
              </div>
            </dl>
            <p className="section__note">
              구체적인 날짜와 장소는 확정되는 대로 이 페이지를 통해 안내드리겠습니다.
            </p>
          </div>
        </section>

        <section className="section section--tint" id="price" aria-labelledby="price-title">
          <div className="section__inner">
            <p className="section__eyebrow">참가비</p>
            <h2 className="section__title" id="price-title">
              우리 둘을 위한 3일의 투자
            </h2>
            <div className="price-card">
              <p className="price-card__label">부부 두 분 기준</p>
              <p className="price-card__regular">정가 <s>289만원</s></p>
              <p className="price-card__early">얼리버드 <strong>219만원</strong></p>
              <p className="price-card__deadline">9월 14일까지</p>
            </div>
            <p className="section__note">
              구체적인 일정·장소와 신청 방법은 확정되는 대로 안내드립니다.
            </p>
          </div>
        </section>

        <section className="section" id="trainers" aria-labelledby="trainers-title">
          <div className="section__inner">
            <p className="section__eyebrow">함께하는 사람들</p>
            <h2 className="section__title" id="trainers-title">
              부부인 두 트레이너가, 함께 이끌어 갑니다.
            </h2>
            <ul className="people">
              <li className="person">
                <h3>Amy Maxwell</h3>
                <p className="person__role">GAP Community · Master Trainer / International Outreach</p>
                <p className="person__note">
                  GAP Community의 공식 프로필에서 Master Trainer이자 International Outreach로
                  소개되어 있습니다.
                </p>
              </li>
              <li className="person">
                <h3>Max</h3>
                <p className="person__role">Fusion Trainer</p>
                <p className="person__note">
                  Amy와 함께하는 실제 부부로, Fusion 프로그램이 만들어지는 과정에 중요한 역할을
                  했습니다. 공식 프로필과 사진은 확인 후 안내드립니다.
                </p>
              </li>
              <li className="person">
                <h3>GAP Community Korea</h3>
                <p className="person__role">주최 · Host: Paul</p>
                <p className="person__note">
                  Fusion Korea의 주최를 맡고 있습니다. 프로그램의 권위는 GAP Community와
                  트레이너에게 있습니다.
                </p>
              </li>
            </ul>
            <p className="section__note">
              Fusion은 GAP Community의 부부 워크숍 프로그램입니다. 로고와 공식 자료의 사용은
              승인 절차를 거쳐 추가됩니다.
            </p>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="section__inner">
            <p className="section__eyebrow">자주 묻는 질문</p>
            <h2 className="section__title" id="faq-title">
              부부들이 가장 많이 묻는 것들
            </h2>
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>

        <section className="section section--closing" id="cta" aria-labelledby="cta-title">
          <div className="section__inner">
            <PairedMark className="closing__motif" />
            <h2 className="section__title" id="cta-title">
              결혼에 문제가 생길 때까지
              <br />
              기다릴 필요는 없습니다.
            </h2>
            <p className="section__lead">
              우리는 매일 가족과 일과 책임을 위해 시간을 씁니다. Fusion은 그 모든 것의 시작이었던,
              우리 둘을 위해 다시 시간을 비워 보는 3일입니다.
            </p>
            <div className="cta-cluster">
              <ShareButton label="배우자에게 보내기" />
              <DetailsCtaButton label="궁금한 점 물어보기" variant="ghost" />
              <DetailsCtaButton label="참가 신청에 관심 있어요" variant="ghost" />
            </div>
            <p className="section__note">
              얼리버드 혜택은 9월 14일까지입니다. 일정·장소와 신청 방법은 확정되는 대로 안내드리겠습니다.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <p className="footer__brand">Fusion Korea</p>
          <p>
            GAP Community Korea 주최 · Fusion은 GAP Community의 부부 워크숍 프로그램입니다.
          </p>
          <p>
            이 페이지는 프로그램 안내용으로, 등록이나 결제가 이루어지지 않습니다. 일정·장소와
            신청 방법은 확정 후 안내됩니다.
          </p>
        </div>
      </footer>
    </DetailsProvider>
  );
}
