const SectionList = document.querySelectorAll(".Section");
let CurrentScreen = 0;
let isScrolling = false;


window.addEventListener("wheel", (event) => {
    if (isScrolling) return;
    isScrolling = true;


    if (event.deltaY > 0) {
        CurrentScreen = Math.min(CurrentScreen + 1, SectionList.length - 1); }
    else {
        CurrentScreen = Math.max(CurrentScreen - 1, 0); }


    SectionList[CurrentScreen].scrollIntoView({
        behavior: "smooth" });

    setTimeout(() => { isScrolling = false; }, 200);
});