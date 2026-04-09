//
//

// hero
const heroList = [
  {
    img: "assets/images/249c2968-6f7b-4cc2-990b-dd38b7e570f9.progress.png",
  },
  {
    img: "assets/images/a961dcfd-a78b-4b14-8c28-f8d43b98d9f1.progress.png",
  },
  {
    img: "assets/images/37a61884-872c-4b38-8351-edbca3b0cf35.progress.png",
  },
  {
    img: "assets/images/277f0c96-b5ac-4160-b5fd-6edf9b8a0602.progress.png",
  },
  {
    img: "assets/images/e4bc9719-02dd-485f-9a30-86627f267559.progress.png",
  },
  {
    img: "assets/images/25fd312d-9b39-48d3-8b88-c123578c27de.progress.png",
  },
  {
    img: "assets/images/98972504-3587-4668-9605-acfa4d3a941e.progress.png",
  },
];
// 실행
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".hero-sw .swiper-wrapper");

  let heroTag = "";

  heroList.forEach((item) => {
    heroTag += `
    <div class="swiper-slide">
      <a href="#" class="hero-slide-img">
        <img src="${item.img}" alt="img" />
      </a>
    </div>
    `;
  });

  swiperWrapper.innerHTML = heroTag;
  //
  // hero-swiper
  const heroSw = new Swiper(".hero-sw", {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 20,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
  });
});

//
//

// banner-swiper
const bannerList = [
  {
    leftImg: "assets/images/8a7d5db3-b4ab-4ad9-a16a-52efe6812315.progress.png",
    rightImg: "assets/images/a89ebed3-8461-4652-be1d-f22b2d6b530a.progress.png",
    title: "국내여행, 반값으로 떠날 기회 ✨",
    desc: "미리 만나는 지역사랑 휴가지원 사업",
    bg: "193, 255, 226",
    link: "#",
  },
  {
    leftImg: "assets/images/3d907c38-520c-49d6-8121-013162d70d72.progress.png",
    rightImg: "assets/images/f323ce32-f95b-476c-be5f-fb6799ec31c1.progress.png",
    title: "2026 대한민국 숙박세일페스타",
    desc: "숙박비는 쑥 ↓ 즐거움은 쭉 ↑",
    bg: "177, 241, 255",
    link: "#",
  },
];
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".banner-sw .swiper-wrapper");

  let bannerTag = "";

  bannerList.forEach((item) => {
    bannerTag += `
      <div class="swiper-slide" style="background: rgb(${item.bg})">
        <a href="${item.link}">
          <div class="inner">
            <div class="img">
              <img src="${item.leftImg}" alt="왼쪽 사진" />
            </div>
            <div class="title">
              <strong>${item.title}</strong>
              <p>${item.desc}</p>
            </div>
            <div class="img">
            <img src="${item.rightImg}" alt="오른쪽 사진" />
            </div>
          </div>
        </a>
      </div>
    `;
  });

  swiperWrapper.innerHTML = bannerTag;

  //
  const bannerSw = new Swiper(".banner-sw", {
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
  });
});

//
//

