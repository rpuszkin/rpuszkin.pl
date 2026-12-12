function initApp() {
  window.sectionConfig = {
    home: {
      title: "",
      serif: true,
      modifyUrl: false,
      description:
        "Robert Puszkin – poznaj historię mojego wypadku, pasję tworzenia stron internetowych i walkę o sprawność. Dowiedz się, jak możesz wesprzeć mnie, przekazując 1,5% podatku.",
    },
    news: { title: " | nowości/wydarzenia", serif: true, modifyUrl: true },
    supportme: { title: " | wesprzyj mnie", serif: false, modifyUrl: true },
    supportme_foundation: {
      title: " | wesprzyj mnie → fundacja",
      serif: false,
      modifyUrl: true,
    },
    supportme_krs: {
      title: " | wesprzyj mnie → 1,5% podatku",
      serif: false,
      modifyUrl: true,
    },
    mygallery: { title: " | galeria", serif: false, modifyUrl: true },
    aboutme: { title: " | o mnie", serif: true, modifyUrl: true },
    myhistory: { title: " | moja historia", serif: true, modifyUrl: true },
    myprogress: { title: " | moje postępy", serif: true, modifyUrl: true },
    reallife: { title: " | z życia wzięte", serif: true, modifyUrl: true },
    myprojects: {
      title: " | WWW",
      serif: true,
      modifyUrl: true,
      description:
        "Projekty internetowe Roberta Puszkina – poznaj moje realizacje, pasję do JavaScriptu i front-endu. Dowiedz się również, jak jedna sekunda zmieniła moje życie.",
    },
    irecommend: { title: " | mogę polecić", serif: true, modifyUrl: true },
    contact: { title: " | kontakt", serif: true, modifyUrl: true },
    404: {
      title: " | błąd 404 - nie znaleziono",
      serif: false,
      modifyUrl: false,
    },
  };
  if (!window.appState)
    window.appState = {
      menuOk: null,
      subOk: null,
      previousMenu: null,
      previousSub: null,
      serifLoaded: false,
      scroll: {
        isScrolling: false,
        skipScrolling: false,
        stopScrollNow: false,
      },
    };
  window.appState.file = null;
  window.appState.previousMenu = null;
  window.appState.previousSub = null;
  window.appState.serifLoaded = false;
  window.appState.isLoadedOrDoubleClick = false;
  window.appState.scroll = {
    isScrolling: false,
    skipScrolling: false,
    stopScrollNow: false,
  };
}
