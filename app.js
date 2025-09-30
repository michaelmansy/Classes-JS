class Color{
    constructor(r,g,b, name){
        console.log("inside constructor");
        this.r = r;
        this.g=g;
        this.b=b;
        this.name=name;
    }

    rgb(){
        const{r,g,b}=this;
        return `rgb({${r}, ${g}}, ${b})`;
    }

    greet(){
        console.log(`Hello from ${this.name}`);
    }
}

const c1 = new Color(255,45,67, 'liverpool');