// review
const reviewList = [
  {
    type: "여행기사",
    icon: "fa-file-lines",
    img: "assets/images/a865d2e5-abf6-421e-bc20-0c400381d943.progress.jpg",
    title: "서울 무료전시 추천 서울갤러리 개관 3월 전시 및 공연 정보",
    desc: "서울갤러리는 시청역 인근에 위치한 복합문화공간으로, 서울의 과거와 미래를 담은 다양한 전시와 공연을 제공합니다. 2026년 봄에는 대중음악과 국악 공연이 예정되어 있으며, 관람객은 인터랙티브 미디어아트를 통해 서울의 매력을 체험할 수 있습니다. 무료로 운영되며, 가족 단위 방문객을 위한 키즈 라운지.",
    link: "#",
  },
  {
    type: "사용자후기",
    icon: "fa-comment",
    img: "assets/images/e8c67e0b-f90f-4b13-9779-011c38a0d19a.progress.JPG",
    title: "원주한지테마크",
    desc: "한지문화체험관은 다양한 한지 작품과 인형이 전시되어 있어 관람이 즐거웠습니다. 주차는 무료이며 공간도 넉넉해 편리했습니다. 해설 서비스도 제공되어 한지의 역사와 제작 과정을 쉽게 이해할 수 있었습니다. 특히 2층 작가 전시실이 인상적이었고, 한지문화제도 열려 더욱 다채로운 경험을 할 수 있었습니다.",
    link: "#",
  },
  {
    type: "사용자 후기",
    icon: "fa-comment",
    img: "assets/images/329e3443-7eaf-4ce9-86c4-a1b668f9c70a.progress.jpg",
    title: "민물고기생태체험관",
    desc: "민물고기생태체험관은 다양한 민물고기와 해양생물을 저렴한 가격에 볼 수 있는 쾌적한 장소입니다. 여름철에는 시원하게 즐길 수 있으며, 최근 리뉴얼로 더욱 매력적입니다. 주차도 용이해 방문하기 좋은 곳입니다.",
    link: "#",
  },
  {
    type: "여행기사",
    icon: "fa-file-lines",
    img: "assets/images/83c70ba6-ca6f-4772-9f56-9db427239b8e.progress.jpg",
    title: "[3월 대전 가볼만한 곳] 우암사적공원",
    desc: "대전은 봄철에 벚꽃과 매화가 만개하는 아름다운 여행지입니다. 우암사적공원, 동춘당, 엑스포 과학공원, 국립대전현충원 등 4곳에서 고즈넉한 풍경과 전통 건축물을 감상하며 여유로운 시간을 보낼 수 있습니다. 각 명소는 무료로 개방되어 있어 봄의 정취를 만끽하기에 최적의 장소입니다.",
    link: "#",
  },
  {
    type: "여행기사",
    icon: "fa-file-lines",
    img: "assets/images/40a29b1a-8009-44a3-bc7b-ba3f2e1cb734.progress.jpg",
    title: "죽변항",
    desc: "죽변항은 울진의 대표적인 명소로, 스카이레일과 등대 등 다양한 볼거리 많아 가족 여행에 적합합니다. 물가도 저렴하고 품질이 좋아 방문객들이 끊이지 않습니다. 비 오는 날에도 활기찬 분위기를 느낄 수 있습니다.",
    link: "#",
  },
  {
    type: "여행기사",
    icon: "fa-file-lines",
    img: "assets/images/4832ac0d-8752-464b-b7b5-5b27efc91718.progress.jpg",
    title:
      "국내 겹벚꽃 명소 3곳 추천 :: 순천 선암사, 용인 은성사, 전주 완산칠봉꽃동산",
    desc: "국내 겹벚꽃 명소로 순천 선암사, 용인 은성사, 전주 완산칠봉꽃동산을 추천합니다. 겹벚꽃은 일반 벚꽃보다 늦게 피어나 봄을 더 길게 즐길 수 있으며, 각 명소마다 독특한 풍경과 매력을 제공합니다. 편안한 신발을 착용하고 대중교통을 이용해 방문해 보세요.",
    link: "#",
  },
];
// 실행
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".review-sw .swiper-wrapper");

  let reviewTag = "";

  reviewList.forEach((item) => {
    reviewTag += `
      <div class="swiper-slide">
        <div class="review-info">

          <em>
            <i class="fa-solid ${item.icon}"></i>
            <p>${item.type}</p>
          </em>

          <div class="info-wrap">
            <div class="wrap-top">
              <strong>${item.title}</strong>
              <div class="info-img">
                <img src="${item.img}" alt="${item.title}" />
              </div>
            </div>

            <p>${item.desc}</p>
            <a href="${item.link}">바로가기</a>
          </div>

        </div>
      </div>
    `;
  });

  swiperWrapper.innerHTML = reviewTag;
  //
  // review-swiper
  const reviewSw = new Swiper(".review-sw", {
    loop: true,
    slidesPerView: 5,
    spaceBetween: 30,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: ".review-sw-pagination",
      clickable: true,
    },
  });
});

//
//

