import { masodfoku } from "./fuggveny.js"

export const Tesztesetek = [
    //Konkrét eset
    {
    a:1,
    b:-2,
    c:4,
    vart:{x1:-2, x2:-2},
    szoveg: "ugyanaz a x1,x2 eredménye"
    },
   
    {
    a:1,
    b:-1,
    c:-1,
    vart:{x1:1.618033988749895,
        x2: -0.6180339887498949},
        szoveg: "1esek ,b , c minusz"
    },

    {
    a:1,
    b:1,
    c:-6,
    vart:{x1:2,x2:-3},
    szoveg:"1,1,-6",
    
    },
    {
        
    }



]
export function teszteles(){
    for(let i = 0 ; i < Tesztesetek; i++){
        let kapott = masodfoku(
            Tesztesetek[i].a,
            Tesztesetek[i].b,
            Tesztesetek[i].c

        );
        console.assert(JSON.stringify(Tesztesetek[i].vart)==JSON.stringify(kapott),Tesztesetek[i].szoveg);
    }    
    console.log("Minden baba")
}