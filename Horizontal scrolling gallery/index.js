const lenis = new Lenis({
    duration: 1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true,
});
const scrollbox = {
    pics_background: document.getElementById("pics_background"),
    pics_box: document.getElementById("pics_box"),
    distance: 0,
    if_leave: false,
    init() {
        this.resize();
        window.addEventListener("resize", this.resize.bind(this));
        this.create_scrolltrigger();
    },
    create_scrolltrigger() {
        ScrollTrigger.create({
            trigger: this.pics_background,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
                this.pics_box.style.transform = `translateX(-${self.progress * this.distance}px)`;
            },
            onLeave: () => {
                this.if_leave = true;
            },
            onEnterBack: () => {
                this.if_leave = false;
            }
        });
    },
    resize() {
        this.distance = this.pics_box.offsetWidth - innerWidth;
        this.pics_background.style.height = `${this.distance}px`;
        if (this.if_leave) this.pics_box.style.transform = `translateX(-${this.distance}px)`;
    }
};
scrollbox.init();



const movepic_boxs = document.querySelectorAll(".pic_box");
movepic_boxs.forEach(movebox => {
    const photos = movebox.querySelectorAll("div")
    photos.forEach(photo => {
        let x = Math.random() * (movebox.offsetWidth - photo.offsetWidth);
        let y = Math.random() * (movebox.offsetHeight - photo.offsetHeight);
        if(y > 400){
            y = 200
        }
        let rotation = gsap.utils.random(-30, 30);
        photo.dataset.rotation = rotation;
        gsap.set(photo,{
            x:x,
            y:y,
            rotation:rotation
        });
        Draggable.create(photo,{
            type:"x,y",
            onPress(){
                gsap.to(photo,{
                    scale:1.1,
                    rotation:0,
                    duration:0.2
                });
            },
            onRelease(){
                gsap.to(photo,{
                    scale:1,
                    rotation:photo.dataset.rotation,
                    duration:0.2
                });
            }
        });
    })
})