// recomm
const recommList = [
  {
    img: "assets/images/fcb17809-5c78-452f-9570-237c480d5809.progress.png",
    title: "로컬처럼 걸어보는<br/> 수원화성 봄나들이 코스 ",
    color: "31, 173, 255",
    link: "#",
  },
  {
    img: "assets/images/d6a06bc1-4dbf-46a4-a97a-f92444414c2f.progress.png",
    title: "이번 주말이 피크🌸<br/> 전국 벚꽃 명소 모음",
    color: "219, 175, 0",
    link: "#",
  },
  {
    img: "assets/images/c37d7e9d-8261-4ef2-83e8-1b2344fb74aa.progress.png",
    title: "코끝에 봄💛<br/> 이천 산수유마을",
    color: "253, 145, 171",
    link: "#",
  },
  {
    img: "assets/images/2c82d950-3965-49f5-8b53-168e491c9844.progress.png",
    title: "노란 물결이 일렁이는 봄🤍<br/> 지금 가기 좋은 수선화 여행지",
    color: "135, 154, 15",
    link: "#",
  },
  {
    img: "assets/images/9595905b-3341-4040-8c11-4b7b1563cd02.progress.png",
    title: "특별한 데이트 코스 촬영지 3",
    color: "103, 126, 8",
    link: "#",
  },
  {
    img: "assets/images/6f78fb09-5c4f-4bf8-84bc-44e66fe128e5.progress.png",
    title: "초록을 사랑하는 당신에게🌿<br/> 경기도 힐링 코스",
    color: "57, 71, 0",
    link: "#",
  },
];
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".recomm-sw .swiper-wrapper");

  let recommTag = "";

  recommList.forEach((item) => {
    recommTag += `
      <div class="swiper-slide">
        <a href="${item.link}" class="recomm-card">
          <div class="recomm-img">
            <img src="${item.img}" alt="recomm" />
          </div>
          <div class="recomm-info" style="background: linear-gradient(
                                          180deg,
                                          rgba(255,255,255,0) -3.3%,
                                          rgba(${item.color}, 0.225) 17.82%,
                                          rgba(${item.color}, 0.85) 55.48%,
                                          rgba(${item.color}, 1) 100%
                                        )">
            <strong>${item.title}</strong>
          </div>
        </a>
      </div>
      
    `;
  });

  swiperWrapper.innerHTML = recommTag;

  //
  const recommSw = new Swiper(".recomm-sw", {
    loop: true,
    slidesPerView: 3,
    centeredSlides: true,
    spaceBetween: 30,
    pagination: {
      el: ".recomm-sw-pagination",
      clickable: true,
    },
  });
});

//
//

// topic-swiper
const topicList = [
  {
    img: "assets/images/2abb02d1-577f-4951-ab62-f6a6d5193edf.progress.png",
    title: "2026 봄꽃 개화 지도🌸 <br /> 봄나들이 꿀팁 총정리",
    link: "#",
  },
  {
    img: "assets/images/aa5f7cff-649b-4afa-abdf-178e1f4956a4.progress.png",
    title: "무계획도 계획이다! <br /> 랜덤 여행 뽑기💗",
    link: "#",
  },
  {
    img: "assets/images/061aa49d-730e-4ecc-bb9d-b2a89a5d0f4a.progress.png",
    title: "가볼래-터 구독하고<br /> 제철여행지&선물 받자",
    link: "#",
  },
  {
    img: "assets/images/6210a941-8c1e-4489-9ef6-cb7badc1d651.progress.png",
    title: "로컬의 매력에 풍덩! <br /> 로컬 PICK 추천 여행",
    link: "#",
  },
  {
    img: "assets/images/2f31c4e4-281e-47be-99fe-6982e488fe79.progress.png",
    title: "한국인이 꼭! 가봐야 할 <br /> 한국관광 100선",
    link: "#",
  },
  {
    img: "assets/images/0de7324d-02d9-4eed-97ea-3333490503b1.progress.png",
    title: "빅데이터가 알려주는 <br /> 지역별 맛집 차트",
    link: "#",
  },
  {
    img: "assets/images/e76ca18b-669d-475f-a4d2-203e42ef23d4.progress.png",
    title: "빅데이터가 알려주는 <br /> 지역별 맛집 차트",
    link: "#",
  },
];
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".topic-sw .swiper-wrapper");

  let topicTag = "";

  topicList.forEach((item) => {
    topicTag += `
      <div class="swiper-slide">
        <a href="${item.link}" class="topic-card">

          <div class="topic-img">
            <img src="${item.img}" alt="topic" />
          </div>

          <div class="topic-info">
            <strong>${item.title}</strong>
          </div>

        </a>
      </div>
    `;
  });

  swiperWrapper.innerHTML = topicTag;

  // ⭐ swiper 실행
  const topicSw = new Swiper(".topic-sw", {
    loop: true,
    slidesPerView: 5,
    spaceBetween: 30,
    pagination: {
      el: ".topic-sw-pagination",
      type: "progressbar",
    },

    navigation: {
      prevEl: ".topic-prev-btn",
      nextEl: ".topic-next-btn",
    },
  });
});

//
//

// nfpe-swiper
const nfpeList = [
  {
    img: "assets/images/b884eb5d-0719-4d26-81c2-b7cba425b1d1.progress.JPG",
    title: "논산딸기축제",
    date: "2026. 3. 26. ~ 2026. 3. 29.",
    link: "#",
  },
  {
    img: "assets/images/a83410dd-8bf3-423e-9a36-c053f8046d34.progress.jpg",
    title: "산수유마을꽃맞이행사",
    date: "2026. 3. 21. ~ 2026. 3. 29.",
    link: "#",
  },
  {
    img: "assets/images/697d0c72-64ea-49cb-be99-0fe879d482fb.progress.jpg",
    title: "2026 문화요일 청춘마이크 <전라·제주권>",
    date: "2026. 3. 12. ~ 2026. 12. 11.",
    link: "#",
  },
  {
    img: "assets/images/f509f35e-c4b1-4486-9a54-99f54464c053.progress.jpg",
    title: "쿠키런 아트 콜라보 특별전",
    date: "2026. 1. 23. ~ 2026. 5. 17.",
    link: "#",
  },
  {
    img: "assets/images/e6c0a012-e81e-4489-a892-81bc4acbd1df.progress.JPG",
    title: "홍성남당항 새조개축제",
    date: "2026. 1. 17. ~ 2026. 4. 30.",
    link: "#",
  },
  {
    img: "assets/images/6a2b61d8-1966-484d-a943-0e173dcdb49d.progress.jpg",
    title: "왕가의 산책",
    date: "2026. 1. 5. ~ 2026. 12. 31.",
    link: "#",
  },
  {
    img: "assets/images/f81d1986-59bf-4cdd-8c98-6b7e0197b241.progress.png",
    title: "DDP 건축투어",
    date: "2026. 1. 1. ~ 2026. 12. 31.",
    link: "#",
  },
  {
    img: "assets/images/9b4c8b4e-94b3-4b65-97d2-6468474719c7.progress.JPG",
    title: "진해군항제",
    date: "2026. 3. 27. ~ 2026. 4. 5.",
    link: "#",
  },
  {
    img: "assets/images/acb991d6-a378-4cab-8d8b-bcdade7d7d9f.progress.JPG",
    title: "고령 대가야축제",
    date: "2026. 3. 27. ~ 2026. 3. 29.",
    link: "#",
  },
  {
    img: "assets/images/46635e0e-5fd3-4b19-98e9-435c28bb354e.progress.jpg",
    title: "DMZ세계문학페스타",
    date: "2026. 3. 27. ~ 2026. 3. 29.",
    link: "#",
  },
  {
    img: "assets/images/cbfd33ce-6507-43bd-94f4-d0fd83055c7d.progress.jpg",
    title: "사상 가로공원 벚꽃야장 페스티벌",
    date: "2026. 3. 27. ~ 2026. 3. 29.",
    link: "#",
  },
  {
    img: "assets/images/ee92bedf-38ae-426b-bcbd-6001a373df1a.progress.jpg",
    title: "서천 동백꽃 주꾸미 축제",
    date: "2026. 3. 21. ~ 2026. 4. 5.",
    link: "#",
  },
];
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".nfpe-sw .swiper-wrapper");

  let nfpeTag = "";

  nfpeList.forEach((item) => {
    nfpeTag += `
      <div class="swiper-slide">
        <a href="${item.link}" class="nfpe-card">

          <div class="nfpe-img">
            <img src="${item.img}" alt="${item.title}" />
          </div>

          <div class="info">
            <strong class="title">${item.title}</strong>
            <p class="date">${item.date}</p>
          </div>

        </a>
      </div>
    `;
  });

  swiperWrapper.innerHTML = nfpeTag;

  // ⭐ swiper 실행
  new Swiper(".nfpe-sw", {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 30,

    pagination: {
      el: ".nfpe-sw-pagination",
      type: "progressbar",
    },

    navigation: {
      prevEl: ".nfpe-prev-btn",
      nextEl: ".nfpe-next-btn",
    },
  });
});
//
//

// event-swiper
const eventList = [
  {
    img: "assets/images/f5d05b11-b054-440d-b807-bf1e52bc1153.progress.png",
    title: "여행수집 테마관 오픈 기념 스티커 찾기 이벤트",
    date: "2026. 3. 26. ~ 2026. 4. 19.",
    status: "진행중",
    link: "#",
  },
  {
    img: "assets/images/ab008e8e-563d-47ae-90f8-e266e815db17.progress.png",
    title: "한국관광콘텐츠랩 콘텐츠 활용사례 이벤트 (3월)",
    date: "2026. 3. 11. ~ 2026. 3. 31.",
    status: "진행중",
    link: "#",
  },
  {
    img: "assets/images/b6f8ea94-d9b6-4679-bdb1-ae22f263deb2.progress.png",
    title: "오디 EVENT! 전국 로컬 식재료 퀴즈 이벤트",
    date: "2026. 3. 9. ~ 2026. 3. 30.",
    status: "진행중",
    link: "#",
  },
  {
    img: "assets/images/bcfd3d72-a719-4fe5-933f-f6787118bdae.progress.png",
    title: "2025 대한민국 관광공모전(사진) 수상작 선정 기념 이벤트",
    date: "2026. 11. 25. ~ 2026. 12. 24.",
    status: "당첨자 발표",
    link: "#",
  },
  {
    img: "assets/images/a15b8ac2-7ba4-4533-a421-ed701ddcb1aa.progress.png",
    title: "나와 여행케미 100%! 운명의 스마트관광도시는?",
    date: "2025. 11. 24. ~ 2025. 12. 10.",
    status: "당첨자 발표",
    link: "#",
  },
  {
    img: "assets/images/84582510-9776-41a6-9fab-ed305bc97745.progress.png",
    title:
      "밤이 아름다운 여행, 나이트 스냅 챌린지 NIGHT샷 야간 액티비티 사진 공모전 당첨자발표",
    date: "2025. 11. 10. ~ 2025. 11. 30.",
    status: "당첨자 발표",
    link: "#",
  },
  {
    img: "assets/images/2132a8d3-6277-4ea8-9bad-6e001bfede4c.progress.png",
    title: "K-관광마켓 10선 어워드",
    date: "2025. 11. 10. ~ 2025. 11. 23.",
    status: "당첨자 발표",
    link: "#",
  },
  {
    img: "assets/images/16653979-e5ae-444f-b2a7-093fc3899e23.progress.png",
    title: "&lt;배지랜드 오픈 기념 이벤트&gt; 배지받고, 선물 받아 가세요!",
    date: "2025. 11. 10. ~ 2025. 11. 28.",
    status: "당첨자 발표",
    link: "#",
  },
  {
    img: "assets/images/9cf12638-1ecc-4c87-8e3d-93117c3b4acd.progress.png",
    title: "대한민국 구석구석 관광두레 테마관 만족도 조사 참여 이벤트",
    date: "2025. 11. 4. ~ 2025. 11. 23.",
    status: "당첨자 발표",
    link: "#",
  },
  {
    img: "assets/images/5585291d-a86a-4954-b1a1-f51c206ddf53.progress.png",
    title: "한국관광 품질인증 댓글 이벤트",
    date: "2025. 11. 3. ~ 2025. 11. 30.",
    status: "당첨자 발표",
    link: "#",
  },
];
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".event-sw .swiper-wrapper");

  let eventTag = "";

  eventList.forEach((item) => {
    eventTag += `
      <div class="swiper-slide">
        <a href="${item.link}" class="event-card">

          <div class="event-img">
            <img src="${item.img}" alt="${item.title}" />
            <em class="${item.status === "당첨자 발표" ? "winner" : ""}">
              ${item.status}
            </em>
          </div>

          <div class="info">
            <strong class="title">${item.title}</strong>
            <p class="date">${item.date}</p>
          </div>

        </a>
      </div>
    `;
  });

  swiperWrapper.innerHTML = eventTag;

  // swiper 실행
  new Swiper(".event-sw", {
    loop: true,
    slidesPerView: 4,

    pagination: {
      el: ".event-sw-pagination",
      type: "progressbar",
    },

    navigation: {
      prevEl: ".event-prev-btn",
      nextEl: ".event-next-btn",
    },
  });
});
//
//

// promo-swiper
const promoList = [
  {
    title: "설렘 가득한 봄맞이 성공 전략",
    desc: "봄꽃 개화 지도 보고 봄나들이 떠나요!",
    img: "assets/images/11cef03b-8f97-4a77-b6db-2a1bb8e56861.progress.png",
    bg: "#ffedfe",
    color: "#000",
    link: "#",
  },
  {
    title: "배지 모으고 선물 받자💝",
    desc: "도전의 즐거움과 여행의 설렘이 가득한",
    img: "assets/images/2bc1af0a-6402-4912-a0cf-2c0e5fba5698.progress.png",
    bg: "#b4f0f6",
    color: "#3d3d3d",
    link: "#",
  },
  {
    title: "나를 위한 국내 여행지 추천! AI 콕콕",
    desc: "나의 성향에 맞는 숨겨진 국내 여행지들을 만나보세요!",
    img: "assets/images/c9d5a602-0d50-4afb-a676-6bc30dcf4651.progress.png",
    bg: "#8fdaff",
    color: "#3d3d3d",
    link: "#",
  },
  {
    title: "대한민국 구석구석 Wallpaper",
    desc: "지금 바로 소장해보세요!",
    img: "assets/images/ae1a8f74-025b-47af-be55-328a662cff2c.progress.png",
    bg: "#b3f2b3",
    color: "#3d3d3d",
    link: "#",
  },
  {
    title: "여행을 PLAY 하다",
    desc: "소리로 듣는 여행, 오디(Odii)",
    img: "assets/images/28f690f7-1647-4720-9138-daf01f6927f2.progress.png",
    bg: "#f1e2ff",
    color: "#3d3d3d",
    link: "#",
  },
  {
    title: "디지털 관광주민증",
    desc: "지역별 명예 주민증 받고 혜택받자!",
    img: "assets/images/1cf03aea-bd96-4b8e-b946-e210c50de202.progress.png",
    bg: "#1f70ea",
    color: "#fff",
    link: "#",
  },
  {
    title: "한국관광콘텐츠랩",
    desc: "콘텐츠 제작 및 서비스 개발을 위한 고품질 관광데이터와 API 제공",
    img: "assets/images/8b0822f2-4b8b-4892-9b29-c42eb973fa04.progress.png",
    bg: "#151f74",
    color: "#FFF",
    link: "#",
  },
];
document.addEventListener("DOMContentLoaded", () => {
  const swiperWrapper = document.querySelector(".promo-sw .swiper-wrapper");

  let promoTag = "";

  promoList.forEach((item) => {
    promoTag += `
      <div class="swiper-slide">
        <a href="${item.link}" class="promo-banner" style="background-color: ${item.bg}">

          <div class="cont">
            <strong class="title" style="color: ${item.color}">${item.title}</strong>
            <p class="desc" style="color: ${item.color}">${item.desc}</p>
          </div>

          <div class="promo-img">
            <img src="${item.img}" alt="${item.title}" />
          </div>

        </a>
      </div>
    `;
  });

  swiperWrapper.innerHTML = promoTag;

  // ⭐ swiper 실행
  new Swiper(".promo-sw", {
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    pagination: {
      el: ".promo-sw-pagination",
      clickable: true,
    },
  });
});
